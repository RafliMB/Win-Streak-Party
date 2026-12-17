import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { isVercelRuntime } from './admin-auth';
import type { StorageBackend } from './hero-overrides';

export type FeedbackCategory = 'saran' | 'bug' | 'koreksi-hero' | 'lainnya';
export type FeedbackStatus = 'baru' | 'dibaca' | 'selesai';

export interface FeedbackElementContext {
  label: string;
  selector: string;
  textPreview?: string;
  viewport?: string;
}

export interface FeedbackEntry {
  id: string;
  category: FeedbackCategory;
  rating: number | null;
  message: string;
  name: string;
  pageUrl: string;
  elementContext?: FeedbackElementContext | null;
  screenshotDataUrl?: string | null;
  status: FeedbackStatus;
  createdAt: string;
  updatedAt?: string;
}

export interface FeedbackCategoryMeta {
  id: FeedbackCategory;
  label: string;
  shortLabel: string;
  discordColor: number;
  placeholder: string;
}

export const FEEDBACK_CATEGORIES: readonly FeedbackCategoryMeta[] = [
  {
    id: 'saran',
    label: 'Saran Fitur',
    shortLabel: 'Saran',
    discordColor: 0xfbb03b,
    placeholder: 'Contoh: Tambahkan filter hero berdasarkan damage atau fitur simpan draft…',
  },
  {
    id: 'bug',
    label: 'Lapor Bug',
    shortLabel: 'Bug',
    discordColor: 0xd63f2e,
    placeholder: 'Jelaskan kendala yang kamu temui dan langkah singkat untuk memunculkannya…',
  },
  {
    id: 'koreksi-hero',
    label: 'Koreksi Hero',
    shortLabel: 'Hero',
    discordColor: 0x38bdf8,
    placeholder: 'Contoh: Build, counter, atau lane hero ini perlu diperbarui sesuai patch terbaru…',
  },
  {
    id: 'lainnya',
    label: 'Lainnya',
    shortLabel: 'Lainnya',
    discordColor: 0x4ade80,
    placeholder: 'Tulis masukan, pertanyaan, atau catatan apa pun untuk tim pengelola WSP…',
  },
] as const;

export const FEEDBACK_CATEGORY_MAP: Record<FeedbackCategory, FeedbackCategoryMeta> = {
  saran: FEEDBACK_CATEGORIES[0],
  bug: FEEDBACK_CATEGORIES[1],
  'koreksi-hero': FEEDBACK_CATEGORIES[2],
  lainnya: FEEDBACK_CATEGORIES[3],
};

export const FEEDBACK_STATUSES: readonly { id: FeedbackStatus; label: string }[] = [
  { id: 'baru', label: 'Baru' },
  { id: 'dibaca', label: 'Dibaca' },
  { id: 'selesai', label: 'Selesai' },
] as const;

const VALID_CATEGORIES = new Set<string>(FEEDBACK_CATEGORIES.map((c) => c.id));
const VALID_STATUSES = new Set<string>(FEEDBACK_STATUSES.map((s) => s.id));

const REDIS_HASH_KEY = 'wsp:feedback:v1';
const LOCAL_FILE_PATH = path.resolve(process.cwd(), 'data/feedback.json');
const MAX_FEEDBACK_ENTRIES = 250;

const readEnv = (key: string): string => {
  const fromProcess = typeof process !== 'undefined' ? process.env[key] : undefined;
  const fromMeta = (import.meta.env as Record<string, string | undefined>)[key];
  return (fromProcess || fromMeta || '').trim();
};

const getRedisConfig = (): { url: string; token: string } | null => {
  const url = (readEnv('UPSTASH_REDIS_REST_URL') || readEnv('KV_REST_API_URL')).replace(/\/+$/, '');
  const token = readEnv('UPSTASH_REDIS_REST_TOKEN') || readEnv('KV_REST_API_TOKEN');
  if (url && token) return { url, token };
  return null;
};

export const getFeedbackStorageBackend = (): StorageBackend => {
  if (getRedisConfig()) return 'redis';
  if (!isVercelRuntime()) return 'local-file';
  return 'unconfigured';
};

async function redisCommand<T = unknown>(args: (string | number)[]): Promise<T> {
  const cfg = getRedisConfig();
  if (!cfg) {
    throw new Error('Upstash Redis / Vercel Storage belum dikonfigurasi.');
  }
  const res = await fetch(cfg.url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(args),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`Redis REST error (${res.status}): ${body.slice(0, 160)}`);
  }
  const data = (await res.json()) as { result?: T; error?: string };
  if (data.error) {
    throw new Error(`Redis command error: ${data.error}`);
  }
  return data.result as T;
}

export const isValidFeedbackCategory = (value: unknown): value is FeedbackCategory =>
  typeof value === 'string' && VALID_CATEGORIES.has(value);

export const isValidFeedbackStatus = (value: unknown): value is FeedbackStatus =>
  typeof value === 'string' && VALID_STATUSES.has(value);

export const normalizePageUrl = (raw: unknown): string => {
  if (typeof raw !== 'string') return '/';
  const trimmed = raw.trim();
  if (!trimmed) return '/';

  let candidate = trimmed;
  if (/^https?:\/\//i.test(candidate)) {
    try {
      const parsed = new URL(candidate);
      candidate = `${parsed.pathname}${parsed.search}`;
    } catch {
      return '/';
    }
  }

  // Pastikan path relatif aman, tanpa karakter kontrol atau newline
  candidate = candidate.replace(/[\r\n\t\0]/g, '').trim();
  if (!candidate.startsWith('/')) {
    candidate = `/${candidate.replace(/^\/+/, '')}`;
  }
  if (candidate.startsWith('//')) {
    candidate = '/';
  }
  return candidate.slice(0, 180) || '/';
};

export interface ValidatedFeedbackInput {
  category: FeedbackCategory;
  rating: number | null;
  message: string;
  name: string;
  pageUrl: string;
  elementContext: FeedbackElementContext | null;
  screenshotDataUrl: string | null;
}

const MAX_SCREENSHOT_DATA_URL_LEN = 320_000;
const SCREENSHOT_DATA_URL_RE = /^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/;

const cleanSingleLine = (val: unknown, maxLen: number): string => {
  if (typeof val !== 'string') return '';
  return val.replace(/[\r\n\t\0]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, maxLen);
};

const normalizeElementContext = (raw: unknown): FeedbackElementContext | null => {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const obj = raw as Record<string, unknown>;
  const label = cleanSingleLine(obj.label, 140);
  const selector = cleanSingleLine(obj.selector, 220);
  const textPreview = cleanSingleLine(obj.textPreview, 140);
  const viewport = cleanSingleLine(obj.viewport, 48);
  if (!label && !selector) return null;
  return {
    label: label || selector.slice(0, 140),
    selector,
    ...(textPreview ? { textPreview } : {}),
    ...(viewport ? { viewport } : {}),
  };
};

export const validateFeedbackInput = (
  input: unknown
): { ok: true; data: ValidatedFeedbackInput } | { ok: false; error: string } => {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { ok: false, error: 'Format data feedback tidak valid.' };
  }

  const raw = input as Record<string, unknown>;

  if (!isValidFeedbackCategory(raw.category)) {
    return { ok: false, error: 'Pilih kategori feedback yang valid.' };
  }

  let rating: number | null = null;
  if (raw.rating !== undefined && raw.rating !== null && raw.rating !== '' && raw.rating !== 0) {
    const num = typeof raw.rating === 'number' ? raw.rating : Number(raw.rating);
    if (!Number.isInteger(num) || num < 1 || num > 5) {
      return { ok: false, error: 'Rating harus berupa angka bulat antara 1 sampai 5.' };
    }
    rating = num;
  }

  const rawMsg = typeof raw.message === 'string' ? raw.message : '';
  const message = rawMsg
    .replace(/\r\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  if (message.length < 6) {
    return { ok: false, error: 'Tulis pesan feedback minimal 6 karakter.' };
  }
  if (message.length > 1200) {
    return { ok: false, error: 'Pesan feedback maksimal 1.200 karakter.' };
  }

  const rawName = typeof raw.name === 'string' ? raw.name : '';
  const name = rawName.replace(/\s+/g, ' ').trim();
  if (name.length > 60) {
    return { ok: false, error: 'Nama / nickname maksimal 60 karakter.' };
  }

  const pageUrl = normalizePageUrl(raw.pageUrl);
  const elementContext = normalizeElementContext(raw.elementContext);

  let screenshotDataUrl: string | null = null;
  if (typeof raw.screenshotDataUrl === 'string' && raw.screenshotDataUrl.trim().length > 0) {
    const candidate = raw.screenshotDataUrl.trim();
    if (candidate.length > MAX_SCREENSHOT_DATA_URL_LEN) {
      return {
        ok: false,
        error: 'Ukuran screenshot terlalu besar (maks. ~240 KB). Coba unggah ulang gambar yang lebih kecil.',
      };
    }
    if (!SCREENSHOT_DATA_URL_RE.test(candidate)) {
      return {
        ok: false,
        error: 'Format screenshot tidak didukung. Gunakan gambar JPG, PNG, atau WebP.',
      };
    }
    screenshotDataUrl = candidate;
  }

  return {
    ok: true,
    data: {
      category: raw.category,
      rating,
      message,
      name,
      pageUrl,
      elementContext,
      screenshotDataUrl,
    },
  };
};

const isFeedbackEntryShape = (val: unknown): val is FeedbackEntry => {
  if (!val || typeof val !== 'object' || Array.isArray(val)) return false;
  const obj = val as Record<string, unknown>;
  return (
    typeof obj.id === 'string' &&
    obj.id.length > 0 &&
    isValidFeedbackCategory(obj.category) &&
    isValidFeedbackStatus(obj.status) &&
    typeof obj.message === 'string' &&
    typeof obj.createdAt === 'string'
  );
};

const sortNewestFirst = (items: FeedbackEntry[]): FeedbackEntry[] =>
  items.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));

async function readLocalFeedbackMap(): Promise<Record<string, FeedbackEntry>> {
  try {
    const raw = await fs.readFile(LOCAL_FILE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const out: Record<string, FeedbackEntry> = {};
    for (const [id, entry] of Object.entries(parsed as Record<string, unknown>)) {
      if (isFeedbackEntryShape(entry)) {
        out[id] = entry;
      }
    }
    return out;
  } catch (err: unknown) {
    const code = (err as { code?: string })?.code;
    if (code === 'ENOENT') return {};
    throw err;
  }
}

async function writeLocalFeedbackMap(map: Record<string, FeedbackEntry>): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_FILE_PATH), { recursive: true });
  const tmpPath = `${LOCAL_FILE_PATH}.${Date.now()}.tmp`;
  await fs.writeFile(tmpPath, JSON.stringify(map, null, 2), 'utf8');
  await fs.rename(tmpPath, LOCAL_FILE_PATH);
}

export async function getAllFeedback(): Promise<{
  storage: StorageBackend;
  items: FeedbackEntry[];
}> {
  const storage = getFeedbackStorageBackend();

  if (storage === 'redis') {
    const raw = await redisCommand<string[] | Record<string, string> | null>([
      'HGETALL',
      REDIS_HASH_KEY,
    ]);
    const items: FeedbackEntry[] = [];
    if (Array.isArray(raw)) {
      for (let i = 0; i + 1 < raw.length; i += 2) {
        try {
          const parsed = JSON.parse(raw[i + 1]) as unknown;
          if (isFeedbackEntryShape(parsed)) items.push(parsed);
        } catch {
          // Lewati entri rusak
        }
      }
    } else if (raw && typeof raw === 'object') {
      for (const val of Object.values(raw)) {
        try {
          const parsed = typeof val === 'string' ? JSON.parse(val) : val;
          if (isFeedbackEntryShape(parsed)) items.push(parsed);
        } catch {
          // Lewati entri rusak
        }
      }
    }
    return { storage, items: sortNewestFirst(items) };
  }

  if (storage === 'local-file') {
    const map = await readLocalFeedbackMap();
    return { storage, items: sortNewestFirst(Object.values(map)) };
  }

  return { storage, items: [] };
}

export async function createFeedback(
  input: ValidatedFeedbackInput
): Promise<{ storage: StorageBackend; entry: FeedbackEntry; persisted: boolean }> {
  const storage = getFeedbackStorageBackend();
  const entry: FeedbackEntry = {
    id: `fb_${Date.now().toString(36)}_${crypto.randomBytes(4).toString('hex')}`,
    category: input.category,
    rating: input.rating,
    message: input.message,
    name: input.name,
    pageUrl: input.pageUrl,
    ...(input.elementContext ? { elementContext: input.elementContext } : {}),
    ...(input.screenshotDataUrl ? { screenshotDataUrl: input.screenshotDataUrl } : {}),
    status: 'baru',
    createdAt: new Date().toISOString(),
  };

  if (storage === 'redis') {
    await redisCommand(['HSET', REDIS_HASH_KEY, entry.id, JSON.stringify(entry)]);
    // Pangkas entri terlama jika melampaui batas kapasitas
    const all = await getAllFeedback();
    if (all.items.length > MAX_FEEDBACK_ENTRIES) {
      const overflowIds = all.items.slice(MAX_FEEDBACK_ENTRIES).map((it) => it.id);
      if (overflowIds.length > 0) {
        await redisCommand(['HDEL', REDIS_HASH_KEY, ...overflowIds]).catch(() => undefined);
      }
    }
    return { storage, entry, persisted: true };
  }

  if (storage === 'local-file') {
    const map = await readLocalFeedbackMap();
    map[entry.id] = entry;
    const sorted = sortNewestFirst(Object.values(map));
    if (sorted.length > MAX_FEEDBACK_ENTRIES) {
      for (const old of sorted.slice(MAX_FEEDBACK_ENTRIES)) {
        delete map[old.id];
      }
    }
    await writeLocalFeedbackMap(map);
    return { storage, entry, persisted: true };
  }

  return { storage, entry, persisted: false };
}

export async function updateFeedbackStatus(
  id: string,
  status: FeedbackStatus
): Promise<{ storage: StorageBackend; entry: FeedbackEntry | null }> {
  const storage = getFeedbackStorageBackend();
  const cleanId = id.trim();
  if (!cleanId) return { storage, entry: null };

  if (storage === 'redis') {
    const raw = await redisCommand<string | null>(['HGET', REDIS_HASH_KEY, cleanId]);
    if (!raw) return { storage, entry: null };
    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return { storage, entry: null };
    }
    if (!isFeedbackEntryShape(parsed)) return { storage, entry: null };
    const updated: FeedbackEntry = {
      ...parsed,
      status,
      updatedAt: new Date().toISOString(),
    };
    await redisCommand(['HSET', REDIS_HASH_KEY, cleanId, JSON.stringify(updated)]);
    return { storage, entry: updated };
  }

  if (storage === 'local-file') {
    const map = await readLocalFeedbackMap();
    const existing = map[cleanId];
    if (!existing) return { storage, entry: null };
    const updated: FeedbackEntry = {
      ...existing,
      status,
      updatedAt: new Date().toISOString(),
    };
    map[cleanId] = updated;
    await writeLocalFeedbackMap(map);
    return { storage, entry: updated };
  }

  throw new Error('Penyimpanan Vercel belum terhubung.');
}

export async function deleteFeedback(
  id: string
): Promise<{ storage: StorageBackend; deleted: boolean }> {
  const storage = getFeedbackStorageBackend();
  const cleanId = id.trim();
  if (!cleanId) return { storage, deleted: false };

  if (storage === 'redis') {
    const removed = await redisCommand<number>(['HDEL', REDIS_HASH_KEY, cleanId]);
    return { storage, deleted: Number(removed) > 0 };
  }

  if (storage === 'local-file') {
    const map = await readLocalFeedbackMap();
    if (!map[cleanId]) return { storage, deleted: false };
    delete map[cleanId];
    await writeLocalFeedbackMap(map);
    return { storage, deleted: true };
  }

  throw new Error('Penyimpanan Vercel belum terhubung.');
}

export const computeFeedbackCounts = (items: FeedbackEntry[]) => {
  let baru = 0;
  let dibaca = 0;
  let selesai = 0;
  let ratingSum = 0;
  let ratingCount = 0;

  for (const item of items) {
    if (item.status === 'baru') baru++;
    else if (item.status === 'dibaca') dibaca++;
    else if (item.status === 'selesai') selesai++;

    if (typeof item.rating === 'number' && item.rating >= 1 && item.rating <= 5) {
      ratingSum += item.rating;
      ratingCount++;
    }
  }

  return {
    total: items.length,
    baru,
    dibaca,
    selesai,
    avgRating: ratingCount > 0 ? Math.round((ratingSum / ratingCount) * 10) / 10 : null,
    ratingCount,
  };
};
