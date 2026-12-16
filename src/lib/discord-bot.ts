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
