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
