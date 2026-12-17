import crypto from 'node:crypto';

const DISCORD_API_BASE = 'https://discord.com/api/v10';

// SPKI DER header untuk kunci publik Ed25519 32-byte (RFC 8410)
const ED25519_SPKI_PREFIX = Buffer.from('302a300506032b6570032100', 'hex');

// Permission bitflags Discord
const PERM_ADMINISTRATOR = 1n << 3n;
const PERM_MANAGE_GUILD = 1n << 5n;
const PERM_MANAGE_ROLES = 1n << 28n;

export const readDiscordEnv = (key: string): string => {
  const fromProcess = typeof process !== 'undefined' ? process.env[key] : undefined;
  const fromMeta = (import.meta.env as Record<string, string | undefined>)[key];
  return (fromProcess || fromMeta || '').trim();
};

export const verifyDiscordRequestSignature = (params: {
  rawBody: string;
  signatureHex: string;
  timestamp: string;
  publicKeyHex: string;
}): boolean => {
  const { rawBody, signatureHex, timestamp, publicKeyHex } = params;
  if (!signatureHex || !timestamp || !publicKeyHex) return false;
  if (!/^[0-9a-fA-F]{128}$/.test(signatureHex)) return false;
  if (!/^[0-9a-fA-F]{64}$/.test(publicKeyHex)) return false;

  try {
    const pubDer = Buffer.concat([ED25519_SPKI_PREFIX, Buffer.from(publicKeyHex, 'hex')]);
    const publicKey = crypto.createPublicKey({ key: pubDer, format: 'der', type: 'spki' });
    const message = Buffer.from(`${timestamp}${rawBody}`, 'utf8');
    const signature = Buffer.from(signatureHex, 'hex');
    return crypto.verify(null, message, publicKey, signature);
  } catch {
    return false;
  }
};

export const hasDiscordModPermission = (permissionsStr: string | undefined): boolean => {
  if (!permissionsStr) return false;
  try {
    const perms = BigInt(permissionsStr);
    return (
      (perms & PERM_ADMINISTRATOR) === PERM_ADMINISTRATOR ||
      (perms & PERM_MANAGE_ROLES) === PERM_MANAGE_ROLES ||
      (perms & PERM_MANAGE_GUILD) === PERM_MANAGE_GUILD
    );
  } catch {
    return false;
  }
};

export interface DiscordGuildRole {
  id: string;
  name: string;
  position: number;
  managed: boolean;
}

const normalizeRoleName = (name: string): string =>
  name
    // Hapus emoji dan simbol non-ASCII di awal nama role (mis. "🛡️ EXP Laner" -> "exp laner")
    .replace(/[^\p{L}\p{N}\s/&-]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();

const LANE_ROLE_ALIASES: Record<string, string[]> = {
  'EXP Laner': ['exp laner', 'exp lane', 'exp'],
  Jungler: ['jungler', 'jungle', 'hyper'],
  'Mid Laner': ['mid laner', 'mid lane', 'mid'],
  'Gold Laner': ['gold laner', 'gold lane', 'gold'],
  Roamer: ['roamer', 'roam', 'tank'],
  'All Role / Flex': ['all role / flex', 'all role', 'allrole', 'flex'],
};

export const matchGuildRolesForMember = (
  guildRoles: DiscordGuildRole[],
  selectedLanes: string[],
  options: { memberRoleIdOverride?: string; memberRoleName?: string } = {}
): {
  memberRole: DiscordGuildRole | null;
  laneRoles: DiscordGuildRole[];
  unmatchedLanes: string[];
} => {
  const assignable = guildRoles.filter((r) => !r.managed && r.name !== '@everyone');
  const memberRoleNameTarget = (options.memberRoleName || 'Member').trim().toLowerCase();

  let memberRole: DiscordGuildRole | null = null;
  if (options.memberRoleIdOverride) {
    memberRole = assignable.find((r) => r.id === options.memberRoleIdOverride) ?? null;
  }
  if (!memberRole) {
    memberRole =
      assignable.find((r) => r.name.trim().toLowerCase() === memberRoleNameTarget) ??
      assignable.find((r) => normalizeRoleName(r.name) === memberRoleNameTarget) ??
      null;
  }

  const laneRoles: DiscordGuildRole[] = [];
  const unmatchedLanes: string[] = [];
  const seenIds = new Set<string>(memberRole ? [memberRole.id] : []);

  for (const lane of selectedLanes) {
    const aliases = LANE_ROLE_ALIASES[lane] ?? [lane.toLowerCase()];
    const matched = assignable.find((r) => {
      const norm = normalizeRoleName(r.name);
      return aliases.includes(norm);
    });
    if (matched) {
      if (!seenIds.has(matched.id)) {
        seenIds.add(matched.id);
        laneRoles.push(matched);
      }
    } else {
      unmatchedLanes.push(lane);
    }
  }

  return { memberRole, laneRoles, unmatchedLanes };
};

export async function fetchDiscordGuildRoles(
  guildId: string,
  botToken: string
): Promise<{ ok: true; roles: DiscordGuildRole[] } | { ok: false; status: number; error: string }> {
  const res = await fetch(`${DISCORD_API_BASE}/guilds/${guildId}/roles`, {
    headers: {
      Authorization: `Bot ${botToken}`,
      'User-Agent': 'WinStreakPartyBot (https://winstreakparty.my.id, 1.0)',
    },
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    return {
      ok: false,
      status: res.status,
      error: `Gagal mengambil daftar role Discord (${res.status}): ${text.slice(0, 140)}`,
    };
  }
  const roles = (await res.json()) as DiscordGuildRole[];
  return { ok: true, roles };
}

export async function assignDiscordMemberRole(params: {
  guildId: string;
  userId: string;
  roleId: string;
  botToken: string;
  reason: string;
}): Promise<{ ok: true } | { ok: false; status: number; error: string }> {
  const { guildId, userId, roleId, botToken, reason } = params;
  const res = await fetch(
    `${DISCORD_API_BASE}/guilds/${guildId}/members/${userId}/roles/${roleId}`,
    {
      method: 'PUT',
      headers: {
        Authorization: `Bot ${botToken}`,
        'X-Audit-Log-Reason': encodeURIComponent(reason),
        'User-Agent': 'WinStreakPartyBot (https://winstreakparty.my.id, 1.0)',
      },
    }
  );
  if (res.ok || res.status === 204) return { ok: true };
  const text = await res.text().catch(() => '');
  return {
    ok: false,
    status: res.status,
    error: `HTTP ${res.status}: ${text.slice(0, 140)}`,
  };
}

export async function removeDiscordMemberRole(params: {
  guildId: string;
  userId: string;
  roleId: string;
  botToken: string;
  reason: string;
}): Promise<{ ok: true } | { ok: false; status: number; error: string }> {
  const { guildId, userId, roleId, botToken, reason } = params;
  const res = await fetch(
    `${DISCORD_API_BASE}/guilds/${guildId}/members/${userId}/roles/${roleId}`,
    {
      method: 'DELETE',
      headers: {
        Authorization: `Bot ${botToken}`,
        'X-Audit-Log-Reason': encodeURIComponent(reason),
        'User-Agent': 'WinStreakPartyBot (https://winstreakparty.my.id, 1.0)',
      },
    }
  );
  if (res.ok || res.status === 204) return { ok: true };
  const text = await res.text().catch(() => '');
  return {
    ok: false,
    status: res.status,
    error: `HTTP ${res.status}: ${text.slice(0, 140)}`,
  };
}

const DISCORD_USER_AGENT = 'WinStreakPartyBot (https://winstreakparty.my.id, 1.0)';
const WSP_CODE_GLOBAL_RE = /\bWSP[-\s]?([A-Z0-9]{6})\b/gi;

export interface DiscordGuildChannel {
  id: string;
  name: string;
  type: number;
}

export interface DiscordVerificationAttachment {
  url: string;
  filename: string;
  contentType?: string;
}

export interface DiscordVerificationSubmission {
  messageId: string;
  userId: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  content: string;
  matchedCodes: string[];
  attachments: DiscordVerificationAttachment[];
  timestamp: string;
}

interface RawDiscordUser {
  id: string;
  username: string;
  global_name?: string | null;
  avatar?: string | null;
  bot?: boolean;
}

interface RawDiscordAttachment {
  url?: string;
  proxy_url?: string;
  filename?: string;
  content_type?: string;
}

interface RawDiscordMessage {
  id: string;
  content?: string;
  timestamp: string;
  author?: RawDiscordUser;
  attachments?: RawDiscordAttachment[];
}

const buildDiscordAvatarUrl = (user: RawDiscordUser): string => {
  if (user.avatar) {
    return `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=64`;
  }
  try {
    const idx = Number((BigInt(user.id) >> 22n) % 6n);
    return `https://cdn.discordapp.com/embed/avatars/${idx}.png`;
  } catch {
    return 'https://cdn.discordapp.com/embed/avatars/0.png';
  }
};

const extractWspCodesFromText = (text: string): string[] => {
  if (!text) return [];
  const found = new Set<string>();
  WSP_CODE_GLOBAL_RE.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = WSP_CODE_GLOBAL_RE.exec(text)) !== null) {
    found.add(`WSP-${match[1].toUpperCase()}`);
  }
  return Array.from(found);
};

export async function findDiscordVerifyChannelId(params: {
  guildId: string;
  botToken: string;
  channelIdOverride?: string;
}): Promise<
  | { ok: true; channelId: string; channelName: string }
  | { ok: false; status: number; error: string }
> {
  const { guildId, botToken, channelIdOverride } = params;
  if (channelIdOverride && /^\d{16,22}$/.test(channelIdOverride.trim())) {
    return { ok: true, channelId: channelIdOverride.trim(), channelName: 'verifikasi' };
  }

  const res = await fetch(`${DISCORD_API_BASE}/guilds/${guildId}/channels`, {
    headers: {
      Authorization: `Bot ${botToken}`,
      'User-Agent': DISCORD_USER_AGENT,
    },
    signal: AbortSignal.timeout(7000),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    return {
      ok: false,
      status: res.status,
      error: `Gagal mengambil daftar channel Discord (${res.status}): ${text.slice(0, 140)}`,
    };
  }

  const channels = (await res.json()) as DiscordGuildChannel[];
  const textChannels = channels.filter((c) => c.type === 0);
  const exact =
    textChannels.find((c) => c.name.toLowerCase() === 'verifikasi') ??
    textChannels.find((c) => c.name.toLowerCase().includes('verifikasi')) ??
    textChannels.find((c) => c.name.toLowerCase().includes('verify'));

  if (!exact) {
    return {
      ok: false,
      status: 404,
      error: 'Channel #verifikasi tidak ditemukan di server Discord.',
    };
  }

  return { ok: true, channelId: exact.id, channelName: exact.name };
}

export async function findDiscordWelcomeChannelId(params: {
  guildId: string;
  botToken: string;
  channelIdOverride?: string;
}): Promise<
  | { ok: true; channelId: string; channelName: string }
  | { ok: false; status: number; error: string }
> {
  const { guildId, botToken, channelIdOverride } = params;
  if (channelIdOverride && /^\d{16,22}$/.test(channelIdOverride.trim())) {
    return { ok: true, channelId: channelIdOverride.trim(), channelName: 'selamat-datang' };
  }

  const res = await fetch(`${DISCORD_API_BASE}/guilds/${guildId}/channels`, {
    headers: {
      Authorization: `Bot ${botToken}`,
      'User-Agent': DISCORD_USER_AGENT,
    },
    signal: AbortSignal.timeout(7000),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    return {
      ok: false,
      status: res.status,
      error: `Gagal mengambil daftar channel Discord (${res.status}): ${text.slice(0, 140)}`,
    };
  }

  const channels = (await res.json()) as DiscordGuildChannel[];
  const textChannels = channels.filter((c) => c.type === 0);
  const exact =
    textChannels.find((c) => c.name.toLowerCase() === 'selamat-datang') ??
    textChannels.find((c) => c.name.toLowerCase().includes('selamat-datang')) ??
    textChannels.find((c) => c.name.toLowerCase().includes('welcome'));

  if (!exact) {
    return {
      ok: false,
      status: 404,
      error: 'Channel #selamat-datang tidak ditemukan di server Discord.',
    };
  }

  return { ok: true, channelId: exact.id, channelName: exact.name };
}

export async function fetchDiscordVerificationMessages(params: {
  channelId: string;
  botToken: string;
  limit?: number;
}): Promise<
  | { ok: true; submissions: DiscordVerificationSubmission[] }
  | { ok: false; status: number; error: string }
> {
  const { channelId, botToken, limit = 30 } = params;
  const clamped = Math.min(50, Math.max(5, limit));

  const res = await fetch(`${DISCORD_API_BASE}/channels/${channelId}/messages?limit=${clamped}`, {
    headers: {
      Authorization: `Bot ${botToken}`,
      'User-Agent': DISCORD_USER_AGENT,
    },
    signal: AbortSignal.timeout(7000),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    return {
      ok: false,
      status: res.status,
      error: `Gagal membaca kiriman di #verifikasi (${res.status}): ${text.slice(0, 140)}`,
    };
  }

  const rawMessages = (await res.json()) as RawDiscordMessage[];
  const submissions: DiscordVerificationSubmission[] = [];

  for (const msg of rawMessages) {
    const author = msg.author;
    if (!author || author.bot || !author.id) continue;

    const content = (msg.content || '').trim();
    const attachments: DiscordVerificationAttachment[] = [];
    for (const att of msg.attachments || []) {
      const url = att.url || att.proxy_url || '';
      const filename = att.filename || 'lampiran.png';
      const ct = att.content_type || '';
      const isImg =
        ct.startsWith('image/') || /\.(png|jpe?g|webp|gif)(\?|$)/i.test(filename);
      if (url && isImg) {
        attachments.push({ url, filename, contentType: ct || undefined });
      }
    }

    const matchedCodes = extractWspCodesFromText(
      `${content} ${attachments.map((a) => a.filename).join(' ')}`
    );

    submissions.push({
      messageId: msg.id,
      userId: author.id,
      username: author.username,
      displayName: author.global_name || author.username,
      avatarUrl: buildDiscordAvatarUrl(author),
      content: content.slice(0, 320),
      matchedCodes,
      attachments,
      timestamp: msg.timestamp,
    });
  }

  return { ok: true, submissions };
}

export async function fetchDiscordGuildMember(params: {
  guildId: string;
  userId: string;
  botToken: string;
}): Promise<
  | { ok: true; username: string; displayName: string }
  | { ok: false; status: number; error: string }
> {
  const { guildId, userId, botToken } = params;
  const res = await fetch(`${DISCORD_API_BASE}/guilds/${guildId}/members/${userId}`, {
    headers: {
      Authorization: `Bot ${botToken}`,
      'User-Agent': DISCORD_USER_AGENT,
    },
    signal: AbortSignal.timeout(6000),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    return {
      ok: false,
      status: res.status,
      error: `HTTP ${res.status}: ${text.slice(0, 140)}`,
    };
  }

  const data = (await res.json()) as { nick?: string | null; user?: RawDiscordUser };
  const username = data.user?.username || userId;
  const displayName = data.nick || data.user?.global_name || username;
  return { ok: true, username, displayName };
}

export async function sendDiscordChannelEmbed(params: {
  channelId: string;
  botToken: string;
  content?: string;
  allowedUserIds?: string[];
  embed: Record<string, unknown>;
}): Promise<boolean> {
  const { channelId, botToken, content, allowedUserIds = [], embed } = params;
  try {
    const res = await fetch(`${DISCORD_API_BASE}/channels/${channelId}/messages`, {
      method: 'POST',
      headers: {
        Authorization: `Bot ${botToken}`,
        'Content-Type': 'application/json',
        'User-Agent': DISCORD_USER_AGENT,
      },
      body: JSON.stringify({
        ...(content ? { content } : {}),
        allowed_mentions: { parse: [], users: allowedUserIds },
        embeds: [embed],
      }),
      signal: AbortSignal.timeout(6000),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function approveRegistrationViaBot(params: {
  guildId: string;
  botToken: string;
  code: string;
  nickname: string;
  mlbbId?: string;
  tier: string;
  roles: string[];
  discordUserId: string;
  discordUsername?: string;
  memberRoleIdOverride?: string;
  memberRoleName?: string;
  announceChannelId?: string | null;
}): Promise<
  | {
      ok: true;
      assignedRoles: string[];
      unmatchedLanes: string[];
      failedLaneRoles: string[];
      resolvedUsername: string;
      announced: boolean;
    }
  | { ok: false; status: number; error: string }
> {
  const {
    guildId,
    botToken,
    code,
    nickname,
    mlbbId,
    tier,
    roles,
    discordUserId,
    discordUsername,
    memberRoleIdOverride,
    memberRoleName,
    announceChannelId,
  } = params;

  // 1. Cek apakah user benar-benar berada di server Discord & ambil username resminya
  const memberCheck = await fetchDiscordGuildMember({
    guildId,
    userId: discordUserId,
    botToken,
  });
  if (!memberCheck.ok) {
    if (memberCheck.status === 404) {
      return {
        ok: false,
        status: 404,
        error: `User Discord (${discordUserId}) belum bergabung di server WSP ID. Pastikan pendaftar sudah masuk server dulu.`,
      };
    }
    return {
      ok: false,
      status: memberCheck.status,
      error: `Gagal memeriksa akun Discord di server: ${memberCheck.error}`,
    };
  }

  const resolvedUsername = memberCheck.username || discordUsername || discordUserId;

  // 2. Ambil daftar role server & cocokan Member + role lane
  const rolesResult = await fetchDiscordGuildRoles(guildId, botToken);
  if (!rolesResult.ok) {
    return { ok: false, status: rolesResult.status, error: rolesResult.error };
  }

  const matched = matchGuildRolesForMember(rolesResult.roles, roles, {
    memberRoleIdOverride,
    memberRoleName: memberRoleName || 'Member',
  });

  if (!matched.memberRole) {
    return {
      ok: false,
      status: 500,
      error: `Role "${memberRoleName || 'Member'}" tidak ditemukan di server Discord.`,
    };
  }

  const auditReason = `Verifikasi WSP ${code} oleh Admin Studio (${nickname})`;

  // 3. Pasang role utama Member
  const memberAssign = await assignDiscordMemberRole({
    guildId,
    userId: discordUserId,
    roleId: matched.memberRole.id,
    botToken,
    reason: auditReason,
  });

  if (!memberAssign.ok) {
    const hint =
      memberAssign.status === 403
        ? 'Pastikan posisi role Bot Yu-chan berada DI ATAS role Member dan memiliki izin Manage Roles.'
        : memberAssign.error;
    return {
      ok: false,
      status: memberAssign.status,
      error: `Gagal memberikan role "${matched.memberRole.name}". ${hint}`,
    };
  }

  const assignedRoles: string[] = [matched.memberRole.name];
  const failedLaneRoles: string[] = [];

  // 4. Pasang role lane yang cocok
  for (const laneRole of matched.laneRoles) {
    const laneRes = await assignDiscordMemberRole({
      guildId,
      userId: discordUserId,
      roleId: laneRole.id,
      botToken,
      reason: auditReason,
    });
    if (laneRes.ok) {
      assignedRoles.push(laneRole.name);
    } else {
      failedLaneRoles.push(laneRole.name);
    }
  }

  // 5. Kirim pengumuman konfirmasi ke #verifikasi jika diminta
  let announced = false;
  if (announceChannelId) {
    announced = await sendDiscordChannelEmbed({
      channelId: announceChannelId,
      botToken,
      content: `Selamat datang <@${discordUserId}>! Verifikasi member kamu telah disetujui.`,
      allowedUserIds: [discordUserId],
      embed: {
        title: '✅ Verifikasi Member Disetujui',
        description: `Selamat bergabung di **Win Streak Party (WSP)**! Seluruh channel diskusi & voice mabar kini sudah terbuka untuk <@${discordUserId}>.`,
        color: 0x16a34a,
        fields: [
          { name: 'Kode', value: `\`${code}\``, inline: true },
          {
            name: 'Nickname MLBB',
            value: mlbbId ? `${nickname} (${mlbbId})` : nickname,
            inline: true,
          },
          { name: 'Tier', value: tier, inline: true },
          { name: 'Role Terpasang', value: assignedRoles.join(', '), inline: false },
        ],
        footer: { text: 'Win Streak Party • Diverifikasi via Admin Studio' },
        timestamp: new Date().toISOString(),
      },
    });
  }

  return {
    ok: true,
    assignedRoles,
    unmatchedLanes: matched.unmatchedLanes,
    failedLaneRoles,
    resolvedUsername,
    announced,
  };
}
