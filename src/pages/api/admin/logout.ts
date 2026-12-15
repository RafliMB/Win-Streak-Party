import type { APIRoute } from 'astro';
import { buildClearSessionCookieHeader } from '../../../lib/admin-auth';

export const prerender = false;

export const POST: APIRoute = async ({ request }) =>
  new Response(JSON.stringify({ ok: true, authenticated: false }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'Set-Cookie': buildClearSessionCookieHeader(request),
    },
  });
