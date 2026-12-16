// Peta terverifikasi untuk seluruh aset resmi MLBB (Full Art, Skill, Item, Battle Spell)

export interface HeroSkillScalingRow {
  label: string;
  values: string[];
}

export interface HeroSkillScaling {
  maxLevel: number;
  kind: 'skill' | 'hero';
  rows: HeroSkillScalingRow[];
}

export interface HeroSkillFormula {
  damageType: 'Physical' | 'Magic' | 'True';
  base: number[];
  totalPA?: number;
  extraPA?: number;
  totalMP?: number;
  maxHP?: number;
  extraHP?: number;
  physDef?: number;
  magicDef?: number;
  totalMana?: number;
  heroLv?: number;
  targetMaxHP?: number;
  targetLostHP?: number;
  targetMaxHPArray?: number[];
  targetLostHPArray?: number[];
  mpPerTargetMaxHP?: number;
  mpPerTargetLostHP?: number;
  pdefPerTargetMaxHP?: number;
  extraPaPerMaxHP?: number;
  heroLvPerTargetMaxHP?: number;
  stackFlatBonus?: number;
  stackTotalPaRatio?: number;
  trueDmgBelowHalfHp?: boolean;
  scalesWithHeroLevel?: boolean;
  perHitLabel?: string;
}

export interface HeroSkill {
  slot: string;
  name: string;
  icon: string;
  effects: string[];
  cooldown: string;
  cost: string;
  description: string;
  scaling?: HeroSkillScaling;
  formula?: HeroSkillFormula;
}

export const getHeroSplashArt = (slug: string): string => `/images/heroes/art/${slug}.webp`;

export const itemIconMap: Record<string, string> = {
  "Swift Boots": "/images/items/swift-boots.webp",
  "Haas's Claws": "/images/items/haass-claws.webp",
  "Windtalker": "/images/items/windtalker.webp",
  "Berserker's Fury": "/images/items/berserkers-fury.webp",
  "Malefic Gun": "/images/items/malefic-gun.webp",
  "Wind of Nature": "/images/items/wind-of-nature.webp",
  "Tough Boots": "/images/items/tough-boots.webp",
  "War Axe": "/images/items/war-axe.webp",
  "Cursed Helmet": "/images/items/cursed-helmet.webp",
  "Brute Force Breastplate": "/images/items/brute-force-breastplate.webp",
  "Oracle": "/images/items/oracle.webp",
  "Immortality": "/images/items/immortality.webp",
  "Magic Shoes": "/images/items/magic-shoes.webp",
  "Blade of the Heptaseas": "/images/items/blade-of-the-heptaseas.webp",
  "Hunter Strike": "/images/items/hunter-strike.webp",
  "Malefic Roar": "/images/items/malefic-roar.webp",
  "Blade of Despair": "/images/items/blade-of-despair.webp",
  "Rose Gold Meteor": "/images/items/rose-gold-meteor.webp",
  "Demon Shoes": "/images/items/demon-shoes.webp",
  "Clock of Destiny": "/images/items/clock-of-destiny.webp",
  "Winter Crown": "/images/items/winter-crown.webp",
  "Dominance Ice": "/images/items/dominance-ice.webp",
  "Arcane Boots": "/images/items/arcane-boots.webp",
  "Lightning Truncheon": "/images/items/lightning-truncheon.webp",
  "Sky Piercer": "/images/items/sky-piercer.webp",
  "Glowing Wand": "/images/items/glowing-wand.webp",
  "Holy Crystal": "/images/items/holy-crystal.webp",
  "Divine Glaive": "/images/items/divine-glaive.webp",
  "Tough Boots (Conceal)": "/images/items/tough-boots-conceal.webp",
  "Athena's Shield": "/images/items/athenas-shield.webp",
  "Antique Cuirass": "/images/items/antique-cuirass.webp",
  "Radiant Armor": "/images/items/radiant-armor.webp",
  "Endless Battle": "/images/items/endless-battle.webp",
  "Queen’s Wings": "/images/items/queens-wings.webp",
  "Starlium Scythe": "/images/items/starlium-scythe.webp",
  "Guardian Helmet": "/images/items/guardian-helmet.webp",
  "Rapid Boots (Conceal)": "/images/items/rapid-boots-conceal.webp",
  "Fleeting Time": "/images/items/fleeting-time.webp",
  "Great Dragon Spear": "/images/items/great-dragon-spear.webp",
  "Demon Shoes (Favor)": "/images/items/demon-shoes-favor.webp",
  "Flask of the Oasis": "/images/items/flask-of-the-oasis.webp",
  "Genius Wand": "/images/items/genius-wand.webp",
  "Tough Boots (Favor)": "/images/items/tough-boots-favor.webp",
  "Ice Queen Wand": "/images/items/ice-queen-wand.webp",
  "Rapid Boots (Dire Hit)": "/images/items/rapid-boots-dire-hit.webp",
  "Corrosion Scythe": "/images/items/corrosion-scythe.webp",
  "Demon Hunter Sword": "/images/items/demon-hunter-sword.webp",
  "Golden Staff": "/images/items/golden-staff.webp",
  "Sea Halberd": "/images/items/sea-halberd.webp",
  "Queen's Wings": "/images/items/queens-wings.webp",
  "Blade Armor": "/images/items/blade-armor.webp",
  "Enchanted Talisman": "/images/items/enchanted-talisman.webp",
  "Concentrated Energy": "/images/items/concentrated-energy.webp",
  "Tough Boots (Dire Hit)": "/images/items/tough-boots-dire-hit.webp",
  "Thunder Belt": "/images/items/thunder-belt.webp",
  "Magic Shoes (Favor)": "/images/items/magic-shoes-favor.webp",
  "Feather of Heaven": "/images/items/feather-of-heaven.webp",
    "Wishing Lantern": "/images/items/wishing-lantern.webp",
  "Chastise Pauldron": "/images/items/chastise-pauldron.webp",
  "Warrior Boots": "/images/items/warrior-boots.webp",
  "Rapid Boots": "/images/items/rapid-boots.webp",
  "Blood Wings": "/images/items/blood-wings.webp"
};

export const blessingIconMap: Record<string, string> = {
  "Ice Retribution": "/images/blessings/ice-retribution.webp",
  "Flame Retribution": "/images/blessings/flame-retribution.webp",
  "Bloody Retribution": "/images/blessings/bloody-retribution.webp",
  "Conceal": "/images/blessings/conceal.webp",
  "Encourage": "/images/blessings/encourage.webp",
  "Favor": "/images/blessings/favor.webp",
  "Dire Hit": "/images/blessings/dire-hit.webp",
};

const BOOT_BASE_SLUGS: Record<string, string> = {
  "tough boots": "tough-boots",
  "warrior boots": "warrior-boots",
  "magic shoes": "magic-shoes",
  "swift boots": "swift-boots",
  "arcane boots": "arcane-boots",
  "demon shoes": "demon-shoes",
  "rapid boots": "rapid-boots",
};

const BOOT_BLESSING_SLUGS: Record<string, string> = {
  "ice retribution": "ice-retribution",
  "ice": "ice-retribution",
  "ice hunter's": "ice-retribution",
  "flame retribution": "flame-retribution",
  "flame": "flame-retribution",
  "flame hunter's": "flame-retribution",
  "bloody retribution": "bloody-retribution",
  "bloody": "bloody-retribution",
  "behemoth hunter's": "bloody-retribution",
  "conceal": "conceal",
  "encourage": "encourage",
  "favor": "favor",
  "dire hit": "dire-hit",
};

export const spellIconMap: Record<string, string> = {
  "Aegis": "/images/spells/aegis.webp",
  "Execute": "/images/spells/execute.webp",
  "Flameshot": "/images/spells/flameshot.webp",
  "Flicker": "/images/spells/flicker.webp",
  "Inspire": "/images/spells/inspire.webp",
  "Petrify": "/images/spells/petrify.webp",
  "Purify": "/images/spells/purify.webp",
  "Retribution": "/images/spells/retribution.webp",
  "Revitalize": "/images/spells/revitalize.webp",
  "Sprint": "/images/spells/sprint.webp",
  "Vengeance": "/images/spells/vengeance.webp"
};

export const getItemIcon = (itemName: string): string => {
  if (itemIconMap[itemName]) return itemIconMap[itemName];
  if (spellIconMap[itemName]) return spellIconMap[itemName];

  const normalized = itemName.replace(/\u2019/g, "'").trim();

  // Pattern 1: "<Boots> (<Blessing>)" e.g. "Tough Boots (Ice Retribution)" or "Magic Shoes (Encourage)"
  const parenMatch = normalized.match(/^(.+?)\s*\(([^)]+)\)\s*$/);
  if (parenMatch) {
    const bootSlug = BOOT_BASE_SLUGS[parenMatch[1].trim().toLowerCase()];
    const blessSlug = BOOT_BLESSING_SLUGS[parenMatch[2].trim().toLowerCase()];
    if (bootSlug && blessSlug) {
      return `/images/items/${bootSlug}-${blessSlug}.webp`;
    }
  }

  // Pattern 2: "<Hunter's> <Boots>" e.g. "Ice Hunter's Tough Boots"
  const hunterMatch = normalized.match(/^(ice hunter's|flame hunter's|behemoth hunter's)\s+(.+)$/i);
  if (hunterMatch) {
    const blessSlug = BOOT_BLESSING_SLUGS[hunterMatch[1].trim().toLowerCase()];
    const bootSlug = BOOT_BASE_SLUGS[hunterMatch[2].trim().toLowerCase()];
    if (bootSlug && blessSlug) {
      return `/images/items/${bootSlug}-${blessSlug}.webp`;
    }
  }

  const base = normalized
    .replace(/\s*\([^)]*\)\s*$/, '')
    .trim();
  const slug = base
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/\./g, '-')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return `/images/items/${slug}.webp`;
};

export const getSpellIcon = (spellName: string): string =>
  spellIconMap[spellName] ?? `/images/spells/${spellName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.webp`;

export interface BattleSpellInfo {
  cooldown: string;
  effect: string;
}

export const spellInfoMap: Record<string, BattleSpellInfo> = {
  Retribution: {
    cooldown: 'CD 35 dtk',
    effect: 'Beri True Damage ke Creep/Minion untuk amankan Turtle & Lord; upgrade lewat sepatu Jungle.',
  },
  Flicker: {
    cooldown: 'CD 120 dtk',
    effect: 'Blink instan ke arah target + bonus Hybrid Defense singkat untuk inisiasi atau kabur.',
  },
  Purify: {
    cooldown: 'CD 90 dtk',
    effect: 'Lepas seluruh efek CC (kecuali Suppress) serta kebal CC & +15% Move Speed selama 1,2 detik.',
  },
  Vengeance: {
    cooldown: 'CD 75 dtk',
    effect: 'Kurangi 35% damage diterima & pantulkan Magic Damage ke penyerang selama 3 detik.',
  },
  Sprint: {
    cooldown: 'CD 100 dtk',
    effect: 'Kebal efek slow & dapat +50% Movement Speed selama 6 detik untuk mengejar atau kabur.',
  },
  Aegis: {
    cooldown: 'CD 75 dtk',
    effect: 'Aktifkan shield tebal instan selama 5 detik untuk meredam burst damage lawan.',
  },
  Revitalize: {
    cooldown: 'CD 75 dtk',
    effect: 'Panggil zona penyembuhan 4 detik yang memulihkan HP diri & rekan sekitar secara berkala.',
  },
  Petrify: {
    cooldown: 'CD 75 dtk',
    effect: 'Berikan Magic Damage & stun area 0,8 detik ke lawan sekitar, dilanjutkan slow 50%.',
  },
  Flameshot: {
    cooldown: 'CD 50 dtk',
    effect: 'Tembakkan proyektil jarak jauh yang mendorong lawan dekat (knockback) & eksekusi target jauh.',
  },
  Execute: {
    cooldown: 'CD 90 dtk',
    effect: 'Beri True Damage menembus shield sesuai HP lawan yang hilang (kurangi 40% CD saat kill).',
  },
  Inspire: {
    cooldown: 'CD 75 dtk',
    effect: 'Lonjakan Attack Speed maksimal, abaikan Physical Defense & pulihkan HP tiap Basic Attack.',
  },
};

export const getSpellInfo = (spellName: string): BattleSpellInfo | null =>
  spellInfoMap[spellName.trim()] ?? null;

export const emblemIconMap: Record<string, string> = {
  "Assassin": "/images/emblems/assassin.webp",
  "Common": "/images/emblems/common.webp",
  "Fighter": "/images/emblems/fighter.webp",
  "Mage": "/images/emblems/mage.webp",
  "Marksman": "/images/emblems/marksman.webp",
  "Support": "/images/emblems/support.webp",
  "Tank": "/images/emblems/tank.webp"
};

export const talentIconMap: Record<string, string> = {
  "Agility": "/images/talents/agility.webp",
  "Bargain Hunter": "/images/talents/bargain-hunter.webp",
  "Brave Smite": "/images/talents/brave-smite.webp",
  "Concussive Blast": "/images/talents/concussive-blast.webp",
  "Fatal": "/images/talents/fatal.webp",
  "Festival of Blood": "/images/talents/festival-of-blood.webp",
  "Firmness": "/images/talents/firmness.webp",
  "Focusing Mark": "/images/talents/focusing-mark.webp",
  "Impure Rage": "/images/talents/impure-rage.webp",
  "Inspire": "/images/talents/inspire.webp",
  "Killing Spree": "/images/talents/killing-spree.webp",
  "Lethal Ignition": "/images/talents/lethal-ignition.webp",
  "Master Assassin": "/images/talents/master-assassin.webp",
  "Pull Yourself Together": "/images/talents/pull-yourself-together.webp",
  "Quantum Charge": "/images/talents/quantum-charge.webp",
  "Rupture": "/images/talents/rupture.webp",
  "Seasoned Hunter": "/images/talents/seasoned-hunter.webp",
  "Swift": "/images/talents/swift.webp",
  "Temporal Reign": "/images/talents/temporal-reign.webp",
  "Tenacity": "/images/talents/tenacity.webp",
  "Thrill": "/images/talents/thrill.webp",
  "Vitality": "/images/talents/vitality.webp",
  "War Cry": "/images/talents/war-cry.webp",
  "Weakness Finder": "/images/talents/weakness-finder.webp",
  "Weapon Master": "/images/talents/weapon-master.webp",
  "Weapons Master": "/images/talents/weapon-master.webp",
  "Wilderness Blessing": "/images/talents/wilderness-blessing.webp"
};

export const getEmblemIcon = (emblemName: string): string =>
  emblemIconMap[emblemName.trim()] ?? `/images/emblems/${emblemName.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')}.webp`;

export const getTalentIcon = (talentName: string): string =>
  talentIconMap[talentName.trim()] ?? `/images/talents/${talentName.trim().toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-')}.webp`;

export interface EmblemStatEntry {
  label: string;
  value: string;
}

export interface TalentInfo {
  tier: 1 | 2 | 3;
  tierLabel: string;
  effect: string;
}

// Stat resmi Emblem MLBB Lv. 60 (Max)
export const emblemLv60Stats: Record<string, readonly EmblemStatEntry[]> = {
  Common: [
    { label: 'Hybrid Regen', value: '+12' },
    { label: 'HP', value: '+275' },
    { label: 'Adaptive Attack', value: '+22' },
  ],
  Tank: [
    { label: 'HP', value: '+500' },
    { label: 'Hybrid Defense', value: '+10' },
    { label: 'HP Regen', value: '+4' },
  ],
  Assassin: [
    { label: 'Adaptive Penetration', value: '+14' },
    { label: 'Adaptive Attack', value: '+10' },
    { label: 'Movement Speed', value: '+3%' },
  ],
  Mage: [
    { label: 'Magic Power', value: '+30' },
    { label: 'Cooldown Reduction', value: '+5%' },
    { label: 'Magic Penetration', value: '+8' },
  ],
  Fighter: [
    { label: 'Hybrid Lifesteal', value: '+10%' },
    { label: 'Adaptive Attack', value: '+16' },
    { label: 'Hybrid Defense', value: '+8' },
  ],
  Support: [
    { label: 'Healing Effect', value: '+12%' },
    { label: 'Cooldown Reduction', value: '+10%' },
    { label: 'Movement Speed', value: '+6%' },
  ],
  Marksman: [
    { label: 'Attack Speed', value: '+15%' },
    { label: 'Adaptive Attack', value: '+16' },
    { label: 'Adaptive Penetration', value: '+10%' },
  ],
};

// Efek & stat resmi seluruh 26 Talent Emblem MLBB
export const talentInfoMap: Record<string, TalentInfo> = {
  // Tier 1 · Talent Dasar
  Thrill: { tier: 1, tierLabel: 'Tier 1', effect: '+16 Adaptive Attack' },
  Swift: { tier: 1, tierLabel: 'Tier 1', effect: '+10% Attack Speed' },
  Vitality: { tier: 1, tierLabel: 'Tier 1', effect: '+225 Max HP' },
  Rupture: { tier: 1, tierLabel: 'Tier 1', effect: '+5 Adaptive Penetration' },
  Inspire: { tier: 1, tierLabel: 'Tier 1', effect: '+5% Cooldown Reduction & +2 Mana Regen' },
  Firmness: { tier: 1, tierLabel: 'Tier 1', effect: '+8 Physical & Magic Defense' },
  Agility: { tier: 1, tierLabel: 'Tier 1', effect: '+4% Movement Speed' },
  Fatal: { tier: 1, tierLabel: 'Tier 1', effect: '+5% Crit Chance & +5% Crit Damage' },

  // Tier 2 · Talent Master
  'Wilderness Blessing': {
    tier: 2,
    tierLabel: 'Tier 2',
    effect: '+10% Movement Speed di Jungle & Sungai (50% saat bertarung)',
  },
  'Seasoned Hunter': {
    tier: 2,
    tierLabel: 'Tier 2',
    effect: '+15% Damage ke Lord & Turtle (+7,5% ke Creep biasa)',
  },
  Tenacity: {
    tier: 2,
    tierLabel: 'Tier 2',
    effect: '+5% Damage Reduction saat HP di bawah 50%',
  },
  'Master Assassin': {
    tier: 2,
    tierLabel: 'Tier 2',
    effect: '+7% Damage saat hanya ada 1 hero lawan di sekitar',
  },
  'Bargain Hunter': {
    tier: 2,
    tierLabel: 'Tier 2',
    effect: 'Diskon 5% harga pembelian semua item equipment',
  },
  'Festival of Blood': {
    tier: 2,
    tierLabel: 'Tier 2',
    effect: '+6% Spell Vamp (+0,5% per kill/assist, maks. 12 stack / +12%)',
  },
  'Pull Yourself Together': {
    tier: 2,
    tierLabel: 'Tier 2',
    effect: '-12% CD Battle Spell & skill aktif item (-1% per kill/assist, maks. 8 stack)',
  },
  'Weapon Master': {
    tier: 2,
    tierLabel: 'Tier 2',
    effect: '+8% bonus Physical Attack & Magic Power dari item, emblem, talent & skill',
  },

  // Tier 3 · Core Talent
  'Impure Rage': {
    tier: 3,
    tierLabel: 'Core',
    effect: 'Skill beri bonus 4% Max HP Adaptive Damage & pulihkan 2% Mana / 1% HP (CD 5 dtk)',
  },
  'Quantum Charge': {
    tier: 3,
    tierLabel: 'Core',
    effect: 'Basic Attack beri +30% Movement Speed 1,5 dtk & pulihkan 75–180 HP (CD 10 dtk)',
  },
  'War Cry': {
    tier: 3,
    tierLabel: 'Core',
    effect: 'Tiap 3 serangan/skill berbeda ke hero lawan, +8% semua damage selama 6 dtk (CD 6 dtk)',
  },
  'Temporal Reign': {
    tier: 3,
    tierLabel: 'Core',
    effect: 'Setelah Ultimate, cooldown skill aktif lain berkurang 1,5× selama 4 dtk (CD 20 dtk)',
  },
  'Concussive Blast': {
    tier: 3,
    tierLabel: 'Core',
    effect: 'Basic Attack berikutnya ledakkan 100 (+7% Total HP) Magic Damage area (CD 15 dtk)',
  },
  'Killing Spree': {
    tier: 3,
    tierLabel: 'Core',
    effect: 'Serang hero HP < 30% pulihkan 15% HP hilang & +20% Move Speed 3 dtk; reset CD saat kill',
  },
  'Lethal Ignition': {
    tier: 3,
    tierLabel: 'Core',
    effect: '3× damage > 7% Max HP dalam 5 dtk bakar target 162–750 Adaptive Damage (CD 15 dtk)',
  },
  'Brave Smite': {
    tier: 3,
    tierLabel: 'Core',
    effect: 'Skill yang mengenai hero lawan pulihkan 5% Max HP (CD 6 dtk)',
  },
  'Focusing Mark': {
    tier: 3,
    tierLabel: 'Core',
    effect: 'Damage ke hero lawan bikin rekan tim beri +6% damage & +10% Move Speed 3 dtk (CD 4 dtk)',
  },
  'Weakness Finder': {
    tier: 3,
    tierLabel: 'Core',
    effect: 'Basic Attack slow lawan 50% & kurangi Attack Speed 30% selama 1 dtk (CD 10→3 dtk)',
  },
};

export const getEmblemStats = (emblemName: string): readonly EmblemStatEntry[] =>
  emblemLv60Stats[emblemName.trim()] ?? [];

export const getTalentInfo = (talentName: string): TalentInfo | null => {
  const cleaned = talentName.trim();
  const normalized = cleaned === 'Weapons Master' ? 'Weapon Master' : cleaned;
  return talentInfoMap[normalized] ?? null;
};

export const defaultHeroSkills: HeroSkill[] = [
  {
    "slot": "Pasif",
    "name": "Air Superiority",
    "icon": "/images/skills/fanny/0.webp",
    "effects": [
      "Buff"
    ],
    "cooldown": "",
    "cost": "",
    "description": "Ketika terbang, Fanny memberikan 10%-20% damage tambahan ke lawan yang terkena berdasarkan kecepatan terbangnya dan menerapkan 1 stack Prey Mark pada setiap serangan (hingga 2 stack).\n\nSkill berikutnya ke hero lawan yang memiliki mark akan memulihkan 8 energi per stack. Pemulihan energi dikurangi jika mengenai beberapa hero lawan dalam waktu singkat."
  },
  {
    "slot": "Skill 1",
    "name": "Tornado Strike",
    "icon": "/images/skills/fanny/1.webp",
    "effects": [
      "Area Efek"
    ],
    "cooldown": "3.5 dtk",
    "cost": "12 Energy",
    "description": "Fanny memutar pedangnya, memberikan 275 (+0.85 Total Physical Attack) Physical Damage kepada lawan yang berada di dekatnya.",
    "scaling": {
      "maxLevel": 6,
      "kind": "skill",
      "rows": [
        {
          "label": "Cooldown",
          "values": [
            "3.5 dtk",
            "3.3 dtk",
            "3.1 dtk",
            "2.9 dtk",
            "2.7 dtk",
            "2.5 dtk"
          ]
        },
        {
          "label": "Damage Dasar",
          "values": [
            "275",
            "325",
            "375",
            "425",
            "475",
            "525"
          ]
        }
      ]
    },
    "formula": {
      "damageType": "Physical",
      "base": [
        275,
        325,
        375,
        425,
        475,
        525
      ],
      "totalPA": 0.85
    }
  },
  {
    "slot": "Skill 2",
    "name": "Steel Cable",
    "icon": "/images/skills/fanny/2.webp",
    "effects": [
      "Blink"
    ],
    "cooldown": "",
    "cost": "19 Energy",
    "description": "Fanny menembakkan kabel ke arah target, menarik dirinya menuju rintangan pertama yang dikenai. Dia bisa menggunakan kembali skill ini dalam 2 detik selama energi cukup. Setiap penggunaan berikutnya selama periode ini mengurangi konsumsi energi sebanyak 2.\n\nSaat terbang, Fanny otomatis melancarkan Tornado Strike ketika mengenai lawan jika memiliki energi yang cukup.",
    "scaling": {
      "maxLevel": 6,
      "kind": "skill",
      "rows": [
        {
          "label": "Biaya Energy",
          "values": [
            "19",
            "18",
            "17",
            "16",
            "15",
            "14"
          ]
        }
      ]
    }
  },
  {
    "slot": "Ultimate",
    "name": "Cut Throat",
    "icon": "/images/skills/fanny/3.webp",
    "effects": [
      "Burst Damage",
      "Blink"
    ],
    "cooldown": "35 dtk",
    "cost": "12 Energy",
    "description": "Fanny melompat ke Hero lawan yang ditargetkan atau Creep dengan pedangnya, memberikan 400 (+2 Physical Attack Tambahan) Physical Damage. Setiap Stack dari Prey Mark pada target akan meningkatkan Damage sebesar 30%.",
    "scaling": {
      "maxLevel": 3,
      "kind": "skill",
      "rows": [
        {
          "label": "Cooldown",
          "values": [
            "35.0 dtk",
            "30.0 dtk",
            "25.0 dtk"
          ]
        },
        {
          "label": "Damage Dasar",
          "values": [
            "400",
            "525",
            "650"
          ]
        }
      ]
    },
    "formula": {
      "damageType": "Physical",
      "base": [
        400,
        525,
        650
      ],
      "extraPA": 2.0
    }
  }
];
