import type { APIRoute } from 'astro';
import { communityInfo } from '../../data/community';
import {
  REGISTRATION_TTL_DAYS,
  createRegistration,
  validateRegistrationInput,
} from '../../lib/registration-store';

export const prerender = false;

interface JoinPayload {
  nickname?: unknown;
  mlbbId?: unknown;
  mlbbServer?: unknown;
  roles?: unknown;
  tier?: unknown;
  website?: unknown;
}

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 3;
const ipHits = new Map<string, number[]>();

const readEnv = (key: string): string => {
  const fromProcess = typeof process !== 'undefined' ? process.env[key] : undefined;
  const fromMeta = (import.meta.env as Record<string, string | undefined>)[key];
  return (fromProcess || fromMeta || '').trim();
};

const jsonResponse = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });

const isAllowedWebhook = (url: string): boolean => {
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === 'https:' &&
      (parsed.hostname === 'discord.com' ||
        parsed.hostname === 'discordapp.com' ||
        parsed.hostname === 'ptb.discord.com' ||
        parsed.hostname === 'canary.discord.com') &&
      parsed.pathname.startsWith('/api/webhooks/')
    );
  } catch {
    return false;
  }
};

const isRateLimited = (ip: string): boolean => {
  const now = Date.now();
  const recent = (ipHits.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  if (ipHits.size > 500) {
    for (const [key, timestamps] of ipHits) {
      if (timestamps.every((ts) => now - ts >= RATE_WINDOW_MS)) {
        ipHits.delete(key);
      }
    }
  }
  return false;
};

export const POST: APIRoute = async ({ request }) => {
  let body: JoinPayload;
  try {
    body = (await request.json()) as JoinPayload;
  } catch {
    return jsonResponse(
      { ok: false, code: 'INVALID_JSON', error: 'Format data formulir tidak valid.' },
      400
    );
  }

  // Honeypot anti-spam: diam-diam kembalikan sukses palsu tanpa menyimpan atau mengirim ke Discord
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return jsonResponse(
      {
        ok: true,
        sent: true,
        persisted: false,
        verificationCode: 'WSP-000000',
        expiresAt: new Date(Date.now() + 3600_000).toISOString(),
        discordUrl: communityInfo.channels.discordUrl,
      },
      200
    );
  }

  const validated = validateRegistrationInput(body);
  if (!validated.ok) {
    return jsonResponse({ ok: false, code: 'VALIDATION_ERROR', error: validated.error }, 400);
  }

  const forwardedFor = request.headers.get('x-forwarded-for') || '';
  const clientIp = forwardedFor.split(',')[0]?.trim() || 'unknown';
  if (clientIp !== 'unknown' && isRateLimited(clientIp)) {
    return jsonResponse(
      {
        ok: false,
        code: 'RATE_LIMITED',
        error: 'Terlalu banyak percobaan pendaftaran. Tunggu beberapa menit lalu coba lagi.',
      },
      429
    );
  }

  let saved: Awaited<ReturnType<typeof createRegistration>>;
  try {
    saved = await createRegistration(validated.data);
  } catch (err) {
    return jsonResponse(
      {
        ok: false,
        code: 'STORAGE_ERROR',
        error:
          err instanceof Error
            ? err.message
            : 'Gagal membuat kode verifikasi di penyimpanan server.',
      },
      500
    );
  }

  if (!saved.persisted) {
    return jsonResponse(
      {
        ok: false,
        code: 'STORAGE_UNCONFIGURED',
        error: 'Penyimpanan kode verifikasi (Upstash Redis) belum dikonfigurasi di server.',
      },
      503
    );
  }

  const { entry } = saved;
  const discordUrl = readEnv('DISCORD_INVITE_URL') || communityInfo.channels.discordUrl;
  const webhookUrl = readEnv('DISCORD_WEBHOOK_URL');

  let webhookSent = false;
  if (webhookUrl && isAllowedWebhook(webhookUrl)) {
    const discordPayload = {
      username: `${communityInfo.name} — Pendaftaran`,
      avatar_url: `https://${communityInfo.domain}/images/brand/wsp-logo-mark.png`,
      allowed_mentions: { parse: [] },
      embeds: [
        {
          title: `Pendaftar Member Baru — ${communityInfo.name}`,
          color: 0xfbb03b,
          fields: [
            { name: 'Kode Verifikasi', value: `\`${entry.code}\``, inline: true },
            { name: 'Nickname MLBB', value: entry.nickname, inline: true },
            { name: 'ID MLBB', value: entry.mlbbId || '-', inline: true },
            { name: 'Tier Saat Ini', value: entry.tier, inline: true },
            { name: 'Role Utama', value: entry.roles.join(', '), inline: false },
            {
              name: 'Konfirmasi Admin di Discord',
              value: `Gunakan \`/terima member:@pendaftar kode:${entry.code}\` setelah pendaftar melampirkan kartu & kode di channel verifikasi.`,
              inline: false,
            },
          ],
          footer: {
            text: `${communityInfo.domain} • Berlaku ${REGISTRATION_TTL_DAYS} hari · Role: Member`,
          },
          timestamp: entry.createdAt,
        },
      ],
    };

    try {
      const discordRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(discordPayload),
      });
      webhookSent = discordRes.ok;
    } catch {
      webhookSent = false;
    }
  }

  return jsonResponse(
    {
      ok: true,
      sent: webhookSent,
      persisted: saved.persisted,
      storage: saved.storage,
      verificationCode: entry.code,
      expiresAt: entry.expiresAt,
      ttlDays: REGISTRATION_TTL_DAYS,
      discordUrl,
    },
    200
  );
};
