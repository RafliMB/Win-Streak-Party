import type { APIRoute } from 'astro';
import { isAdminRequestAuthenticated } from '../../../../lib/admin-auth';
import {
  approveRegistrationViaBot,
  findDiscordWelcomeChannelId,
  readDiscordEnv,
} from '../../../../lib/discord-bot';
import {
  getRegistrationByCode,
  isRegistrationExpired,
  normalizeRegistrationCode,
  updateRegistrationStatus,
} from '../../../../lib/registration-store';

export const prerender = false;

const jsonResponse = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });

interface ApproveRequestBody {
  code?: unknown;
  discordUserId?: unknown;
  discordUsername?: unknown;
  announceInChannel?: unknown;
}

export const POST: APIRoute = async ({ request }) => {
  if (!isAdminRequestAuthenticated(request)) {
    return jsonResponse({ ok: false, error: 'Sesi admin tidak valid atau sudah berakhir.' }, 401);
  }

  let body: ApproveRequestBody;
  try {
    body = (await request.json()) as ApproveRequestBody;
  } catch {
    return jsonResponse({ ok: false, error: 'Format permintaan tidak valid.' }, 400);
  }

  const code = normalizeRegistrationCode(body.code);
  if (!code) {
    return jsonResponse({ ok: false, error: 'Kode verifikasi wajib disertakan.' }, 400);
  }

  const rawUserId = typeof body.discordUserId === 'string' ? body.discordUserId.trim() : '';
  const discordUserId = rawUserId.replace(/[<@!>\s]/g, '');
  if (!/^\d{16,22}$/.test(discordUserId)) {
    return jsonResponse(
      {
        ok: false,
        error:
          'Discord User ID tidak valid (harus 16–22 digit angka). Pilih pendaftar dari daftar #verifikasi atau salin User ID-nya.',
      },
      400
    );
  }

  const discordUsername =
    typeof body.discordUsername === 'string' ? body.discordUsername.trim().slice(0, 64) : undefined;
  const announceInChannel = body.announceInChannel !== false;

  const botToken = readDiscordEnv('DISCORD_BOT_TOKEN');
  const guildId = readDiscordEnv('DISCORD_GUILD_ID');
  if (!botToken || !guildId) {
    return jsonResponse(
      {
        ok: false,
        error:
          'Bot Discord belum terhubung di server ini (DISCORD_BOT_TOKEN / DISCORD_GUILD_ID belum diatur).',
      },
      503
    );
  }

  const { entry } = await getRegistrationByCode(code);
  if (!entry) {
    return jsonResponse({ ok: false, error: `Kode ${code} tidak ditemukan.` }, 404);
  }

  if (entry.status === 'terverifikasi') {
    return jsonResponse(
      {
        ok: false,
        error: `Kode ${code} (${entry.nickname}) sudah pernah diverifikasi sebelumnya.`,
      },
      409
    );
  }

  if (entry.status === 'ditolak') {
    return jsonResponse(
      {
        ok: false,
        error: `Kode ${code} berstatus Ditolak. Kembalikan ke Menunggu terlebih dahulu jika ingin menyetujui.`,
      },
      409
    );
  }

  if (isRegistrationExpired(entry)) {
    return jsonResponse(
      {
        ok: false,
        error: `Kode ${code} sudah kedaluwarsa (> 7 hari). Minta pendaftar mendaftar ulang di website.`,
      },
      409
    );
  }

  let announceChannelId: string | null = null;
  if (announceInChannel) {
    const channelRes = await findDiscordWelcomeChannelId({
      guildId,
      botToken,
      channelIdOverride: readDiscordEnv('DISCORD_WELCOME_CHANNEL_ID') || undefined,
    }).catch(() => null);
    if (channelRes && channelRes.ok) {
      announceChannelId = channelRes.channelId;
    }
  }

  const botResult = await approveRegistrationViaBot({
    guildId,
    botToken,
    code: entry.code,
    nickname: entry.nickname,
    mlbbId: entry.mlbbId,
    tier: entry.tier,
    roles: entry.roles,
    discordUserId,
    discordUsername,
    memberRoleIdOverride: readDiscordEnv('DISCORD_MEMBER_ROLE_ID') || undefined,
    memberRoleName: readDiscordEnv('DISCORD_MEMBER_ROLE_NAME') || 'Member',
    announceChannelId,
  });

  if (!botResult.ok) {
    const httpStatus =
      botResult.status === 404 ? 404 : botResult.status === 403 ? 403 : 502;
    return jsonResponse({ ok: false, error: botResult.error }, httpStatus);
  }

  const { entry: updatedEntry } = await updateRegistrationStatus(entry.code, 'terverifikasi', {
    verifiedBy: 'Admin Studio (Discord Bot)',
    discordUserId,
    discordUsername: botResult.resolvedUsername,
    assignedRoles: botResult.assignedRoles,
  });

  return jsonResponse({
    ok: true,
    entry: updatedEntry ?? {
      ...entry,
      status: 'terverifikasi',
      discordUserId,
      discordUsername: botResult.resolvedUsername,
      assignedRoles: botResult.assignedRoles,
      verifiedBy: 'Admin Studio (Discord Bot)',
      verifiedAt: new Date().toISOString(),
    },
    assignedRoles: botResult.assignedRoles,
    unmatchedLanes: botResult.unmatchedLanes,
    failedLaneRoles: botResult.failedLaneRoles,
    announced: botResult.announced,
  });
};
