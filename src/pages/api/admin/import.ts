import type { APIRoute } from 'astro';
import { isAdminRequestAuthenticated } from '../../../lib/admin-auth';
import {
  sanitizeHeroOverride,
  saveBulkHeroOverrides,
  type HeroOverridesMap,
} from '../../../lib/hero-overrides';

export const prerender = false;

const json = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });

export const POST: APIRoute = async ({ request }) => {
  if (!isAdminRequestAuthenticated(request)) {
    return json({ ok: false, error: 'Sesi admin belum aktif.' }, 401);
  }

  let body: { overrides?: unknown };
  try {
    body = (await request.json()) as { overrides?: unknown };
  } catch {
    return json({ ok: false, error: 'Format file JSON tidak valid.' }, 400);
  }

  const rawMap = (body.overrides ?? body) as unknown;
  if (!rawMap || typeof rawMap !== 'object' || Array.isArray(rawMap)) {
    return json({ ok: false, error: 'Struktur JSON harus berupa objek mapping slug hero.' }, 400);
  }

  const cleanEntries: HeroOverridesMap = {};
  const skipped: string[] = [];

  for (const [slug, val] of Object.entries(rawMap as Record<string, unknown>)) {
    const res = sanitizeHeroOverride(slug.trim().toLowerCase(), val);
    if (res.ok) {
      cleanEntries[slug.trim().toLowerCase()] = res.record;
    } else {
      skipped.push(slug);
    }
  }

  if (Object.keys(cleanEntries).length === 0) {
    return json({ ok: false, error: 'Tidak ada data hero valid ditemukan di file JSON.' }, 400);
  }

  try {
    const { storage, savedCount } = await saveBulkHeroOverrides(cleanEntries);
    return json({
      ok: true,
      storage,
      savedCount,
      skippedCount: skipped.length,
      overrides: cleanEntries,
    });
  } catch (err) {
    return json(
      { ok: false, error: err instanceof Error ? err.message : 'Gagal mengimpor data.' },
      503
    );
  }
};
