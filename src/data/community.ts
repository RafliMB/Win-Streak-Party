export type MemberStatus = 'Aktif' | 'Jarang Login';

export interface CommunityMember {
  id: string;
  ign: string;
  name: string;
  roles: string[];
  position: string;
  status: MemberStatus;
  level?: 'lead' | 'core';
}

export interface CommunityLeader {
  id: string;
  name: string;
  nickname: string;
  title: string;
  level: 'lead' | 'core';
  roles: string[];
  status: MemberStatus;
  /** Opsional: isi jalur gambar (mis. '/images/leaders/nama.jpg') untuk menambahkan foto profil */
  avatar?: string;
  avatarAlt?: string;
}

export interface CommunityPillar {
  title: string;
  body: string;
}

export interface ActivityProgram {
  id: string;
  tabLabel: string;
  title: string;
  summary: string;
  format: string;
  focus: string[];
  howToJoin: string;
  emblem?: string;
  emblemAlt?: string;
}

export interface ScheduleItem {
  id: string;
  day: string;
  time: string;
  activity: string;
  mode: 'online' | 'special';
  modeLabel: string;
  focus: string;
  notes: string;
}

export interface CommunityRuleFaq {
  question: string;
  answer: string;
}

export interface CommunityEvent {
  id: string;
  title: string;
  category: string;
  status: 'Dibuka' | 'Segera Dibuka' | 'Selesai';
  featured?: boolean;
  dateLabel: string;
  format: string;
  location: string;
  quota?: string;
  summary: string;
  rules: string[];
  ctaLabel?: string;
  ctaHref?: string;
  image: string;
  imageAlt: string;
  isEmblem?: boolean;
}

export const communityInfo = {
  name: 'Win Streak Party',
  shortName: 'WSP',
  domain: 'winstreakparty.my.id',
  eventTheme: 'Road to Rank Immortal (S43)',
  tagline: 'Komunitas Mobile Legends untuk mabar 5-stack rutin, push rank solid, dan event internal member.',
  heroHeading: 'Main bareng serius, menang bareng tanpa drama.',
  heroLead:
    'Win Streak Party adalah rumah mabar online Mobile Legends bagi pemain kasual hingga Mythical Immortal yang mencari party komunikasi aktif, push rank rapi, dan event internal seru.',
  channels: {
    // Ganti tautan Discord & nomor WhatsApp admin placeholder berikut dengan data resmi komunitas Anda
    discordUrl: 'https://discord.gg/winstreakparty',
    discordDisplay: 'discord.gg/winstreakparty',
    whatsappUrl: 'https://chat.whatsapp.com/BqTa9sYNuk06h5tEfM6LXf?s=cl&p=a&iam=2',
    whatsappDisplay: 'Grup WhatsApp Win Streak Party',
    // Format internasional tanpa tanda + atau spasi (contoh: 6281234567890)
    whatsappAdminPhone: '6281200000000',
    instagramUrl: 'https://instagram.com/winstreakparty.id',
    instagramDisplay: '@winstreakparty.id',
  },
};

export const activeRoles = [
  'EXP Laner',
  'Jungler',
  'Mid Laner',
  'Gold Laner',
  'Roamer',
];

export const pillars: CommunityPillar[] = [
  {
    title: 'Party 5-stack tanpa toxic',
    body: 'Kalah atau menang dibahas bareng dengan kepala dingin. Tidak ada saling menyalahkan saat miss objektif atau salah rotasi, sehingga pemain baru bisa langsung nyaman ikut lobi.',
  },
  {
    title: 'Draft rapi dan evaluasi singkat',
    body: 'Setiap sesi push rank dan scrim dimulai dengan pembagian lane yang jelas. Selesai match, tim meluangkan beberapa menit mengulas draft pick, timing Turtle, dan eksekusi Lord.',
  },
  {
    title: 'Event internal berkala untuk member',
    body: 'Selain mabar rutin di kanal voice Discord pada malam pekan, kami rutin mengadakan event internal khusus anggota seperti Road to Rank Immortal dengan tantangan push bintang dan hadiah WDP.',
  },
];

// Daftar resmi pengurus inti Win Streak Party
export const communityLeaders: CommunityLeader[] = [
  {
    id: 'fino',
    name: 'Fino',
    nickname: 'Lith Berbahaya.',
    title: 'Leader',
    level: 'lead',
    roles: ['EXP Laner'],
    status: 'Aktif',
  },
  {
    id: 'rafli',
    name: 'Rafli',
    nickname: 'Ken Berbahaya.',
    title: 'Co-Leader',
    level: 'lead',
    roles: ['Jungler'],
    status: 'Aktif',
  },
  {
    id: 'ervan',
    name: 'Ervan',
    nickname: 'Rᴇɪnᴀ✧',
    title: 'Captain 1',
    level: 'core',
    roles: ['All Role'],
    status: 'Aktif',
  },
  {
    id: 'aril',
    name: 'Aril',
    nickname: 'Chilled.',
    title: 'Captain 2',
    level: 'core',
    roles: ['EXP Laner', 'Roamer'],
    status: 'Aktif',
  },
  {
    id: 'ali',
    name: 'Ali',
    nickname: 'MasAlleennn',
    title: 'Creative Designer',
    level: 'core',
    roles: ['Roamer'],
    status: 'Aktif',
  },
];

// Daftar lengkap anggota resmi Win Streak Party (13 Aktif, 2 Jarang Login)
export const communityMembers: CommunityMember[] = [
  {
    id: 'fino',
    ign: 'Lith Berbahaya.',
    name: 'Fino',
    roles: ['EXP Laner'],
    position: 'Leader',
    status: 'Aktif',
    level: 'lead',
  },
  {
    id: 'rafli',
    ign: 'Ken Berbahaya.',
    name: 'Rafli',
    roles: ['Jungler'],
    position: 'Co-Leader',
    status: 'Aktif',
    level: 'lead',
  },
  {
    id: 'ervan',
    ign: 'Rᴇɪnᴀ✧',
    name: 'Ervan',
    roles: ['All Role'],
    position: 'Captain 1',
    status: 'Aktif',
    level: 'core',
  },
  {
    id: 'ali',
    ign: 'MasAlleennn',
    name: 'Ali',
    roles: ['Roamer'],
    position: 'Creative Designer',
    status: 'Aktif',
    level: 'core',
  },
  {
    id: 'aril',
    ign: 'Chilled.',
    name: 'Aril',
    roles: ['EXP Laner', 'Roamer'],
    position: 'Captain 2',
    status: 'Aktif',
    level: 'core',
  },
  {
    id: 'jibran',
    ign: 'Jerapah Bakar Solo',
    name: 'Jibran',
    roles: ['Roamer'],
    position: 'Jibran cah Ngetrolan',
    status: 'Aktif',
  },
  {
    id: 'sonny',
    ign: 'TIDAK BERBAHAYA.',
    name: 'Sonny',
    roles: ['Gold Laner'],
    position: 'Member',
    status: 'Aktif',
  },
  {
    id: 'deka',
    ign: 'Dk.',
    name: 'Deka',
    roles: ['Jungler'],
    position: 'Member',
    status: 'Aktif',
  },
  {
    id: 'hatta',
    ign: 'Astrophile',
    name: 'Hatta',
    roles: ['Mid Laner'],
    position: 'Nexus yg di MPL MPL kan',
    status: 'Aktif',
  },
  {
    id: 'zaky',
    ign: 'ZYKE',
    name: 'Zaky',
    roles: ['EXP Laner'],
    position: 'Member',
    status: 'Aktif',
  },
  {
    id: 'udin',
    ign: 'ᴇᴜʀʏ ♡',
    name: 'Udin',
    roles: ['Gold Laner'],
    position: 'Member',
    status: 'Aktif',
  },
  {
    id: 'albani',
    ign: 'Bonexm.z.e',
    name: 'Albani',
    roles: ['Jungler'],
    position: 'Member',
    status: 'Aktif',
  },
  {
    id: 'samoray',
    ign: 'Samm Berbahaya.',
    name: 'Samoray',
    roles: ['Jungler'],
    position: 'Rangkaian Jangkrik 3',
    status: 'Aktif',
  },
  {
    id: 'sugeng',
    ign: 'SANATORIO AMERICANO',
    name: 'Sugeng',
    roles: ['Roamer'],
    position: 'Member',
    status: 'Jarang Login',
  },
  {
    id: 'fattah',
    ign: 'megumin:v',
    name: 'Fattah',
    roles: ['Mid Laner'],
    position: 'Member',
    status: 'Jarang Login',
  },
];

export const activities: ActivityProgram[] = [
  {
    id: 'mabar',
    tabLabel: 'Mabar & Push Rank',
    title: 'Lobi party 5-stack terjadwal tiap pekan',
    summary:
      'Tidak perlu lagi antre solo bertemu rekan acak atau rebutan lane. Anggota langsung masuk kanal voice sesuai rentang tier untuk menyusun party lima orang yang kompak.',
    format: 'Party 5-stack Ranked & Classic online di Discord, bagi lane sebelum mulai',
    focus: ['Epic – Legend', 'Mythic – Honor', 'Glory – Immortal'],
    howToJoin: 'Pilih role lane di Discord atau grup WA lalu absen di kanal lobi sebelum mulai.',
  },
  {
    id: 'scrim',
    tabLabel: 'Custom Room & Review',
    title: 'Latih tanding Custom Draft Pick dan ulas gameplay',
    summary:
      'Sesi mabar custom room internal untuk anggota yang ingin melatih komunikasi voice, pembagian objektif Turtle dan Lord, serta strategi ban-pick sesama anggota WSP.',
    format: 'Custom Draft Pick 5v5 online dilanjutkan diskusi evaluasi singkat di voice',
    focus: ['Ban & Pick Strategy', 'Kontrol Turtle & Lord', 'Rotasi & Teamfight'],
    howToJoin: 'Daftar individu atau bareng party di grup WA/Discord agar admin membagi dua tim seimbang.',
  },
  {
    id: 'event-internal',
    tabLabel: 'Event Internal Member',
    title: 'Tantangan push rank berkala khusus anggota WSP',
    summary:
      'Event internal musiman bagi anggota resmi divisi Mobile Legends: Bang Bang Win Streak Party — seperti Road to Rank Immortal (S43) dengan target bintang dan reward WDP.',
    format: 'Event push rank online khusus anggota resmi bermarga WSP (... Berbahaya.)',
    focus: ['Road to Rank Immortal (S43)', 'Target Bintang 100 & 200', 'Reward WDP Member'],
    howToJoin: 'Pastikan terdaftar sebagai anggota WSP ID, gunakan marga sesuai ketentuan, lalu kirim SS bukti ke admin.',
    emblem: '/images/events/mythical-immortal-rank.png',
    emblemAlt: 'Emblem resmi Rank Mythical Immortal Mobile Legends untuk Event Internal Win Streak Party.',
  },
];

export const weeklySchedule: ScheduleItem[] = [
  {
    id: 'selasa',
    day: 'Selasa',
    time: '20.00 – 22.30 WIB',
    activity: 'Push Rank Party 5-Stack',
    mode: 'online',
    modeLabel: 'Online via Discord',
    focus: 'Epic hingga Mythical Immortal',
    notes: 'Lobi dibagi per rentang tier agar matchmaking seimbang',
  },
  {
    id: 'kamis',
    day: 'Kamis',
    time: '20.00 – 22.30 WIB',
    activity: 'Custom Room & Draft Review',
    mode: 'online',
    modeLabel: 'Online via Discord',
    focus: 'Custom Draft Pick 5v5',
    notes: 'Latih ban-pick, setup objektif, dan evaluasi singkat di voice',
  },
  {
    id: 'sabtu',
    day: 'Sabtu',
    time: '20.00 – 23.00 WIB',
    activity: 'Push Bintang Event S43',
    mode: 'special',
    modeLabel: 'Event Internal',
    focus: 'Road to Rank Immortal (S43)',
    notes: 'Sesi mabar khusus kejar target Bintang 100 & 200 bareng member WSP',
  },
  {
    id: 'minggu',
    day: 'Minggu',
    time: '19.30 – 22.00 WIB',
    activity: 'Mabar Santai & Classic',
    mode: 'online',
    modeLabel: 'Online via Discord',
    focus: 'Terbuka Semua Tier',
    notes: 'Cocok untuk member baru kenalan, coba hero baru, dan main santai',
  },
];

export const communityRulesFaq: CommunityRuleFaq[] = [
  {
    question: 'Apakah pemain tier Epic atau kasual boleh bergabung?',
    answer:
      'Boleh. Win Streak Party terbuka dari pemain kasual hingga Mythical Immortal. Lobi mabar selalu dikelompokkan berdasarkan rentang tier yang berdekatan supaya semua pemain bisa menikmati pertandingan yang seimbang.',
  },
  {
    question: 'Bagaimana aturan pembagian lane supaya tidak rebutan role?',
    answer:
      'Setiap anggota memilih role utama dan satu role cadangan saat masuk lobi Discord atau grup WA. Kapten sesi menyusun susunan 5-stack sebelum masuk room, dan anggota bergantian fleksibel jika ada dua pemain dengan role sama.',
  },
  {
    question: 'Apa aturan soal perilaku toxic, AFK, atau menyalahkan rekan setim?',
    answer:
      'Kami menerapkan prinsip zero toxic. Kritik permainan selalu dibahas secara tenang setelah pertandingan usai, bukan lewat emosi di voice atau chat dalam game. Pelanggaran berulang akan ditegur admin hingga dikeluarkan dari grup.',
  },
  {
    question: 'Apakah wajib punya skuad 5 orang untuk ikut mabar atau event internal?',
    answer:
      'Tidak wajib. Kamu bisa bergabung sebagai pemain solo; admin akan membantu memasangkan pendaftar ke party 5-stack sesuai role yang masih kosong, dan untuk event push rank seperti Road to Rank Immortal kamu bisa bermain solo maupun mabar bareng member WSP.',
  },
  {
    question: 'Apakah ada biaya pendaftaran anggota komunitas atau event internal?',
    answer:
      'Tidak ada biaya pendaftaran. Bergabung ke Win Streak Party, ikut mabar rutin online, dan berpartisipasi dalam event internal member sepenuhnya gratis.',
  },
];

export const communityEvents: CommunityEvent[] = [
  {
    id: 'road-to-rank-immortal-s43',
    title: 'Road to Rank Immortal (S43)',
    category: 'Event MLBB · S43',
    status: 'Segera Dibuka',
    featured: true,
    dateLabel: '15 Desember 2026 – 15 Februari 2027',
    format: 'Push Rank Season 43 — Capai Bintang 100 (1 WDP) & Bintang 200 (+1 WDP)',
    location: 'Online · Divisi Mobile Legends: Bang Bang WSP ID',
    quota: 'Khusus anggota resmi WSP ID dengan marga (... Berbahaya.)',
    summary:
      'Capai Bintang 100 di Season 43 dan dapatkan Weekly Diamond Pass (WDP), plus dapatkan 1 WDP lagi saat mencapai Bintang 200! Event berlangsung selama 2 bulan penuh.',
    rules: [
      'Benar-benar anggota WSP ID divisi Mobile Legends: Bang Bang.',
      'Ganti IGN kamu memakai marga (... Berbahaya.).',
      'Capai bintang 100 untuk mendapatkan 1 WDP, dan dapatkan 1 WDP lagi saat mencapai bintang 200.',
      'Kirim screenshot (SS) bukti naik rank dan tag admin.',
      'Event berlangsung 2 bulan penuh (15 Desember 2026 – 15 Februari 2027).',
    ],
    ctaLabel: 'Daftar jadi anggota WSP',
    ctaHref: '/#gabung',
    image: '/images/events/mythical-immortal-rank.png',
    imageAlt:
      'Emblem resmi Rank Mythical Immortal Mobile Legends: Bang Bang untuk event Road to Rank Immortal (S43) Win Streak Party.',
    isEmblem: true,
  },
];

export const upcomingEvents = communityEvents;

export const formRoles = [
  'EXP Laner',
  'Jungler',
  'Mid Laner',
  'Gold Laner',
  'Roamer',
  'All Role / Flex',
];

export const formTiers = [
  'Mythical Immortal',
  'Mythical Glory',
  'Mythical Honor',
  'Mythic',
  'Legend',
  'Epic ke bawah / Santai',
];

export const formPlaystyles = [
  'Kasual dan cari teman mabar santai',
  'Push rank 5-stack dengan komunikasi voice',
  'Ikut event internal (Road to Rank Immortal)',
  'Latihan custom room dan bedah draft',
];
