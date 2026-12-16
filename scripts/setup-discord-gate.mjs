#!/usr/bin/env node
/**
 * Script inspeksi & penerapan gerbang verifikasi channel Discord untuk Win Streak Party (WSP ID).
 *
 * Menggunakan PUT /channels/{id}/permissions/{overwrite_id} per target agar aman untuk bot non-Administrator
 * (tidak menghapus overwrite lain yang sudah ada dan otomatis memfilter bit izin sesuai izin bot).
 *
 * Cara pakai:
 *   Mode inspeksi (aman, tidak mengubah apa pun):
 *     DISCORD_BOT_TOKEN="..." DISCORD_GUILD_ID="1516712125211607170" node scripts/setup-discord-gate.mjs
 *
 *   Mode terapkan perubahan:
 *     DISCORD_BOT_TOKEN="..." DISCORD_GUILD_ID="1516712125211607170" node scripts/setup-discord-gate.mjs --apply
 */

const API_BASE = 'https://discord.com/api/v10';
const BOT_TOKEN = (process.env.DISCORD_BOT_TOKEN || '').trim();
const GUILD_ID = (process.env.DISCORD_GUILD_ID || '1516712125211607170').trim();
const APPLY = process.argv.includes('--apply');

if (!BOT_TOKEN) {
  console.error('❌ Env DISCORD_BOT_TOKEN wajib diisi.');
  console.error(
    '   Contoh:\n   DISCORD_BOT_TOKEN="..." DISCORD_GUILD_ID="1516712125211607170" node scripts/setup-discord-gate.mjs'
  );
  process.exit(1);
}

const P = {
  ADMINISTRATOR: 1n << 3n,
  MANAGE_CHANNELS: 1n << 4n,
  VIEW_CHANNEL: 1n << 10n,
  SEND_MESSAGES: 1n << 11n,
  EMBED_LINKS: 1n << 14n,
  ATTACH_FILES: 1n << 15n,
  READ_MESSAGE_HISTORY: 1n << 16n,
  CONNECT: 1n << 20n,
  SPEAK: 1n << 21n,
  MANAGE_ROLES: 1n << 28n,
};

const combine = (...flags) => flags.reduce((acc, f) => acc | f, 0n);

async function api(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      Authorization: `Bot ${BOT_TOKEN}`,
      'Content-Type': 'application/json',
      'User-Agent': 'WinStreakPartyGateSetup (https://winstreakparty.my.id, 1.0)',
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
    const err = new Error(
      `Discord API ${options.method || 'GET'} ${path} -> HTTP ${res.status}: ${text.slice(0, 260)}`
    );
    err.status = res.status;
    throw err;
  }
  return json;
}

const norm = (s) => (s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

async function main() {
  const [botUser, guild, roles, channels] = await Promise.all([
    api('/users/@me'),
    api(`/guilds/${GUILD_ID}`),
    api(`/guilds/${GUILD_ID}/roles`),
    api(`/guilds/${GUILD_ID}/channels`),
  ]);

  const botMember = await api(`/guilds/${GUILD_ID}/members/${botUser.id}`);
  const everyoneRole = roles.find((r) => r.id === GUILD_ID || r.name === '@everyone');
  const botRoleIds = new Set([everyoneRole?.id, ...(botMember.roles || [])].filter(Boolean));
  const botRoles = roles.filter((r) => botRoleIds.has(r.id));

  let botPerms = 0n;
  for (const r of botRoles) {
    botPerms |= BigInt(r.permissions || '0');
  }
  const hasPerm = (flag) =>
    (botPerms & P.ADMINISTRATOR) === P.ADMINISTRATOR || (botPerms & flag) === flag;
  const isAdmin = (botPerms & P.ADMINISTRATOR) === P.ADMINISTRATOR;
  const botHighestPos = Math.max(0, ...botRoles.map((r) => r.position ?? 0));

  let memberRole = roles.find((r) => !r.managed && r.name.trim().toLowerCase() === 'member');
  const legacyWspMemberRole = roles.find(
    (r) => !r.managed && r.name.trim().toLowerCase() === 'wsp member'
  );
  const modRoles = roles.filter(
    (r) =>
      !r.managed &&
      r.id !== everyoneRole?.id &&
      /(moderator|admin|leader|captain|pengurus|staff|owner)/i.test(r.name)
  );
  const carlRole = roles.find((r) => /carl/i.test(r.name));
  const botManagedRole = roles.find(
    (r) => r.managed && (botMember.roles || []).includes(r.id)
  );

  console.log(`✅ Bot          : ${botUser.username} (${botUser.id}) | Posisi tertinggi: #${botHighestPos}`);
  console.log(`🏰 Server       : ${guild.name} (${guild.id})`);
  console.log(
    `🔑 Izin Bot     : Admin=${isAdmin ? 'YA' : 'TIDAK'} | ManageChannels=${hasPerm(P.MANAGE_CHANNELS) ? 'YA' : 'TIDAK'} | ManageRoles=${hasPerm(P.MANAGE_ROLES) ? 'YA' : 'TIDAK'} | Send=${hasPerm(P.SEND_MESSAGES) ? 'YA' : 'TIDAK'} | Embed=${hasPerm(P.EMBED_LINKS) ? 'YA' : 'TIDAK'} | Attach=${hasPerm(P.ATTACH_FILES) ? 'YA' : 'TIDAK'}`
  );
  console.log(
    `🏷️  Role Member  : ${
      memberRole
        ? `${memberRole.name} (#${memberRole.position}, ${memberRole.id})`
        : legacyWspMemberRole
          ? `Belum diganti (masih "${legacyWspMemberRole.name}" #${legacyWspMemberRole.position})`
          : 'TIDAK DITEMUKAN!'
    }`
  );
  console.log(
    `🛡️  Role Staff   : ${modRoles.length ? modRoles.map((r) => `${r.name}(#${r.position})`).join(', ') : '(tidak ada)'}`
  );
  console.log(
    `🐢 Role Carl-bot: ${carlRole ? `${carlRole.name} (#${carlRole.position}, ${carlRole.id})` : 'BELUM DITEMUKAN'}`
  );

  const findCat = (keyword) =>
    channels.find((c) => c.type === 4 && norm(c.name).includes(keyword));
  const findText = (exactName) =>
    channels.find((c) => c.type === 0 && c.name.toLowerCase() === exactName.toLowerCase());

  const catInfo = findCat('informasi');
  const catReg = findCat('pendaftaran');
  const catMabar = channels.find((c) => c.type === 4 && norm(c.name).includes('diskusi'));
  const catVoice = findCat('voice');

  const chWelcome = findText('selamat-datang');
  const chRules = findText('aturan-server');
  const chAnnounce = findText('pengumuman');
  const chEvent = findText('info-event');
  const chRegLog = findText('pendaftaran-member');
  let chVerify = findText('verifikasi');

  console.log('\n📋 Channel terdeteksi:');
  console.log(`   - Kategori Info       : ${catInfo ? catInfo.name : 'TIDAK ADA'}`);
  console.log(`   - Kategori Pendaftaran: ${catReg ? catReg.name : 'TIDAK ADA'}`);
  console.log(`   - Kategori Diskusi    : ${catMabar ? catMabar.name : 'TIDAK ADA'}`);
  console.log(`   - Kategori Voice      : ${catVoice ? catVoice.name : 'TIDAK ADA'}`);
  console.log(`   - #selamat-datang     : ${chWelcome ? chWelcome.id : 'TIDAK ADA'}`);
  console.log(`   - #aturan-server      : ${chRules ? chRules.id : 'TIDAK ADA'}`);
  console.log(`   - #pengumuman         : ${chAnnounce ? chAnnounce.id : 'TIDAK ADA'}`);
  console.log(`   - #info-event         : ${chEvent ? chEvent.id : 'TIDAK ADA'}`);
  console.log(`   - #pendaftaran-member : ${chRegLog ? chRegLog.id : 'TIDAK ADA'}`);
  console.log(`   - #verifikasi         : ${chVerify ? chVerify.id : 'AKAN DIBUAT BARU'}`);

  if (chWelcome?.permission_overwrites) {
    const roleNameMap = new Map(roles.map((r) => [r.id, r.name]));
    console.log('\n🔍 Overwrite saat ini di #selamat-datang:');
    for (const ow of chWelcome.permission_overwrites) {
      const label = ow.type === 0 ? roleNameMap.get(ow.id) || ow.id : `User:${ow.id}`;
      console.log(`   - [${ow.type === 0 ? 'Role' : 'User'}] ${label} allow=${ow.allow} deny=${ow.deny}`);
    }
  }

  if (!hasPerm(P.MANAGE_ROLES) || !hasPerm(P.MANAGE_CHANNELS)) {
    console.error('\n⚠️  Bot membutuhkan izin Manage Channels DAN Manage Roles untuk mengatur izin channel!');
  }

  if (!memberRole && !legacyWspMemberRole) {
    console.error('\n❌ Role "Member" (atau "WSP Member") tidak ditemukan.');
    process.exit(1);
  }

  if (!APPLY) {
    console.log('\nℹ️  Mode INSPEKSI — belum ada perubahan diterapkan ke server.');
    console.log('   Jalankan dengan --apply untuk menerapkan:');
    console.log(
      `   DISCORD_BOT_TOKEN="..." DISCORD_GUILD_ID="${GUILD_ID}" node scripts/setup-discord-gate.mjs --apply`
    );
    return;
  }

  if (!memberRole && legacyWspMemberRole) {
    console.log(`🔄 Mengganti nama role "${legacyWspMemberRole.name}" -> "Member"...`);
    memberRole = await api(`/guilds/${GUILD_ID}/roles/${legacyWspMemberRole.id}`, {
      method: 'PATCH',
      body: JSON.stringify({ name: 'Member' }),
    });
  }

  // Mask bit izin terhadap izin milik bot sendiri (wajib bagi bot non-Administrator)
  const safeMask = (bitfield) => (isAdmin ? bitfield : bitfield & botPerms);

  const putOverwrite = async (channelId, channelLabel, targetId, targetLabel, type, allowBig, denyBig) => {
    const allow = safeMask(allowBig).toString();
    const deny = safeMask(denyBig).toString();
    try {
      await api(`/channels/${channelId}/permissions/${targetId}`, {
        method: 'PUT',
        body: JSON.stringify({ type, allow, deny }),
      });
      return true;
    } catch (err) {
      console.warn(`   ⚠️  Gagal atur izin [${targetLabel}] di ${channelLabel}: ${err.message}`);
      return false;
    }
  };

  // Pastikan bot sendiri & role staff (non-admin) diberi akses dulu SEBELUM menutup @everyone
  const grantStaffAccess = async (channelId, channelLabel, allowBig) => {
    await putOverwrite(channelId, channelLabel, botUser.id, botUser.username, 1, allowBig, 0n);
    if (botManagedRole) {
      await putOverwrite(channelId, channelLabel, botManagedRole.id, botManagedRole.name, 0, allowBig, 0n);
    }
    for (const r of modRoles) {
      // Role yang sudah Administrator otomatis bisa melihat semua channel
      if ((BigInt(r.permissions || '0') & P.ADMINISTRATOR) === P.ADMINISTRATOR) continue;
      await putOverwrite(channelId, channelLabel, r.id, r.name, 0, allowBig, 0n);
    }
  };

  const fullTextBits = combine(
    P.VIEW_CHANNEL,
    P.SEND_MESSAGES,
    P.EMBED_LINKS,
    P.ATTACH_FILES,
    P.READ_MESSAGE_HISTORY
  );
  const fullVoiceBits = combine(P.VIEW_CHANNEL, P.CONNECT, P.SPEAK);
  const readOnlyBits = combine(P.VIEW_CHANNEL, P.READ_MESSAGE_HISTORY);
  const carlTextBits = combine(
    P.VIEW_CHANNEL,
    P.SEND_MESSAGES,
    P.EMBED_LINKS,
    P.READ_MESSAGE_HISTORY
  );

  // 1. #selamat-datang: beri izin Carl-bot kirim pesan & embed!
  if (chWelcome) {
    console.log('\n🔧 Mengatur #selamat-datang...');
    await grantStaffAccess(chWelcome.id, '#selamat-datang', fullTextBits);
    if (carlRole) {
      const ok = await putOverwrite(
        chWelcome.id,
        '#selamat-datang',
        carlRole.id,
        carlRole.name,
        0,
        carlTextBits,
        0n
      );
      if (ok) console.log('   ✅ Carl-bot diizinkan kirim pesan sambutan & embed di #selamat-datang.');
    }
    await putOverwrite(
      chWelcome.id,
      '#selamat-datang',
      everyoneRole.id,
      '@everyone',
      0,
      readOnlyBits,
      P.SEND_MESSAGES
    );
  }

  // 2. #aturan-server: publik read-only
  if (chRules) {
    console.log('🔧 Mengatur #aturan-server...');
    await grantStaffAccess(chRules.id, '#aturan-server', fullTextBits);
    await putOverwrite(
      chRules.id,
      '#aturan-server',
      everyoneRole.id,
      '@everyone',
      0,
      readOnlyBits,
      P.SEND_MESSAGES
    );
  }

  // 3. #pengumuman & #info-event: khusus role Member (read-only) & Staff
  for (const ch of [chAnnounce, chEvent].filter(Boolean)) {
    console.log(`🔧 Mengunci #${ch.name} untuk Member...`);
    await grantStaffAccess(ch.id, `#${ch.name}`, fullTextBits);
    await putOverwrite(ch.id, `#${ch.name}`, memberRole.id, memberRole.name, 0, readOnlyBits, P.SEND_MESSAGES);
    await putOverwrite(ch.id, `#${ch.name}`, everyoneRole.id, '@everyone', 0, 0n, P.VIEW_CHANNEL);
  }

  // 4. Buat atau perbarui #verifikasi di kategori PENDAFTARAN MEMBER
  console.log('🔧 Menyiapkan #verifikasi...');
  if (!chVerify) {
    chVerify = await api(`/guilds/${GUILD_ID}/channels`, {
      method: 'POST',
      body: JSON.stringify({
        name: 'verifikasi',
        type: 0,
        parent_id: catReg?.id || null,
        topic:
          'Kirim Kartu Member (.png) dan Kode Verifikasi (WSP-XXXXXX) dari winstreakparty.my.id/#gabung di sini untuk mendapatkan role Member.',
      }),
    });
    console.log(`   ✅ Channel #verifikasi berhasil dibuat (ID: ${chVerify.id}).`);

    await api(`/channels/${chVerify.id}/messages`, {
      method: 'POST',
      body: JSON.stringify({
        embeds: [
          {
            title: 'VERIFIKASI MEMBER WIN STREAK PARTY',
            color: 0xfbb03b,
            description: [
              'Untuk membuka seluruh channel mabar, diskusi, dan voice dengan role **Member**, kirimkan:',
              '1. **Kartu Member (.png)** dari website pendaftaran',
              '2. **Kode Verifikasi** (`WSP-XXXXXX`)',
              '',
              'Admin akan memverifikasi dengan `/terima` dan role **Member** + role lane kamu akan langsung aktif otomatis.',
              '',
              'Belum punya kartu & kode? Daftar dulu di: https://winstreakparty.my.id/#gabung',
            ].join('\n'),
            footer: { text: 'Win Streak Party • winstreakparty.my.id' },
          },
        ],
      }),
    });
  }

  await grantStaffAccess(chVerify.id, '#verifikasi', fullTextBits);
  if (carlRole) {
    await putOverwrite(chVerify.id, '#verifikasi', carlRole.id, carlRole.name, 0, carlTextBits, 0n);
  }
  await putOverwrite(
    chVerify.id,
    '#verifikasi',
    everyoneRole.id,
    '@everyone',
    0,
    combine(P.VIEW_CHANNEL, P.SEND_MESSAGES, P.ATTACH_FILES, P.READ_MESSAGE_HISTORY),
    0n
  );
  await putOverwrite(chVerify.id, '#verifikasi', memberRole.id, memberRole.name, 0, 0n, P.VIEW_CHANNEL);
  console.log(`   ✅ Izin #verifikasi selesai (ID: ${chVerify.id}).`);

  // 5. #pendaftaran-member (log webhook): PRIVAT khusus Staff & Bot!
  if (chRegLog) {
    console.log('🔧 Mengunci #pendaftaran-member (log webhook khusus Admin)...');
    await grantStaffAccess(chRegLog.id, '#pendaftaran-member', fullTextBits);
    await putOverwrite(chRegLog.id, '#pendaftaran-member', memberRole.id, memberRole.name, 0, 0n, P.VIEW_CHANNEL);
    await putOverwrite(chRegLog.id, '#pendaftaran-member', everyoneRole.id, '@everyone', 0, 0n, P.VIEW_CHANNEL);
    console.log('   ✅ #pendaftaran-member sekarang PRIVAT khusus Admin/Moderator.');
  }

  // 6. Kategori & seluruh channel di bawah MABAR & DISKUSI MLBB -> khusus Member
  if (catMabar) {
    console.log(`🔧 Mengunci kategori "${catMabar.name}" untuk Member...`);
    const targets = [catMabar, ...channels.filter((c) => c.parent_id === catMabar.id)];
    for (const ch of targets) {
      await grantStaffAccess(ch.id, ch.name, fullTextBits);
      await putOverwrite(ch.id, ch.name, memberRole.id, memberRole.name, 0, fullTextBits, 0n);
      await putOverwrite(ch.id, ch.name, everyoneRole.id, '@everyone', 0, 0n, P.VIEW_CHANNEL);
    }
    console.log(`   ✅ ${targets.length} kategori/channel diskusi dikunci khusus Member.`);
  }

  // 7. Kategori & seluruh voice channel di bawah VOICE LOBI MABAR -> khusus Member
  if (catVoice) {
    console.log(`🔧 Mengunci kategori "${catVoice.name}" untuk Member...`);
    const targets = [catVoice, ...channels.filter((c) => c.parent_id === catVoice.id)];
    for (const ch of targets) {
      const isAfk = norm(ch.name).includes('afk');
      await grantStaffAccess(ch.id, ch.name, fullVoiceBits);
      await putOverwrite(
        ch.id,
        ch.name,
        memberRole.id,
        memberRole.name,
        0,
        isAfk ? combine(P.VIEW_CHANNEL, P.CONNECT) : fullVoiceBits,
        isAfk ? P.SPEAK : 0n
      );
      await putOverwrite(
        ch.id,
        ch.name,
        everyoneRole.id,
        '@everyone',
        0,
        0n,
        combine(P.VIEW_CHANNEL, P.CONNECT)
      );
    }
    console.log(`   ✅ ${targets.length} kategori/channel voice dikunci khusus Member.`);
  }

  console.log('\n🎉 Selesai! Ringkasan:');
  console.log(`   - ID channel #verifikasi : ${chVerify.id} (pakai <#${chVerify.id}> di pesan Welcome Carl-bot)`);
  console.log('   - Pendatang baru (@everyone) kini hanya melihat #selamat-datang, #aturan-server, dan #verifikasi.');
  console.log('   - #pendaftaran-member (log webhook kode) kini privat khusus Admin/Moderator.');
}

main().catch((err) => {
  console.error('❌ Gagal:', err instanceof Error ? err.message : err);
  process.exit(1);
});
