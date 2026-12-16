import fs from 'node:fs/promises';
import path from 'node:path';
import { heroBySlug, mlbbCounterItems } from '../data/heroes';
import { isVercelRuntime } from './admin-auth';

export interface HeroOverrideRecord {
  build?: [string, string, string, string, string, string];
  emblem?: string;
  spell?: string;
  playstyle?: string;
  counteredBy?: string[];
  strongAgainst?: string[];
  counterItems?: string[];
  tips?: string[];
  updatedAt?: string;
}

export type HeroOverridesMap = Record<string, HeroOverrideRecord>;
export type StorageBackend = 'redis' | 'local-file' | 'unconfigured';

const REDIS_HASH_KEY = 'wsp:hero-overrides:v1';
const LOCAL_FILE_PATH = path.resolve(process.cwd(), 'data/hero-overrides.json');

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

export const getStorageBackend = (): StorageBackend => {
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

async function readLocalOverrides(): Promise<HeroOverridesMap> {
  try {
    const raw = await fs.readFile(LOCAL_FILE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return parsed as HeroOverridesMap;
  } catch (err: unknown) {
    const code = (err as { code?: string })?.code;
    if (code === 'ENOENT') return {};
    throw err;
  }
}

async function writeLocalOverrides(map: HeroOverridesMap): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_FILE_PATH), { recursive: true });
  const tmpPath = `${LOCAL_FILE_PATH}.${Date.now()}.tmp`;
  await fs.writeFile(tmpPath, JSON.stringify(map, null, 2), 'utf8');
  await fs.rename(tmpPath, LOCAL_FILE_PATH);
}

const VALID_COUNTER_ITEM_IDS = new Set(Object.keys(mlbbCounterItems));

export const sanitizeHeroOverride = (
  slug: string,
  input: unknown
): { ok: true; record: HeroOverrideRecord } | { ok: false; error: string } => {
  if (!heroBySlug.has(slug)) {
    return { ok: false, error: `Hero "${slug}" tidak ditemukan di database.` };
  }
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { ok: false, error: 'Format data hero tidak valid.' };
  }

  const raw = input as Record<string, unknown>;
  const record: HeroOverrideRecord = {};

  if (raw.build !== undefined) {
    if (!Array.isArray(raw.build) || raw.build.length !== 6) {
      return { ok: false, error: 'Build harus berisi tepat 6 item.' };
    }
    const items = raw.build.map((v) => (typeof v === 'string' ? v.trim().slice(0, 60) : ''));
    if (items.some((it) => it.length === 0)) {
      return { ok: false, error: 'Semua 6 slot item build harus terisi.' };
    }
    record.build = items as [string, string, string, string, string, string];
  }

  if (raw.emblem !== undefined) {
    if (typeof raw.emblem !== 'string' || raw.emblem.trim().length < 2) {
      return { ok: false, error: 'Setup Emblem & Talent tidak valid.' };
    }
    record.emblem = raw.emblem.trim().slice(0, 140);
  }

  if (raw.spell !== undefined) {
    if (typeof raw.spell !== 'string' || raw.spell.trim().length < 2) {
      return { ok: false, error: 'Battle Spell harus dipilih.' };
    }
    record.spell = raw.spell.trim().slice(0, 48);
  }

  if (raw.playstyle !== undefined) {
    if (typeof raw.playstyle !== 'string') {
      return { ok: false, error: 'Catatan gaya main harus berupa teks.' };
    }
    record.playstyle = raw.playstyle.trim().slice(0, 500);
  }

  if (raw.counteredBy !== undefined) {
    if (!Array.isArray(raw.counteredBy)) {
      return { ok: false, error: 'Daftar counter hero harus berupa array.' };
    }
    const clean = Array.from(
      new Set(
        raw.counteredBy
          .filter((s): s is string => typeof s === 'string')
          .map((s) => s.trim().toLowerCase())
          .filter((s) => s !== slug && heroBySlug.has(s))
      )
    ).slice(0, 10);
    record.counteredBy = clean;
  }

  if (raw.strongAgainst !== undefined) {
    if (!Array.isArray(raw.strongAgainst)) {
      return { ok: false, error: 'Daftar kuat melawan harus berupa array.' };
    }
    const clean = Array.from(
      new Set(
        raw.strongAgainst
          .filter((s): s is string => typeof s === 'string')
          .map((s) => s.trim().toLowerCase())
          .filter((s) => s !== slug && heroBySlug.has(s))
      )
    ).slice(0, 10);
    record.strongAgainst = clean;
  }

  if (raw.counterItems !== undefined) {
    if (!Array.isArray(raw.counterItems)) {
      return { ok: false, error: 'Daftar item counter harus berupa array.' };
    }
    const clean = Array.from(
      new Set(
        raw.counterItems
          .filter((id): id is string => typeof id === 'string')
          .map((id) => id.trim())
          .filter((id) => VALID_COUNTER_ITEM_IDS.has(id))
      )
    ).slice(0, 3);
    record.counterItems = clean;
  }

  if (raw.tips !== undefined) {
    if (!Array.isArray(raw.tips)) {
      return { ok: false, error: 'Daftar tips harus berupa array.' };
    }
    const clean = raw.tips
      .filter((t): t is string => typeof t === 'string')
      .map((t) => t.replace(/\s+/g, ' ').trim().slice(0, 320))
      .filter((t) => t.length > 0)
      .slice(0, 10);
    record.tips = clean;
  }

  record.updatedAt = new Date().toISOString();
  return { ok: true, record };
};

export async function getAllHeroOverrides(): Promise<{
  storage: StorageBackend;
  overrides: HeroOverridesMap;
}> {
  const storage = getStorageBackend();
  if (storage === 'redis') {
    const raw = await redisCommand<string[] | Record<string, string> | null>(['HGETALL', REDIS_HASH_KEY]);
    const overrides: HeroOverridesMap = {};
    if (Array.isArray(raw)) {
      for (let i = 0; i + 1 < raw.length; i += 2) {
        const slug = raw[i];
        const val = raw[i + 1];
        if (!heroBySlug.has(slug)) continue;
        try {
          overrides[slug] = JSON.parse(val) as HeroOverrideRecord;
        } catch {
          // Lewati entri rusak
        }
      }
    } else if (raw && typeof raw === 'object') {
      for (const [slug, val] of Object.entries(raw)) {
        if (!heroBySlug.has(slug)) continue;
        try {
          overrides[slug] = typeof val === 'string' ? (JSON.parse(val) as HeroOverrideRecord) : (val as HeroOverrideRecord);
        } catch {
          // Lewati entri rusak
        }
      }
    }
    return { storage, overrides };
  }

  if (storage === 'local-file') {
    const overrides = await readLocalOverrides();
    return { storage, overrides };
  }

  return { storage, overrides: {} };
}

export async function getHeroOverride(slug: string): Promise<{
  storage: StorageBackend;
  override: HeroOverrideRecord | null;
}> {
  const storage = getStorageBackend();
  if (!heroBySlug.has(slug)) {
    return { storage, override: null };
  }

  if (storage === 'redis') {
    const val = await redisCommand<string | null>(['HGET', REDIS_HASH_KEY, slug]);
    if (!val) return { storage, override: null };
    try {
      return { storage, override: JSON.parse(val) as HeroOverrideRecord };
    } catch {
      return { storage, override: null };
    }
  }

  if (storage === 'local-file') {
    const all = await readLocalOverrides();
    return { storage, override: all[slug] ?? null };
  }

  return { storage, override: null };
}

export async function saveHeroOverride(
  slug: string,
  record: HeroOverrideRecord
): Promise<{ storage: StorageBackend }> {
  const storage = getStorageBackend();
  if (storage === 'redis') {
    await redisCommand(['HSET', REDIS_HASH_KEY, slug, JSON.stringify(record)]);
    return { storage };
  }

  if (storage === 'local-file') {
    const all = await readLocalOverrides();
    all[slug] = record;
    await writeLocalOverrides(all);
    return { storage };
  }

  throw new Error(
    'Penyimpanan Vercel belum terhubung. Tambahkan Upstash Redis (Vercel Storage) agar perubahan bisa disimpan permanen.'
  );
}

export async function deleteHeroOverride(slug: string): Promise<{ storage: StorageBackend }> {
  const storage = getStorageBackend();
  if (storage === 'redis') {
    await redisCommand(['HDEL', REDIS_HASH_KEY, slug]);
    return { storage };
  }

  if (storage === 'local-file') {
    const all = await readLocalOverrides();
    delete all[slug];
    await writeLocalOverrides(all);
    return { storage };
  }

  throw new Error(
    'Penyimpanan Vercel belum terhubung. Tambahkan Upstash Redis (Vercel Storage) agar perubahan bisa dikelola.'
  );
}

export async function saveBulkHeroOverrides(
  entries: HeroOverridesMap
): Promise<{ storage: StorageBackend; savedCount: number }> {
  const storage = getStorageBackend();
  const keys = Object.keys(entries);
  if (keys.length === 0) return { storage, savedCount: 0 };

  if (storage === 'redis') {
    const args: string[] = ['HSET', REDIS_HASH_KEY];
    for (const slug of keys) {
      args.push(slug, JSON.stringify(entries[slug]));
    }
    await redisCommand(args);
    return { storage, savedCount: keys.length };
  }

  if (storage === 'local-file') {
    const all = await readLocalOverrides();
    for (const slug of keys) {
      all[slug] = entries[slug];
    }
    await writeLocalOverrides(all);
    return { storage, savedCount: keys.length };
  }

  throw new Error(
    'Penyimpanan Vercel belum terhubung. Tambahkan Upstash Redis (Vercel Storage) terlebih dahulu.'
  );
}
