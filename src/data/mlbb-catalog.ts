// Katalog terstruktur aset resmi MLBB untuk visual picker di halaman Admin (/admin)
import { emblemIconMap, spellIconMap, talentIconMap } from './mlbb-assets';

export type ItemCategory = 'Sepatu & Roam' | 'Attack' | 'Magic' | 'Defense';

export interface CatalogItem {
  name: string;
  icon: string;
  category: ItemCategory;
}

export const mlbbItemCatalog: readonly CatalogItem[] = [
  // Sepatu & Roam
  { name: 'Tough Boots', icon: '/images/items/tough-boots.webp', category: 'Sepatu & Roam' },
  { name: 'Warrior Boots', icon: '/images/items/warrior-boots.webp', category: 'Sepatu & Roam' },
  { name: 'Magic Shoes', icon: '/images/items/magic-shoes.webp', category: 'Sepatu & Roam' },
  { name: 'Swift Boots', icon: '/images/items/swift-boots.webp', category: 'Sepatu & Roam' },
  { name: 'Arcane Boots', icon: '/images/items/arcane-boots.webp', category: 'Sepatu & Roam' },
  { name: 'Demon Shoes', icon: '/images/items/demon-shoes.webp', category: 'Sepatu & Roam' },
  { name: 'Tough Boots (Conceal)', icon: '/images/items/tough-boots-conceal.webp', category: 'Sepatu & Roam' },
  { name: 'Rapid Boots (Conceal)', icon: '/images/items/rapid-boots-conceal.webp', category: 'Sepatu & Roam' },
  { name: 'Tough Boots (Favor)', icon: '/images/items/tough-boots-favor.webp', category: 'Sepatu & Roam' },
  { name: 'Demon Shoes (Favor)', icon: '/images/items/demon-shoes-favor.webp', category: 'Sepatu & Roam' },
  { name: 'Magic Shoes (Favor)', icon: '/images/items/magic-shoes-favor.webp', category: 'Sepatu & Roam' },
  { name: 'Tough Boots (Dire Hit)', icon: '/images/items/tough-boots-dire-hit.webp', category: 'Sepatu & Roam' },
  { name: 'Rapid Boots (Dire Hit)', icon: '/images/items/rapid-boots-dire-hit.webp', category: 'Sepatu & Roam' },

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

export const mlbbEmblemCatalog = Object.entries(emblemIconMap).map(([name, icon]) => ({
  name,
  icon,
}));

export const mlbbSpellCatalog = Object.entries(spellIconMap).map(([name, icon]) => ({
  name,
  icon,
}));

export interface TalentTierGroup {
  tier: 1 | 2 | 3;
  label: string;
  talents: { name: string; icon: string }[];
}

const pickTalents = (names: string[]) =>
  names.map((name) => ({
    name,
    icon: talentIconMap[name] ?? `/images/talents/${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.webp`,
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
