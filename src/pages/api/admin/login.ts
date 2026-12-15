import type { APIRoute } from 'astro';
import {
  buildSessionCookieHeader,
  clearFailedLogins,
  createAdminSessionToken,
  getClientIp,
  isLoginRateLimited,
  recordFailedLogin,
  verifyAdminPassword,
} from '../../../lib/admin-auth';
import { getStorageBackend } from '../../../lib/hero-overrides';

export const prerender = false;

const json = (body: Record<string, unknown>, status = 200, extraHeaders?: Record<string, string>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...(extraHeaders ?? {}),
    },
  });

export const POST: APIRoute = async ({ request }) => {
  const ip = getClientIp(request);
  if (isLoginRateLimited(ip)) {
    return json(
      {
        ok: false,
        code: 'RATE_LIMITED',
        error: 'Terlalu banyak percobaan login gagal. Coba lagi dalam 15 menit.',
      },
      429
    );
  }

  let body: { password?: unknown };
  try {
    body = (await request.json()) as { password?: unknown };
  } catch {
    return json({ ok: false, error: 'Format request tidak valid.' }, 400);
  }

  const password = typeof body.password === 'string' ? body.password.trim() : '';
  if (!password) {
    return json({ ok: false, error: 'Masukkan password admin terlebih dahulu.' }, 400);
  }

  const check = verifyAdminPassword(password);
  if (check.unconfigured) {
    return json(
      {
        ok: false,
        code: 'ADMIN_NOT_CONFIGURED',
        error: 'ADMIN_PASSWORD belum diatur di Environment Variables Vercel.',
      },
      503
    );
  }

  if (!check.ok) {
    recordFailedLogin(ip);
    return json({ ok: false, error: 'Password admin salah. Periksa kembali.' }, 401);
  }

  const token = createAdminSessionToken();
  if (!token) {
    return json({ ok: false, error: 'Gagal membuat sesi login admin.' }, 500);
  }

  clearFailedLogins(ip);
  return json(
    {
      ok: true,
      authenticated: true,
      storage: getStorageBackend(),
    },
    200,
    {
      'Set-Cookie': buildSessionCookieHeader(token, request),
    }
  );
};
