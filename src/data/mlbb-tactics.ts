// Basis Pengetahuan Taktis Draft Pick 5v5 Mobile Legends: Bang Bang
// Mencakup klasifikasi TB/Frontline nyata (bukan sekadar rating Wiki), arketipe lawan
// (Anti-Dash, Anti-Heal/AoE, Anti-CC, Akses Backline), kurva tempo Early/Mid/Late,
// kesadaran Blind Pick vs Last Pick, serta matriks Sinergi Combo & Anti-Sinergi satu tim.

import type { MlbbHero } from './heroes';

export type HeroTempo = 'early' | 'mid' | 'late';

export type HeroTacticalTrait =
  | 'high-dash'
  | 'anti-dash'
  | 'healer-sustain'
  | 'anti-heal-aoe'
  | 'wombo-cc'
  | 'anti-cc'
  | 'backline-diver'
  | 'fragile-backline'
  | 'cheese-last-pick'
  | 'safe-blind-pick';

/** TB Utama nyata: Tank & Fighter-Tank yang benar-benar bisa buka map dan menahan burst tim. */
export const TRUE_MAIN_FRONTLINERS = new Set<string>([
  'tigreal',
  'akai',
  'minotaur',
  'lolita',
  'johnson',
  'hilda',
  'gatotkaca',
  'grock',
  'hylos',
  'uranus',
  'belerick',
  'khufra',
  'esmeralda',
  'terizla',
  'baxia',
  'carmilla',
  'atlas',
  'barats',
  'gloo',
  'edith',
  'fredrinn',
  'chip',
  'ruby',
  'lukas',
]);

/** Semi-TB nyata: Bruiser / Pick-off Tank / Sustain Fighter yang kuat di garis depan tetapi butuh pendamping. */
export const TRUE_SEMI_FRONTLINERS = new Set<string>([
  'franco',
  'alice',
  'kaja',
  'kalea',
  'marcel',
  'lapu-lapu',
  'yu-zhong',
  'phoveus',
  'khaleed',
  'thamuz',
  'x-borg',
  'balmond',
  'jawhead',
  'chou',
  'badang',
  'alpha',
  'freya',
  'cici',
  'arlott',
  'minsitthar',
  'leomord',
  'martis',
]);

/** Support / Roam tipis yang tidak punya badan TB dan sangat rentan jika dipasangkan tanpa frontline. */
export const SQUISHY_UTILITY_SUPPORTS = new Set<string>([
  'angela',
  'estes',
  'floryn',
  'diggie',
  'rafaela',
  'faramis',
  'mathilda',
  'novaria',
  'selena',
]);

/** Hero mobilitas / dash tinggi (memicu prioritas Anti-Dash seperti Phoveus, Minsitthar, Khufra). */
export const HIGH_DASH_HEROES = new Set<string>([
  'fanny',
  'ling',
  'lancelot',
  'hayabusa',
  'joy',
  'nolan',
  'benedetta',
  'harith',
  'wanwan',
  'claude',
  'moskov',
  'gusion',
  'paquito',
  'chou',
  'arlott',
  'suyou',
  'hirara',
  'sora',
  'guinevere',
  'cici',
  'ruby',
  'kalea',
  'mathilda',
  'khaleed',
  'julian',
  'granger',
  'karrie',
  'roger',
  'alucard',
  'helcurt',
]);

/** Hero spesialis pengunci dash / mobilitas tinggi. */
export const ANTI_DASH_HEROES = new Set<string>([
  'phoveus',
  'minsitthar',
  'khufra',
  'franco',
  'kaja',
  'kalea',
  'saber',
  'eudora',
  'chou',
  'ruby',
  'akai',
  'marcel',
  'aurora',
  'badang',
]);

/** Hero pemulihan HP / shield / sustain berat (memicu prioritas Anti-Heal & AoE Burst). */
export const HEAL_SUSTAIN_HEROES = new Set<string>([
  'estes',
  'floryn',
  'rafaela',
  'angela',
  'minotaur',
  'uranus',
  'esmeralda',
  'yu-zhong',
  'ruby',
  'alice',
  'thamuz',
  'fredrinn',
  'alpha',
  'cici',
  'hilda',
  'x-borg',
  'balmond',
  'alucard',
  'lapu-lapu',
  'barats',
  'gatotkaca',
  'terizla',
  'khaleed',
  'lukas',
  'freya',
  'gloo',
  'carmilla',
]);

/** Hero dengan anti-heal alami, true damage penghancur sustain, atau AoE burst penghukum komposisi healer berkumpul. */
export const ANTI_HEAL_AOE_HEROES = new Set<string>([
  'baxia',
  'luo-yi',
  'ixia',
  'yve',
  'pharsa',
  'odette',
  'atlas',
  'tigreal',
  'carmilla',
  'vale',
  'vexana',
  'valir',
  'karrie',
  'dyrroth',
  'lunox',
  'x-borg',
  'zhuxin',
  'xavier',
  'faramis',
  'beatrix',
  'claude',
  'obsidia',
]);

/** Hero inisiator Wombo-Combo CC area berat (memicu prioritas Diggie & hero kebal CC). */
export const WOMBO_CC_HEROES = new Set<string>([
  'tigreal',
  'atlas',
  'minotaur',
  'khufra',
  'carmilla',
  'guinevere',
  'terizla',
  'gatotkaca',
  'ruby',
  'lolita',
  'akai',
  'badang',
  'kalea',
  'marcel',
  'johnson',
  'arlott',
  'aurora',
  'vexana',
  'zhuxin',
  'luo-yi',
  'edith',
]);

/** Hero anti-CC / purify alami / pemecah inisiasi wombo-combo. */
export const ANTI_CC_HEROES = new Set<string>([
  'diggie',
  'wanwan',
  'martis',
  'benedetta',
  'chou',
  'akai',
  'valir',
  'kagura',
  'lancelot',
  'ling',
  'joy',
  'hanabi',
  'faramis',
  'miya',
  'lapu-lapu',
  'yu-zhong',
]);

/** Hero yang mampu menjangkau / menangkap backline (Mage & Marksman) lawan secara konsisten. */
export const BACKLINE_DIVER_HEROES = new Set<string>([
  'fanny',
  'ling',
  'hayabusa',
  'lancelot',
  'nolan',
  'joy',
  'gusion',
  'helcurt',
  'natalia',
  'saber',
  'karina',
  'aamon',
  'hanzo',
  'yin',
  'suyou',
  'hirara',
  'sora',
  'benedetta',
  'yu-zhong',
  'lapu-lapu',
  'paquito',
  'arlott',
  'chou',
  'khaleed',
  'masha',
  'kadita',
  'selena',
  'novaria',
  'xavier',
  'pharsa',
  'kagura',
  'harley',
  'luo-yi',
  'chip',
  'mathilda',
  'kalea',
  'claude',
  'wanwan',
  'alucard',
  'zilong',
  'leomord',
  'freya',
  'guinevere',
  'silvanna',
  'jawhead',
]);

/** Backline tipis / minim mobilitas yang sangat rentan jika lawan punya Diver, atau wajib kita incar bila dipakai lawan. */
export const FRAGILE_BACKLINE_HEROES = new Set<string>([
  'layla',
  'hanabi',
  'ixia',
  'lesley',
  'miya',
  'obsidia',
  'brody',
  'clint',
  'pharsa',
  'xavier',
  'yve',
  'novaria',
  'cecilion',
  'gord',
  'odette',
  'eudora',
  'vexana',
  'vale',
  'change',
  'zhask',
  'zetian',
  'estes',
  'floryn',
  'rafaela',
  'nana',
  'aurora',
  'melissa',
  'irithel',
  'natan',
]);

/** Hero yang sangat kuat sebagai Last Pick (Pick 4-5), tetapi berisiko tinggi jika di-Blind Pick di awal (Pick 1-2). */
export const CHEESE_LAST_PICK_HEROES = new Set<string>([
  'fanny',
  'estes',
  'diggie',
  'hanzo',
  'aldous',
  'miya',
  'layla',
  'hanabi',
  'odette',
  'sun',
  'argus',
  'zilong',
  'natalia',
  'yin',
  'phoveus',
  'minsitthar',
  'belerick',
  'lolita',
  'johnson',
  'selena',
  'aulus',
  'esmeralda',
  'uranus',
  'alice',
  'kimmy',
  'zhask',
  'eudora',
  'saber',
  'masha',
]);

/** Hero aman & fleksibel untuk Early / First Pick (sulit di-hard counter langsung). */
export const SAFE_BLIND_PICK_HEROES = new Set<string>([
  'fredrinn',
  'edith',
  'arlott',
  'terizla',
  'yu-zhong',
  'khaleed',
  'chou',
  'ruby',
  'cici',
  'lapu-lapu',
  'lukas',
  'nolan',
  'joy',
  'hayabusa',
  'suyou',
  'hirara',
  'baxia',
  'barats',
  'zhuxin',
  'valentina',
  'xavier',
  'vexana',
  'yve',
  'kagura',
  'harith',
  'brody',
  'beatrix',
  'granger',
  'clint',
  'moskov',
  'claude',
  'obsidia',
  'khufra',
  'minotaur',
  'tigreal',
  'mathilda',
  'kalea',
  'carmilla',
  'grock',
  'chip',
  'marcel',
  'angela',
  'floryn',
  'paquito',
  'freya',
]);

/** Hero dengan power spike dominan Early Game (menit 1-8: invade, gank cepat, snowball). */
export const EARLY_TEMPO_HEROES = new Set<string>([
  'hilda',
  'jawhead',
  'nolan',
  'fanny',
  'khaleed',
  'dyrroth',
  'paquito',
  'martis',
  'selena',
  'valir',
  'popol-and-kupa',
  'brody',
  'bruno',
  'baxia',
  'grock',
  'natalia',
  'helcurt',
  'kaja',
  'franco',
  'suyou',
  'hirara',
  'kalea',
  'thamuz',
  'yu-zhong',
  'badang',
  'chou',
  'saber',
  'kadita',
  'harley',
  'roger',
  'balmond',
  'hylos',
  'lylia',
  'julian',
  'yin',
  'benedetta',
  'freya',
  'masha',
  'alpha',
  'sora',
]);

/** Hero dengan power spike dominan Late Game (menit 12+: butuh farming & scaling item). */
export const LATE_TEMPO_HEROES = new Set<string>([
  'miya',
  'layla',
  'hanabi',
  'moskov',
  'claude',
  'wanwan',
  'karrie',
  'irithel',
  'lesley',
  'natan',
  'melissa',
  'ixia',
  'obsidia',
  'cecilion',
  'xavier',
  'novaria',
  'alice',
  'lunox',
  'harith',
  'aldous',
  'argus',
  'aulus',
  'sun',
  'zilong',
  'ling',
  'aamon',
  'hanzo',
  'alucard',
  'bane',
  'clint',
  'beatrix',
  'granger',
  'kimmy',
  'zhask',
  'change',
  'odette',
  'vale',
  'yve',
  'pharsa',
  'zetian',
  'edith',
  'uranus',
  'yi-sun-shin',
]);

export interface SynergyRule {
  id: string;
  a: readonly string[];
  b: readonly string[];
  label: string;
  detail: string;
  weight: number;
}

export interface AntiSynergyRule {
  id: string;
  a: readonly string[];
  b: readonly string[];
  label: string;
  detail: string;
  penalty: number;
}

/** Matriks Sinergi Combo Kompetitif 5-Stack MLBB (dipakai untuk rekomendasi Pick & Synergy Denial Ban). */
export const TEAM_SYNERGY_RULES: readonly SynergyRule[] = [
  {
    id: 'angela-dive',
    a: ['angela'],
    b: [
      'ling',
      'nolan',
      'freya',
      'joy',
      'hayabusa',
      'lancelot',
      'fanny',
      'yu-zhong',
      'leomord',
      'martis',
      'alucard',
      'suyou',
      'hirara',
      'paquito',
      'fredrinn',
      'barats',
      'alice',
      'masha',
      'lukas',
      'karina',
    ],
    label: 'Global Dive + Shield',
    detail: 'Heartguard Angela memberi shield tebal + slow saat core menyelam langsung ke backline lawan.',
    weight: 14,
  },
  {
    id: 'mathilda-engage',
    a: ['mathilda'],
    b: [
      'barats',
      'fredrinn',
      'baxia',
      'terizla',
      'thamuz',
      'balmond',
      'lapu-lapu',
      'karrie',
      'brody',
      'claude',
      'beatrix',
      'harith',
      'obsidia',
      'hirara',
      'lukas',
      'yu-zhong',
      'hylos',
    ],
    label: 'Guiding Wind Engage',
    detail: 'Dash gratis Mathilda membuat Tank/Carry minim mobilitas bisa masuk dan kabur dari war seketika.',
    weight: 13,
  },
  {
    id: 'arlott-cc-reset',
    a: ['arlott'],
    b: [
      'tigreal',
      'khufra',
      'minotaur',
      'kalea',
      'carmilla',
      'ruby',
      'chou',
      'guinevere',
      'terizla',
      'vexana',
      'aurora',
      'valir',
      'zhuxin',
      'marcel',
      'atlas',
      'gatotkaca',
      'fredrinn',
    ],
    label: 'Reset Pasif CC Arlott',
    detail: 'Setiap CC rekan tim langsung memberi tanda pasif Arlott sehingga Skill 2 bisa dipakai beruntun.',
    weight: 14,
  },
  {
    id: 'wombo-aoe-set',
    a: [
      'tigreal',
      'atlas',
      'minotaur',
      'carmilla',
      'kalea',
      'marcel',
      'terizla',
      'khufra',
      'gatotkaca',
      'ruby',
      'guinevere',
    ],
    b: [
      'yve',
      'pharsa',
      'ixia',
      'odette',
      'cecilion',
      'luo-yi',
      'xavier',
      'vale',
      'vexana',
      'claude',
      'beatrix',
      'obsidia',
      'kadita',
      'aurora',
      'gord',
      'zetian',
      'granger',
    ],
    label: 'Wombo-Combo AoE Teamfight',
    detail: 'Inisiasi pengumpul lawan berpadu langsung dengan ledakan area tinggi dari Mage/Marksman.',
    weight: 12,
  },
  {
    id: 'carmilla-link-burst',
    a: ['carmilla'],
    b: [
      'cecilion',
      'yve',
      'pharsa',
      'ixia',
      'xavier',
      'vale',
      'eudora',
      'luo-yi',
      'vexana',
      'odette',
      'obsidia',
      'brody',
      'kadita',
      'aurora',
    ],
    label: 'Curse of Blood Link Burst',
    detail: 'Ulti Carmilla menyebarkan damage & CC ke semua musuh terhubung — kombo burst instan.',
    weight: 14,
  },
  {
    id: 'healer-bruiser-ball',
    a: ['estes', 'floryn', 'rafaela'],
    b: [
      'fredrinn',
      'barats',
      'baxia',
      'terizla',
      'yu-zhong',
      'esmeralda',
      'uranus',
      'lapu-lapu',
      'alice',
      'thamuz',
      'lukas',
      'freya',
      'gloo',
      'hylos',
      'belerick',
      'gatotkaca',
      'ruby',
    ],
    label: 'Ube / Sustain Frontline',
    detail: 'Healer menjaga TB tebal terus hidup di tengah war panjang hingga lawan kehabisan skill.',
    weight: 13,
  },
  {
    id: 'faramis-second-life',
    a: ['faramis'],
    b: [
      'gloo',
      'yu-zhong',
      'freya',
      'lapu-lapu',
      'barats',
      'fredrinn',
      'claude',
      'wanwan',
      'leomord',
      'masha',
      'sun',
      'alice',
      'obsidia',
      'nolan',
      'hirara',
      'lukas',
    ],
    label: 'Cult Altar Dive',
    detail: 'Nyawa tambahan Faramis membuat diver/carry berani menerobos turret & memaksa war besar.',
    weight: 12,
  },
  {
    id: 'teleport-ambush',
    a: ['chip', 'luo-yi'],
    b: [
      'terizla',
      'tigreal',
      'atlas',
      'yu-zhong',
      'paquito',
      'nolan',
      'freya',
      'kadita',
      'eudora',
      'carmilla',
      'kalea',
      'marcel',
      'fredrinn',
      'barats',
      'hirara',
      'belerick',
    ],
    label: 'Portal Gank & Rotasi Global',
    detail: 'Teleportasi mendadak langsung mengurung lawan dengan burst/CC sebelum sempat melarikan diri.',
    weight: 13,
  },
  {
    id: 'johnson-crash-burst',
    a: ['johnson'],
    b: ['odette', 'kadita', 'badang', 'bane', 'gord', 'eudora', 'sun', 'freya', 'terizla', 'vale', 'aurora'],
    label: 'Tabrak Mobil + Burst Instan',
    detail: 'Stun area tabrakan Johnson menjamin ulti burst rekan tim mendarat penuh.',
    weight: 14,
  },
  {
    id: 'vision-pickoff',
    a: ['novaria', 'selena'],
    b: ['franco', 'kaja', 'saber', 'eudora', 'brody', 'granger', 'xavier', 'lesley', 'nolan', 'hayabusa', 'hirara', 'kalea'],
    label: 'Buka Map + Pick-off',
    detail: 'Open-vision jarak jauh memudahkan eksekusi pick-off/hook tanpa harus face-check semak.',
    weight: 10,
  },
  {
    id: 'peel-hyper-carry',
    a: ['diggie', 'lolita', 'akai', 'minotaur', 'kalea', 'belerick'],
    b: ['layla', 'ixia', 'miya', 'hanabi', 'obsidia', 'claude', 'moskov', 'wanwan', 'melissa', 'pharsa', 'yve', 'xavier', 'cecilion'],
    label: 'Proteksi Hyper Carry',
    detail: 'Peel & anti-engage menjaga Marksman/Mage scaling agar bebas melepas DPS penuh di late game.',
    weight: 11,
  },
];

/** Pasangan anti-sinergi yang saling mengganggu eksekusi skill atau membuat komposisi rapuh. */
export const ANTI_SYNERGY_RULES: readonly AntiSynergyRule[] = [
  {
    id: 'knockback-disrupt-zone',
    a: ['valir', 'akai'],
    b: ['ixia', 'odette', 'yve', 'gord'],
    label: 'Knockback Menggeser Area Ulti',
    detail: 'Dorongan Valir/Akai berisiko mengusir musuh keluar dari zona ulti statis rekan sendiri jika timing tidak kompak.',
    penalty: 7,
  },
  {
    id: 'double-squishy-support',
    a: ['estes', 'floryn', 'rafaela', 'angela'],
    b: ['estes', 'floryn', 'rafaela', 'angela', 'diggie'],
    label: 'Dobel Support Tipis',
    detail: 'Dua support utility dalam satu tim membuat tim kekurangan damage sekaligus kehilangan badan TB.',
    penalty: 16,
  },
];

export interface SynergyHit {
  a: MlbbHero;
  b: MlbbHero;
  label: string;
  detail: string;
  weight: number;
}

export interface AntiSynergyHit {
  a: MlbbHero;
  b: MlbbHero;
  label: string;
  detail: string;
  penalty: number;
}

export const isTrueMainFrontliner = (h: MlbbHero): boolean => TRUE_MAIN_FRONTLINERS.has(h.slug);

export const isTrueSemiFrontliner = (h: MlbbHero): boolean =>
  !TRUE_MAIN_FRONTLINERS.has(h.slug) && TRUE_SEMI_FRONTLINERS.has(h.slug);

export const getHeroTempo = (h: MlbbHero): HeroTempo => {
  if (EARLY_TEMPO_HEROES.has(h.slug)) return 'early';
  if (LATE_TEMPO_HEROES.has(h.slug)) return 'late';
  return 'mid';
};

const TRAIT_SETS: Record<HeroTacticalTrait, Set<string>> = {
  'high-dash': HIGH_DASH_HEROES,
  'anti-dash': ANTI_DASH_HEROES,
  'healer-sustain': HEAL_SUSTAIN_HEROES,
  'anti-heal-aoe': ANTI_HEAL_AOE_HEROES,
  'wombo-cc': WOMBO_CC_HEROES,
  'anti-cc': ANTI_CC_HEROES,
  'backline-diver': BACKLINE_DIVER_HEROES,
  'fragile-backline': FRAGILE_BACKLINE_HEROES,
  'cheese-last-pick': CHEESE_LAST_PICK_HEROES,
  'safe-blind-pick': SAFE_BLIND_PICK_HEROES,
};

export const hasHeroTrait = (slug: string, trait: HeroTacticalTrait): boolean =>
  TRAIT_SETS[trait].has(slug);

export const findSynergyRuleBetween = (slugA: string, slugB: string): SynergyRule | null => {
  if (slugA === slugB) return null;
  let best: SynergyRule | null = null;
  for (const rule of TEAM_SYNERGY_RULES) {
    const match =
      (rule.a.includes(slugA) && rule.b.includes(slugB)) ||
      (rule.a.includes(slugB) && rule.b.includes(slugA));
    if (match && (!best || rule.weight > best.weight)) {
      best = rule;
    }
  }
  return best;
};

export const findAntiSynergyRuleBetween = (
  slugA: string,
  slugB: string
): AntiSynergyRule | null => {
  if (slugA === slugB) return null;
  let worst: AntiSynergyRule | null = null;
  for (const rule of ANTI_SYNERGY_RULES) {
    const match =
      (rule.a.includes(slugA) && rule.b.includes(slugB)) ||
      (rule.a.includes(slugB) && rule.b.includes(slugA));
    if (match && (!worst || rule.penalty > worst.penalty)) {
      worst = rule;
    }
  }
  return worst;
};

export const findTeamSynergies = (picks: MlbbHero[]): SynergyHit[] => {
  const hits: SynergyHit[] = [];
  for (let i = 0; i < picks.length; i += 1) {
    for (let j = i + 1; j < picks.length; j += 1) {
      const rule = findSynergyRuleBetween(picks[i].slug, picks[j].slug);
      if (rule) {
        hits.push({
          a: picks[i],
          b: picks[j],
          label: rule.label,
          detail: rule.detail,
          weight: rule.weight,
        });
      }
    }
  }
  return hits.sort((x, y) => y.weight - x.weight);
};

export const findTeamAntiSynergies = (picks: MlbbHero[]): AntiSynergyHit[] => {
  const hits: AntiSynergyHit[] = [];
  for (let i = 0; i < picks.length; i += 1) {
    for (let j = i + 1; j < picks.length; j += 1) {
      const rule = findAntiSynergyRuleBetween(picks[i].slug, picks[j].slug);
      if (rule) {
        hits.push({
          a: picks[i],
          b: picks[j],
          label: rule.label,
          detail: rule.detail,
          penalty: rule.penalty,
        });
      }
    }
  }
  return hits.sort((x, y) => y.penalty - x.penalty);
};
