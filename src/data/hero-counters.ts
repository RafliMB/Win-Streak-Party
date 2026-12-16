export interface CounterItem {
  id: string;
  name: string;
  category: 'Defense' | 'Attack' | 'Magic' | 'Sepatu' | 'Battle Spell';
  effect: string;
}

export interface HeroCounterProfile {
  /** Slug hero yang efektif melawan hero ini */
  counteredBy: string[];
  /** Slug hero yang relatif lemah melawan hero ini */
  strongAgainst: string[];
  /** ID item atau battle spell counter dari mlbbCounterItems (maks. 3 slot) */
  counterItems: string[];
  /** Tips praktis menghadapi hero ini di Draft Pick & Match 5-stack */
  tips: string[];
}

export const mlbbCounterItems: Record<string, CounterItem> = {
  // Defense (13)
  'dominance-ice': {
    id: 'dominance-ice',
    name: 'Dominance Ice',
    category: 'Defense',
    effect: 'Kurangi regen/shield lawan dan perlambat attack speed di sekitar pengguna.',
  },
  'athenas-shield': {
    id: 'athenas-shield',
    name: "Athena's Shield",
    category: 'Defense',
    effect: 'Meredam ledakan burst magic instan selama beberapa detik saat terkena hit.',
  },
  'radiant-armor': {
    id: 'radiant-armor',
    name: 'Radiant Armor',
    category: 'Defense',
    effect: 'Stack Magic Defense progresif untuk menahan damage magic DPS bertubi-tubi.',
  },
  'antique-cuirass': {
    id: 'antique-cuirass',
    name: 'Antique Cuirass',
    category: 'Defense',
    effect: 'Mengurangi Physical Attack lawan setiap kali mereka menyerang memakai skill.',
  },
  'blade-armor': {
    id: 'blade-armor',
    name: 'Blade Armor',
    category: 'Defense',
    effect: 'Memantulkan damage basic attack lawan sekaligus mengurangi critical damage.',
  },
  'brute-force-breastplate': {
    id: 'brute-force-breastplate',
    name: 'Brute Force Breastplate',
    category: 'Defense',
    effect: 'Stack Adaptive Attack, Move Speed & pengurangan durasi CC saat bertarung.',
  },
  oracle: {
    id: 'oracle',
    name: 'Oracle',
    category: 'Defense',
    effect: 'Tingkatkan efek Shield & pemulihan HP +30% sekaligus beri Magic Defense.',
  },
  'queens-wings': {
    id: 'queens-wings',
    name: "Queen's Wings",
    category: 'Defense',
    effect: 'Redam damage saat HP rendah dan tambah Spell Vamp untuk bertahan dari burst.',
  },
  'thunder-belt': {
    id: 'thunder-belt',
    name: 'Thunder Belt',
    category: 'Defense',
    effect: 'Stack Hybrid Defense permanen dan basic attack slow untuk mengunci lawan lincah.',
  },
  'cursed-helmet': {
    id: 'cursed-helmet',
    name: 'Cursed Helmet',
    category: 'Defense',
    effect: 'Beri HP tebal + burn magic area di sekitar untuk menekan hero melee & clear cepat.',
  },
  'guardian-helmet': {
    id: 'guardian-helmet',
    name: 'Guardian Helmet',
    category: 'Defense',
    effect: 'Max HP sangat tinggi dan regenerasi HP besar untuk menahan poke & True Damage.',
  },
  'chastise-pauldron': {
    id: 'chastise-pauldron',
    name: 'Chastise Pauldron',
    category: 'Defense',
    effect: 'Kurangi Attack Speed penyerang dan tambah Physical Defense tinggi lawan DPS cepat.',
  },
  immortality: {
    id: 'immortality',
    name: 'Immortality',
    category: 'Defense',
    effect: 'Bangkit kembali dengan HP & shield setelah tereliminasi — aman dari kombo one-shot.',
  },

  // Attack (18)
  'sea-halberd': {
    id: 'sea-halberd',
    name: 'Sea Halberd',
    category: 'Attack',
    effect: 'Anti-heal physical plus bonus damage terhadap hero ber-HP lebih besar.',
  },
  'wind-of-nature': {
    id: 'wind-of-nature',
    name: 'Wind of Nature',
    category: 'Attack',
    effect: 'Aktifkan untuk kebal seluruh Physical Damage selama 2 detik (wajib Marksman).',
  },
  'demon-hunter-sword': {
    id: 'demon-hunter-sword',
    name: 'Demon Hunter Sword',
    category: 'Attack',
    effect: 'Basic attack memberi bonus damage sesuai sisa HP lawan — penghancur Tank tebal.',
  },
  'malefic-roar': {
    id: 'malefic-roar',
    name: 'Malefic Roar',
    category: 'Attack',
    effect: 'Penetrasi Physical Defense tinggi untuk menembus Tank/Fighter armor tebal.',
  },
  'malefic-gun': {
    id: 'malefic-gun',
    name: 'Malefic Gun',
    category: 'Attack',
    effect: 'Tambah jarak serang Basic Attack & Physical PEN untuk kite hero jarak dekat.',
  },
  'rose-gold-meteor': {
    id: 'rose-gold-meteor',
    name: 'Rose Gold Meteor',
    category: 'Attack',
    effect: 'Aktifkan shield tebal + Magic Defense saat HP rendah untuk menahan burst Assassin/Mage.',
  },
  'war-axe': {
    id: 'war-axe',
    name: 'War Axe',
    category: 'Attack',
    effect: 'Stack True Damage & Spell Vamp untuk unggul dalam duel panjang melawan Fighter/Tank.',
  },
  'hunter-strike': {
    id: 'hunter-strike',
    name: 'Hunter Strike',
    category: 'Attack',
    effect: 'Physical PEN & ledakan Movement Speed untuk mengejar atau menghindari hero lincah.',
  },
  'blade-of-the-heptaseas': {
    id: 'blade-of-the-heptaseas',
    name: 'Blade of the Heptaseas',
    category: 'Attack',
    effect: 'Burst ambush + slow 40% pada serangan pertama untuk menjatuhkan target tipis.',
  },
  'blade-of-despair': {
    id: 'blade-of-despair',
    name: 'Blade of Despair',
    category: 'Attack',
    effect: 'Physical Attack tertinggi + bonus damage ke target HP < 50% untuk eksekusi cepat.',
  },
  'endless-battle': {
    id: 'endless-battle',
    name: 'Endless Battle',
    category: 'Attack',
    effect: 'Beri True Damage setelah skill untuk menembus armor tinggi & tambah mobilitas.',
  },
  'sky-piercer': {
    id: 'sky-piercer',
    name: 'Sky Piercer',
    category: 'Attack',
    effect: 'Eksekusi instan lawan ber-HP kritis sebelum mereka sempat mengaktifkan heal/shield.',
  },
  'corrosion-scythe': {
    id: 'corrosion-scythe',
    name: 'Corrosion Scythe',
    category: 'Attack',
    effect: 'Basic attack memberi efek slow bertumpuk untuk menghentikan hero tanpa banyak dash.',
  },
  'golden-staff': {
    id: 'golden-staff',
    name: 'Golden Staff',
    category: 'Attack',
    effect: 'Gandakan pemicu efek on-hit (sinergi DHS) untuk meruntuhkan frontline ber-HP tebal.',
  },
  'haass-claws': {
    id: 'haass-claws',
    name: "Haas's Claws",
    category: 'Attack',
    effect: 'Lifesteal + Crit tinggi agar tetap bertahan saat adu pukul melawan hero DPS.',
  },
  windtalker: {
    id: 'windtalker',
    name: 'Windtalker',
    category: 'Attack',
    effect: 'Attack Speed, Move Speed & damage area cepat untuk clear wave dan rotasi kite.',
  },
  'berserkers-fury': {
    id: 'berserkers-fury',
    name: "Berserker's Fury",
    category: 'Attack',
    effect: 'Tingkatkan Crit Damage drastis untuk menjatuhkan hero sustain sebelum sempat heal.',
  },
  'great-dragon-spear': {
    id: 'great-dragon-spear',
    name: 'Great Dragon Spear',
    category: 'Attack',
    effect: 'Bonus Movement Speed besar setelah Ultimate untuk mengejar backline atau kabur.',
  },

  // Magic (16)
  'glowing-wand': {
    id: 'glowing-wand',
    name: 'Glowing Wand',
    category: 'Magic',
    effect: 'Anti-heal magic disertai efek burn berdasarkan persentase Max HP lawan.',
  },
  'winter-crown': {
    id: 'winter-crown',
    name: 'Winter Crown',
    category: 'Magic',
    effect: 'Aktifkan freeze 2 detik untuk menghindari burst/lock mematikan saat teamfight.',
  },
  'divine-glaive': {
    id: 'divine-glaive',
    name: 'Divine Glaive',
    category: 'Magic',
    effect: 'Penetrasi Magic Defense tinggi untuk tetap menumbangkan hero ber-Athena/Radiant.',
  },
  'wishing-lantern': {
    id: 'wishing-lantern',
    name: 'Wishing Lantern',
    category: 'Magic',
    effect: 'Beri bonus Magic Damage berdasarkan HP saat ini — efektif mengikis Tank ber-HP besar.',
  },
  'ice-queen-wand': {
    id: 'ice-queen-wand',
    name: 'Ice Queen Wand',
    category: 'Magic',
    effect: 'Skill memberi slow bertumpuk hingga 20% untuk menghentikan hero melee yang mengejar.',
  },
  'genius-wand': {
    id: 'genius-wand',
    name: 'Genius Wand',
    category: 'Magic',
    effect: 'Mengurangi Magic Defense lawan secara bertumpuk untuk memperkuat burst magic tim.',
  },
  'clock-of-destiny': {
    id: 'clock-of-destiny',
    name: 'Clock of Destiny',
    category: 'Magic',
    effect: 'Tambah Hybrid Defense bertumpuk + pemulihan HP/Mana saat HP rendah.',
  },
  'enchanted-talisman': {
    id: 'enchanted-talisman',
    name: 'Enchanted Talisman',
    category: 'Magic',
    effect: 'CDR +20% dan regen Mana deras agar bisa spam skill poke/CC terus-menerus.',
  },
  'lightning-truncheon': {
    id: 'lightning-truncheon',
    name: 'Lightning Truncheon',
    category: 'Magic',
    effect: 'Burst magic pantulan area + bonus Move Speed untuk poke hero yang berkumpul.',
  },
  'holy-crystal': {
    id: 'holy-crystal',
    name: 'Holy Crystal',
    category: 'Magic',
    effect: 'Lonjakan Magic Power persentase besar untuk langsung menumbangkan carry lawan.',
  },
  'blood-wings': {
    id: 'blood-wings',
    name: 'Blood Wings',
    category: 'Magic',
    effect: 'Shield otomatis tebal + bonus Move Speed agar Mage/Assassin Magic aman dari cidukan.',
  },
  'concentrated-energy': {
    id: 'concentrated-energy',
    name: 'Concentrated Energy',
    category: 'Magic',
    effect: 'Hybrid Lifesteal & bonus Magic Damage bertumpuk untuk menang duel jarak dekat.',
  },
  'feather-of-heaven': {
    id: 'feather-of-heaven',
    name: 'Feather of Heaven',
    category: 'Magic',
    effect: 'Attack Speed + Magic Damage on-hit untuk DPS berkelanjutan melawan target tebal.',
  },
  'starlium-scythe': {
    id: 'starlium-scythe',
    name: 'Starlium Scythe',
    category: 'Magic',
    effect: 'Basic attack setelah skill hasilkan True Damage tinggi yang menembus Magic Defense.',
  },
  'fleeting-time': {
    id: 'fleeting-time',
    name: 'Fleeting Time',
    category: 'Magic',
    effect: 'Kurangi CD Ultimate 30% tiap kill/assist agar skill CC/counter selalu siap tiap war.',
  },
  'flask-of-the-oasis': {
    id: 'flask-of-the-oasis',
    name: 'Flask of the Oasis',
    category: 'Magic',
    effect: 'Beri shield penyelamat otomatis saat heal/shield rekan HP rendah dari burst lawan.',
  },

  // Sepatu (7)
  'tough-boots': {
    id: 'tough-boots',
    name: 'Tough Boots',
    category: 'Sepatu',
    effect: 'Magic Defense & kurangi durasi crowd control/slow lawan sebesar 30%.',
  },
  'warrior-boots': {
    id: 'warrior-boots',
    name: 'Warrior Boots',
    category: 'Sepatu',
    effect: 'Physical Defense bertumpuk saat terkena Basic Attack — kuat di early laning Physical.',
  },
  'magic-shoes': {
    id: 'magic-shoes',
    name: 'Magic Shoes',
    category: 'Sepatu',
    effect: '+10% Cooldown Reduction agar skill escape/CC lebih cepat tersedia.',
  },
  'swift-boots': {
    id: 'swift-boots',
    name: 'Swift Boots',
    category: 'Sepatu',
    effect: '+15% Attack Speed awal untuk unggul DPS di laning & clear cepat.',
  },
  'arcane-boots': {
    id: 'arcane-boots',
    name: 'Arcane Boots',
    category: 'Sepatu',
    effect: '+10 Magic Penetration sejak early game untuk menekan target ber-HP tipis.',
  },
  'demon-shoes': {
    id: 'demon-shoes',
    name: 'Demon Shoes',
    category: 'Sepatu',
    effect: 'Regen Mana tinggi tiap eliminasi minion/hero untuk lawan poke berkepanjangan.',
  },
  'rapid-boots': {
    id: 'rapid-boots',
    name: 'Rapid Boots',
    category: 'Sepatu',
    effect: 'Movement Speed tertinggi + kurangi efek slow 35% untuk rotasi & menghindari slow.',
  },

  // Battle Spell (11)
  purify: {
    id: 'purify',
    name: 'Purify',
    category: 'Battle Spell',
    effect: 'Lepas dari crowd control (stun/airborne/taunt) dan kebal CC sesaat.',
  },
  vengeance: {
    id: 'vengeance',
    name: 'Vengeance',
    category: 'Battle Spell',
    effect: 'Kurangi damage diterima 35% dan pantulkan Magic Damage ke penyerang DPS tinggi.',
  },
  sprint: {
    id: 'sprint',
    name: 'Sprint',
    category: 'Battle Spell',
    effect: 'Kebal efek slow + bonus Movement Speed besar untuk keluar dari zona slow/kejaran.',
  },
  flicker: {
    id: 'flicker',
    name: 'Flicker',
    category: 'Battle Spell',
    effect: 'Blink instan untuk menghindari skill lock/area atau melakukan counter-initiate.',
  },
  aegis: {
    id: 'aegis',
    name: 'Aegis',
    category: 'Battle Spell',
    effect: 'Aktifkan shield instan tebal untuk meredam burst Assassin/Mage di momen kritis.',
  },
  revitalize: {
    id: 'revitalize',
    name: 'Revitalize',
    category: 'Battle Spell',
    effect: 'Panggil zona pemulihan HP tim berkelanjutan untuk menahan damage area/poke.',
  },
  petrify: {
    id: 'petrify',
    name: 'Petrify',
    category: 'Battle Spell',
    effect: 'Stun area instan 0,8 detik untuk menghentikan channeling atau mengunci hero lincah.',
  },
  flameshot: {
    id: 'flameshot',
    name: 'Flameshot',
    category: 'Battle Spell',
    effect: 'Dorong mundur (knockback) hero dive jarak dekat & eksekusi target kabur jarak jauh.',
  },
  execute: {
    id: 'execute',
    name: 'Execute',
    category: 'Battle Spell',
    effect: 'True Damage yang menembus shield untuk langsung mengeksekusi target sekarat.',
  },
  inspire: {
    id: 'inspire',
    name: 'Inspire',
    category: 'Battle Spell',
    effect: 'Lonjakan Attack Speed, Physical PEN & lifesteal untuk menang duel 1v1 cepat.',
  },
  retribution: {
    id: 'retribution',
    name: 'Retribution',
    category: 'Battle Spell',
    effect: 'Amankan Turtle/Lord serta upgrade slow/steal attack/HP melawan Jungler lawan.',
  },
};

export const heroCounterProfiles: Record<string, HeroCounterProfile> = {
  miya: {
    counteredBy: ['belerick', 'saber', 'hayabusa', 'ling', 'gatotkaca'],
    strongAgainst: ['layla', 'hanabi', 'lesley', 'zilong'],
    counterItems: ['blade-armor', 'dominance-ice', 'wind-of-nature'],
    tips: [
      'Pancing ultimate conceal-nya terlebih dahulu sebelum melepas skill lock utama.',
      'Jangan membiarkan Miya farming bebas sampai late game; tekan Gold Lane bersama Jungler & Roamer sejak menit 3.',
    ],
  },
  balmond: {
    counteredBy: ['dyrroth', 'karrie', 'valir', 'cici', 'baxia'],
    strongAgainst: ['sun', 'zilong', 'alucard', 'miya'],
    counterItems: ['sea-halberd', 'dominance-ice', 'demon-hunter-sword'],
    tips: [
      'Gunakan efek slow/knockback saat Cyclone Sweep aktif agar ia tidak bisa menempel ke carry.',
      'Waspadai combo Retribution + ultimate Lethal Counter saat kontes Turtle atau Lord.',
    ],
  },
  saber: {
    counteredBy: ['diggie', 'argus', 'benedetta', 'chou', 'khufra'],
    strongAgainst: ['fanny', 'ling', 'hayabusa', 'wanwan'],
    counterItems: ['antique-cuirass', 'wind-of-nature', 'winter-crown'],
    tips: [
      'Selalu cek semak menggunakan skill jarak jauh atau biarkan Roamer membuka map lebih dulu.',
      'Beli Wind of Nature atau Winter Crown untuk menggagalkan eksekusi Triple Sweep saat Saber melompat.',
    ],
  },
  alice: {
    counteredBy: ['baxia', 'karrie', 'dyrroth', 'alpha', 'valir'],
    strongAgainst: ['miya', 'layla', 'gord', 'hanabi'],
    counterItems: ['dominance-ice', 'sea-halberd', 'glowing-wand'],
    tips: [
      'Wajib buat item anti-heal lebih awal karena kekuatan utama Alice ada di lifesteal ultimate Blood Ode.',
      'Jaga jarak sebaran tim saat teamfight agar Alice tidak menyedot darah dari banyak target sekaligus.',
    ],
  },
  nana: {
    counteredBy: ['ling', 'hayabusa', 'lancelot', 'fanny', 'helcurt'],
    strongAgainst: ['aldous', 'chou', 'alucard', 'balmond'],
    counterItems: ['athenas-shield', 'winter-crown', 'purify'],
    tips: [
      'Pecahkan pasif Molina’s Gift terlebih dahulu lalu kejar dengan Assassin bermobilitas tinggi sebelum cooldown selesai.',
      'Hindari berdiri berdekatan di jalur sempit agar tidak terkena ledakan ultimate Molina Blitz.',
    ],
  },
  tigreal: {
    counteredBy: ['diggie', 'valir', 'akai', 'wanwan', 'valentina'],
    strongAgainst: ['miya', 'layla', 'pharsa', 'odette'],
    counterItems: ['purify', 'dominance-ice'],
    tips: [
      'Pick Diggie atau bawa battle spell Purify untuk membatalkan set-up Flicker + Implosion.',
      'Jaga posisi menyebar di sekitar semak Lord/Turtle supaya tidak tertarik sekaligus.',
    ],
  },
  alucard: {
    counteredBy: ['baxia', 'khufra', 'franco', 'minsitthar', 'saber'],
    strongAgainst: ['layla', 'gord', 'miya', 'hanabi'],
    counterItems: ['dominance-ice', 'sea-halberd', 'antique-cuirass'],
    tips: [
      'Kunci Alucard dengan stun/suppress berantai tepat saat ia melompat masuk ke backline.',
      'Anti-heal sangat mematikan sustain Alucard ketika Fission Wave aktif.',
    ],
  },
  karina: {
    counteredBy: ['kaja', 'franco', 'saber', 'eudora', 'khufra'],
    strongAgainst: ['miya', 'layla', 'claude', 'wanwan'],
    counterItems: ['athenas-shield', 'radiant-armor', 'winter-crown'],
    tips: [
      'Jangan bergantung pada basic attack saat Skill 1 Elusiveness aktif karena semua basic attack dipantulkan.',
      'Andalkan magic burst atau hard CC untuk menghentikan reset kill Karina di tengah teamfight.',
    ],
  },
  akai: {
    counteredBy: ['diggie', 'valir', 'karrie', 'claude', 'valentina'],
    strongAgainst: ['tigreal', 'atlas', 'fanny', 'lancelot'],
    counterItems: ['purify', 'demon-hunter-sword', 'malefic-roar'],
    tips: [
      'Hindari berdiri menempel di dinding saat kontes objektif agar tidak dijepit Heavy Spin.',
      'Gunakan Diggie atau Purify untuk lolos dari pin Akai di pit Turtle dan Lord.',
    ],
  },
  franco: {
    counteredBy: ['diggie', 'minotaur', 'akai', 'chou', 'benedetta'],
    strongAgainst: ['fanny', 'ling', 'hayabusa', 'joy'],
    counterItems: ['winter-crown', 'antique-cuirass'],
    tips: [
      'Berlindung di balik minion atau Tank depan, dan biasakan gerak zig-zag saat clear wave.',
      'Waspadai invasi buff menit pertama; minta Roamer atau Mid Laner menemani Jungler di buff pertama.',
    ],
  },
  bane: {
    counteredBy: ['baxia', 'dyrroth', 'saber', 'hayabusa', 'valir'],
    strongAgainst: ['sun', 'zilong', 'layla', 'hanabi'],
    counterItems: ['dominance-ice', 'athenas-shield', 'antique-cuirass'],
    tips: [
      'Cek build Bane (Physical atau Magic) sebelum menentukan item defense Athena’s Shield atau Antique Cuirass.',
      'Jangan membiarkan Bane free push di side lane karena pasifnya merontokkan turret dengan sangat cepat.',
    ],
  },
  bruno: {
    counteredBy: ['belerick', 'lolita', 'saber', 'hayabusa', 'brody'],
    strongAgainst: ['layla', 'hanabi', 'miya', 'irithel'],
    counterItems: ['blade-armor', 'antique-cuirass', 'wind-of-nature'],
    tips: [
      'Gunakan Lolita untuk memantulkan bola Bruno dan Belerick untuk membalas critical basic attack-nya.',
      'Tahan teamfight menyebar agar ultimate Worldie tidak memantul berkali-kali antar anggota tim.',
    ],
  },
  clint: {
    counteredBy: ['brody', 'hayabusa', 'saber', 'ling', 'lolita'],
    strongAgainst: ['miya', 'layla', 'hanabi', 'moskov'],
    counterItems: ['antique-cuirass', 'wind-of-nature', 'blade-armor'],
    tips: [
      'Hindari berdiri sejajar di belakang minion saat laning agar tidak terkena tembakan pasif jarak jauh.',
      'Incar Clint lewat flank dengan Assassin burst karena mobilitas escape-nya terbatas pada satu dash.',
    ],
  },
  rafaela: {
    counteredBy: ['baxia', 'atlas', 'tigreal', 'saber', 'helcurt'],
    strongAgainst: ['natalia', 'aamon', 'lesley', 'yve'],
    counterItems: ['dominance-ice', 'sea-halberd', 'glowing-wand'],
    tips: [
      'Beli anti-heal untuk menekan sustain heal tim lawan dan paksa hard engage ke arah carry-nya.',
      'Waspadai pasif stun/slow dan hindari mengejar Rafaela terlalu dalam tanpa informasi posisi musuh.',
    ],
  },
  eudora: {
    counteredBy: ['benedetta', 'lancelot', 'diggie', 'chou', 'kagura'],
    strongAgainst: ['miya', 'layla', 'fanny', 'obsidia'],
    counterItems: ['athenas-shield', 'purify', 'winter-crown'],
    tips: [
      'Athena’s Shield hampir selalu menggagalkan combo one-shot Eudora di mid-late game.',
      'Jangan pernah masuk semak sendirian tanpa vision ketika Eudora menghilang dari minimap.',
    ],
  },
  zilong: {
    counteredBy: ['gatotkaca', 'belerick', 'khufra', 'saber', 'thamuz'],
    strongAgainst: ['layla', 'gord', 'pharsa', 'hanabi'],
    counterItems: ['blade-armor', 'dominance-ice', 'wind-of-nature'],
    tips: [
      'Selalu awasi side lane saat late game karena Zilong sangat berbahaya melakukan split push.',
      'Kunci Zilong dengan CC instan atau Blade Armor tepat ketika ia memakai Supreme Warrior untuk masuk.',
    ],
  },
  fanny: {
    counteredBy: ['khufra', 'franco', 'kaja', 'saber', 'minsitthar'],
    strongAgainst: ['layla', 'pharsa', 'zetian', 'gord'],
    counterItems: ['antique-cuirass', 'wind-of-nature', 'winter-crown'],
    tips: [
      'Invade buff ungu sejak menit pertama bersama Roamer & Mid Laner agar energi Fanny cepat habis.',
      'Simpan skill Suppress (Franco/Kaja) atau Anti-Dash (Khufra/Minsitthar) sampai Fanny masuk kabel ke backline.',
    ],
  },
  layla: {
    counteredBy: ['hayabusa', 'ling', 'fanny', 'saber', 'natalia'],
    strongAgainst: ['miya', 'hanabi', 'bruno', 'balmond'],
    counterItems: ['blade-armor', 'wind-of-nature', 'dominance-ice'],
    tips: [
      'Tutup game lebih cepat atau gank Gold Lane berulang kali karena Layla tidak memiliki skill dash.',
      'Jangan beri akses front-to-back gratis di late game; selalu cari sudut flank ke belakang Tank lawan.',
    ],
  },
  minotaur: {
    counteredBy: ['diggie', 'valir', 'karrie', 'baxia', 'valentina'],
    strongAgainst: ['tigreal', 'franco', 'miya', 'layla'],
    counterItems: ['dominance-ice', 'sea-halberd', 'purify'],
    tips: [
      'Pick Diggie atau simpan Purify untuk membatalkan airborne berantai dari Minoan Fury.',
      'Gunakan anti-heal karena Motivation Roar memberikan sustain HP yang signifikan dalam war panjang.',
    ],
  },
  lolita: {
    counteredBy: ['diggie', 'valir', 'akai', 'chou', 'valentina'],
    strongAgainst: ['change', 'kimmy', 'cyclops', 'obsidia'],
    counterItems: ['purify', 'malefic-roar'],
    tips: [
      'Jangan membuang skill proyektil (seperti ult Chang’e atau Granger) saat tameng Guardian’s Reflection aktif.',
      'Batalkan charge ultimate Noumenon Blast menggunakan CC cepat atau dorongan Akai/Valir.',
    ],
  },
  hayabusa: {
    counteredBy: ['saber', 'franco', 'kaja', 'minsitthar', 'khufra'],
    strongAgainst: ['layla', 'pharsa', 'zetian', 'novaria'],
    counterItems: ['wind-of-nature', 'winter-crown', 'antique-cuirass'],
    tips: [
      'Berdiri dekat rekan tim atau minion saat terkena Shadow Kill agar damage ultimate-nya terbagi.',
      'Aktifkan Winter Crown atau Wind of Nature segera begitu Hayabusa menandai dengan 4 stack Shadow Mark.',
    ],
  },
  freya: {
    counteredBy: ['minsitthar', 'esmeralda', 'phoveus', 'baxia', 'valir'],
    strongAgainst: ['zilong', 'alucard', 'miya', 'layla'],
    counterItems: ['dominance-ice', 'sea-halberd', 'antique-cuirass'],
    tips: [
      'Esmeralda menyedot shield Freya dengan cepat, sedangkan Minsitthar menghentikan lompatan Skill 2-nya.',
      'Mundur sesaat (kite) ketika Valkyrie Descent aktif, lalu serang balik begitu durasi ultimate habis.',
    ],
  },
  gord: {
    counteredBy: ['hayabusa', 'ling', 'fanny', 'helcurt', 'lancelot'],
    strongAgainst: ['hylos', 'belerick', 'uranus', 'gloo'],
    counterItems: ['radiant-armor', 'athenas-shield', 'purify'],
    tips: [
      'Gord tidak bisa bergerak saat menembakkan Mystic Gush; manfaatkan momen itu untuk flank dari samping.',
      'Hindari bertarung di lorong sempit jungle agar tidak terkena stun Mystic Projectile dan True Damage pasif.',
    ],
  },
  natalia: {
    counteredBy: ['rafaela', 'hylos', 'saber', 'kaja', 'jawhead'],
    strongAgainst: ['layla', 'pharsa', 'lesley', 'gord'],
    counterItems: ['wind-of-nature', 'antique-cuirass', 'winter-crown'],
    tips: [
      'Gunakan Rafaela atau hero AoE di sekitar carry untuk membongkar kamuflase Natalia sebelum ia menyerang.',
      'Selalu bergerak berdekatan bersama Roamer di mid-late game agar carry tidak terculik sendirian.',
    ],
  },
  kagura: {
    counteredBy: ['hayabusa', 'ling', 'fanny', 'lancelot', 'helcurt'],
    strongAgainst: ['eudora', 'aurora', 'layla', 'pharsa'],
    counterItems: ['athenas-shield', 'radiant-armor', 'winter-crown'],
    tips: [
      'Pancing skill anti-CC Rasho Umbrella Flee terlebih dahulu sebelum melepas crowd control utama.',
      'Athena’s Shield sangat efektif meredam combo Yin Yang Overturn Kagura.',
    ],
  },
  chou: {
    counteredBy: ['minsitthar', 'phoveus', 'diggie', 'martis', 'silvanna'],
    strongAgainst: ['pharsa', 'layla', 'gord', 'eudora'],
    counterItems: ['antique-cuirass', 'purify', 'wind-of-nature'],
    tips: [
      'Pick Phoveus atau Minsitthar agar setiap dash Jeet Kune Do dan Shunpo Chou langsung terhukum.',
      'Simpan Purify untuk membatalkan tendangan The Way of Dragon sebelum diarahkan ke turret atau kerumunan musuh.',
    ],
  },
  sun: {
    counteredBy: ['ruby', 'terizla', 'x-borg', 'silvanna', 'alpha'],
    strongAgainst: ['esmeralda', 'aldous', 'miya', 'lesley'],
    counterItems: ['dominance-ice', 'blade-armor', 'antique-cuirass'],
    tips: [
      'Hero spell vamp AoE seperti Ruby, Alpha, dan Terizla justru panen lifesteal dari bayangan doppelganger Sun.',
      'Jaga lane minion tetap ter-clear agar Sun tidak mencuri turret lewat split push saat tim berkumpul di Lord.',
    ],
  },
  alpha: {
    counteredBy: ['baxia', 'valir', 'dyrroth', 'cici', 'karrie'],
    strongAgainst: ['gloo', 'sun', 'uranus', 'hylos'],
    counterItems: ['dominance-ice', 'sea-halberd', 'antique-cuirass'],
    tips: [
      'Wajib beli Dominance Ice atau Sea Halberd untuk memangkas heal Force Swing Alpha.',
      'Pecah formasi tim supaya tidak terkena Spear of Alpha secara bersamaan dalam satu garis lurus.',
    ],
  },
  ruby: {
    counteredBy: ['baxia', 'phoveus', 'minsitthar', 'dyrroth', 'valir'],
    strongAgainst: ['sun', 'alucard', 'guinevere', 'fanny'],
    counterItems: ['dominance-ice', 'sea-halberd', 'glowing-wand'],
    tips: [
      'Phoveus mendapatkan reset pasif terus-menerus dari lompatan pasif Ruby, sementara Baxia memangkas spell vamp-nya.',
      'Hindari berdiri berkerumun di depan turret atau pit objektif agar tidak tertarik Flicker + I’m Offended!',
    ],
  },
  'yi-sun-shin': {
    counteredBy: ['hayabusa', 'ling', 'saber', 'kaja', 'franco'],
    strongAgainst: ['natalia', 'aamon', 'lesley', 'layla'],
    counterItems: ['antique-cuirass', 'blade-armor', 'wind-of-nature'],
    tips: [
      'Invade hutan di early game karena Yi Sun-shin butuh waktu scaling item untuk mendominasi teamfight.',
      'Gunakan Assassin burst cepat sebelum ia sempat memainkan combo pasif ganti senjata jarak dekat-jauh.',
    ],
  },
  moskov: {
    counteredBy: ['belerick', 'saber', 'hayabusa', 'brody', 'lolita'],
    strongAgainst: ['miya', 'layla', 'claude', 'hanabi'],
    counterItems: ['blade-armor', 'dominance-ice', 'wind-of-nature'],
    tips: [
      'Jangan pernah berdiri membelakangi dinding saat berduel dengan Moskov untuk menghindari stun Spear of Misery.',
      'Belerick + Blade Armor sangat efektif memantulkan kecepatan serang Moskov di mid-late game.',
    ],
  },
  johnson: {
    counteredBy: ['diggie', 'grock', 'akai', 'martis', 'zhask'],
    strongAgainst: ['layla', 'gord', 'miya', 'hanabi'],
    counterItems: ['athenas-shield', 'purify', 'divine-glaive'],
    tips: [
      'Gunakan tembok Grock, pasif telur Diggie, atau spawn Zhask untuk memblokir jalur tabrakan mobil Johnson.',
      'Selalu pantau minimap saat Johnson menghilang dan jangan jalan sendiri di lane terbuka.',
    ],
  },
  cyclops: {
    counteredBy: ['lolita', 'hayabusa', 'ling', 'lancelot', 'harley'],
    strongAgainst: ['fanny', 'harith', 'joy', 'wanwan'],
    counterItems: ['radiant-armor', 'athenas-shield', 'glowing-wand'],
    tips: [
      'Radiant Armor meredam serangan beruntun Planets Attack Cyclops jauh lebih efektif daripada Athena’s Shield.',
      'Lolita mampu memantulkan bola-bola dan Star Power Lockdown Cyclops balik ke arahnya.',
    ],
  },
  estes: {
    counteredBy: ['baxia', 'luo-yi', 'atlas', 'tigreal', 'carmilla'],
    strongAgainst: ['gord', 'yve', 'novaria', 'valir'],
    counterItems: ['dominance-ice', 'sea-halberd', 'glowing-wand'],
    tips: [
      'Prioritaskan item anti-heal di item pertama atau kedua; Luo Yi & Carmilla menghukum keras tim yang berkumpul di sekitar Estes.',
      'Paksa Estes menggunakan Blessing of Moon Goddess sebelum kontes Lord, lalu re-engage saat cooldown.',
    ],
  },
  hilda: {
    counteredBy: ['karrie', 'dyrroth', 'valir', 'baxia', 'cici'],
    strongAgainst: ['fanny', 'ling', 'aamon', 'hayabusa'],
    counterItems: ['dominance-ice', 'sea-halberd', 'malefic-roar'],
    tips: [
      'Temani Jungler di menit pertama dengan Roamer & Mid Laner agar Hilda gagal mengganggu buff awal.',
      'Tarik pertarungan menjauh dari semak karena Hilda mendapat shield dan regenerasi HP saat masuk rumput.',
    ],
  },
  aurora: {
    counteredBy: ['diggie', 'chou', 'lancelot', 'kagura', 'benedetta'],
    strongAgainst: ['miya', 'layla', 'alucard', 'obsidia'],
    counterItems: ['athenas-shield', 'purify', 'winter-crown'],
    tips: [
      'Hitung pasif Frosty Breeze-nya (efek freeze anti-mati) sebelum menghabiskan seluruh ultimate di satu target.',
      'Athena’s Shield dan Purify membuat burst freeze Aurora jauh lebih mudah bertahan.',
    ],
  },
  'lapu-lapu': {
    counteredBy: ['esmeralda', 'dyrroth', 'yu-zhong', 'cici', 'phoveus'],
    strongAgainst: ['pharsa', 'layla', 'yve', 'sora'],
    counterItems: ['antique-cuirass', 'dominance-ice', 'sea-halberd'],
    tips: [
      'Hindari mengadu damage di tengah area tebasan Raging Slash saat mode Heavy Sword aktif.',
      'Esmeralda menyerap shield pasif Lapu-Lapu, sementara Cici mudah meng-kite gerakannya di EXP Lane.',
    ],
  },
  vexana: {
    counteredBy: ['ling', 'hayabusa', 'fanny', 'lancelot', 'helcurt'],
    strongAgainst: ['gloo', 'sun', 'estes', 'hylos'],
    counterItems: ['athenas-shield', 'radiant-armor', 'winter-crown'],
    tips: [
      'Jangan berdiri rapat di dekat wave minion karena pasif Nether Touch meledak berantai saat target mati.',
      'Serang Vexana langsung menggunakan Assassin dive saat Skill 1 Deathly Grasp sedang cooldown.',
    ],
  },
  roger: {
    counteredBy: ['khufra', 'saber', 'kaja', 'franco', 'gatotkaca'],
    strongAgainst: ['layla', 'miya', 'gord', 'hanabi'],
    counterItems: ['antique-cuirass', 'blade-armor', 'wind-of-nature'],
    tips: [
      'Jangan bertarung memaksakan diri saat HP di bawah 40% karena mode serigala Roger mendapat bonus damage besar.',
      'Kunci Roger dengan hard CC tepat saat ia melompat masuk dalam wujud serigala.',
    ],
  },
  karrie: {
    counteredBy: ['lolita', 'saber', 'hayabusa', 'claude', 'brody'],
    strongAgainst: ['hylos', 'fredrinn', 'barats', 'gloo'],
    counterItems: ['dominance-ice', 'blade-armor', 'wind-of-nature'],
    tips: [
      'Karena True Damage pasif menembus armor, fokus kurangi attack speed Karrie dengan Dominance Ice dan burst cepat.',
      'Jarak tembak Karrie relatif pendek — manfaatkan Marksman/Mage jarak jauh atau Assassin untuk menumbangkannya.',
    ],
  },
  gatotkaca: {
    counteredBy: ['karrie', 'diggie', 'valir', 'lunox', 'baxia'],
    strongAgainst: ['miya', 'zilong', 'moskov', 'wanwan'],
    counterItems: ['glowing-wand', 'sea-halberd', 'divine-glaive'],
    tips: [
      'Hindari memukul Gatotkaca dengan basic attack physical sembarangan karena pasif Rage justru mengisi heal dan defense-nya.',
      'Gunakan damage Magic (Lunox/Valir) atau True Damage (Karrie) sambil menjaga jarak dari lingkaran Avatar of the Guardian.',
    ],
  },
  harley: {
    counteredBy: ['lolita', 'hayabusa', 'saber', 'kagura', 'eudora'],
    strongAgainst: ['layla', 'gord', 'miya', 'hanabi'],
    counterItems: ['radiant-armor', 'winter-crown', 'athenas-shield'],
    tips: [
      'Radiant Armor meredam penuh kartu Poker Trick Harley sehingga ledakan ring ultimate jauh berkurang.',
      'Beri tanda lokasi topi Space Escape-nya dan tunggu Harley kembali atau aktifkan Winter Crown sebelum cincin meledak.',
    ],
  },
  irithel: {
    counteredBy: ['belerick', 'saber', 'hayabusa', 'brody', 'lolita'],
    strongAgainst: ['layla', 'hanabi', 'miya', 'balmond'],
    counterItems: ['blade-armor', 'dominance-ice', 'wind-of-nature'],
    tips: [
      'Belerick dan Blade Armor memantulkan tembakan sambil jalan Irithel dengan sangat efektif.',
      'Tekan Gold Lane sejak early game dan jangan beri ruang kiting gratis saat Heavy Crossbow aktif.',
    ],
  },
  grock: {
    counteredBy: ['karrie', 'valir', 'lunox', 'dyrroth', 'claude'],
    strongAgainst: ['johnson', 'tigreal', 'atlas', 'guinevere'],
    counterItems: ['malefic-roar', 'demon-hunter-sword', 'divine-glaive'],
    tips: [
      'Hindari melempar CC ke Grock ketika ia sedang charging Power of Nature di dekat dinding (kebal CC).',
      'Jaga jarak dari tembok dan gunakan Magic/True Damage karena pasif Grock menumpuk Physical Defense sangat tinggi.',
    ],
  },
  argus: {
    counteredBy: ['valir', 'akai', 'franco', 'kaja', 'diggie'],
    strongAgainst: ['saber', 'alucard', 'zilong', 'miya'],
    counterItems: ['dominance-ice', 'wind-of-nature', 'winter-crown'],
    tips: [
      'Jangan pernah beradu pukulan saat sayap Eternal Evil menyala — mundur 4 detik dengan slow/knockback lalu habisi.',
      'Suppress dari Franco atau Kaja memaksa Argus kehilangan jendela serang selama ultimate-nya aktif.',
    ],
  },
  odette: {
    counteredBy: ['guinevere', 'chou', 'kadita', 'franco', 'akai'],
    strongAgainst: ['miya', 'layla', 'hanabi', 'gord'],
    counterItems: ['athenas-shield', 'radiant-armor', 'winter-crown'],
    tips: [
      'Simpan skill knock-up, knockback, atau suppress untuk langsung membatalkan channeling Swan Song.',
      'Jangan berdiri bergerombol di pit Turtle/Lord sebelum ultimate Odette dipastikan cooldown.',
    ],
  },
  lancelot: {
    counteredBy: ['khufra', 'minsitthar', 'phoveus', 'saber', 'kaja'],
    strongAgainst: ['layla', 'gord', 'pharsa', 'eudora'],
    counterItems: ['antique-cuirass', 'wind-of-nature', 'winter-crown'],
    tips: [
      'Minsitthar dan Khufra langsung mematikan rantai dash Puncture Lancelot di teamfight.',
      'Jangan berdiri segaris dengan minion atau creep agar Lancelot tidak mendapat reset dash gratis.',
    ],
  },
  diggie: {
    counteredBy: ['hilda', 'helcurt', 'saber', 'hayabusa', 'ling'],
    strongAgainst: ['tigreal', 'atlas', 'minotaur', 'guinevere'],
    counterItems: ['athenas-shield', 'radiant-armor'],
    tips: [
      'Pick Roamer/EXP bertipe damage atau poke daripada tank setter yang sepenuhnya bergantung pada 1 momen CC.',
      'Pancing Time Journey dengan ancaman skill kecil, lalu masuk menggunakan combo utama setelah perisai anti-CC hilang.',
    ],
  },
  hylos: {
    counteredBy: ['karrie', 'valir', 'alpha', 'lunox', 'cici'],
    strongAgainst: ['natalia', 'fanny', 'ling', 'miya'],
    counterItems: ['demon-hunter-sword', 'glowing-wand', 'sea-halberd'],
    tips: [
      'Item berbasis persentase HP (Demon Hunter Sword & Glowing Wand) mencairkan HP raksasa Hylos dengan cepat.',
      'Hindari bertarung di atas jalur karpet Glorious Pathway karena tim lawan mendapat speed dan regen tambahan.',
    ],
  },
  zhask: {
    counteredBy: ['claude', 'hayabusa', 'ling', 'esmeralda', 'nolan'],
    strongAgainst: ['johnson', 'alucard', 'aldous', 'miya'],
    counterItems: ['radiant-armor', 'athenas-shield', 'winter-crown'],
    tips: [
      'Jangan memaksa war di depan Nightmaric Spawn raksasa; mundur sejenak sampai durasi ultimate Zhask habis lalu kejar tubuh aslinya.',
      'Radiant Armor sangat ampuh menahan laser DPS spawn Zhask.',
    ],
  },
  helcurt: {
    counteredBy: ['hylos', 'saber', 'khufra', 'eudora', 'kaja'],
    strongAgainst: ['pharsa', 'zetian', 'novaria', 'diggie'],
    counterItems: ['antique-cuirass', 'wind-of-nature', 'winter-crown'],
    tips: [
      'Saat layar gelap karena Dark Night Falls, segera berkumpul dekat Roamer atau turret — jangan jalan sendiri.',
      'Hero bertipe tanky atau burst instan seperti Saber & Eudora mudah menghukum Helcurt yang masuk ke backline.',
    ],
  },
  pharsa: {
    counteredBy: ['helcurt', 'fanny', 'ling', 'hayabusa', 'chou'],
    strongAgainst: ['layla', 'marcel', 'estes', 'gord'],
    counterItems: ['athenas-shield', 'winter-crown'],
    tips: [
      'Pharsa diam di tempat saat Feathered Air Strike aktif; langsung terjun dengan Assassin atau tendang memakai Chou.',
      'Waspadai rotasi cepat mode burung Wings by Wings — selalu beri ping saat Pharsa hilang dari Mid Lane.',
    ],
  },
  lesley: {
    counteredBy: ['saber', 'hayabusa', 'ling', 'natalia', 'brody'],
    strongAgainst: ['hylos', 'grock', 'uranus', 'fredrinn'],
    counterItems: ['blade-armor', 'winter-crown'],
    tips: [
      'Karena tembakan pasif Lesley adalah True Damage, defense armor biasa kurang efektif — fokus beli item HP atau langsung lock dengan Assassin.',
      'Tekan Gold Lane sejak menit awal sebelum Lesley menyelesaikan item Berserker’s Fury & Blade of Despair.',
    ],
  },
  jawhead: {
    counteredBy: ['diggie', 'valir', 'martis', 'akai', 'benedetta'],
    strongAgainst: ['natalia', 'layla', 'gord', 'miya'],
    counterItems: ['antique-cuirass', 'purify', 'wind-of-nature'],
    tips: [
      'Hati-hati masuk semak early game karena lemparan Ejector Jawhead bisa langsung menyeret carry ke arah tim lawan.',
      'Gunakan hero anti-CC (Martis/Diggie/Valir) untuk menggagalkan inisiasi Unstoppable Force.',
    ],
  },
  angela: {
    counteredBy: ['baxia', 'luo-yi', 'esmeralda', 'kaja', 'franco'],
    strongAgainst: ['saber', 'hayabusa', 'gusion', 'harley'],
    counterItems: ['dominance-ice', 'sea-halberd', 'glowing-wand'],
    tips: [
      'Anti-heal memotong drastis shield dan heal Heartguard yang menempel pada core musuh.',
      'Esmeralda mampu menyerap shield besar Angela, sementara split pressure memaksa Angela salah waktu saat ultimate.',
    ],
  },
  gusion: {
    counteredBy: ['khufra', 'minsitthar', 'saber', 'lolita', 'franco'],
    strongAgainst: ['layla', 'gord', 'marcel', 'pharsa'],
    counterItems: ['athenas-shield', 'radiant-armor', 'winter-crown'],
    tips: [
      'Hindari terkena lemparan belati Skill 1 Sword Spike; jika sudah tertandai, bersiap aktifkan Winter Crown atau blink ke arah teman.',
      'Athena’s Shield atau Radiant Armor sangat membantu carry bertahan dari burst 10 belati Gusion.',
    ],
  },
  valir: {
    counteredBy: ['ling', 'hayabusa', 'fanny', 'kagura', 'kadita'],
    strongAgainst: ['tigreal', 'atlas', 'hylos', 'barats'],
    counterItems: ['radiant-armor', 'athenas-shield'],
    tips: [
      'Valir sangat kuat menahan hero jarak dekat yang berjalan lurus; counter dengan Assassin cepat atau Mage burst jarak jauh.',
      'Pancing skill Vengeance Flame (anti-CC bawaan) sebelum menginvestasikan crowd control utama.',
    ],
  },
  martis: {
    counteredBy: ['phoveus', 'kaja', 'franco', 'minsitthar', 'karrie'],
    strongAgainst: ['tigreal', 'atlas', 'chou', 'kalea'],
    counterItems: ['antique-cuirass', 'dominance-ice', 'wind-of-nature'],
    tips: [
      'Jangan buang skill stun saat Martis sedang mengayun Mortal Coil karena ia kebal CC dan mendapat damage reduction.',
      'Hindari memberi kill mudah saat HP sekarat agar Decimation tidak ter-reset terus-menerus.',
    ],
  },
  uranus: {
    counteredBy: ['baxia', 'karrie', 'dyrroth', 'alpha', 'esmeralda'],
    strongAgainst: ['chou', 'paquito', 'lapu-lapu', 'benedetta'],
    counterItems: ['dominance-ice', 'sea-halberd', 'glowing-wand'],
    tips: [
      'Jangan mengejar Uranus sendirian tanpa anti-heal dan burst — ia memang memancing musuh buang waktu.',
      'Gunakan Baxia, Dyrroth, atau Karrie + anti-heal untuk langsung memutus regenerasi stack Radiance-nya.',
    ],
  },
  hanabi: {
    counteredBy: ['saber', 'hayabusa', 'ling', 'brody', 'belerick'],
    strongAgainst: ['tigreal', 'atlas', 'selena', 'aurora'],
    counterItems: ['blade-armor', 'dominance-ice', 'wind-of-nature'],
    tips: [
      'Pecahkan shield putih Hanabi terlebih dahulu karena selama ada shield ia kebal terhadap seluruh CC.',
      'Jangan berdiri rapat dengan rekan tim atau minion supaya pantulan basic attack tidak menguras darah satu tim.',
    ],
  },
  change: {
    counteredBy: ['lolita', 'baxia', 'ling', 'hayabusa', 'fanny'],
    strongAgainst: ['layla', 'gord', 'uranus', 'hylos'],
    counterItems: ['radiant-armor', 'athenas-shield'],
    tips: [
      'Lolita adalah counter paling telak karena seluruh hujan meteor Meteor Shower bisa dipantulkan balik.',
      'Radiant Armor membuat damage ultimate Chang’e turun drastis; segera flank dari samping saat ia menembak lurus.',
    ],
  },
  kaja: {
    counteredBy: ['valir', 'diggie', 'grock', 'valentina', 'pharsa'],
    strongAgainst: ['fanny', 'ling', 'hayabusa', 'joy'],
    counterItems: ['athenas-shield', 'winter-crown'],
    tips: [
      'Divine Judgment adalah efek Suppress (tidak bisa dilepas Purify), jadi jaga jarak dari jangkauan Flicker Kaja.',
      'Pantau cooldown Flicker Kaja dan biarkan Tank depan mengawal carry saat kontes objektif.',
    ],
  },
  selena: {
    counteredBy: ['diggie', 'kagura', 'wanwan', 'hanabi', 'ling'],
    strongAgainst: ['layla', 'pharsa', 'gord', 'novaria'],
    counterItems: ['athenas-shield', 'purify', 'winter-crown'],
    tips: [
      'Jangan berjalan lurus di area sungai atau mid tanpa vision; gerak menyamping untuk menghindari panah Abyssal Arrow.',
      'Bawa Purify atau pick Diggie/Kagura agar stun panjang Selena langsung batal.',
    ],
  },
  aldous: {
    counteredBy: ['chou', 'franco', 'kaja', 'melissa', 'masha'],
    strongAgainst: ['layla', 'gord', 'miya', 'pharsa'],
    counterItems: ['wind-of-nature', 'winter-crown', 'antique-cuirass'],
    tips: [
      'Freeze lane di early game bersama EXP Laner untuk menahan perolehan stack Soul Steal Aldous.',
      'Begitu mata Chase Fate muncul di atas kepala carry, segera kumpul dengan Roamer dan siapkan Wind of Nature / Winter Crown.',
    ],
  },
  claude: {
    counteredBy: ['lesley', 'brody', 'saber', 'kaja', 'belerick'],
    strongAgainst: ['hylos', 'akai', 'grock', 'zhask'],
    counterItems: ['blade-armor', 'dominance-ice', 'wind-of-nature'],
    tips: [
      'Pantau bayangan Battle Mirror Image agar tahu arah kabur Claude saat Blazing Duet selesai.',
      'Blade Armor + Dominance Ice atau stun instan saat Claude masuk langsung mematahkan teamfight-nya.',
    ],
  },
  vale: {
    counteredBy: ['ling', 'hayabusa', 'fanny', 'lancelot', 'helcurt'],
    strongAgainst: ['layla', 'miya', 'hanabi', 'estes'],
    counterItems: ['athenas-shield', 'winter-crown', 'purify'],
    tips: [
      'Vale sangat lemah bila di-dive dari belakang karena tidak memiliki skill dash.',
      'Athena’s Shield dan posisi menyebar mencegah satu tim terhapus oleh combo Windblow + Windstorm.',
    ],
  },
  leomord: {
    counteredBy: ['valir', 'khufra', 'akai', 'baxia', 'karrie'],
    strongAgainst: ['miya', 'layla', 'hanabi', 'zilong'],
    counterItems: ['antique-cuirass', 'dominance-ice', 'wind-of-nature'],
    tips: [
      'Jauhkan atau ganggu Leomord saat ia memanggil kuda Barbiel — tanpa kuda, ancamannya turun drastis.',
      'Hindari duel saat HP di bawah 50% karena pasif Leomord menghasilkan critical pasti.',
    ],
  },
  lunox: {
    counteredBy: ['lolita', 'franco', 'kaja', 'ling', 'hayabusa'],
    strongAgainst: ['hylos', 'gatotkaca', 'barats', 'grock'],
    counterItems: ['radiant-armor', 'athenas-shield', 'winter-crown'],
    tips: [
      'Pancing mode cahaya Brilliance (kebal damage) terlebih dahulu sebelum melempar skill eksekusi.',
      'Radiant Armor mengurangi DPS tembakan Chaos Assault beruntun milik Lunox.',
    ],
  },
  hanzo: {
    counteredBy: ['ling', 'fanny', 'natalia', 'hayabusa', 'helcurt'],
    strongAgainst: ['layla', 'gord', 'miya', 'pharsa'],
    counterItems: ['wind-of-nature', 'antique-cuirass', 'winter-crown'],
    tips: [
      'Gunakan Assassin bermobilitas tinggi (Ling/Fanny/Natalia) untuk langsung memburu tubuh asli Hanzo saat bayangannya menyerang.',
      'Jika bayangan Hanzo terlalu maju, hancurkan cepat agar tubuh aslinya terkena stun dan efek slow berat.',
    ],
  },
  belerick: {
    counteredBy: ['karrie', 'valir', 'lunox', 'dyrroth', 'alpha'],
    strongAgainst: ['miya', 'moskov', 'claude', 'obsidia'],
    counterItems: ['demon-hunter-sword', 'glowing-wand', 'sea-halberd'],
    tips: [
      'Jangan pilih Marksman attack speed murni melawan Belerick; gunakan Karrie, Brody, atau damage Magic (Lunox/Valir).',
      'Beli anti-heal dan tetap jaga jarak agar tidak terkena taunt Wrath of Dryad.',
    ],
  },
  kimmy: {
    counteredBy: ['lolita', 'hayabusa', 'ling', 'saber', 'lancelot'],
    strongAgainst: ['hylos', 'balmond', 'belerick', 'uranus'],
    counterItems: ['radiant-armor', 'athenas-shield', 'blade-armor'],
    tips: [
      'Lolita memblokir dan memantulkan seluruh rentetan tembakan Kimmy sekaligus ultimate Maximum Charge.',
      'Radiant Armor wajib untuk menahan magic DPS Kimmy yang mengenai target berkali-kali per detik.',
    ],
  },
  thamuz: {
    counteredBy: ['valir', 'baxia', 'cici', 'karrie', 'dyrroth'],
    strongAgainst: ['zilong', 'alucard', 'sun', 'argus'],
    counterItems: ['dominance-ice', 'sea-halberd', 'antique-cuirass'],
    tips: [
      'Jangan pernah berdiri diam beradu pukul ketika Cauterant Inferno menyala — mundur dan kite sampai api hilang.',
      'Dominance Ice dan Sea Halberd adalah item wajib agar sustain HP Thamuz tidak tak terkendali.',
    ],
  },
  harith: {
    counteredBy: ['minsitthar', 'phoveus', 'esmeralda', 'khufra', 'kaja'],
    strongAgainst: ['layla', 'gord', 'miya', 'brody'],
    counterItems: ['radiant-armor', 'dominance-ice', 'glowing-wand'],
    tips: [
      'Minsitthar dan Phoveus langsung mematikan spam dash Chrono Dash Harith di dalam Zaman Force.',
      'Esmeralda menyerap shield Harith setiap kali ia dash, dan Radiant Armor menahan rentetan magic damage-nya.',
    ],
  },
  minsitthar: {
    counteredBy: ['valir', 'diggie', 'karrie', 'dyrroth', 'alpha'],
    strongAgainst: ['fanny', 'ling', 'joy', 'arlott'],
    counterItems: ['antique-cuirass', 'dominance-ice', 'purify'],
    tips: [
      'Jangan panik spam tombol dash di dalam lingkaran King’s Calling — keluar dengan jalan kaki/movement speed atau dorong balik memakai Valir.',
      'Waspadai jangkauan tombak Spear of Glory saat membersihkan wave.',
    ],
  },
  kadita: {
    counteredBy: ['diggie', 'chou', 'kagura', 'lancelot', 'martis'],
    strongAgainst: ['odette', 'pharsa', 'layla', 'miya'],
    counterItems: ['athenas-shield', 'winter-crown', 'purify'],
    tips: [
      'Athena’s Shield meredam ledakan Rough Waves sehingga carry tetap hidup untuk membalas.',
      'Selalu waspadai semak di jalur rotasi karena combo Petrify + Rough Waves sangat mematikan bila tertangkap lengah.',
    ],
  },
  faramis: {
    counteredBy: ['valentina', 'valir', 'luo-yi', 'akai', 'baxia'],
    strongAgainst: ['gloo', 'atlas', 'tigreal', 'sun'],
    counterItems: ['dominance-ice', 'glowing-wand', 'athenas-shield'],
    tips: [
      'Pick Valentina untuk mencuri Cult Altar, atau dorong tim musuh keluar dari jangkauan nyawa tambahan memakai Akai/Valir.',
      'Pancing Cult Altar lebih dulu, tarik mundur 6 detik, lalu serang ulang saat ultimate Faramis cooldown.',
    ],
  },
  badang: {
    counteredBy: ['diggie', 'benedetta', 'chou', 'martis', 'valir'],
    strongAgainst: ['layla', 'gord', 'miya', 'pharsa'],
    counterItems: ['antique-cuirass', 'purify', 'wind-of-nature'],
    tips: [
      'Bawa Purify atau hero anti-CC agar langsung terbebas dari tembok Fist Break sebelum terkena rentetan Fist Crack.',
      'Jangan mendekati semak atau dinding tanpa vision saat Badang sedang roam.',
    ],
  },
  khufra: {
    counteredBy: ['valir', 'diggie', 'akai', 'karrie', 'martis'],
    strongAgainst: ['fanny', 'ling', 'wanwan', 'joy'],
    counterItems: ['purify', 'demon-hunter-sword', 'malefic-roar'],
    tips: [
      'Gunakan Valir atau Akai untuk membatalkan lompatan Tyrant’s Revenge Khufra di udara.',
      'Hindari menggunakan skill dash menabrak Bouncing Ball — tunggu sampai bola berhenti memantul.',
    ],
  },
  granger: {
    counteredBy: ['lolita', 'saber', 'hayabusa', 'ling', 'claude'],
    strongAgainst: ['miya', 'layla', 'hanabi', 'clint'],
    counterItems: ['antique-cuirass', 'wind-of-nature', 'blade-armor'],
    tips: [
      'Antique Cuirass jauh lebih kuat daripada Blade Armor melawan Granger karena mayoritas damage-nya berasal dari skill Rhapsody & Death Sonata.',
      'Lolita bisa memantulkan rentetan peluru Granger, sementara Assassin cepat mudah mengincarnya saat dash cooldown.',
    ],
  },
  guinevere: {
    counteredBy: ['diggie', 'wanwan', 'valir', 'ruby', 'martis'],
    strongAgainst: ['odette', 'layla', 'miya', 'gord'],
    counterItems: ['athenas-shield', 'purify', 'winter-crown'],
    tips: [
      'Selalu siap memakai Purify tepat saat terkena lompatan Spatial Migration agar Violet Requiem tidak sempat mengunci.',
      'Jaga jarak dari semak di lane karena Guinevere hampir selalu mengincar lompatan kejutan dari rumput.',
    ],
  },
  esmeralda: {
    counteredBy: ['dyrroth', 'baxia', 'karrie', 'thamuz', 'sun'],
    strongAgainst: ['freya', 'harith', 'angela', 'lapu-lapu'],
    counterItems: ['dominance-ice', 'sea-halberd', 'glowing-wand'],
    tips: [
      'Jangan pilih hero penghasil shield besar melawan Esmeralda karena seluruh shield akan diserap menjadi darahnya.',
      'Baxia, Dyrroth, dan item anti-heal mematahkan sustain Esmeralda dengan cepat.',
    ],
  },
  terizla: {
    counteredBy: ['valir', 'karrie', 'dyrroth', 'cici', 'diggie'],
    strongAgainst: ['sun', 'sora', 'lapu-lapu', 'yu-zhong'],
    counterItems: ['dominance-ice', 'sea-halberd', 'antique-cuirass'],
    tips: [
      'Gerakan Terizla lambat — manfaatkan hero lincah seperti Cici atau slow Valir untuk menghindar dari ayunan Execution Strike.',
      'Simpan dash/Flicker untuk langsung keluar dari rantai Penalty Zone sebelum tarikan kedua terjadi.',
    ],
  },
  'x-borg': {
    counteredBy: ['dyrroth', 'paquito', 'esmeralda', 'cici', 'hayabusa'],
    strongAgainst: ['sun', 'hylos', 'gloo', 'barats'],
    counterItems: ['antique-cuirass', 'dominance-ice', 'winter-crown'],
    tips: [
      'Pecahkan Firaga Armor X.Borg menggunakan burst cepat (Dyrroth/Paquito) lalu langsung habisi saat HP-nya tipis.',
      'Aktifkan Winter Crown atau dash keluar tepat sebelum ledakan Last Insanity meledak.',
    ],
  },
  ling: {
    counteredBy: ['khufra', 'minsitthar', 'saber', 'franco', 'kaja'],
    strongAgainst: ['layla', 'pharsa', 'zetian', 'gord'],
    counterItems: ['antique-cuirass', 'wind-of-nature', 'winter-crown'],
    tips: [
      'Invade buff ungu secara disiplin sejak menit pertama — tanpa buff ungu, mobilitas dinding Ling lumpuh total.',
      'Simpan CC lock sampai Ling mendarat setelah Tempest of Blades agar ia tidak sempat mengambil pedang dan kabur.',
    ],
  },
  dyrroth: {
    counteredBy: ['argus', 'guinevere', 'saber', 'khufra', 'thamuz'],
    strongAgainst: ['esmeralda', 'uranus', 'lapu-lapu', 'balmond'],
    counterItems: ['antique-cuirass', 'dominance-ice', 'wind-of-nature'],
    tips: [
      'Jangan pernah berdiri diam menerima debuff defense Spectre Step di early game; hindari duel level 2–4 jika kalah power spike.',
      'Beli Antique Cuirass & anti-heal, lalu arahkan CC ke Dyrroth saat animasi lambat Abysm Strike mulai terangkat.',
    ],
  },
  lylia: {
    counteredBy: ['hayabusa', 'ling', 'saber', 'kaja', 'franco'],
    strongAgainst: ['hylos', 'belerick', 'terizla', 'balmond'],
    counterItems: ['radiant-armor', 'athenas-shield'],
    tips: [
      'Perhatikan posisi sepatu Black Shoes-nya agar tahu ke mana Lylia akan mundur memulihkan HP.',
      'Kunci Lylia dengan Suppress atau burst instan sebelum ia sempat menekan ultimate Black Shoes.',
    ],
  },
  baxia: {
    counteredBy: ['karrie', 'valir', 'lunox', 'cici', 'dyrroth'],
    strongAgainst: ['estes', 'uranus', 'alice', 'yu-zhong'],
    counterItems: ['demon-hunter-sword', 'divine-glaive', 'glowing-wand'],
    tips: [
      'Gunakan damage berbasis persentase HP atau Magic Penetration karena pasif Baxia mengurangi damage kecil secara flat.',
      'Hindari berdiri di depan jalur lompatan roda Baxia-Shield Unity agar tidak terkena stun pembuka.',
    ],
  },
  masha: {
    counteredBy: ['saber', 'franco', 'kaja', 'belerick', 'khufra'],
    strongAgainst: ['aldous', 'layla', 'pharsa', 'novaria'],
    counterItems: ['blade-armor', 'wind-of-nature', 'dominance-ice'],
    tips: [
      'Waspadai ledakan burst Masha ketika bar HP-nya tinggal satu bar terakhir; siapkan Wind of Nature atau Suppress.',
      'Jaga lane turret agar Masha tidak leluasa melakukan split push cepat saat tim fokus ke objektif lain.',
    ],
  },
  wanwan: {
    counteredBy: ['phoveus', 'khufra', 'minsitthar', 'franco', 'brody'],
    strongAgainst: ['tigreal', 'atlas', 'guinevere', 'selena'],
    counterItems: ['wind-of-nature', 'winter-crown', 'blade-armor'],
    tips: [
      'Phoveus dan Khufra langsung menghukum setiap lompatan pasif Tiger Pace Wanwan.',
      'Lindungi titik kelemahan (weakness) terakhir dengan menempelkan badan ke dinding, dan siapkan Winter Crown jika Crossbow of Tang aktif.',
    ],
  },
  silvanna: {
    counteredBy: ['diggie', 'valir', 'akai', 'martis', 'kadita'],
    strongAgainst: ['chou', 'sun', 'layla', 'miya'],
    counterItems: ['radiant-armor', 'purify', 'winter-crown'],
    tips: [
      'Gunakan Purify untuk keluar dari kurungan Imperial Justice atau batalkan putaran Spiral Strangling memakai stun/knockback.',
      'Radiant Armor sangat efektif menahan serangan tusukan magic beruntun Silvanna.',
    ],
  },
  cecilion: {
    counteredBy: ['ling', 'fanny', 'hayabusa', 'helcurt', 'lancelot'],
    strongAgainst: ['estes', 'hylos', 'layla', 'gord'],
    counterItems: ['athenas-shield', 'radiant-armor'],
    tips: [
      'Masuk rapat ke jarak dekat (melee range) karena Bat Impact Cecilion hanya meledak di jarak menengah-jauh.',
      'Tutup game lebih awal sebelum stack mana Cecilion menumpuk terlalu tinggi di atas menit 15.',
    ],
  },
  carmilla: {
    counteredBy: ['diggie', 'valir', 'karrie', 'baxia', 'valentina'],
    strongAgainst: ['estes', 'tigreal', 'atlas', 'minotaur'],
    counterItems: ['purify', 'dominance-ice', 'sea-halberd'],
    tips: [
      'Pecah formasi secepat mungkin agar ultimate Curse of Blood tidak menghubungkan damage dan CC ke seluruh anggota tim.',
      'Pick Diggie atau bawa Purify untuk memutus rantai Crimson Flower dan Curse of Blood.',
    ],
  },
  atlas: {
    counteredBy: ['diggie', 'valir', 'akai', 'wanwan', 'valentina'],
    strongAgainst: ['estes', 'miya', 'layla', 'pharsa'],
    counterItems: ['purify', 'athenas-shield'],
    tips: [
      'Diggie adalah counter mutlak Atlas karena Time Journey menggagalkan seluruh set-up Fatal Links.',
      'Jaga jarak menyebar saat melihat Atlas keluar dari tubuhnya (Perfect Match) menuju tim.',
    ],
  },
  'popol-and-kupa': {
    counteredBy: ['hayabusa', 'ling', 'saber', 'brody', 'belerick'],
    strongAgainst: ['layla', 'miya', 'hanabi', 'natalia'],
    counterItems: ['antique-cuirass', 'blade-armor', 'wind-of-nature'],
    tips: [
      'Habisi Kupa lebih dulu atau langsung lompat ke Popol di belakang karena tanpa Kupa, output damage dan CC-nya lumpuh.',
      'Jangan meremehkan kecepatan push turret Popol and Kupa — segera rotasi jika lane ditinggal.',
    ],
  },
  'yu-zhong': {
    counteredBy: ['baxia', 'dyrroth', 'cici', 'karrie', 'valir'],
    strongAgainst: ['lapu-lapu', 'pharsa', 'layla', 'gord'],
    counterItems: ['dominance-ice', 'sea-halberd', 'antique-cuirass'],
    tips: [
      'Jangan biarkan pasif Sha Residue mencapai 5 stack di early game; tukar hit singkat lalu mundur.',
      'Wajib buat anti-heal lebih cepat dan hindari berdiri bergerombol saat Yu Zhong mendarat dari Black Dragon Form.',
    ],
  },
  'luo-yi': {
    counteredBy: ['ling', 'hayabusa', 'fanny', 'helcurt', 'lancelot'],
    strongAgainst: ['estes', 'faramis', 'atlas', 'tigreal'],
    counterItems: ['athenas-shield', 'radiant-armor'],
    tips: [
      'Selalu jaga jarak antar rekan tim jika sudah terkena tanda Yin/Yang yang berlawanan supaya tidak tertarik dan meledak.',
      'Waspadai gank teleportasi Diversion; segera mundur jika lingkaran teleportasi muncul di belakang lane.',
    ],
  },
  benedetta: {
    counteredBy: ['phoveus', 'minsitthar', 'khufra', 'kaja', 'franco'],
    strongAgainst: ['eudora', 'saber', 'jawhead', 'badang'],
    counterItems: ['antique-cuirass', 'dominance-ice', 'wind-of-nature'],
    tips: [
      'Phoveus dan Minsitthar menghukum setiap dash pedang pasif Benedetta sepanjang pertandingan.',
      'Jangan buang skill stun ke arah An Eye for An Eye (Skill 2) karena Benedetta justru akan membalikkan stun ke timmu.',
    ],
  },
  khaleed: {
    counteredBy: ['valir', 'baxia', 'phoveus', 'minsitthar', 'dyrroth'],
    strongAgainst: ['pharsa', 'layla', 'gord', 'miya'],
    counterItems: ['dominance-ice', 'sea-halberd', 'antique-cuirass'],
    tips: [
      'Simpan skill stun atau knockback untuk langsung membatalkan heal Quicksand Guard Khaleed.',
      'Waspadai rotasi cepat Khaleed di level 1–4 yang sangat kuat memotong jalur Mid atau Gold Lane.',
    ],
  },
  barats: {
    counteredBy: ['karrie', 'valir', 'x-borg', 'alpha', 'lunox'],
    strongAgainst: ['alucard', 'fanny', 'gusion', 'saber'],
    counterItems: ['demon-hunter-sword', 'sea-halberd', 'malefic-roar'],
    tips: [
      'Gunakan Karrie, Lunox, atau X.Borg dengan True/Magic/%HP damage untuk menembus tubuh raksasa Detona.',
      'Kite Barats saat stack Big Guy-nya turun agar ia gagal mempertahankan ukuran penuh dan defense tambahan.',
    ],
  },
  brody: {
    counteredBy: ['hayabusa', 'ling', 'saber', 'harith', 'claude'],
    strongAgainst: ['wanwan', 'clint', 'claude', 'hanabi'],
    counterItems: ['antique-cuirass', 'wind-of-nature', 'winter-crown'],
    tips: [
      'Hindari menerima 4 stack Abyss Mark penuh; aktifkan Wind of Nature atau Winter Crown tepat saat Brody melompat menembakkan Torn-Apart Memory.',
      'Brody sangat kuat di early-mid game — hindari duel 1v1 ceroboh sebelum level 4.',
    ],
  },
  yve: {
    counteredBy: ['ling', 'fanny', 'hayabusa', 'kadita', 'pharsa'],
    strongAgainst: ['marcel', 'hylos', 'belerick', 'terizla'],
    counterItems: ['radiant-armor', 'athenas-shield'],
    tips: [
      'Yve berdiri diam saat membuka papan Real World Manipulation; terjunkan Assassin langsung ke posisinya atau ganggu dengan knock-up.',
      'Radiant Armor meredam efek poke dan tap papan catur Yve dengan sangat efektif.',
    ],
  },
  mathilda: {
    counteredBy: ['minsitthar', 'phoveus', 'khufra', 'baxia', 'esmeralda'],
    strongAgainst: ['layla', 'gord', 'pharsa', 'novaria'],
    counterItems: ['athenas-shield', 'radiant-armor', 'dominance-ice'],
    tips: [
      'Minsitthar dan Phoveus menghukum dash Guiding Wind yang dipakai Mathilda maupun rekan setimnya.',
      'Beli anti-heal atau Esmeralda untuk memangkas shield Guiding Wind yang diberikan Mathilda ke seluruh tim.',
    ],
  },
  paquito: {
    counteredBy: ['phoveus', 'minsitthar', 'khufra', 'esmeralda', 'kaja'],
    strongAgainst: ['x-borg', 'layla', 'pharsa', 'gord'],
    counterItems: ['antique-cuirass', 'dominance-ice', 'wind-of-nature'],
    tips: [
      'Antique Cuirass adalah item counter terbaik karena seluruh kombo tinju Paquito berbasis Physical Skill.',
      'Phoveus dan Khufra menghentikan rantai dash Champ Stance Paquito dengan cepat.',
    ],
  },
  gloo: {
    counteredBy: ['faramis', 'vexana', 'valentina', 'alpha', 'karrie'],
    strongAgainst: ['alucard', 'zilong', 'miya', 'layla'],
    counterItems: ['dominance-ice', 'glowing-wand', 'sea-halberd'],
    tips: [
      'Faramis (Skill 2) dan Vexana (pasif ledakan) langsung menghancurkan Gloo saat ia terpecah menjadi banyak Goo kecil.',
      'Jika Gloo menempel di kepala rekan setim, BERHENTI menyerang Gloo agar damage tidak memantul membunuh teman sendiri.',
    ],
  },
  beatrix: {
    counteredBy: ['hayabusa', 'ling', 'saber', 'natalia', 'brody'],
    strongAgainst: ['miya', 'layla', 'hanabi', 'claude'],
    counterItems: ['antique-cuirass', 'blade-armor', 'wind-of-nature'],
    tips: [
      'Perhatikan senjata yang sedang dipegang Beatrix: waspadai semak jika ia memegang Wesker (shotgun) dan gerak zig-zag saat Renner (sniper).',
      'Kunci Beatrix dengan Assassin cepat sebelum ia sempat berganti senjata dan mengeluarkan dua ultimate sekaligus.',
    ],
  },
  phoveus: {
    counteredBy: ['esmeralda', 'dyrroth', 'karrie', 'cici', 'valir'],
    strongAgainst: ['wanwan', 'harith', 'joy', 'arlott'],
    counterItems: ['dominance-ice', 'sea-halberd', 'glowing-wand'],
    tips: [
      'Jangan pick banyak hero spam-dash saat lawan sudah mengamankan Phoveus.',
      'Esmeralda menyedot shield Phoveus, sementara Dyrroth & Karrie mudah menghancurkan tubuh tebalnya.',
    ],
  },
  natan: {
    counteredBy: ['lolita', 'saber', 'hayabusa', 'ling', 'kaja'],
    strongAgainst: ['hylos', 'belerick', 'uranus', 'grock'],
    counterItems: ['radiant-armor', 'athenas-shield', 'dominance-ice'],
    tips: [
      'INGAT: Natan menghasilkan Magic Damage (bukan Physical), jadi pakai Radiant Armor — Wind of Nature TIDAK menahan damage Natan.',
      'Lolita memantulkan tembakan Natan, dan Assassin burst mudah mengincarnya saat Entropy cooldown.',
    ],
  },
  aulus: {
    counteredBy: ['baxia', 'valir', 'saber', 'khufra', 'dyrroth'],
    strongAgainst: ['sun', 'zilong', 'alucard', 'layla'],
    counterItems: ['dominance-ice', 'blade-armor', 'antique-cuirass'],
    tips: [
      'Tekan habis hutan Aulus sebelum mencapai level 12 karena power spike utamanya baru muncul setelah upgrade kapak maksimal.',
      'Dominance Ice dan Blade Armor sangat efektif meredam attack speed serta lifesteal late game Aulus.',
    ],
  },
  aamon: {
    counteredBy: ['rafaela', 'saber', 'kaja', 'franco', 'eudora'],
    strongAgainst: ['layla', 'miya', 'pharsa', 'gord'],
    counterItems: ['radiant-armor', 'athenas-shield', 'winter-crown'],
    tips: [
      'Radiant Armor meredam penuh hujan pecahan shard Endless Shards milik Aamon.',
      'Gunakan skill AoE (atau Rafaela) untuk membongkar kamuflase Aamon sebelum ia menumpuk shard di tanah.',
    ],
  },
  valentina: {
    counteredBy: ['pharsa', 'kadita', 'saber', 'kaja', 'ling'],
    strongAgainst: ['faramis', 'tigreal', 'atlas', 'zetian'],
    counterItems: ['athenas-shield', 'radiant-armor', 'dominance-ice'],
    tips: [
      'Hindari menyusun draft yang seluruh ultimate-nya kuat jika dicuri Valentina; prioritaskan ultimate ber-synergy khusus atau burst cepat.',
      'Gunakan Mage jarak jauh (Pharsa/Novaria) atau Assassin lock agar Valentina tidak leluasa spam Shadow Strike di jarak menengah.',
    ],
  },
  edith: {
    counteredBy: ['diggie', 'valir', 'karrie', 'baxia', 'dyrroth'],
    strongAgainst: ['miya', 'layla', 'alucard', 'sun'],
    counterItems: ['radiant-armor', 'dominance-ice', 'sea-halberd'],
    tips: [
      'Saat Edith berubah ke mode Marksman (Primal Wrath), damage-nya berubah jadi Magic DPS + lifesteal — mundur 5 detik atau beli Radiant Armor + anti-heal.',
      'Jangan berdiri dalam jangkauan Flicker + Onward (lemparan) Edith saat kontes objektif.',
    ],
  },
  floryn: {
    counteredBy: ['baxia', 'helcurt', 'saber', 'hayabusa', 'ling'],
    strongAgainst: ['gord', 'novaria', 'valir', 'yve'],
    counterItems: ['dominance-ice', 'sea-halberd', 'glowing-wand'],
    tips: [
      'Ingat bahwa ultimate Bloom Floryn mengabaikan anti-heal sesaat — fokus lakukan burst cepat ke satu target atau langsung incar Floryn di belakang.',
      'Tekan early game sebelum item bunga lantern Floryn berevolusi memperkuat core musuh.',
    ],
  },
  yin: {
    counteredBy: ['argus', 'valir', 'diggie', 'wanwan', 'melissa'],
    strongAgainst: ['layla', 'pharsa', 'gord', 'novaria'],
    counterItems: ['antique-cuirass', 'wind-of-nature', 'winter-crown'],
    tips: [
      'Bawa Wind of Nature atau Winter Crown — aktifkan tepat saat Yin mengangkat tangan untuk menghantam di dalam domain My Turn.',
      'Bila terjebak di domain, gerak menyamping memutari Yin untuk menghindari garis stun Instant Blast.',
    ],
  },
  melissa: {
    counteredBy: ['saber', 'hayabusa', 'ling', 'brody', 'pharsa'],
    strongAgainst: ['alucard', 'yin', 'aldous', 'chou'],
    counterItems: ['blade-armor', 'dominance-ice', 'wind-of-nature'],
    tips: [
      'Jangan memaksa hero melee menabrak kubah Go Away! — gunakan Mage jarak jauh (Pharsa/Xavier) atau Assassin yang bisa menembus/menunggu kubah habis.',
      'Segera menjauh dari boneka Muddles agar Melissa tidak mendapat damage area gratis.',
    ],
  },
  xavier: {
    counteredBy: ['ling', 'fanny', 'hayabusa', 'helcurt', 'lancelot'],
    strongAgainst: ['marcel', 'estes', 'hylos', 'layla'],
    counterItems: ['athenas-shield', 'radiant-armor'],
    tips: [
      'Xavier tidak memiliki skill escape; incar langsung dari flank menggunakan Assassin cepat.',
      'Hindari berjalan sejajar dalam satu garis dengan rekan tim atau minion untuk mencegah efek immobilize Mystic Field.',
    ],
  },
  julian: {
    counteredBy: ['saber', 'kaja', 'franco', 'minsitthar', 'khufra'],
    strongAgainst: ['layla', 'miya', 'pharsa', 'gord'],
    counterItems: ['radiant-armor', 'athenas-shield', 'dominance-ice'],
    tips: [
      'Julian mencapai power spike besar tepat di level 3 — jangan memaksa kontes ceroboh di level 3 tanpa backup.',
      'Beli Radiant Armor + anti-heal untuk mematahkan magic burst dan hybrid lifesteal Julian.',
    ],
  },
  fredrinn: {
    counteredBy: ['karrie', 'valir', 'x-borg', 'cici', 'baxia'],
    strongAgainst: ['fanny', 'ling', 'hayabusa', 'lancelot'],
    counterItems: ['demon-hunter-sword', 'sea-halberd', 'glowing-wand'],
    tips: [
      'Perhatikan bar HP abu-abu (Crystal Energy) Fredrinn — hindari berdiri di tengah garis Appraiser’s Wrath saat HP abu-abunya penuh.',
      'Gunakan Karrie, X.Borg, atau Cici bersama anti-heal agar Fredrinn tidak bisa mengembalikan darahnya lewat combo skill.',
    ],
  },
  joy: {
    counteredBy: ['minsitthar', 'phoveus', 'khufra', 'franco', 'kaja'],
    strongAgainst: ['layla', 'pharsa', 'marcel', 'gord'],
    counterItems: ['radiant-armor', 'athenas-shield', 'winter-crown'],
    tips: [
      'Minsitthar dan Phoveus langsung melumpuhkan 4 dash ritme Joy sebelum ia sempat membuka ultimate Ha, Electrifying Beats!.',
      'Radiant Armor meredam penuh damage magic bertubi-tubi dari gelombang ritme Joy.',
    ],
  },
  novaria: {
    counteredBy: ['helcurt', 'fanny', 'ling', 'hayabusa', 'nolan'],
    strongAgainst: ['zetian', 'layla', 'pharsa', 'gord'],
    counterItems: ['athenas-shield', 'radiant-armor'],
    tips: [
      'Ubah arah gerak mendadak saat Novaria mulai mengisi bola Astral Recall agar tembakan jarak jauhnya meleset.',
      'Gunakan Assassin bermobilitas tinggi yang bisa mengejar Novaria menembus tembok.',
    ],
  },
  arlott: {
    counteredBy: ['minsitthar', 'phoveus', 'diggie', 'khufra', 'martis'],
    strongAgainst: ['layla', 'pharsa', 'miya', 'gord'],
    counterItems: ['antique-cuirass', 'dominance-ice', 'purify'],
    tips: [
      'Minsitthar dan Phoveus sangat mematikan karena Arlott bergantung penuh pada reset dash Vengeance.',
      'Pick Diggie atau bawa Purify untuk menghapus tanda mata pasif Arlott sehingga dash-nya langsung putus.',
    ],
  },
  ixia: {
    counteredBy: ['hayabusa', 'ling', 'fanny', 'saber', 'lolita'],
    strongAgainst: ['estes', 'miya', 'layla', 'hanabi'],
    counterItems: ['blade-armor', 'wind-of-nature', 'dominance-ice'],
    tips: [
      'Ixia tidak bisa bergerak selama menembakkan Full Barrage — langsung lompat ke belakang area kipasnya dengan Assassin.',
      'Jangan pernah berdiri berbaris di dalam sektor segitiga ultimate Ixia.',
    ],
  },
  nolan: {
    counteredBy: ['khufra', 'minsitthar', 'phoveus', 'franco', 'kaja'],
    strongAgainst: ['layla', 'pharsa', 'zetian', 'novaria'],
    counterItems: ['antique-cuirass', 'wind-of-nature', 'winter-crown'],
    tips: [
      'Invade buff ungu sejak awal karena seluruh kombo retakan ruang Nolan sangat boros energi.',
      'Simpan CC sampai Nolan menghabiskan Fracture (ultimate anti-CC bawaan), lalu kunci dengan Khufra/Minsitthar/Franco.',
    ],
  },
  cici: {
    counteredBy: ['baxia', 'x-borg', 'dyrroth', 'saber', 'hayabusa'],
    strongAgainst: ['balmond', 'yu-zhong', 'terizla', 'lukas'],
    counterItems: ['dominance-ice', 'sea-halberd', 'antique-cuirass'],
    tips: [
      'Beli anti-heal dan Antique Cuirass untuk mematahkan sustain yo-yo Cici di EXP Lane.',
      'Jangan pick hero lambat yang tidak punya jarak atau burst; kunci Cici dengan burst Assassin atau damage area X.Borg.',
    ],
  },
  chip: {
    counteredBy: ['tigreal', 'atlas', 'luo-yi', 'minotaur', 'ruby'],
    strongAgainst: ['layla', 'miya', 'pharsa', 'gord'],
    counterItems: ['athenas-shield', 'dominance-ice'],
    tips: [
      'Manfaatkan portal Shortcut Chip untuk counter-engage — tim lawan yang keluar dari portal akan berkumpul di satu titik empuk bagi Tigreal/Atlas/Luo Yi.',
      'Selalu waspadai gank mendadak ketika jumlah musuh di lane lain tiba-tiba hilang dari minimap.',
    ],
  },
  zhuxin: {
    counteredBy: ['fanny', 'ling', 'hayabusa', 'helcurt', 'kaja'],
    strongAgainst: ['hylos', 'terizla', 'balmond', 'gloo'],
    counterItems: ['radiant-armor', 'athenas-shield', 'purify'],
    tips: [
      'Jangan biarkan kupu-kupu Lantern Flare menumpuk penuh di atas kepala — segera keluar dari lingkaran atau langsung dive Zhuxin.',
      'Radiant Armor sangat efektif meredam damage magic berkelanjutan dari lentera Zhuxin.',
    ],
  },
  suyou: {
    counteredBy: ['phoveus', 'minsitthar', 'khufra', 'kaja', 'franco'],
    strongAgainst: ['layla', 'pharsa', 'novaria', 'zetian'],
    counterItems: ['antique-cuirass', 'wind-of-nature', 'winter-crown'],
    tips: [
      'Antique Cuirass mengurangi drastis burst fisik Suyou baik dalam mode Mortal maupun Immortal.',
      'Hati-hati pada kontes objektif karena combo hold Skill 2 + Retribution Suyou memiliki burst secure yang sangat tinggi.',
    ],
  },
  lukas: {
    counteredBy: ['baxia', 'cici', 'karrie', 'dyrroth', 'valir'],
    strongAgainst: ['sun', 'zilong', 'alucard', 'miya'],
    counterItems: ['dominance-ice', 'sea-halberd', 'antique-cuirass'],
    tips: [
      'Perhatikan bar Resolve Lukas — mundur atau kite dengan Cici/Valir saat ia berubah ke wujud Sacred Beast.',
      'Wajib buat Dominance Ice atau Sea Halberd untuk memangkas regenerasi HP besar Lukas selama war.',
    ],
  },
  kalea: {
    counteredBy: ['diggie', 'valir', 'martis', 'baxia', 'akai'],
    strongAgainst: ['layla', 'miya', 'pharsa', 'gord'],
    counterItems: ['purify', 'dominance-ice', 'sea-halberd'],
    tips: [
      'Pick Diggie atau bawa Purify untuk langsung membatalkan bantingan Tsunami Slam Kalea.',
      'Beli anti-heal untuk memotong efek heal zona air Kalea dan hindari bertarung terlalu dekat dengan dinding.',
    ],
  },
  zetian: {
    counteredBy: ['valentina', 'fanny', 'ling', 'nolan', 'novaria'],
    strongAgainst: ['estes', 'miya', 'layla', 'gord'],
    counterItems: ['athenas-shield', 'radiant-armor', 'winter-crown'],
    tips: [
      'Zetian tidak memiliki dash alami — kirim Assassin mobilitas tinggi (Fanny/Ling/Nolan) atau poke jarak jauh dengan Novaria.',
      'Siapkan Athena’s Shield atau Winter Crown untuk meredam damage dan kontrol global dari Fury of the Phoenix.',
    ],
  },
  obsidia: {
    counteredBy: ['belerick', 'lolita', 'saber', 'hayabusa', 'eudora'],
    strongAgainst: ['layla', 'miya', 'hanabi', 'hylos'],
    counterItems: ['blade-armor', 'wind-of-nature', 'dominance-ice'],
    tips: [
      'Belerick dan Blade Armor memantulkan rentetan basic attack cepat Obsidia, sementara Lolita memblokir proyektilnya.',
      'Tekan sejak early game sebelum stack Bone Energy dan item late-game Obsidia selesai.',
    ],
  },
  sora: {
    counteredBy: ['phoveus', 'khufra', 'terizla', 'lapu-lapu', 'baxia'],
    strongAgainst: ['layla', 'gord', 'miya', 'pharsa'],
    counterItems: ['antique-cuirass', 'dominance-ice', 'blade-armor'],
    tips: [
      'Amati form aktif Sora: waspadai burst cepat di Thunder Form dan hindari war panjang di Torrent Form.',
      'Phoveus & Khufra menghukum mobilitas Windstride-nya, sementara Antique Cuirass meredam combo skill fisiknya.',
    ],
  },
  marcel: {
    counteredBy: ['pharsa', 'yve', 'xavier', 'diggie', 'martis'],
    strongAgainst: ['fanny', 'ling', 'tigreal', 'atlas'],
    counterItems: ['purify', 'sea-halberd', 'dominance-ice'],
    tips: [
      'Gunakan Mage jarak jauh (Pharsa/Yve/Xavier) agar Marcel tidak bisa mendekat memicu foto Platinum Snap.',
      'Pancing zona delay Framed Moment dan Golden Hour di luar koridor sempit, lalu re-engage saat pasif freeze-nya sedang cooldown.',
    ],
  },
  hirara: {
    counteredBy: ['minsitthar', 'khufra', 'saber', 'franco', 'kaja'],
    strongAgainst: ['layla', 'pharsa', 'novaria', 'zetian'],
    counterItems: ['antique-cuirass', 'winter-crown', 'wind-of-nature'],
    tips: [
      'Kunci Hirara dengan Anti-Dash (Minsitthar/Khufra) atau Suppress (Franco/Kaja) sebelum ia merangkai combo untargetable Falling Maple.',
      'Darah Hirara sangat tipis — begitu stok energi Twin Fans-nya habis, langsung burst bersama tim.',
    ],
  },
};
