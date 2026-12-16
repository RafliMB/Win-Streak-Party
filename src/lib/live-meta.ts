import fs from 'node:fs/promises';
import path from 'node:path';
import { mlbbHeroes } from '../data/heroes';
import { isVercelRuntime } from './admin-auth';

export type LiveMetaRank = 'glory' | 'mythic' | 'all';

export interface LiveMatchupDelta {
  slug: string;
  /** Selisih win rate dalam poin persentase (mis. 3.45 = +3.45% WR). */
  delta: number;
}

export interface LiveHeroMetaEntry {
  slug: string;
  winRate: number; // 0..100
  pickRate: number; // 0..100
  banRate: number; // 0..100
  /** Hero yang unggul dilawan oleh hero ini (+increase_win_rate di ladder). */
  beats: LiveMatchupDelta[];
  /** Hero lawan yang unggul terhadap hero ini (hasil inversi dari 133 hero). */
  beatenBy: LiveMatchupDelta[];
}

export interface LiveMetaSnapshot {
  version: 1;
  rank: LiveMetaRank;
  days: 7;
  fetchedAt: string;
  source: 'rone-arena-api';
  upstreamHost: 'primary' | 'mirror';
  heroCount: number;
  heroes: Record<string, LiveHeroMetaEntry>;
}

export type LiveMetaCacheStatus = 'hit' | 'refreshed' | 'stale' | 'unavailable';

export interface LiveMetaResult {
  snapshot: LiveMetaSnapshot | null;
  cacheStatus: LiveMetaCacheStatus;
  storage: 'redis' | 'local-file' | 'memory';
  warning?: string;
}

const FRESH_TTL_MS = 12 * 60 * 60 * 1000; // 12 jam
const UPSTREAM_TIMEOUT_MS = 8500;
const USER_AGENT = 'WinStreakParty/1.0 (+https://winstreakparty.my.id)';
const UPSTREAM_HOSTS: readonly { key: 'primary' | 'mirror'; baseUrl: string }[] = [
  { key: 'primary', baseUrl: 'https://arena.fastapicloud.dev/api' },
  { key: 'mirror', baseUrl: 'https://arena.rone.dev/api' },
];

const HERO_ID_TO_SLUG = new Map<number, string>(mlbbHeroes.map((h) => [h.id, h.slug]));

const memoryCache = new Map<LiveMetaRank, LiveMetaSnapshot>();
const inFlight = new Map<LiveMetaRank, Promise<LiveMetaResult>>();

export const normalizeLiveMetaRank = (input: string | null | undefined): LiveMetaRank => {
  const v = (input || '').trim().toLowerCase();
  if (v === 'mythic') return 'mythic';
  if (v === 'all') return 'all';
  return 'glory';
};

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

const getCacheStorageKind = (): 'redis' | 'local-file' | 'memory' => {
  if (getRedisConfig()) return 'redis';
  if (!isVercelRuntime()) return 'local-file';
  return 'memory';
};

const redisKeyFor = (rank: LiveMetaRank) => `wsp:live-meta:v1:${rank}`;
const localFileFor = (rank: LiveMetaRank) =>
  path.resolve(process.cwd(), `data/live-meta-${rank}.json`);

async function redisCommand<T = unknown>(args: (string | number)[]): Promise<T> {
  const cfg = getRedisConfig();
  if (!cfg) throw new Error('Redis belum dikonfigurasi.');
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
    throw new Error(`Redis REST ${res.status}: ${body.slice(0, 120)}`);
  }
  const data = (await res.json()) as { result?: T; error?: string };
  if (data.error) throw new Error(`Redis error: ${data.error}`);
  return data.result as T;
}

const isValidSnapshot = (val: unknown): val is LiveMetaSnapshot => {
  if (!val || typeof val !== 'object') return false;
  const s = val as Partial<LiveMetaSnapshot>;
  return (
    s.version === 1 &&
    typeof s.fetchedAt === 'string' &&
    Boolean(s.heroes) &&
    typeof s.heroes === 'object' &&
    Object.keys(s.heroes!).length > 50
  );
};

async function readCachedSnapshot(rank: LiveMetaRank): Promise<LiveMetaSnapshot | null> {
  const mem = memoryCache.get(rank);
  if (mem && Date.now() - Date.parse(mem.fetchedAt) < FRESH_TTL_MS) {
    return mem;
  }

  const storage = getCacheStorageKind();
  if (storage === 'redis') {
    try {
      const raw = await redisCommand<string | null>(['GET', redisKeyFor(rank)]);
      if (raw) {
        const parsed = JSON.parse(raw) as unknown;
        if (isValidSnapshot(parsed)) {
          memoryCache.set(rank, parsed);
          return parsed;
        }
      }
    } catch {
      // Lanjut ke memoryCache jika ada
    }
  } else if (storage === 'local-file') {
    try {
      const raw = await fs.readFile(localFileFor(rank), 'utf8');
      const parsed = JSON.parse(raw) as unknown;
      if (isValidSnapshot(parsed)) {
        memoryCache.set(rank, parsed);
        return parsed;
      }
    } catch {
      // File belum ada
    }
  }

  return mem ?? null;
}

async function writeCachedSnapshot(rank: LiveMetaRank, snapshot: LiveMetaSnapshot): Promise<void> {
  memoryCache.set(rank, snapshot);
  const storage = getCacheStorageKind();

  if (storage === 'redis') {
    try {
      await redisCommand(['SET', redisKeyFor(rank), JSON.stringify(snapshot)]);
    } catch {
      // Cache tulis gagal tidak menghentikan response
    }
  } else if (storage === 'local-file') {
    try {
      const filePath = localFileFor(rank);
      await fs.mkdir(path.dirname(filePath), { recursive: true });
      const tmp = `${filePath}.${Date.now()}.tmp`;
      await fs.writeFile(tmp, JSON.stringify(snapshot), 'utf8');
      await fs.rename(tmp, filePath);
    } catch {
      // Abaikan jika filesystem read-only
    }
  }
}

const round2 = (n: number): number => Math.round(n * 100) / 100;

interface UpstreamRankPayload {
  code?: number;
  message?: string;
  data?: {
    records?: Array<{
      data?: {
        main_heroid?: number;
        main_hero_win_rate?: number;
        main_hero_appearance_rate?: number;
        main_hero_ban_rate?: number;
        sub_hero?: Array<{
          heroid?: number;
          increase_win_rate?: number;
        }>;
      };
    }>;
  };
}

async function fetchFromHost(
  baseUrl: string,
  rank: LiveMetaRank
): Promise<UpstreamRankPayload> {
  const url = `${baseUrl}/heroes/rank?days=7&rank=${rank}&sort_field=ban_rate&sort_order=desc&size=200&index=1`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);

  try {
    const res = await fetch(url, {
      method: 'GET',
      headers: {
        'User-Agent': USER_AGENT,
        Accept: 'application/json',
      },
      signal: controller.signal,
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const json = (await res.json()) as UpstreamRankPayload;
    if (json.code !== 0 || !Array.isArray(json.data?.records) || json.data.records.length < 50) {
      throw new Error(`Payload tidak lengkap (code=${json.code ?? 'unknown'})`);
    }
    return json;
  } finally {
    clearTimeout(timer);
  }
}

function buildSnapshotFromPayload(
  payload: UpstreamRankPayload,
  rank: LiveMetaRank,
  upstreamHost: 'primary' | 'mirror'
): LiveMetaSnapshot {
  const records = payload.data?.records ?? [];
  const heroes: Record<string, LiveHeroMetaEntry> = {};
  const reverseCounters = new Map<string, LiveMatchupDelta[]>();

  for (const row of records) {
    const d = row?.data;
    if (!d || typeof d.main_heroid !== 'number') continue;
    const slug = HERO_ID_TO_SLUG.get(d.main_heroid);
    if (!slug) continue;

    const winRate = round2((Number(d.main_hero_win_rate) || 0) * 100);
    const pickRate = round2((Number(d.main_hero_appearance_rate) || 0) * 100);
    const banRate = round2((Number(d.main_hero_ban_rate) || 0) * 100);

    const beats: LiveMatchupDelta[] = [];
    if (Array.isArray(d.sub_hero)) {
      for (const sub of d.sub_hero) {
        if (typeof sub?.heroid !== 'number') continue;
        const targetSlug = HERO_ID_TO_SLUG.get(sub.heroid);
        if (!targetSlug || targetSlug === slug) continue;
        const delta = round2((Number(sub.increase_win_rate) || 0) * 100);
        if (delta <= 0) continue;
        beats.push({ slug: targetSlug, delta });

        const list = reverseCounters.get(targetSlug) ?? [];
        list.push({ slug, delta });
        reverseCounters.set(targetSlug, list);
      }
    }

    beats.sort((a, b) => b.delta - a.delta);

    heroes[slug] = {
      slug,
      winRate,
      pickRate,
      banRate,
      beats: beats.slice(0, 6),
      beatenBy: [],
    };
  }

  for (const [targetSlug, list] of reverseCounters.entries()) {
    const entry = heroes[targetSlug];
    if (!entry) continue;
    const dedup = new Map<string, number>();
    for (const item of list) {
      const prev = dedup.get(item.slug) ?? 0;
      if (item.delta > prev) dedup.set(item.slug, item.delta);
    }
    entry.beatenBy = Array.from(dedup.entries())
      .map(([slug, delta]) => ({ slug, delta }))
      .sort((a, b) => b.delta - a.delta)
      .slice(0, 6);
  }

  return {
    version: 1,
    rank,
    days: 7,
    fetchedAt: new Date().toISOString(),
    source: 'rone-arena-api',
    upstreamHost,
    heroCount: Object.keys(heroes).length,
    heroes,
  };
}

async function fetchLiveMetaUpstream(rank: LiveMetaRank): Promise<LiveMetaSnapshot> {
  const errors: string[] = [];
  for (const host of UPSTREAM_HOSTS) {
    try {
      const payload = await fetchFromHost(host.baseUrl, rank);
      return buildSnapshotFromPayload(payload, rank, host.key);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      errors.push(`${host.key}: ${msg}`);
    }
  }
  throw new Error(`Semua host Rone Arena API gagal (${errors.join(' | ')})`);
}

export async function getLiveMetaSnapshot(
  rank: LiveMetaRank = 'glory',
  options?: { forceRefresh?: boolean }
): Promise<LiveMetaResult> {
  const storage = getCacheStorageKind();
  const forceRefresh = Boolean(options?.forceRefresh);
  const cached = await readCachedSnapshot(rank);

  if (!forceRefresh && cached) {
    const ageMs = Date.now() - Date.parse(cached.fetchedAt);
    if (Number.isFinite(ageMs) && ageMs >= 0 && ageMs < FRESH_TTL_MS) {
      return { snapshot: cached, cacheStatus: 'hit', storage };
    }
  }

  const existingJob = !forceRefresh ? inFlight.get(rank) : undefined;
  if (existingJob) return existingJob;

  const job: Promise<LiveMetaResult> = (async () => {
    try {
      const fresh = await fetchLiveMetaUpstream(rank);
      await writeCachedSnapshot(rank, fresh);
      return { snapshot: fresh, cacheStatus: 'refreshed' as const, storage };
    } catch (err) {
      const warning = err instanceof Error ? err.message : 'Gagal menghubungi Rone Arena API.';
      if (cached) {
        return { snapshot: cached, cacheStatus: 'stale' as const, storage, warning };
      }
      return { snapshot: null, cacheStatus: 'unavailable' as const, storage, warning };
    } finally {
      inFlight.delete(rank);
    }
  })();

  if (!forceRefresh) inFlight.set(rank, job);
  return job;
}
