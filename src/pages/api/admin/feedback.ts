import type { APIRoute } from 'astro';
import { isAdminRequestAuthenticated } from '../../../lib/admin-auth';
import {
  computeFeedbackCounts,
  deleteFeedback,
  getAllFeedback,
  isValidFeedbackStatus,
  updateFeedbackStatus,
} from '../../../lib/feedback-store';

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
    const { storage, items } = await getAllFeedback();
    return jsonResponse({
      ok: true,
      storage,
      items,
      counts: computeFeedbackCounts(items),
    });
  } catch (err) {
    return jsonResponse(
      {
        ok: false,
        error: err instanceof Error ? err.message : 'Gagal memuat daftar feedback.',
      },
      500
    );
  }
};

export const PATCH: APIRoute = async ({ request }) => {
  if (!isAdminRequestAuthenticated(request)) return unauthorized();

  let body: { id?: unknown; status?: unknown };
  try {
    body = (await request.json()) as { id?: unknown; status?: unknown };
  } catch {
    return jsonResponse({ ok: false, error: 'Format permintaan tidak valid.' }, 400);
  }

  const id = typeof body.id === 'string' ? body.id.trim() : '';
  if (!id) {
    return jsonResponse({ ok: false, error: 'ID feedback wajib disertakan.' }, 400);
  }
  if (!isValidFeedbackStatus(body.status)) {
    return jsonResponse({ ok: false, error: 'Status feedback tidak valid.' }, 400);
  }

  try {
    const { storage, entry } = await updateFeedbackStatus(id, body.status);
    if (!entry) {
      return jsonResponse({ ok: false, error: 'Feedback tidak ditemukan.' }, 404);
    }
    return jsonResponse({ ok: true, storage, entry });
  } catch (err) {
    return jsonResponse(
      {
        ok: false,
        error: err instanceof Error ? err.message : 'Gagal memperbarui status feedback.',
      },
      500
    );
  }
};

export const DELETE: APIRoute = async ({ request, url }) => {
  if (!isAdminRequestAuthenticated(request)) return unauthorized();

  let id = url.searchParams.get('id')?.trim() || '';
  if (!id) {
    try {
      const body = (await request.json()) as { id?: unknown };
      if (typeof body.id === 'string') id = body.id.trim();
    } catch {
      // Abaikan jika body kosong
    }
  }

  if (!id) {
    return jsonResponse({ ok: false, error: 'ID feedback wajib disertakan.' }, 400);
  }

  try {
    const { storage, deleted } = await deleteFeedback(id);
    if (!deleted) {
      return jsonResponse({ ok: false, error: 'Feedback tidak ditemukan.' }, 404);
    }
    return jsonResponse({ ok: true, storage, id });
  } catch (err) {
    return jsonResponse(
      {
        ok: false,
        error: err instanceof Error ? err.message : 'Gagal menghapus feedback.',
      },
      500
    );
  }
};
