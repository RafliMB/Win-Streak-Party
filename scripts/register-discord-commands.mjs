#!/usr/bin/env node
/**
 * Script registrasi Slash Command Discord untuk Win Streak Party (Opsi 2 — Vercel Interactions).
 *
 * Perintah yang didaftarkan (khusus Admin/Moderator dengan izin Manage Roles):
 *   - /terima member:@user kode:WSP-XXXXXX   -> Validasi kode & otomatis beri role "Member" + role lane
 *   - /cek-kode kode:WSP-XXXXXX              -> Cek detail & status kode pendaftaran (ephemeral)
 *   - /tolak kode:WSP-XXXXXX [alasan]        -> Tandai kode ditolak agar tidak bisa dipakai
 *
 * Cara pakai:
 *   Mode inspeksi (aman, tanpa mengubah apa pun):
 *     DISCORD_BOT_TOKEN="..." DISCORD_GUILD_ID="..." node scripts/register-discord-commands.mjs
 *
 *   Mode daftarkan slash command ke server:
 *     DISCORD_BOT_TOKEN="..." DISCORD_GUILD_ID="..." node scripts/register-discord-commands.mjs --register
 */

const API_BASE = 'https://discord.com/api/v10';
const MANAGE_ROLES_PERMISSION = '268435456'; // 1 << 28

const BOT_TOKEN = (process.env.DISCORD_BOT_TOKEN || '').trim();
const GUILD_ID = (process.env.DISCORD_GUILD_ID || '').trim();
const APP_ID_OVERRIDE = (process.env.DISCORD_APPLICATION_ID || '').trim();
const MEMBER_ROLE_NAME = (process.env.DISCORD_MEMBER_ROLE_NAME || 'Member').trim();
const SHOULD_REGISTER = process.argv.includes('--register');

if (!BOT_TOKEN || !GUILD_ID) {
  console.error('❌ Env DISCORD_BOT_TOKEN dan DISCORD_GUILD_ID wajib diisi.');
  console.error(
    '   Contoh:\n   DISCORD_BOT_TOKEN="..." DISCORD_GUILD_ID="..." node scripts/register-discord-commands.mjs --register'
  );
  process.exit(1);
}

const COMMANDS = [
  {
    name: 'terima',
    description: 'Verifikasi pendaftar dengan kode website & berikan role Member + role lane otomatis',
    default_member_permissions: MANAGE_ROLES_PERMISSION,
    dm_permission: false,
    options: [
      {
        name: 'member',
        description: 'Target user Discord yang melampirkan kartu & kode di channel verifikasi',
        type: 6, // USER
        required: true,
      },
      {
        name: 'kode',
        description: 'Kode verifikasi dari kartu member website (contoh: WSP-7K2M9A)',
        type: 3, // STRING
        required: true,
      },
    ],
  },
  {
    name: 'cek-kode',
    description: 'Cek detail pendaftar & status kode verifikasi website secara privat',
    default_member_permissions: MANAGE_ROLES_PERMISSION,
    dm_permission: false,
    options: [
      {
        name: 'kode',
        description: 'Kode verifikasi yang ingin dicek (contoh: WSP-7K2M9A)',
        type: 3, // STRING
        required: true,
      },
    ],
  },
  {
    name: 'tolak',
    description: 'Tandai kode verifikasi sebagai ditolak agar tidak bisa dipakai',
    default_member_permissions: MANAGE_ROLES_PERMISSION,
    dm_permission: false,
    options: [
      {
        name: 'kode',
        description: 'Kode verifikasi yang ditolak (contoh: WSP-7K2M9A)',
        type: 3, // STRING
        required: true,
      },
      {
        name: 'alasan',
        description: 'Alasan penolakan singkat (opsional)',
        type: 3, // STRING
        required: false,
      },
    ],
  },
];

async function discordRequest(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      Authorization: `Bot ${BOT_TOKEN}`,
      'Content-Type': 'application/json',
      'User-Agent': 'WinStreakPartySetup (https://winstreakparty.my.id, 1.0)',
      ...(options.headers || {}),
    },
  });
  const text = await res.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = text;
  }
  if (!res.ok) {
    throw new Error(`Discord API ${options.method || 'GET'} ${path} -> HTTP ${res.status}: ${text.slice(0, 240)}`);
  }
  return json;
}

async function main() {
  const [botUser, appInfo, guild, roles] = await Promise.all([
    discordRequest('/users/@me'),
    discordRequest('/oauth2/applications/@me'),
    discordRequest(`/guilds/${GUILD_ID}`),
    discordRequest(`/guilds/${GUILD_ID}/roles`),
  ]);

  const appId = APP_ID_OVERRIDE || appInfo.id;
  const botMember = await discordRequest(`/guilds/${GUILD_ID}/members/${botUser.id}`);

  const roleById = new Map(roles.map((r) => [r.id, r]));
  const botRolePositions = (botMember.roles || [])
    .map((id) => roleById.get(id)?.position ?? 0);
  const botHighestPos = Math.max(0, ...botRolePositions);

  const memberRole = roles.find(
    (r) => !r.managed && r.name.trim().toLowerCase() === MEMBER_ROLE_NAME.toLowerCase()
  );

  console.log(`✅ Bot terhubung  : ${botUser.username} (${botUser.id})`);
  console.log(`🆔 Application ID : ${appId}`);
  console.log(`🔑 Public Key     : ${appInfo.verify_key || '(lihat di Discord Developer Portal)'}`);
  console.log(`🏰 Target Server  : ${guild.name} (${guild.id})`);
  console.log(`📊 Posisi Bot     : #${botHighestPos}`);

  if (!memberRole) {
    console.warn(`⚠️  Role "${MEMBER_ROLE_NAME}" belum ditemukan di server!`);
    console.warn('   Ubah nama role "WSP Member" menjadi "Member" di Server Settings -> Roles.');
  } else {
    const okHierarchy = botHighestPos > memberRole.position;
    console.log(
      `${okHierarchy ? '✅' : '⚠️ '} Role "${memberRole.name}" ditemukan (id: ${memberRole.id}, posisi #${memberRole.position})`
    );
    if (!okHierarchy) {
      console.warn(
        `⚠️  PENTING: Geser role Bot ke ATAS role "${memberRole.name}" di Server Settings -> Roles agar /terima bisa memberi role otomatis!`
      );
    }
  }

  const laneMatches = roles.filter(
    (r) =>
      !r.managed &&
      r.name !== '@everyone' &&
      /(exp|jungl|mid|gold|roam|all role|flex)/i.test(r.name)
  );
  if (laneMatches.length > 0) {
    console.log('🎯 Role lane terdeteksi:');
    for (const r of laneMatches.sort((a, b) => b.position - a.position)) {
      const canAssign = botHighestPos > r.position ? 'OK' : 'POSISI DI ATAS BOT!';
      console.log(`   - #${r.position} ${r.name} (${r.id}) [${canAssign}]`);
    }
  }

  if (!SHOULD_REGISTER) {
    console.log('\nℹ️  Mode INSPEKSI (belum mendaftarkan slash command).');
    console.log('   Jalankan dengan --register untuk mendaftarkan /terima, /cek-kode, dan /tolak:');
    console.log(
      '   DISCORD_BOT_TOKEN="..." DISCORD_GUILD_ID="..." node scripts/register-discord-commands.mjs --register'
    );
    return;
  }

  const registered = await discordRequest(`/applications/${appId}/guilds/${GUILD_ID}/commands`, {
    method: 'PUT',
    body: JSON.stringify(COMMANDS),
  });

  console.log(`\n🚀 Berhasil mendaftarkan ${registered.length} slash command ke server ${guild.name}:`);
  for (const cmd of registered) {
    console.log(`   - /${cmd.name} — ${cmd.description}`);
  }

  console.log('\n📋 Langkah terakhir di Discord Developer Portal & Vercel:');
  console.log('   1. Di Vercel -> Settings -> Environment Variables, pastikan sudah terisi:');
  console.log(`      - DISCORD_PUBLIC_KEY = ${appInfo.verify_key || '<Public Key dari Developer Portal>'}`);
  console.log('      - DISCORD_BOT_TOKEN  = <Token Bot kamu>');
  console.log(`      - DISCORD_GUILD_ID   = ${GUILD_ID}`);
  console.log('   2. Redeploy Vercel agar environment variable aktif.');
  console.log('   3. Di Discord Developer Portal -> General Information -> Interactions Endpoint URL:');
  console.log('      Isi dengan: https://winstreakparty.my.id/api/discord/interactions');
  console.log('      Lalu klik Save Changes (Discord akan mengirim PING otomatis untuk verifikasi).');
}

main().catch((err) => {
  console.error('❌ Terjadi kesalahan:', err instanceof Error ? err.message : err);
  process.exit(1);
});
