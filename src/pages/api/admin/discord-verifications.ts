import type { APIRoute } from 'astro';
import { isAdminRequestAuthenticated } from '../../../lib/admin-auth';
import {
  fetchDiscordVerificationMessages,
  findDiscordVerifyChannelId,
  readDiscordEnv,
} from '../../../lib/discord-bot';

export const prerender = false;

const jsonResponse = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });

export const GET: APIRoute = async ({ request }) => {
  if (!isAdminRequestAuthenticated(request)) {
    return jsonResponse({ ok: false, error: 'Sesi admin tidak valid atau sudah berakhir.' }, 401);
  }

  const botToken = readDiscordEnv('DISCORD_BOT_TOKEN');
  const guildId = readDiscordEnv('DISCORD_GUILD_ID');
  const channelOverride = readDiscordEnv('DISCORD_VERIFY_CHANNEL_ID');

  if (!botToken || !guildId) {
    return jsonResponse({
      ok: true,
      configured: false,
      reason:
        'Environment variable DISCORD_BOT_TOKEN atau DISCORD_GUILD_ID belum diatur di server ini.',
      channelId: null,
      channelName: null,
      submissions: [],
    });
  }

  try {
    const channelRes = await findDiscordVerifyChannelId({
      guildId,
      botToken,
      channelIdOverride: channelOverride || undefined,
    });

    if (!channelRes.ok) {
      return jsonResponse({
        ok: true,
        configured: true,
        channelId: null,
        channelName: null,
        submissions: [],
        warning: channelRes.error,
      });
    }

    const msgRes = await fetchDiscordVerificationMessages({
      channelId: channelRes.channelId,
      botToken,
      limit: 30,
    });

    if (!msgRes.ok) {
      return jsonResponse({
        ok: true,
        configured: true,
        channelId: channelRes.channelId,
        channelName: channelRes.channelName,
        submissions: [],
        warning: msgRes.error,
      });
    }

    return jsonResponse({
      ok: true,
      configured: true,
      channelId: channelRes.channelId,
      channelName: channelRes.channelName,
      submissions: msgRes.submissions,
    });
  } catch (err) {
    return jsonResponse(
      {
        ok: false,
        error:
          err instanceof Error
            ? err.message
            : 'Gagal mengambil kiriman terbaru dari channel #verifikasi.',
      },
      502
    );
  }
};
