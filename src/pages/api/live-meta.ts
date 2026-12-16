import type { APIRoute } from 'astro';
import { isAdminRequestAuthenticated } from '../../lib/admin-auth';
import { getLiveMetaSnapshot, normalizeLiveMetaRank } from '../../lib/live-meta';

export const prerender = false;

const json = (body: Record<string, unknown>, status = 200, cacheControl = 'no-store') =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': cacheControl,
    },
  });

export const GET: APIRoute = async ({ url }) => {
  const rank = normalizeLiveMetaRank(url.searchParams.get('rank'));
  const result = await getLiveMetaSnapshot(rank);

  if (!result.snapshot) {
    return json(
      {
        ok: false,
        rank,
        cacheStatus: result.cacheStatus,
        storage: result.storage,
        error: result.warning ?? 'Data ladder live sedang tidak tersedia.',
      },
      200,
      'no-store'
    );
  }

  return json(
    {
      ok: true,
      rank,
      cacheStatus: result.cacheStatus,
      storage: result.storage,
      warning: result.warning,
      snapshot: result.snapshot,
    },
    200,
    'public, max-age=300, s-maxage=1800, stale-while-revalidate=43200'
  );
};

export const POST: APIRoute = async ({ request }) => {
  if (!isAdminRequestAuthenticated(request)) {
    return json({ ok: false, error: 'Sesi admin diperlukan untuk menyegarkan data live.' }, 401);
  }

  let rankInput: string | null = null;
  try {
    const body = (await request.json()) as { rank?: string };
    rankInput = body?.rank ?? null;
  } catch {
    rankInput = null;
  }

  const rank = normalizeLiveMetaRank(rankInput);
  const result = await getLiveMetaSnapshot(rank, { forceRefresh: true });

  if (!result.snapshot) {
    return json(
      {
        ok: false,
        rank,
        cacheStatus: result.cacheStatus,
        storage: result.storage,
        error: result.warning ?? 'Gagal menyegarkan data dari Rone Arena API.',
      },
      502
    );
  }

  return json({
    ok: true,
    rank,
    cacheStatus: result.cacheStatus,
    storage: result.storage,
    warning: result.warning,
    snapshot: result.snapshot,
  });
};
