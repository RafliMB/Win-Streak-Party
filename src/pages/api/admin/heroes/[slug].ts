import type { APIRoute } from 'astro';
import { isAdminRequestAuthenticated } from '../../../../lib/admin-auth';
import {
  deleteHeroOverride,
  getHeroOverride,
  sanitizeHeroOverride,
  saveHeroOverride,
} from '../../../../lib/hero-overrides';

export const prerender = false;

const json = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });

export const GET: APIRoute = async ({ params, request }) => {
  if (!isAdminRequestAuthenticated(request)) {
    return json({ ok: false, error: 'Sesi admin belum aktif. Silakan login terlebih dahulu.' }, 401);
  }
  const slug = (params.slug || '').trim().toLowerCase();
  try {
    const { storage, override } = await getHeroOverride(slug);
    return json({ ok: true, slug, storage, override });
  } catch (err) {
    return json({ ok: false, error: err instanceof Error ? err.message : 'Gagal memuat data.' }, 500);
  }
};

export const PUT: APIRoute = async ({ params, request }) => {
  if (!isAdminRequestAuthenticated(request)) {
    return json({ ok: false, error: 'Sesi admin belum aktif. Silakan login kembali.' }, 401);
  }

  const slug = (params.slug || '').trim().toLowerCase();
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: 'Format JSON tidak valid.' }, 400);
  }

  const sanitized = sanitizeHeroOverride(slug, body);
  if (!sanitized.ok) {
    return json({ ok: false, error: sanitized.error }, 400);
  }

  try {
    const { storage } = await saveHeroOverride(slug, sanitized.record);
    return json({
      ok: true,
      slug,
      storage,
      override: sanitized.record,
    });
  } catch (err) {
    return json(
      { ok: false, error: err instanceof Error ? err.message : 'Gagal menyimpan perubahan hero.' },
      503
    );
  }
};

export const DELETE: APIRoute = async ({ params, request }) => {
  if (!isAdminRequestAuthenticated(request)) {
    return json({ ok: false, error: 'Sesi admin belum aktif. Silakan login kembali.' }, 401);
  }

  const slug = (params.slug || '').trim().toLowerCase();
  try {
    const { storage } = await deleteHeroOverride(slug);
    return json({ ok: true, slug, storage, reset: true });
  } catch (err) {
    return json(
      { ok: false, error: err instanceof Error ? err.message : 'Gagal mereset data hero.' },
      503
    );
  }
};
