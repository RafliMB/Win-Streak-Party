import type { APIRoute } from 'astro';
import { isAdminRequestAuthenticated } from '../../../lib/admin-auth';
import {
  computeRegistrationCounts,
  deleteRegistration,
  getAllRegistrations,
  isValidRegistrationStatus,
  normalizeRegistrationCode,
  updateRegistrationStatus,
} from '../../../lib/registration-store';

export const prerender = false;

const jsonResponse = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });

const unauthorized = () =>
  jsonResponse({ ok: false, error: 'Sesi admin tidak valid atau sudah berakhir.' }, 401);

export const GET: APIRoute = async ({ request }) => {
  if (!isAdminRequestAuthenticated(request)) return unauthorized();

  try {
    const { storage, items } = await getAllRegistrations();
    return jsonResponse({
      ok: true,
      storage,
      items,
      counts: computeRegistrationCounts(items),
    });
  } catch (err) {
    return jsonResponse(
      {
        ok: false,
        error: err instanceof Error ? err.message : 'Gagal memuat daftar pendaftar.',
      },
      500
    );
  }
};

export const PATCH: APIRoute = async ({ request }) => {
  if (!isAdminRequestAuthenticated(request)) return unauthorized();

  let body: { code?: unknown; status?: unknown; note?: unknown };
  try {
    body = (await request.json()) as { code?: unknown; status?: unknown; note?: unknown };
  } catch {
    return jsonResponse({ ok: false, error: 'Format permintaan tidak valid.' }, 400);
  }

  const code = normalizeRegistrationCode(body.code);
  if (!code) {
    return jsonResponse({ ok: false, error: 'Kode verifikasi wajib disertakan.' }, 400);
  }
  if (!isValidRegistrationStatus(body.status)) {
    return jsonResponse({ ok: false, error: 'Status verifikasi tidak valid.' }, 400);
  }

  const note = typeof body.note === 'string' ? body.note.trim().slice(0, 180) : undefined;

  try {
    const { storage, entry } = await updateRegistrationStatus(code, body.status, {
      verifiedBy: 'Admin Studio',
      ...(note !== undefined ? { note } : {}),
    });
    if (!entry) {
      return jsonResponse({ ok: false, error: 'Kode pendaftaran tidak ditemukan.' }, 404);
    }
    return jsonResponse({ ok: true, storage, entry });
  } catch (err) {
    return jsonResponse(
      {
        ok: false,
        error: err instanceof Error ? err.message : 'Gagal memperbarui status pendaftaran.',
      },
      500
    );
  }
};

export const DELETE: APIRoute = async ({ request, url }) => {
  if (!isAdminRequestAuthenticated(request)) return unauthorized();

  let rawCode = url.searchParams.get('code')?.trim() || '';
  if (!rawCode) {
    try {
      const body = (await request.json()) as { code?: unknown };
      if (typeof body.code === 'string') rawCode = body.code.trim();
    } catch {
      // Abaikan jika body kosong
    }
  }

  const code = normalizeRegistrationCode(rawCode);
  if (!code) {
    return jsonResponse({ ok: false, error: 'Kode verifikasi wajib disertakan.' }, 400);
  }

  try {
    const { storage, deleted } = await deleteRegistration(code);
    if (!deleted) {
      return jsonResponse({ ok: false, error: 'Kode pendaftaran tidak ditemukan.' }, 404);
    }
    return jsonResponse({ ok: true, storage, code });
  } catch (err) {
    return jsonResponse(
      {
        ok: false,
        error: err instanceof Error ? err.message : 'Gagal menghapus data pendaftaran.',
      },
      500
    );
  }
};
