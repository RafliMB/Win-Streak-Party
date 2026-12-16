// Katalog terstruktur aset resmi MLBB untuk visual picker di halaman Admin (/admin)
import {
  blessingIconMap,
  emblemIconMap,
  getEmblemStats,
  getItemIcon,
  getTalentInfo,
  spellIconMap,
  talentIconMap,
  type EmblemStatEntry,
} from './mlbb-assets';

export type ItemCategory =
  | 'Sepatu'
  | 'Sepatu Jungle'
  | 'Sepatu Roam'
  | 'Attack'
  | 'Magic'
  | 'Defense';

export interface CatalogItem {
  name: string;
  icon: string;
  category: ItemCategory;
  subLabel?: string;
}

export interface BaseBootDef {
  name: string;
  slug: string;
  icon: string;
  stat: string;
}

export type BootBlessingGroup = 'standard' | 'jungle' | 'roam';

export interface BootBlessingDef {
  id: string;
  name: string;
  shortLabel: string;
  group: BootBlessingGroup;
  desc: string;
  icon: string | null;
}

export const mlbbBaseBoots: readonly BaseBootDef[] = [
  { name: 'Tough Boots', slug: 'tough-boots', icon: '/images/items/tough-boots.webp', stat: 'Magic Def · Anti-CC' },
  { name: 'Warrior Boots', slug: 'warrior-boots', icon: '/images/items/warrior-boots.webp', stat: 'Physical Def' },
  { name: 'Magic Shoes', slug: 'magic-shoes', icon: '/images/items/magic-shoes.webp', stat: 'Cooldown Reduction' },
  { name: 'Swift Boots', slug: 'swift-boots', icon: '/images/items/swift-boots.webp', stat: 'Attack Speed' },
  { name: 'Arcane Boots', slug: 'arcane-boots', icon: '/images/items/arcane-boots.webp', stat: 'Magic Penetration' },
  { name: 'Demon Shoes', slug: 'demon-shoes', icon: '/images/items/demon-shoes.webp', stat: 'Mana Regen' },
  { name: 'Rapid Boots', slug: 'rapid-boots', icon: '/images/items/rapid-boots.webp', stat: 'Move Speed Tinggi' },
];

export const mlbbBootBlessings: readonly BootBlessingDef[] = [
  {
    id: 'none',
    name: '',
    shortLabel: 'Biasa',
    group: 'standard',
    desc: 'Sepatu standar tanpa blessing Jungle/Roam',
    icon: null,
  },
  // 3 Blessing Jungle (Retribution)
  {
    id: 'ice-retribution',
    name: 'Ice Retribution',
    shortLabel: 'Ice Retri',
    group: 'jungle',
    desc: 'Curi Movement Speed target (cocok Assassin/Marksman Jungler)',
    icon: blessingIconMap['Ice Retribution'],
  },
  {
    id: 'flame-retribution',
    name: 'Flame Retribution',
    shortLabel: 'Flame Retri',
    group: 'jungle',
    desc: 'Curi Physical Attack & Magic Power (cocok Fighter/Burst Jungler)',
    icon: blessingIconMap['Flame Retribution'],
  },
  {
    id: 'bloody-retribution',
    name: 'Bloody Retribution',
    shortLabel: 'Bloody Retri',
    group: 'jungle',
    desc: 'Curi Max HP lawan (cocok Tank/Utility Jungler)',
    icon: blessingIconMap['Bloody Retribution'],
  },
  // 4 Blessing Roam
  {
    id: 'conceal',
    name: 'Conceal',
    shortLabel: 'Conceal',
    group: 'roam',
    desc: 'Aktif kamuflase & bonus Movement Speed untuk inisiasi tim',
    icon: blessingIconMap['Conceal'],
  },
  {
    id: 'encourage',
    name: 'Encourage',
    shortLabel: 'Encourage',
    group: 'roam',
    desc: 'Aura buff Attack & Attack Speed untuk rekan sekitar',
    icon: blessingIconMap['Encourage'],
  },
  {
    id: 'favor',
    name: 'Favor',
    shortLabel: 'Favor',
    group: 'roam',
    desc: 'Bonus Heal/Shield otomatis untuk rekan HP terendah',
    icon: blessingIconMap['Favor'],
  },
  {
    id: 'dire-hit',
    name: 'Dire Hit',
    shortLabel: 'Dire Hit',
    group: 'roam',
    desc: 'Bonus damage burst saat HP lawan di bawah 35%',
    icon: blessingIconMap['Dire Hit'],
  },
];

export const composeBootName = (baseBootName: string, blessingId: string): string => {
  const b = mlbbBootBlessings.find((x) => x.id === blessingId);
  if (!b || !b.name) return baseBootName;
  return `${baseBootName} (${b.name})`;
};

export const parseBootName = (
  itemName: string
): { baseBoot: BaseBootDef | null; blessing: BootBlessingDef } => {
  const defaultBless = mlbbBootBlessings[0];
  const norm = itemName.replace(/\u2019/g, "'").trim();
  const paren = norm.match(/^(.+?)\s*\(([^)]+)\)\s*$/);
  const rawBase = (paren ? paren[1] : norm).trim().toLowerCase();
  const rawBless = (paren ? paren[2] : '').trim().toLowerCase();

  const baseBoot = mlbbBaseBoots.find((b) => b.name.toLowerCase() === rawBase) ?? null;
  if (!baseBoot) return { baseBoot: null, blessing: defaultBless };

  const blessing =
    mlbbBootBlessings.find(
      (bl) =>
        bl.name.toLowerCase() === rawBless ||
        bl.shortLabel.toLowerCase() === rawBless ||
        bl.id === rawBless
    ) ?? defaultBless;
  return { baseBoot, blessing };
};

// Generate full catalog of standard + Jungle + Roam boots so search finds all 56 boot combinations
const generatedBootItems: CatalogItem[] = [
  ...mlbbBaseBoots.map((boot) => ({
    name: boot.name,
    icon: boot.icon,
    category: 'Sepatu' as const,
    subLabel: boot.stat,
  })),
  ...mlbbBootBlessings
    .filter((bl) => bl.group === 'jungle')
    .flatMap((bl) =>
      mlbbBaseBoots.map((boot) => {
        const fullName = composeBootName(boot.name, bl.id);
        return {
          name: fullName,
          icon: getItemIcon(fullName),
          category: 'Sepatu Jungle' as const,
          subLabel: `Jungle · ${bl.shortLabel}`,
        };
      })
    ),
  ...mlbbBootBlessings
    .filter((bl) => bl.group === 'roam')
    .flatMap((bl) =>
      mlbbBaseBoots.map((boot) => {
        const fullName = composeBootName(boot.name, bl.id);
        return {
          name: fullName,
          icon: getItemIcon(fullName),
          category: 'Sepatu Roam' as const,
          subLabel: `Roam · ${bl.shortLabel}`,
        };
      })
    ),
];

export const mlbbItemCatalog: readonly CatalogItem[] = [
  ...generatedBootItems,

  // Attack
  { name: 'War Axe', icon: '/images/items/war-axe.webp', category: 'Attack' },
  { name: 'Hunter Strike', icon: '/images/items/hunter-strike.webp', category: 'Attack' },
  { name: 'Blade of the Heptaseas', icon: '/images/items/blade-of-the-heptaseas.webp', category: 'Attack' },
  { name: 'Blade of Despair', icon: '/images/items/blade-of-despair.webp', category: 'Attack' },
  { name: 'Endless Battle', icon: '/images/items/endless-battle.webp', category: 'Attack' },
  { name: 'Malefic Roar', icon: '/images/items/malefic-roar.webp', category: 'Attack' },
  { name: 'Malefic Gun', icon: '/images/items/malefic-gun.webp', category: 'Attack' },
  { name: 'Sea Halberd', icon: '/images/items/sea-halberd.webp', category: 'Attack' },
  { name: 'Sky Piercer', icon: '/images/items/sky-piercer.webp', category: 'Attack' },
  { name: 'Corrosion Scythe', icon: '/images/items/corrosion-scythe.webp', category: 'Attack' },
  { name: 'Demon Hunter Sword', icon: '/images/items/demon-hunter-sword.webp', category: 'Attack' },
  { name: 'Golden Staff', icon: '/images/items/golden-staff.webp', category: 'Attack' },
  { name: "Haas's Claws", icon: '/images/items/haass-claws.webp', category: 'Attack' },
  { name: 'Windtalker', icon: '/images/items/windtalker.webp', category: 'Attack' },
  { name: "Berserker's Fury", icon: '/images/items/berserkers-fury.webp', category: 'Attack' },
  { name: 'Great Dragon Spear', icon: '/images/items/great-dragon-spear.webp', category: 'Attack' },
  { name: 'Wind of Nature', icon: '/images/items/wind-of-nature.webp', category: 'Attack' },
  { name: 'Rose Gold Meteor', icon: '/images/items/rose-gold-meteor.webp', category: 'Attack' },

  // Magic
  { name: 'Clock of Destiny', icon: '/images/items/clock-of-destiny.webp', category: 'Magic' },
  { name: 'Enchanted Talisman', icon: '/images/items/enchanted-talisman.webp', category: 'Magic' },
  { name: 'Lightning Truncheon', icon: '/images/items/lightning-truncheon.webp', category: 'Magic' },
  { name: 'Glowing Wand', icon: '/images/items/glowing-wand.webp', category: 'Magic' },
  { name: 'Genius Wand', icon: '/images/items/genius-wand.webp', category: 'Magic' },
  { name: 'Ice Queen Wand', icon: '/images/items/ice-queen-wand.webp', category: 'Magic' },
  { name: 'Wishing Lantern', icon: '/images/items/wishing-lantern.webp', category: 'Magic' },
  { name: 'Holy Crystal', icon: '/images/items/holy-crystal.webp', category: 'Magic' },
  { name: 'Divine Glaive', icon: '/images/items/divine-glaive.webp', category: 'Magic' },
  { name: 'Blood Wings', icon: '/images/items/blood-wings.webp', category: 'Magic' },
  { name: 'Concentrated Energy', icon: '/images/items/concentrated-energy.webp', category: 'Magic' },
  { name: 'Feather of Heaven', icon: '/images/items/feather-of-heaven.webp', category: 'Magic' },
  { name: 'Starlium Scythe', icon: '/images/items/starlium-scythe.webp', category: 'Magic' },
  { name: 'Fleeting Time', icon: '/images/items/fleeting-time.webp', category: 'Magic' },
  { name: 'Flask of the Oasis', icon: '/images/items/flask-of-the-oasis.webp', category: 'Magic' },
  { name: 'Winter Crown', icon: '/images/items/winter-crown.webp', category: 'Magic' },

  // Defense
  { name: 'Dominance Ice', icon: '/images/items/dominance-ice.webp', category: 'Defense' },
  { name: "Athena's Shield", icon: '/images/items/athenas-shield.webp', category: 'Defense' },
  { name: 'Radiant Armor', icon: '/images/items/radiant-armor.webp', category: 'Defense' },
  { name: 'Antique Cuirass', icon: '/images/items/antique-cuirass.webp', category: 'Defense' },
  { name: 'Blade Armor', icon: '/images/items/blade-armor.webp', category: 'Defense' },
  { name: 'Brute Force Breastplate', icon: '/images/items/brute-force-breastplate.webp', category: 'Defense' },
  { name: 'Oracle', icon: '/images/items/oracle.webp', category: 'Defense' },
  { name: "Queen's Wings", icon: '/images/items/queens-wings.webp', category: 'Defense' },
  { name: 'Thunder Belt', icon: '/images/items/thunder-belt.webp', category: 'Defense' },
  { name: 'Cursed Helmet', icon: '/images/items/cursed-helmet.webp', category: 'Defense' },
  { name: 'Guardian Helmet', icon: '/images/items/guardian-helmet.webp', category: 'Defense' },
  { name: 'Chastise Pauldron', icon: '/images/items/chastise-pauldron.webp', category: 'Defense' },
  { name: 'Immortality', icon: '/images/items/immortality.webp', category: 'Defense' },
];

export const mlbbEmblemCatalog: ReadonlyArray<{
  name: string;
  icon: string;
  stats: readonly EmblemStatEntry[];
}> = Object.entries(emblemIconMap).map(([name, icon]) => ({
  name,
  icon,
  stats: getEmblemStats(name),
}));

export const mlbbSpellCatalog = Object.entries(spellIconMap).map(([name, icon]) => ({
  name,
  icon,
}));

export interface TalentTierGroup {
  tier: 1 | 2 | 3;
  label: string;
  talents: { name: string; icon: string; effect: string }[];
}

const pickTalents = (names: string[]) =>
  names.map((name) => ({
    name,
    icon: talentIconMap[name] ?? `/images/talents/${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.webp`,
    effect: getTalentInfo(name)?.effect ?? '',
  }));

export const mlbbTalentGroups: readonly TalentTierGroup[] = [
  {
    tier: 1,
    label: 'Tier 1 · Talent Dasar',
    talents: pickTalents([
      'Thrill',
      'Swift',
      'Vitality',
      'Rupture',
      'Inspire',
      'Firmness',
      'Agility',
      'Fatal',
    ]),
  },
  {
    tier: 2,
    label: 'Tier 2 · Talent Master',
    talents: pickTalents([
      'Wilderness Blessing',
      'Seasoned Hunter',
      'Tenacity',
      'Master Assassin',
      'Bargain Hunter',
      'Festival of Blood',
      'Pull Yourself Together',
      'Weapon Master',
    ]),
  },
  {
    tier: 3,
    label: 'Tier 3 · Core Talent',
    talents: pickTalents([
      'Impure Rage',
      'Quantum Charge',
      'Concussive Blast',
      'Killing Spree',
      'Lethal Ignition',
      'Brave Smite',
      'Focusing Mark',
      'Weakness Finder',
      'War Cry',
      'Temporal Reign',
    ]),
  },
];
