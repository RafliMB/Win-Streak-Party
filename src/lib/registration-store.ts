import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { isVercelRuntime } from './admin-auth';
import type { StorageBackend } from './hero-overrides';
import { formRoles, formTiers } from '../data/community';

export type RegistrationStatus = 'menunggu' | 'terverifikasi' | 'ditolak';

export interface RegistrationEntry {
  code: string;
  nickname: string;
  mlbbId?: string;
  roles: string[];
  tier: string;
  status: RegistrationStatus;
  createdAt: string;
  expiresAt: string;
  verifiedAt?: string;
  verifiedBy?: string;
  discordUserId?: string;
  discordUsername?: string;
  assignedRoles?: string[];
  note?: string;
}

export interface ValidatedRegistrationInput {
  nickname: string;
  mlbbId: string;
  roles: string[];
  tier: string;
}

export const REGISTRATION_STATUSES: readonly { id: RegistrationStatus; label: string }[] = [
  { id: 'menunggu', label: 'Menunggu' },
  { id: 'terverifikasi', label: 'Terverifikasi' },
  { id: 'ditolak', label: 'Ditolak' },
] as const;

export const REGISTRATION_TTL_DAYS = 7;
const REGISTRATION_TTL_MS = REGISTRATION_TTL_DAYS * 24 * 60 * 60 * 1000;
const MAX_REGISTRATION_ENTRIES = 300;
const REDIS_HASH_KEY = 'wsp:registrations:v1';
const LOCAL_FILE_PATH = path.resolve(process.cwd(), 'data/registrations.json');

// Alfabet tanpa karakter ambigu (tanpa 0/O, 1/I/L) agar mudah dibaca dari kartu PNG
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const CODE_LENGTH = 6;
const VALID_STATUSES = new Set<string>(REGISTRATION_STATUSES.map((s) => s.id));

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

export const getRegistrationStorageBackend = (): StorageBackend => {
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

export const isValidRegistrationStatus = (value: unknown): value is RegistrationStatus =>
  typeof value === 'string' && VALID_STATUSES.has(value);

export const normalizeRegistrationCode = (raw: unknown): string => {
  if (typeof raw !== 'string') return '';
  const cleaned = raw
    .toUpperCase()
    .replace(/[^A-Z0-9-]/g, '')
    .trim();
  if (!cleaned) return '';
  if (cleaned.startsWith('WSP-')) {
    const suffix = cleaned.slice(4).replace(/-/g, '');
    return suffix.length === CODE_LENGTH ? `WSP-${suffix}` : cleaned;
  }
  const compact = cleaned.replace(/-/g, '');
  if (compact.startsWith('WSP') && compact.length === 3 + CODE_LENGTH) {
    return `WSP-${compact.slice(3)}`;
  }
  if (compact.length === CODE_LENGTH) {
    return `WSP-${compact}`;
  }
  return cleaned;
};

export const isValidRegistrationCodeFormat = (code: string): boolean =>
  /^WSP-[A-Z0-9]{6}$/.test(code);

const generateRandomCode = (): string => {
  const bytes = crypto.randomBytes(CODE_LENGTH);
  let suffix = '';
  for (let i = 0; i < CODE_LENGTH; i++) {
    suffix += CODE_ALPHABET[bytes[i] % CODE_ALPHABET.length];
  }
  return `WSP-${suffix}`;
};

export const isRegistrationExpired = (entry: RegistrationEntry, nowMs = Date.now()): boolean => {
  if (entry.status !== 'menunggu') return false;
  const exp = Date.parse(entry.expiresAt);
  if (!Number.isFinite(exp)) return false;
  return nowMs > exp;
};

export const validateRegistrationInput = (
  input: unknown
): { ok: true; data: ValidatedRegistrationInput } | { ok: false; error: string } => {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { ok: false, error: 'Format data formulir tidak valid.' };
  }

  const body = input as Record<string, unknown>;
  const nickname = typeof body.nickname === 'string' ? body.nickname.replace(/\s+/g, ' ').trim() : '';
  const rawId = typeof body.mlbbId === 'string' ? body.mlbbId.trim() : '';
  const rawServer = typeof body.mlbbServer === 'string' ? body.mlbbServer.trim() : '';
  const tier = typeof body.tier === 'string' ? body.tier.trim() : '';
  const rawRoles = Array.isArray(body.roles) ? body.roles : [];
  const roles = Array.from(
    new Set(rawRoles.filter((r): r is string => typeof r === 'string' && formRoles.includes(r)))
  );

  if (nickname.length < 2 || nickname.length > 40) {
    return { ok: false, error: 'Nickname Mobile Legends harus 2–40 karakter.' };
  }

  const idDigits = rawId.replace(/\D/g, '');
  const serverDigits = rawServer.replace(/\D/g, '');
  if (idDigits.length < 4 || idDigits.length > 15) {
    return {
      ok: false,
      error: 'ID Mobile Legends harus berupa 4–15 digit angka (contoh: 12345678).',
    };
  }
  if (serverDigits.length < 3 || serverDigits.length > 6) {
    return {
      ok: false,
      error: 'Server Mobile Legends harus berupa 3–6 digit angka (contoh: 1234).',
    };
  }

  const mlbbId = `${idDigits} (${serverDigits})`;

  if (roles.length === 0) {
    return { ok: false, error: 'Pilih setidaknya satu role utama Mobile Legends.' };
  }

  if (roles.includes('All Role / Flex') && roles.length > 1) {
    return { ok: false, error: 'Pilihan All Role / Flex tidak dapat digabung dengan role lain.' };
  }

  if (roles.length > 4) {
    return {
      ok: false,
      error: 'Maksimal pilih 4 role utama Mobile Legends, atau pilih All Role / Flex.',
    };
  }

  if (!formTiers.includes(tier)) {
    return { ok: false, error: 'Pilihan tier tidak valid.' };
  }

  return {
    ok: true,
    data: { nickname, mlbbId, roles, tier },
  };
};

const isRegistrationEntryShape = (val: unknown): val is RegistrationEntry => {
  if (!val || typeof val !== 'object' || Array.isArray(val)) return false;
  const obj = val as Record<string, unknown>;
  return (
    typeof obj.code === 'string' &&
    obj.code.length > 0 &&
    typeof obj.nickname === 'string' &&
    Array.isArray(obj.roles) &&
    typeof obj.tier === 'string' &&
    isValidRegistrationStatus(obj.status) &&
    typeof obj.createdAt === 'string' &&
    typeof obj.expiresAt === 'string'
  );
};

const sortNewestFirst = (items: RegistrationEntry[]): RegistrationEntry[] =>
  items.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));

async function readLocalRegistrationsMap(): Promise<Record<string, RegistrationEntry>> {
  try {
    const raw = await fs.readFile(LOCAL_FILE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const out: Record<string, RegistrationEntry> = {};
    for (const [code, entry] of Object.entries(parsed as Record<string, unknown>)) {
      if (isRegistrationEntryShape(entry)) {
        out[code] = entry;
      }
    }
    return out;
  } catch (err: unknown) {
    const code = (err as { code?: string })?.code;
    if (code === 'ENOENT') return {};
    throw err;
  }
}

async function writeLocalRegistrationsMap(map: Record<string, RegistrationEntry>): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_FILE_PATH), { recursive: true });
  const tmpPath = `${LOCAL_FILE_PATH}.${Date.now()}.tmp`;
  await fs.writeFile(tmpPath, JSON.stringify(map, null, 2), 'utf8');
  await fs.rename(tmpPath, LOCAL_FILE_PATH);
}

const selectCodesToPrune = (entries: RegistrationEntry[], overflow: number): string[] => {
  if (overflow <= 0) return [];
  // Prioritaskan hapus yang sudah kedaluwarsa/selesai paling lama sebelum pending aktif
  const priorityRank = (e: RegistrationEntry): number => {
    if (isRegistrationExpired(e)) return 0;
    if (e.status === 'ditolak') return 1;
    if (e.status === 'terverifikasi') return 2;
    return 3;
  };
  return [...entries]
    .sort((a, b) => {
      const diff = priorityRank(a) - priorityRank(b);
      if (diff !== 0) return diff;
      return Date.parse(a.createdAt) - Date.parse(b.createdAt);
    })
    .slice(0, overflow)
    .map((e) => e.code);
};

export async function getAllRegistrations(): Promise<{
  storage: StorageBackend;
  items: RegistrationEntry[];
}> {
  const storage = getRegistrationStorageBackend();

  if (storage === 'redis') {
    const raw = await redisCommand<string[] | Record<string, string> | null>([
      'HGETALL',
      REDIS_HASH_KEY,
    ]);
    const items: RegistrationEntry[] = [];
    if (Array.isArray(raw)) {
      for (let i = 0; i + 1 < raw.length; i += 2) {
        try {
          const parsed = JSON.parse(raw[i + 1]) as unknown;
          if (isRegistrationEntryShape(parsed)) items.push(parsed);
        } catch {
          // Lewati entri rusak
        }
      }
    } else if (raw && typeof raw === 'object') {
      for (const val of Object.values(raw)) {
        try {
          const parsed = typeof val === 'string' ? JSON.parse(val) : val;
          if (isRegistrationEntryShape(parsed)) items.push(parsed);
        } catch {
          // Lewati entri rusak
        }
      }
    }
    return { storage, items: sortNewestFirst(items) };
  }

  if (storage === 'local-file') {
    const map = await readLocalRegistrationsMap();
    return { storage, items: sortNewestFirst(Object.values(map)) };
  }

  return { storage, items: [] };
}

export async function getRegistrationByCode(
  rawCode: string
): Promise<{ storage: StorageBackend; entry: RegistrationEntry | null }> {
  const code = normalizeRegistrationCode(rawCode);
  const storage = getRegistrationStorageBackend();
  if (!code) return { storage, entry: null };

  if (storage === 'redis') {
    const raw = await redisCommand<string | null>(['HGET', REDIS_HASH_KEY, code]);
    if (!raw) return { storage, entry: null };
    try {
      const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
      return { storage, entry: isRegistrationEntryShape(parsed) ? parsed : null };
    } catch {
      return { storage, entry: null };
    }
  }

  if (storage === 'local-file') {
    const map = await readLocalRegistrationsMap();
    return { storage, entry: map[code] ?? null };
  }

  return { storage, entry: null };
}

export async function createRegistration(
  input: ValidatedRegistrationInput
): Promise<{ storage: StorageBackend; entry: RegistrationEntry; persisted: boolean }> {
  const storage = getRegistrationStorageBackend();
  const now = Date.now();
  const createdAt = new Date(now).toISOString();
  const expiresAt = new Date(now + REGISTRATION_TTL_MS).toISOString();

  let code = generateRandomCode();

  if (storage === 'redis') {
    for (let attempt = 0; attempt < 6; attempt++) {
      const exists = await redisCommand<number>(['HEXISTS', REDIS_HASH_KEY, code]);
      if (!exists) break;
      code = generateRandomCode();
    }

    const entry: RegistrationEntry = {
      code,
      nickname: input.nickname,
      mlbbId: input.mlbbId,
      roles: input.roles,
      tier: input.tier,
      status: 'menunggu',
      createdAt,
      expiresAt,
    };

    await redisCommand(['HSET', REDIS_HASH_KEY, entry.code, JSON.stringify(entry)]);

    // Pangkas entri lama bila melebihi batas retensi
    try {
      const { items } = await getAllRegistrations();
      if (items.length > MAX_REGISTRATION_ENTRIES) {
        const toDelete = selectCodesToPrune(items, items.length - MAX_REGISTRATION_ENTRIES);
        if (toDelete.length > 0) {
          await redisCommand(['HDEL', REDIS_HASH_KEY, ...toDelete]);
        }
      }
    } catch {
      // Abaikan error pruning agar pendaftaran tetap sukses
    }

    return { storage, entry, persisted: true };
  }

  if (storage === 'local-file') {
    const map = await readLocalRegistrationsMap();
    for (let attempt = 0; attempt < 6; attempt++) {
      if (!map[code]) break;
      code = generateRandomCode();
    }

    const entry: RegistrationEntry = {
      code,
      nickname: input.nickname,
      mlbbId: input.mlbbId,
      roles: input.roles,
      tier: input.tier,
      status: 'menunggu',
      createdAt,
      expiresAt,
    };

    map[entry.code] = entry;
    const all = Object.values(map);
    if (all.length > MAX_REGISTRATION_ENTRIES) {
      const toDelete = selectCodesToPrune(all, all.length - MAX_REGISTRATION_ENTRIES);
      for (const oldCode of toDelete) {
        delete map[oldCode];
      }
    }
    await writeLocalRegistrationsMap(map);
    return { storage, entry, persisted: true };
  }

  const entry: RegistrationEntry = {
    code,
    nickname: input.nickname,
    mlbbId: input.mlbbId,
    roles: input.roles,
    tier: input.tier,
    status: 'menunggu',
    createdAt,
    expiresAt,
  };
  return { storage, entry, persisted: false };
}

export interface RegistrationStatusMeta {
  verifiedBy?: string;
  discordUserId?: string;
  discordUsername?: string;
  assignedRoles?: string[];
  note?: string;
}

export async function updateRegistrationStatus(
  rawCode: string,
  status: RegistrationStatus,
  meta: RegistrationStatusMeta = {}
): Promise<{ storage: StorageBackend; entry: RegistrationEntry | null }> {
  const code = normalizeRegistrationCode(rawCode);
  const storage = getRegistrationStorageBackend();
  if (!code) return { storage, entry: null };

  const applyPatch = (existing: RegistrationEntry): RegistrationEntry => {
    const updated: RegistrationEntry = {
      ...existing,
      status,
    };
    if (status === 'terverifikasi') {
      updated.verifiedAt = new Date().toISOString();
      if (meta.verifiedBy) updated.verifiedBy = meta.verifiedBy;
      if (meta.discordUserId) updated.discordUserId = meta.discordUserId;
      if (meta.discordUsername) updated.discordUsername = meta.discordUsername;
      if (meta.assignedRoles) updated.assignedRoles = meta.assignedRoles;
      if (meta.note !== undefined) updated.note = meta.note;
    } else if (status === 'ditolak') {
      if (meta.verifiedBy) updated.verifiedBy = meta.verifiedBy;
      if (meta.note !== undefined) updated.note = meta.note;
    } else if (status === 'menunggu') {
      delete updated.verifiedAt;
      delete updated.verifiedBy;
      delete updated.discordUserId;
      delete updated.discordUsername;
      delete updated.assignedRoles;
      if (meta.note !== undefined) updated.note = meta.note;
    }
    return updated;
  };

  if (storage === 'redis') {
    const raw = await redisCommand<string | null>(['HGET', REDIS_HASH_KEY, code]);
    if (!raw) return { storage, entry: null };
    let existing: unknown;
    try {
      existing = typeof raw === 'string' ? JSON.parse(raw) : raw;
    } catch {
      return { storage, entry: null };
    }
    if (!isRegistrationEntryShape(existing)) return { storage, entry: null };
    const updated = applyPatch(existing);
    await redisCommand(['HSET', REDIS_HASH_KEY, code, JSON.stringify(updated)]);
    return { storage, entry: updated };
  }

  if (storage === 'local-file') {
    const map = await readLocalRegistrationsMap();
    const existing = map[code];
    if (!existing) return { storage, entry: null };
    const updated = applyPatch(existing);
    map[code] = updated;
    await writeLocalRegistrationsMap(map);
    return { storage, entry: updated };
  }

  return { storage, entry: null };
}

export async function deleteRegistration(
  rawCode: string
): Promise<{ storage: StorageBackend; deleted: boolean }> {
  const code = normalizeRegistrationCode(rawCode);
  const storage = getRegistrationStorageBackend();
  if (!code) return { storage, deleted: false };

  if (storage === 'redis') {
    const removed = await redisCommand<number>(['HDEL', REDIS_HASH_KEY, code]);
    return { storage, deleted: Number(removed) > 0 };
  }

  if (storage === 'local-file') {
    const map = await readLocalRegistrationsMap();
    if (!(code in map)) return { storage, deleted: false };
    delete map[code];
    await writeLocalRegistrationsMap(map);
    return { storage, deleted: true };
  }

  return { storage, deleted: false };
}

const normalizeUniqueCodes = (rawCodes: string[], maxCount = 200): string[] => {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of rawCodes) {
    const code = normalizeRegistrationCode(raw);
    if (!code || seen.has(code)) continue;
    seen.add(code);
    out.push(code);
    if (out.length >= maxCount) break;
  }
  return out;
};

const applyStatusPatch = (
  existing: RegistrationEntry,
  status: RegistrationStatus,
  meta: RegistrationStatusMeta = {}
): RegistrationEntry => {
  const updated: RegistrationEntry = {
    ...existing,
    status,
  };
  if (status === 'terverifikasi') {
    updated.verifiedAt = new Date().toISOString();
    if (meta.verifiedBy) updated.verifiedBy = meta.verifiedBy;
    if (meta.discordUserId) updated.discordUserId = meta.discordUserId;
    if (meta.discordUsername) updated.discordUsername = meta.discordUsername;
    if (meta.assignedRoles) updated.assignedRoles = meta.assignedRoles;
    if (meta.note !== undefined) updated.note = meta.note;
  } else if (status === 'ditolak') {
    if (meta.verifiedBy) updated.verifiedBy = meta.verifiedBy;
    if (meta.note !== undefined) updated.note = meta.note;
  } else if (status === 'menunggu') {
    delete updated.verifiedAt;
    delete updated.verifiedBy;
    delete updated.discordUserId;
    delete updated.discordUsername;
    delete updated.assignedRoles;
    if (meta.note !== undefined) updated.note = meta.note;
  }
  return updated;
};

export async function bulkUpdateRegistrationStatus(
  rawCodes: string[],
  status: RegistrationStatus,
  meta: RegistrationStatusMeta = {}
): Promise<{ storage: StorageBackend; updated: RegistrationEntry[]; count: number }> {
  const codes = normalizeUniqueCodes(rawCodes);
  const storage = getRegistrationStorageBackend();
  if (codes.length === 0) return { storage, updated: [], count: 0 };

  if (storage === 'redis') {
    const rawValues = await redisCommand<(string | null)[]>(['HMGET', REDIS_HASH_KEY, ...codes]);
    const updated: RegistrationEntry[] = [];
    const hsetArgs: (string | number)[] = ['HSET', REDIS_HASH_KEY];
    if (Array.isArray(rawValues)) {
      for (let i = 0; i < codes.length; i++) {
        const raw = rawValues[i];
        if (!raw) continue;
        try {
          const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
          if (!isRegistrationEntryShape(parsed)) continue;
          const patched = applyStatusPatch(parsed, status, meta);
          updated.push(patched);
          hsetArgs.push(codes[i], JSON.stringify(patched));
        } catch {
          // Lewati entri rusak
        }
      }
    }
    if (updated.length > 0) {
      await redisCommand(hsetArgs);
    }
    return { storage, updated, count: updated.length };
  }

  if (storage === 'local-file') {
    const map = await readLocalRegistrationsMap();
    const updated: RegistrationEntry[] = [];
    for (const code of codes) {
      const existing = map[code];
      if (!existing) continue;
      const patched = applyStatusPatch(existing, status, meta);
      map[code] = patched;
      updated.push(patched);
    }
    if (updated.length > 0) {
      await writeLocalRegistrationsMap(map);
    }
    return { storage, updated, count: updated.length };
  }

  return { storage, updated: [], count: 0 };
}

export async function bulkDeleteRegistrations(
  rawCodes: string[]
): Promise<{ storage: StorageBackend; deletedCodes: string[]; count: number }> {
  const codes = normalizeUniqueCodes(rawCodes);
  const storage = getRegistrationStorageBackend();
  if (codes.length === 0) return { storage, deletedCodes: [], count: 0 };

  if (storage === 'redis') {
    const rawValues = await redisCommand<(string | null)[]>(['HMGET', REDIS_HASH_KEY, ...codes]);
    const existingCodes = codes.filter((_, idx) => Boolean(Array.isArray(rawValues) && rawValues[idx]));
    if (existingCodes.length > 0) {
      await redisCommand(['HDEL', REDIS_HASH_KEY, ...existingCodes]);
    }
    return { storage, deletedCodes: existingCodes, count: existingCodes.length };
  }

  if (storage === 'local-file') {
    const map = await readLocalRegistrationsMap();
    const deletedCodes: string[] = [];
    for (const code of codes) {
      if (code in map) {
        delete map[code];
        deletedCodes.push(code);
      }
    }
    if (deletedCodes.length > 0) {
      await writeLocalRegistrationsMap(map);
    }
    return { storage, deletedCodes, count: deletedCodes.length };
  }

  return { storage, deletedCodes: [], count: 0 };
}

export const computeRegistrationCounts = (items: RegistrationEntry[]) => {
  let menunggu = 0;
  let terverifikasi = 0;
  let ditolak = 0;
  let kedaluwarsa = 0;
  const now = Date.now();
  for (const item of items) {
    if (item.status === 'terverifikasi') terverifikasi += 1;
    else if (item.status === 'ditolak') ditolak += 1;
    else if (isRegistrationExpired(item, now)) kedaluwarsa += 1;
    else menunggu += 1;
  }
  return { total: items.length, menunggu, terverifikasi, ditolak, kedaluwarsa };
};
