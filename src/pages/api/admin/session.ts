import type { APIRoute } from 'astro';
import { getConfiguredAdminPassword, isAdminRequestAuthenticated } from '../../../lib/admin-auth';
import { getStorageBackend } from '../../../lib/hero-overrides';

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
  const authenticated = isAdminRequestAuthenticated(request);
  const { password, isLocalFallback } = getConfiguredAdminPassword();
  return new Response(
    JSON.stringify({
      ok: true,
      authenticated,
      passwordConfigured: Boolean(password),
      isLocalFallback,
      storage: getStorageBackend(),
    }),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    }
  );
};
