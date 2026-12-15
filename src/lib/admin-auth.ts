import crypto from 'node:crypto';

export const ADMIN_COOKIE_NAME = 'wsp_admin_session';
const SESSION_MAX_AGE_SEC = 7 * 24 * 60 * 60; // 7 hari
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const LOGIN_MAX_FAILS = 8;

const failedLoginHits = new Map<string, number[]>();

const readEnv = (key: string): string => {
  const fromProcess = typeof process !== 'undefined' ? process.env[key] : undefined;
  const fromMeta = (import.meta.env as Record<string, string | undefined>)[key];
  return (fromProcess || fromMeta || '').trim();
};

export const isVercelRuntime = (): boolean =>
  readEnv('VERCEL') === '1' || Boolean(readEnv('VERCEL_ENV'));

export const getConfiguredAdminPassword = (): {
  password: string | null;
  isLocalFallback: boolean;
} => {
  const configured = readEnv('ADMIN_PASSWORD');
  if (configured.length >= 4) {
    return { password: configured, isLocalFallback: false };
  }
  // Di lokal (non-Vercel), sediakan password default agar bisa langsung dicoba tanpa ribet
  if (!isVercelRuntime()) {
    return { password: 'wsp-admin-local', isLocalFallback: true };
  }
  return { password: null, isLocalFallback: false };
};

const getSigningSecret = (): string | null => {
  const explicit = readEnv('ADMIN_SESSION_SECRET');
  if (explicit.length >= 16) return explicit;
  const { password } = getConfiguredAdminPassword();
  if (!password) return null;
  return crypto.createHash('sha256').update(`wsp-admin-session-v1:${password}`).digest('hex');
};

export const verifyAdminPassword = (input: string): { ok: boolean; unconfigured?: boolean } => {
  const { password } = getConfiguredAdminPassword();
  if (!password) {
    return { ok: false, unconfigured: true };
  }
  const hashA = crypto.createHash('sha256').update(input).digest();
  const hashB = crypto.createHash('sha256').update(password).digest();
  return { ok: crypto.timingSafeEqual(hashA, hashB) };
};

export const isLoginRateLimited = (ip: string): boolean => {
  if (!ip || ip === 'unknown') return false;
  const now = Date.now();
  const recent = (failedLoginHits.get(ip) ?? []).filter((ts) => now - ts < LOGIN_WINDOW_MS);
  failedLoginHits.set(ip, recent);
  return recent.length >= LOGIN_MAX_FAILS;
};

export const recordFailedLogin = (ip: string): void => {
  if (!ip || ip === 'unknown') return;
  const now = Date.now();
  const recent = (failedLoginHits.get(ip) ?? []).filter((ts) => now - ts < LOGIN_WINDOW_MS);
  recent.push(now);
  failedLoginHits.set(ip, recent);
};

export const clearFailedLogins = (ip: string): void => {
  if (!ip || ip === 'unknown') return;
  failedLoginHits.delete(ip);
};

export const createAdminSessionToken = (): string | null => {
  const secret = getSigningSecret();
  if (!secret) return null;
  const nowSec = Math.floor(Date.now() / 1000);
  const payload = Buffer.from(
    JSON.stringify({
      v: 1,
      iat: nowSec,
      exp: nowSec + SESSION_MAX_AGE_SEC,
      n: crypto.randomBytes(8).toString('hex'),
    })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${sig}`;
};

export const parseCookieHeader = (header: string | null): Record<string, string> => {
  const out: Record<string, string> = {};
  if (!header) return out;
  for (const part of header.split(';')) {
    const eq = part.indexOf('=');
    if (eq === -1) continue;
    const key = part.slice(0, eq).trim();
    const val = part.slice(eq + 1).trim();
    if (key) out[key] = decodeURIComponent(val);
  }
  return out;
};

export const verifyAdminSessionToken = (token: string | undefined | null): boolean => {
  if (!token) return false;
  const secret = getSigningSecret();
  if (!secret) return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  if (!payload || !sig) return false;

  const expectedSig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return false;
  }

  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      exp?: number;
    };
    if (typeof parsed.exp !== 'number') return false;
    return Math.floor(Date.now() / 1000) < parsed.exp;
  } catch {
    return false;
  }
};

export const isAdminRequestAuthenticated = (request: Request): boolean => {
  const cookies = parseCookieHeader(request.headers.get('cookie'));
  return verifyAdminSessionToken(cookies[ADMIN_COOKIE_NAME]);
};

export const buildSessionCookieHeader = (token: string, request: Request): string => {
  const url = new URL(request.url);
  const secure = url.protocol === 'https:' || isVercelRuntime();
  const attrs = [
    `${ADMIN_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'HttpOnly',
    'Path=/',
    'SameSite=Lax',
    `Max-Age=${SESSION_MAX_AGE_SEC}`,
  ];
  if (secure) attrs.push('Secure');
  return attrs.join('; ');
};

export const buildClearSessionCookieHeader = (request: Request): string => {
  const url = new URL(request.url);
  const secure = url.protocol === 'https:' || isVercelRuntime();
  const attrs = [
    `${ADMIN_COOKIE_NAME}=`,
    'HttpOnly',
    'Path=/',
    'SameSite=Lax',
    'Max-Age=0',
  ];
  if (secure) attrs.push('Secure');
  return attrs.join('; ');
};

export const getClientIp = (request: Request): string => {
  const forwarded = request.headers.get('x-forwarded-for') || '';
  return forwarded.split(',')[0]?.trim() || 'unknown';
};
