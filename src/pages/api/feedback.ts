import type { APIRoute } from 'astro';
import { communityInfo } from '../../data/community';
import { getClientIp } from '../../lib/admin-auth';
import {
  FEEDBACK_CATEGORY_MAP,
  createFeedback,
  validateFeedbackInput,
  type FeedbackEntry,
} from '../../lib/feedback-store';

export const prerender = false;

interface FeedbackRequestBody {
  category?: unknown;
  rating?: unknown;
  message?: unknown;
  name?: unknown;
  pageUrl?: unknown;
  elementContext?: unknown;
  screenshotDataUrl?: unknown;
  website?: unknown;
}

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const ipHits = new Map<string, number[]>();

const jsonResponse = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });

const readEnv = (key: string): string => {
  const fromProcess = typeof process !== 'undefined' ? process.env[key] : undefined;
  const fromMeta = (import.meta.env as Record<string, string | undefined>)[key];
  return (fromProcess || fromMeta || '').trim();
};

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

const formatStars = (rating: number | null): string => {
  if (!rating || rating < 1 || rating > 5) return 'Tidak diisi';
  return `${'★'.repeat(rating)}${'☆'.repeat(5 - rating)} (${rating}/5)`;
};

const parseScreenshotDataUrl = (
  dataUrl: string
): { mime: string; ext: string; buffer: Buffer } | null => {
  const match = dataUrl.match(/^data:(image\/(jpeg|jpg|png|webp));base64,([A-Za-z0-9+/=]+)$/);
  if (!match) return null;
  const mime = match[1] === 'image/jpg' ? 'image/jpeg' : match[1];
  const ext = match[2] === 'png' ? 'png' : match[2] === 'webp' ? 'webp' : 'jpg';
  try {
    const buffer = Buffer.from(match[3], 'base64');
    if (buffer.length === 0) return null;
    return { mime, ext, buffer };
  } catch {
    return null;
  }
};

async function sendDiscordFeedbackNotification(entry: FeedbackEntry): Promise<boolean> {
  const webhookUrl = readEnv('DISCORD_FEEDBACK_WEBHOOK_URL') || readEnv('DISCORD_WEBHOOK_URL');
  if (!webhookUrl || !isAllowedWebhook(webhookUrl)) {
    return false;
  }

  const catMeta = FEEDBACK_CATEGORY_MAP[entry.category];
  const fullPageUrl = `https://${communityInfo.domain}${entry.pageUrl}`;
  const adminInboxUrl = `https://${communityInfo.domain}/admin#feedback`;

  const fields: { name: string; value: string; inline?: boolean }[] = [
    { name: 'Kategori', value: catMeta.label, inline: true },
    { name: 'Rating', value: formatStars(entry.rating), inline: true },
    { name: 'Pengirim', value: entry.name || 'Anonim', inline: true },
    {
      name: 'Halaman Asal',
      value: `[${entry.pageUrl}](${fullPageUrl})`,
      inline: true,
    },
    {
      name: 'Kelola di Admin',
      value: `[Buka Inbox Feedback](${adminInboxUrl})`,
      inline: true,
    },
  ];

  if (entry.elementContext) {
    const lines = [
      `**${entry.elementContext.label}**`,
      entry.elementContext.selector ? `\`${entry.elementContext.selector.slice(0, 150)}\`` : '',
      entry.elementContext.textPreview ? `> "${entry.elementContext.textPreview.slice(0, 110)}"` : '',
      entry.elementContext.viewport ? `Layar: ${entry.elementContext.viewport}` : '',
    ].filter(Boolean);
    fields.push({
      name: 'Elemen Terpilih',
      value: lines.join('\n').slice(0, 1000),
      inline: false,
    });
  }

  const parsedShot = entry.screenshotDataUrl
    ? parseScreenshotDataUrl(entry.screenshotDataUrl)
    : null;
  const attachmentName = parsedShot ? `feedback-screenshot.${parsedShot.ext}` : null;

  const embed: Record<string, unknown> = {
    title: `[${catMeta.label}] Feedback Baru Masuk`,
    description: entry.message.slice(0, 2000),
    color: catMeta.discordColor,
    fields,
    footer: {
      text: `${communityInfo.domain} • ID ${entry.id}`,
    },
    timestamp: entry.createdAt,
  };

  if (attachmentName) {
    embed.image = { url: `attachment://${attachmentName}` };
  }

  const discordPayload = {
    username: `${communityInfo.name} — Feedback`,
    avatar_url: `https://${communityInfo.domain}/images/brand/wsp-logo-mark.png`,
    allowed_mentions: { parse: [] },
    embeds: [embed],
  };

  try {
    if (parsedShot && attachmentName) {
      const form = new FormData();
      form.append('payload_json', JSON.stringify(discordPayload));
      form.append(
        'files[0]',
        new Blob([new Uint8Array(parsedShot.buffer)], { type: parsedShot.mime }),
        attachmentName
      );
      const res = await fetch(webhookUrl, {
        method: 'POST',
        body: form,
        signal: AbortSignal.timeout(8000),
      });
      return res.ok;
    }

    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(discordPayload),
      signal: AbortSignal.timeout(5000),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export const POST: APIRoute = async ({ request }) => {
  let body: FeedbackRequestBody;
  try {
    body = (await request.json()) as FeedbackRequestBody;
  } catch {
    return jsonResponse(
      { ok: false, code: 'INVALID_JSON', error: 'Format data feedback tidak valid.' },
      400
    );
  }

  // Honeypot anti-spam: diam-diam kembalikan sukses tanpa menyimpan atau mengirim
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return jsonResponse({ ok: true, id: 'ok', stored: true, notified: false }, 200);
  }

  const validated = validateFeedbackInput(body);
  if (!validated.ok) {
    return jsonResponse(
      { ok: false, code: 'VALIDATION_ERROR', error: validated.error },
      400
    );
  }

  const clientIp = getClientIp(request);
  if (clientIp !== 'unknown' && isRateLimited(clientIp)) {
    return jsonResponse(
      {
        ok: false,
        code: 'RATE_LIMITED',
        error: 'Kamu baru saja mengirim beberapa feedback. Tunggu sebentar lalu coba lagi.',
      },
      429
    );
  }

  let savedEntry: FeedbackEntry | null = null;
  let stored = false;

  try {
    const result = await createFeedback(validated.data);
    savedEntry = result.entry;
    stored = result.persisted;
  } catch {
    // Tetap lanjut mencoba kirim ke Discord agar feedback tidak hilang
    savedEntry = {
      id: `fb_${Date.now().toString(36)}`,
      ...validated.data,
      status: 'baru',
      createdAt: new Date().toISOString(),
    };
    stored = false;
  }

  const notified = await sendDiscordFeedbackNotification(savedEntry);

  if (!stored && !notified) {
    return jsonResponse(
      {
        ok: false,
        code: 'DELIVERY_FAILED',
        error: 'Layanan penyimpanan dan notifikasi feedback sedang terkendala. Coba lagi beberapa saat.',
      },
      503
    );
  }

  return jsonResponse(
    {
      ok: true,
      id: savedEntry.id,
      stored,
      notified,
    },
    201
  );
};
