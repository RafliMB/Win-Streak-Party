import type { APIRoute } from 'astro';
import { isAdminRequestAuthenticated } from '../../../lib/admin-auth';
import {
  bulkDeleteRegistrations,
  bulkUpdateRegistrationStatus,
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

  let body: { code?: unknown; codes?: unknown; status?: unknown; note?: unknown };
  try {
    body = (await request.json()) as {
      code?: unknown;
      codes?: unknown;
      status?: unknown;
      note?: unknown;
    };
  } catch {
    return jsonResponse({ ok: false, error: 'Format permintaan tidak valid.' }, 400);
  }

  if (!isValidRegistrationStatus(body.status)) {
    return jsonResponse({ ok: false, error: 'Status verifikasi tidak valid.' }, 400);
  }

  const note = typeof body.note === 'string' ? body.note.trim().slice(0, 180) : undefined;

  // Mode bulk status update
  if (Array.isArray(body.codes)) {
    const rawCodes = body.codes.filter((c): c is string => typeof c === 'string');
    if (rawCodes.length === 0) {
      return jsonResponse({ ok: false, error: 'Pilih minimal satu pendaftar terlebih dahulu.' }, 400);
    }
    try {
      const { storage, updated, count } = await bulkUpdateRegistrationStatus(
        rawCodes,
        body.status,
        {
          verifiedBy: 'Admin Studio (Bulk)',
          ...(note !== undefined ? { note } : {}),
        }
      );
      if (count === 0) {
        return jsonResponse({ ok: false, error: 'Tidak ada kode pendaftaran yang ditemukan.' }, 404);
      }
      return jsonResponse({ ok: true, storage, entries: updated, count });
    } catch (err) {
      return jsonResponse(
        {
          ok: false,
          error:
            err instanceof Error
              ? err.message
              : 'Gagal memperbarui status pendaftaran secara massal.',
        },
        500
      );
    }
  }

  const code = normalizeRegistrationCode(body.code);
  if (!code) {
    return jsonResponse({ ok: false, error: 'Kode verifikasi wajib disertakan.' }, 400);
  }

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
  let rawCodes: string[] | null = null;
  if (!rawCode) {
    try {
      const body = (await request.json()) as { code?: unknown; codes?: unknown };
      if (Array.isArray(body.codes)) {
        rawCodes = body.codes.filter((c): c is string => typeof c === 'string');
      } else if (typeof body.code === 'string') {
        rawCode = body.code.trim();
      }
    } catch {
      // Abaikan jika body kosong
    }
  }

  // Mode bulk delete
  if (rawCodes !== null) {
    if (rawCodes.length === 0) {
      return jsonResponse({ ok: false, error: 'Pilih minimal satu pendaftar untuk dihapus.' }, 400);
    }
    try {
      const { storage, deletedCodes, count } = await bulkDeleteRegistrations(rawCodes);
      if (count === 0) {
        return jsonResponse({ ok: false, error: 'Tidak ada kode pendaftaran yang ditemukan.' }, 404);
      }
      return jsonResponse({ ok: true, storage, deletedCodes, count });
    } catch (err) {
      return jsonResponse(
        {
          ok: false,
          error:
            err instanceof Error
              ? err.message
              : 'Gagal menghapus data pendaftaran secara massal.',
        },
        500
      );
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
