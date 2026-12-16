import type { APIRoute } from 'astro';
import {
  assignDiscordMemberRole,
  fetchDiscordGuildRoles,
  hasDiscordModPermission,
  matchGuildRolesForMember,
  readDiscordEnv,
  removeDiscordMemberRole,
  verifyDiscordRequestSignature,
} from '../../../lib/discord-bot';
import {
  getRegistrationByCode,
  isRegistrationExpired,
  isValidRegistrationCodeFormat,
  normalizeRegistrationCode,
  updateRegistrationStatus,
} from '../../../lib/registration-store';

export const prerender = false;

const INTERACTION_TYPE_PING = 1;
const INTERACTION_TYPE_APPLICATION_COMMAND = 2;

const RESPONSE_TYPE_PONG = 1;
const RESPONSE_TYPE_CHANNEL_MESSAGE = 4;

const MESSAGE_FLAG_EPHEMERAL = 1 << 6;

interface DiscordCommandOption {
  name: string;
  type: number;
  value?: string | number | boolean;
}

interface DiscordUser {
  id: string;
  username?: string;
  global_name?: string | null;
}

interface DiscordInteractionPayload {
  type: number;
  guild_id?: string;
  channel_id?: string;
  member?: {
    permissions?: string;
    user?: DiscordUser;
  };
  user?: DiscordUser;
  data?: {
    name?: string;
    options?: DiscordCommandOption[];
    resolved?: {
      users?: Record<string, DiscordUser>;
    };
  };
}

const jsonRes = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });

const replyMessage = (content: string, ephemeral = true) =>
  jsonRes({
    type: RESPONSE_TYPE_CHANNEL_MESSAGE,
    data: {
      content,
      flags: ephemeral ? MESSAGE_FLAG_EPHEMERAL : 0,
      allowed_mentions: { parse: [] },
    },
  });

const replyEmbed = (embed: Record<string, unknown>, opts: { ephemeral?: boolean; content?: string; mentionUserId?: string } = {}) =>
  jsonRes({
    type: RESPONSE_TYPE_CHANNEL_MESSAGE,
    data: {
      ...(opts.content ? { content: opts.content } : {}),
      embeds: [embed],
      flags: opts.ephemeral ? MESSAGE_FLAG_EPHEMERAL : 0,
      allowed_mentions: opts.mentionUserId ? { users: [opts.mentionUserId] } : { parse: [] },
    },
  });

const getStringOption = (options: DiscordCommandOption[] | undefined, name: string): string => {
  const found = options?.find((o) => o.name === name);
  return typeof found?.value === 'string' ? found.value.trim() : '';
};

const formatDateId = (iso: string): string => {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'Asia/Jakarta',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
};

export const POST: APIRoute = async ({ request }) => {
  const publicKeyHex = readDiscordEnv('DISCORD_PUBLIC_KEY');
  if (!publicKeyHex) {
    return jsonRes(
      { error: 'DISCORD_PUBLIC_KEY belum dikonfigurasi di environment server.' },
      503
    );
  }

  const signatureHex = request.headers.get('x-signature-ed25519') || '';
  const timestamp = request.headers.get('x-signature-timestamp') || '';
  const rawBody = await request.text();

  const isValidSig = verifyDiscordRequestSignature({
    rawBody,
    signatureHex,
    timestamp,
    publicKeyHex,
  });

  if (!isValidSig) {
    return new Response('Invalid request signature', { status: 401 });
  }

  let interaction: DiscordInteractionPayload;
  try {
    interaction = JSON.parse(rawBody) as DiscordInteractionPayload;
  } catch {
    return jsonRes({ error: 'Invalid interaction JSON' }, 400);
  }

  // 1. Handshake PING dari Discord Developer Portal saat verifikasi Endpoint URL
  if (interaction.type === INTERACTION_TYPE_PING) {
    return jsonRes({ type: RESPONSE_TYPE_PONG }, 200);
  }

  if (interaction.type !== INTERACTION_TYPE_APPLICATION_COMMAND) {
    return replyMessage('Tipe interaksi ini tidak didukung oleh bot Win Streak Party.', true);
  }

  const guildId = interaction.guild_id || '';
  if (!guildId) {
    return replyMessage('Perintah ini hanya bisa dijalankan di dalam server Discord WSP.', true);
  }

  const configuredGuildId = readDiscordEnv('DISCORD_GUILD_ID');
  if (configuredGuildId && guildId !== configuredGuildId) {
    return replyMessage('Bot verifikasi ini tidak diotorisasi untuk server ini.', true);
  }

  // Pastikan pengirim adalah Admin / Moderator (Administrator, Manage Roles, atau Manage Server)
  if (!hasDiscordModPermission(interaction.member?.permissions)) {
    return replyMessage(
      'Hanya Admin atau Moderator (dengan izin Manage Roles) yang dapat menjalankan perintah verifikasi ini.',
      true
    );
  }

  const commandName = (interaction.data?.name || '').toLowerCase();
  const options = interaction.data?.options;
  const adminUser = interaction.member?.user;
  const adminLabel = adminUser?.global_name || adminUser?.username || adminUser?.id || 'Admin Discord';

  // ==================== /cek-kode ====================
  if (commandName === 'cek-kode') {
    const rawCode = getStringOption(options, 'kode');
    const code = normalizeRegistrationCode(rawCode);
    if (!isValidRegistrationCodeFormat(code)) {
      return replyMessage(
        `Format kode tidak valid (\`${rawCode || '-'}\`). Format yang benar adalah \`WSP-XXXXXX\` (6 huruf/angka).`,
        true
      );
    }

    let lookup: Awaited<ReturnType<typeof getRegistrationByCode>>;
    try {
      lookup = await getRegistrationByCode(code);
    } catch (err) {
      return replyMessage(
        `Gagal membaca database verifikasi: ${err instanceof Error ? err.message : 'Error tidak diketahui'}`,
        true
      );
    }

    if (!lookup.entry) {
      return replyMessage(`Kode \`${code}\` tidak ditemukan di database pendaftaran website.`, true);
    }

    const entry = lookup.entry;
    const expired = isRegistrationExpired(entry);
    const statusLabel =
      entry.status === 'terverifikasi'
        ? 'Terverifikasi (Sudah Dipakai)'
        : entry.status === 'ditolak'
          ? 'Ditolak'
          : expired
            ? 'Kedaluwarsa (> 7 hari)'
            : 'Menunggu Verifikasi';

    const color =
      entry.status === 'terverifikasi'
        ? 0x22c55e
        : entry.status === 'ditolak' || expired
          ? 0xd63f2e
          : 0xfbb03b;

    const fields = [
      { name: 'Kode', value: `\`${entry.code}\``, inline: true },
      { name: 'Status', value: statusLabel, inline: true },
      { name: 'Tier MLBB', value: entry.tier, inline: true },
      { name: 'Nickname MLBB', value: entry.nickname, inline: true },
      ...(entry.mlbbId ? [{ name: 'ID MLBB', value: entry.mlbbId, inline: true }] : []),
      { name: 'Role Utama', value: entry.roles.join(', '), inline: false },
      { name: 'Waktu Daftar', value: `${formatDateId(entry.createdAt)} WIB`, inline: true },
      { name: 'Berlaku Hingga', value: `${formatDateId(entry.expiresAt)} WIB`, inline: true },
    ];

    if (entry.discordUserId) {
      fields.push({
        name: 'Akun Discord Terverifikasi',
        value: `<@${entry.discordUserId}>`,
        inline: true,
      });
    }
    if (entry.verifiedBy) {
      fields.push({ name: 'Diproses Oleh', value: entry.verifiedBy, inline: true });
    }

    return replyEmbed(
      {
        title: `Detail Pendaftaran — ${entry.code}`,
        color,
        fields,
      },
      { ephemeral: true }
    );
  }

  // ==================== /tolak ====================
  if (commandName === 'tolak') {
    const rawCode = getStringOption(options, 'kode');
    const alasan = getStringOption(options, 'alasan').slice(0, 180);
    const code = normalizeRegistrationCode(rawCode);
    if (!isValidRegistrationCodeFormat(code)) {
      return replyMessage(
        `Format kode tidak valid (\`${rawCode || '-'}\`). Gunakan format \`WSP-XXXXXX\`.`,
        true
      );
    }

    try {
      const lookup = await getRegistrationByCode(code);
      if (!lookup.entry) {
        return replyMessage(`Kode \`${code}\` tidak ditemukan di database website.`, true);
      }
      if (lookup.entry.status === 'terverifikasi') {
        return replyMessage(
          `Kode \`${code}\` sudah berstatus **Terverifikasi** dan tidak dapat ditolak lagi.`,
          true
        );
      }
      await updateRegistrationStatus(code, 'ditolak', {
        verifiedBy: adminLabel,
        note: alasan || 'Ditolak oleh admin di Discord',
      });
      return replyMessage(
        `Kode \`${code}\` (**${lookup.entry.nickname}**) ditandai **Ditolak**${alasan ? ` — Alasan: ${alasan}` : ''}.`,
        true
      );
    } catch (err) {
      return replyMessage(
        `Gagal memperbarui status kode: ${err instanceof Error ? err.message : 'Error tidak diketahui'}`,
        true
      );
    }
  }

  // ==================== /terima ====================
  if (commandName === 'terima') {
    const targetUserId = getStringOption(options, 'member');
    const rawCode = getStringOption(options, 'kode');
    const code = normalizeRegistrationCode(rawCode);

    if (!targetUserId || !/^\d{17,21}$/.test(targetUserId)) {
      return replyMessage('Pilih target member Discord yang valid pada opsi `member`.', true);
    }

    if (!isValidRegistrationCodeFormat(code)) {
      return replyMessage(
        `Format kode tidak valid (\`${rawCode || '-'}\`). Contoh format: \`WSP-7K2M9A\`.`,
        true
      );
    }

    const botToken = readDiscordEnv('DISCORD_BOT_TOKEN');
    if (!botToken) {
      return replyMessage(
        'Konfigurasi server belum lengkap: `DISCORD_BOT_TOKEN` belum diatur di Vercel Environment Variables.',
        true
      );
    }

    let lookup: Awaited<ReturnType<typeof getRegistrationByCode>>;
    try {
      lookup = await getRegistrationByCode(code);
    } catch (err) {
      return replyMessage(
        `Gagal memeriksa database pendaftaran: ${err instanceof Error ? err.message : 'Error tidak diketahui'}`,
        true
      );
    }

    if (!lookup.entry) {
      return replyMessage(
        `Kode \`${code}\` tidak ditemukan di database pendaftaran website. Pastikan pendaftar sudah mengisi formulir di winstreakparty.my.id/#gabung.`,
        true
      );
    }

    const entry = lookup.entry;
    if (entry.status === 'terverifikasi') {
      const prevHolder = entry.discordUserId ? `<@${entry.discordUserId}>` : 'member lain';
      return replyMessage(
        `Kode \`${code}\` sudah pernah dipakai untuk **${entry.nickname}** (${prevHolder}). Satu kode hanya berlaku satu kali.`,
        true
      );
    }

    if (entry.status === 'ditolak') {
      return replyMessage(
        `Kode \`${code}\` (**${entry.nickname}**) berstatus **Ditolak**. Ubah status di Admin Studio atau minta pendaftar mengisi ulang formulir.`,
        true
      );
    }

    if (isRegistrationExpired(entry)) {
      return replyMessage(
        `Kode \`${code}\` (**${entry.nickname}**) sudah kedaluwarsa (berakhir ${formatDateId(entry.expiresAt)} WIB). Minta pendaftar membuat kode baru di website.`,
        true
      );
    }

    // Ambil daftar role dari server Discord dan cocokkan role "Member" + role lane
    const guildRolesRes = await fetchDiscordGuildRoles(guildId, botToken);
    if (!guildRolesRes.ok) {
      return replyMessage(
        `Gagal membaca daftar role server Discord (${guildRolesRes.error}). Pastikan bot masih berada di server dan token valid.`,
        true
      );
    }

    const memberRoleIdOverride = readDiscordEnv('DISCORD_MEMBER_ROLE_ID');
    const memberRoleName = readDiscordEnv('DISCORD_MEMBER_ROLE_NAME') || 'Member';
    const unverifiedRoleId = readDiscordEnv('DISCORD_UNVERIFIED_ROLE_ID');

    const { memberRole, laneRoles } = matchGuildRolesForMember(guildRolesRes.roles, entry.roles, {
      memberRoleIdOverride,
      memberRoleName,
    });

    if (!memberRole) {
      return replyMessage(
        `Role \`${memberRoleName}\` tidak ditemukan di server Discord. Pastikan nama role sudah diubah menjadi **${memberRoleName}** (atau atur env \`DISCORD_MEMBER_ROLE_ID\`).`,
        true
      );
    }

    const reason = `Verifikasi Member WSP (${entry.code}) oleh ${adminLabel}`;

    // Wajib berhasil memberikan role utama "Member" terlebih dahulu sebelum kode ditandai terpakai
    const assignBase = await assignDiscordMemberRole({
      guildId,
      userId: targetUserId,
      roleId: memberRole.id,
      botToken,
      reason,
    });

    if (!assignBase.ok) {
      const hint =
        assignBase.status === 403
          ? ` Pastikan posisi role Bot berada **di atas** role **${memberRole.name}** di *Server Settings → Roles* dan bot punya izin **Manage Roles**.`
          : '';
      return replyMessage(
        `Gagal memberikan role **${memberRole.name}** ke <@${targetUserId}> (${assignBase.error}).${hint} Kode \`${entry.code}\` belum ditandai terpakai.`,
        true
      );
    }

    // Berikan role lane yang cocok secara paralel (best-effort agar tidak menggagalkan verifikasi utama)
    const assignedRoleObjects = [memberRole];
    const failedLaneNames: string[] = [];

    if (laneRoles.length > 0) {
      const laneResults = await Promise.all(
        laneRoles.map(async (role) => {
          const res = await assignDiscordMemberRole({
            guildId,
            userId: targetUserId,
            roleId: role.id,
            botToken,
            reason,
          });
          return { role, res };
        })
      );

      for (const { role, res } of laneResults) {
        if (res.ok) {
          assignedRoleObjects.push(role);
        } else {
          failedLaneNames.push(role.name);
        }
      }
    }

    // Opsional: lepas role sementara "Belum Verifikasi" jika env DISCORD_UNVERIFIED_ROLE_ID diset
    if (unverifiedRoleId && unverifiedRoleId !== memberRole.id) {
      await removeDiscordMemberRole({
        guildId,
        userId: targetUserId,
        roleId: unverifiedRoleId,
        botToken,
        reason,
      }).catch(() => undefined);
    }

    const resolvedTarget = interaction.data?.resolved?.users?.[targetUserId];
    const targetUsername = resolvedTarget?.global_name || resolvedTarget?.username || '';

    // Tandai kode sebagai terverifikasi (sekali pakai) di Redis / penyimpanan
    try {
      await updateRegistrationStatus(entry.code, 'terverifikasi', {
        verifiedBy: adminLabel,
        discordUserId: targetUserId,
        discordUsername: targetUsername,
        assignedRoles: assignedRoleObjects.map((r) => r.name),
      });
    } catch {
      // Role sudah diberikan; tetap kirim konfirmasi sukses dengan catatan kecil
    }

    const roleMentions = assignedRoleObjects.map((r) => `<@&${r.id}>`).join(', ');
    const fields = [
      { name: 'Member Discord', value: `<@${targetUserId}>`, inline: true },
      { name: 'Nickname MLBB', value: entry.nickname, inline: true },
      ...(entry.mlbbId ? [{ name: 'ID MLBB', value: entry.mlbbId, inline: true }] : []),
      { name: 'Tier Saat Ini', value: entry.tier, inline: true },
      { name: 'Role Utama MLBB', value: entry.roles.join(', '), inline: false },
      { name: 'Role Server Diberikan', value: roleMentions, inline: false },
      { name: 'Kode Verifikasi', value: `\`${entry.code}\` (Terpakai)`, inline: true },
      { name: 'Diverifikasi Oleh', value: adminUser ? `<@${adminUser.id}>` : adminLabel, inline: true },
    ];

    if (failedLaneNames.length > 0) {
      fields.push({
        name: 'Catatan Role Tambahan',
        value: `Role lane berikut gagal dipasang otomatis (${failedLaneNames.join(', ')}). Periksa urutan hierarki role bot.`,
        inline: false,
      });
    }

    return replyEmbed(
      {
        title: 'Verifikasi Member Berhasil — Win Streak Party',
        description: `Selamat datang <@${targetUserId}>! Seluruh channel komunitas kini sudah terbuka untukmu.`,
        color: 0x22c55e,
        fields,
        footer: {
          text: 'winstreakparty.my.id • Sistem Verifikasi Kode Member',
        },
        timestamp: new Date().toISOString(),
      },
      {
        ephemeral: false,
        content: `<@${targetUserId}>`,
        mentionUserId: targetUserId,
      }
    );
  }

  return replyMessage(`Perintah \`/${commandName}\` tidak dikenali.`, true);
};
