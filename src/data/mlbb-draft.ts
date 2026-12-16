// Mesin Analisis Simulasi Draft & Counter Pick 5v5 Mobile Legends: Bang Bang
// Menghitung keunggulan matchup 5×5, duel per lane, rekomendasi counter pick per role,
// evaluasi komposisi 5-stack (TB/Frontline, CC/Inisiator, keseimbangan Physical/Magic,
// DPS objektif, wave clear, & sinergi Support-TB), serta item & spell counter prioritas.

import { getHeroMetaRank, META_HERO_RANKING, type HeroLane, type MlbbHero } from './heroes';
import {
  heroCounterProfiles,
  mlbbCounterItems,
  type CounterItem,
} from './hero-counters';
import { getItemIcon, getSpellIcon } from './mlbb-assets';
import {
  findAntiSynergyRuleBetween,
  findSynergyRuleBetween,
  findTeamAntiSynergies,
  findTeamSynergies,
  getHeroTempo,
  hasHeroTrait,
  isTrueMainFrontliner,
  isTrueSemiFrontliner,
  SQUISHY_UTILITY_SUPPORTS,
  type AntiSynergyHit,
  type SynergyHit,
} from './mlbb-tactics';

export interface DraftLaneDef {
  idx: number;
  lane: HeroLane;
  short: string;
  icon: string;
}

export const DRAFT_LANES: readonly DraftLaneDef[] = [
  { idx: 0, lane: 'EXP Laner', short: 'EXP', icon: '/images/roles/exp.png' },
  { idx: 1, lane: 'Jungler', short: 'Jungle', icon: '/images/roles/jungle.png' },
  { idx: 2, lane: 'Mid Laner', short: 'Mid', icon: '/images/roles/mid.png' },
  { idx: 3, lane: 'Gold Laner', short: 'Gold', icon: '/images/roles/gold.png' },
  { idx: 4, lane: 'Roamer', short: 'Roam', icon: '/images/roles/roam.png' },
] as const;

export interface DraftState {
  ally: (string | null)[]; // 5 slot: EXP, Jungle, Mid, Gold, Roam
  enemy: (string | null)[]; // 5 slot: EXP, Jungle, Mid, Gold, Roam
  allyBans: (string | null)[]; // 5 ban Tim Kita
  enemyBans: (string | null)[]; // 5 ban Tim Lawan
}

export interface PairwiseMatchup {
  score: number;
  allyCountersEnemy: boolean;
  enemyCountersAlly: boolean;
}

export interface LaneDuelSummary {
  laneDef: DraftLaneDef;
  ally: MlbbHero | null;
  enemy: MlbbHero | null;
  status: 'ally' | 'enemy' | 'even' | 'open';
  score: number;
  note: string;
}

export interface CounterLinkGroup {
  source: MlbbHero;
  targets: MlbbHero[];
  score: number;
}

export type CompPillarStatus = 'strong' | 'ok' | 'warn' | 'critical' | 'open';

export interface TeamCompPillar {
  id:
    | 'frontline'
    | 'cc'
    | 'damage-balance'
    | 'objective-dps'
    | 'wave-clear'
    | 'backline-access'
    | 'tempo'
    | 'synergy'
    | 'peel-sustain';
  label: string;
  status: CompPillarStatus;
  statusLabel: string;
  carriers: string[]; // Nama hero penanggung jawab peran ini
  detail: string;
}

export interface TeamCompMetrics {
  count: number;
  avgDurability: number; // 0..100 (dikonversi dari skala 0..10 resmi)
  avgOffense: number; // 0..100
  avgControl: number; // 0..100
  totalControlScore: number; // jumlah rating CC (0..50)
  physicalCount: number;
  magicCount: number;
  mixedCount: number;
  mainTanks: MlbbHero[];
  semiTanks: MlbbHero[];
  hardCcHeroes: MlbbHero[];
  dpsCarries: MlbbHero[];
  waveClearers: MlbbHero[];
  peelSupports: MlbbHero[];
  backlineDivers: MlbbHero[];
  earlyCount: number;
  midCount: number;
  lateCount: number;
  tempoLabel: string;
  synergies: SynergyHit[];
  antiSynergies: AntiSynergyHit[];
  highDashCount: number;
  healSustainCount: number;
  womboCcCount: number;
  fragileBacklineCount: number;
  hasSquishySupport: boolean;
  hasFrontline: boolean;
  compScore: number; // skor kualitas komposisi tim
  pillars: TeamCompPillar[];
  warnings: string[];
  strengths: string[];
}

export interface PriorityCounterItem {
  item: CounterItem;
  icon: string;
  count: number;
  targets: MlbbHero[];
  priority: 'Wajib' | 'Sangat Disarankan' | 'Situasional';
}

export interface CounterPickRecommendation {
  hero: MlbbHero;
  score: number;
  counters: MlbbHero[];
  risks: MlbbHero[];
  suggestedSlotIdx: number;
  reasonTags: string[];
}

export interface DraftEvaluation {
  allyCount: number;
  enemyCount: number;
  allyWinSharePct: number; // 18..82 (50 = seimbang)
  netScore: number;
  verdictKey: 'empty' | 'ally-strong' | 'ally-edge' | 'even' | 'enemy-edge' | 'enemy-strong';
  verdictLabel: string;
  verdictSummary: string;
  laneDuels: LaneDuelSummary[];
  allyCountersEnemy: CounterLinkGroup[];
  enemyCountersAlly: CounterLinkGroup[];
  allyComp: TeamCompMetrics;
  enemyComp: TeamCompMetrics;
  enemyArchetypeAlerts: string[];
  priorityItems: PriorityCounterItem[];
}

export interface DraftTurnContext {
  phaseKey?: DraftTurnStep['phaseKey'];
  orderInSide?: number; // 1..5
}

export const getLaneIndex = (lane: HeroLane): number => {
  const hit = DRAFT_LANES.find((d) => d.lane === lane);
  return hit ? hit.idx : 0;
};

export const getCounterItemIcon = (item: CounterItem): string =>
  item.category === 'Battle Spell' ? getSpellIcon(item.name) : getItemIcon(item.name);

export interface LiveHeroMatchupDelta {
  slug: string;
  delta: number;
}

export interface LiveHeroLadderStats {
  slug: string;
  winRate: number;
  pickRate: number;
  banRate: number;
  beats: LiveHeroMatchupDelta[];
  beatenBy: LiveHeroMatchupDelta[];
}

let liveMetaMap: Record<string, LiveHeroLadderStats> | null = null;
let adminOverriddenCounterSlugs = new Set<string>();

/** Pasang data statistik ladder live (Win Rate, Pick Rate, Ban Rate & counter delta) dari /api/live-meta. */
export const setLiveMetaMap = (data: Record<string, LiveHeroLadderStats> | null): void => {
  liveMetaMap = data;
};

/** Tandai slug hero yang counter-nya diedit manual di /admin agar selalu jadi prioritas utama. */
export const setAdminOverriddenCounterSlugs = (slugs: Iterable<string>): void => {
  adminOverriddenCounterSlugs = new Set(slugs);
};

export const getLiveHeroLadderStats = (slug: string): LiveHeroLadderStats | null =>
  liveMetaMap ? liveMetaMap[slug] ?? null : null;

/** Klasifikasi peran taktis nyata (bukan sekadar rating durability Wiki — Argus/Masha tidak lagi salah terhitung TB). */
export const isMainFrontliner = (h: MlbbHero): boolean => isTrueMainFrontliner(h);

export const isSemiFrontliner = (h: MlbbHero): boolean => isTrueSemiFrontliner(h);

export const isHardCcHero = (h: MlbbHero): boolean =>
  h.ratings.controlEffect >= 7 ||
  h.specialties.some((s) => s === 'Crowd Control' || s === 'Initiator' || s === 'Control');

export const isObjectiveDpsHero = (h: MlbbHero): boolean =>
  h.roles.includes('Marksman') ||
  h.specialties.includes('Push') ||
  (h.ratings.offense >= 7 && (h.roles.includes('Fighter') || h.roles.includes('Assassin')));

export const isWaveClearHero = (h: MlbbHero): boolean =>
  h.roles.includes('Mage') || h.roles.includes('Marksman') || h.specialties.includes('Poke');

export const isPeelOrSustainSupport = (h: MlbbHero): boolean =>
  h.roles.includes('Support') || h.specialties.includes('Guard') || h.specialties.includes('Support');

/** Hitung skor matchup antara 1 hero Tim Kita vs 1 hero Tim Lawan (prioritas: Override Admin -> Database Counter -> Ladder Live). */
export const evaluatePairwise = (allySlug: string, enemySlug: string): PairwiseMatchup => {
  const allyProfile = heroCounterProfiles[allySlug];
  const enemyProfile = heroCounterProfiles[enemySlug];

  let score = 0;
  let allyCountersEnemy = false;
  let enemyCountersAlly = false;

  if (enemyProfile) {
    const idx = enemyProfile.counteredBy.indexOf(allySlug);
    if (idx !== -1) {
      allyCountersEnemy = true;
      score += Math.max(14, 20 - idx * 1.5);
    }
    if (enemyProfile.strongAgainst.includes(allySlug)) {
      enemyCountersAlly = true;
      score -= 12;
    }
  }

  if (allyProfile) {
    const idx = allyProfile.counteredBy.indexOf(enemySlug);
    if (idx !== -1) {
      enemyCountersAlly = true;
      score -= Math.max(14, 20 - idx * 1.5);
    }
    if (allyProfile.strongAgainst.includes(enemySlug)) {
      allyCountersEnemy = true;
      score += 12;
    }
  }

  // Lapisan Ladder Live (Rone Arena API): memperkaya matchup nyata patch terbaru tanpa menimpa override /admin
  if (liveMetaMap) {
    const allyLive = liveMetaMap[allySlug];
    const enemyLive = liveMetaMap[enemySlug];
    const adminLockedEnemy = adminOverriddenCounterSlugs.has(enemySlug);
    const adminLockedAlly = adminOverriddenCounterSlugs.has(allySlug);

    const allyBeatDelta = allyLive?.beats.find((b) => b.slug === enemySlug)?.delta ?? 0;
    const enemyBeatDelta = enemyLive?.beats.find((b) => b.slug === allySlug)?.delta ?? 0;

    if (allyBeatDelta > 0 && !enemyCountersAlly) {
      if (allyCountersEnemy) {
        score += Math.min(6, Math.round(allyBeatDelta * 1.5));
      } else if (!adminLockedEnemy) {
        score += Math.min(13, Math.round(allyBeatDelta * 3.2));
        if (allyBeatDelta >= 1.8) {
          allyCountersEnemy = true;
        }
      }
    }

    if (enemyBeatDelta > 0 && !allyCountersEnemy) {
      if (enemyCountersAlly) {
        score -= Math.min(6, Math.round(enemyBeatDelta * 1.5));
      } else if (!adminLockedAlly) {
        score -= Math.min(13, Math.round(enemyBeatDelta * 3.2));
        if (enemyBeatDelta >= 1.8) {
          enemyCountersAlly = true;
        }
      }
    }
  }

  return { score, allyCountersEnemy, enemyCountersAlly };
};

const evaluateTeamComp = (picks: MlbbHero[]): TeamCompMetrics => {
  const count = picks.length;
  if (count === 0) {
    return {
      count: 0,
      avgDurability: 0,
      avgOffense: 0,
      avgControl: 0,
      totalControlScore: 0,
      physicalCount: 0,
      magicCount: 0,
      mixedCount: 0,
      mainTanks: [],
      semiTanks: [],
      hardCcHeroes: [],
      dpsCarries: [],
      waveClearers: [],
      peelSupports: [],
      backlineDivers: [],
      earlyCount: 0,
      midCount: 0,
      lateCount: 0,
      tempoLabel: 'Belum Terisi',
      synergies: [],
      antiSynergies: [],
      highDashCount: 0,
      healSustainCount: 0,
      womboCcCount: 0,
      fragileBacklineCount: 0,
      hasSquishySupport: false,
      hasFrontline: false,
      compScore: 0,
      pillars: [],
      warnings: [],
      strengths: [],
    };
  }

  // Konversi rating resmi 0..10 -> skala 0..100
  const avgDurability = Math.round((picks.reduce((s, h) => s + h.ratings.durability, 0) / count) * 10);
  const avgOffense = Math.round((picks.reduce((s, h) => s + h.ratings.offense, 0) / count) * 10);
  const totalControlScore = picks.reduce((s, h) => s + h.ratings.controlEffect, 0);
  const avgControl = Math.round((totalControlScore / count) * 10);

  const physicalCount = picks.filter((h) => h.damageType === 'Physical').length;
  const magicCount = picks.filter((h) => h.damageType === 'Magic').length;
  const mixedCount = picks.filter((h) => h.damageType === 'Mixed').length;

  const mainTanks = picks.filter(isMainFrontliner);
  const semiTanks = picks.filter(isSemiFrontliner);
  const hardCcHeroes = picks.filter(isHardCcHero);
  const dpsCarries = picks.filter(isObjectiveDpsHero);
  const waveClearers = picks.filter(isWaveClearHero);
  const peelSupports = picks.filter(isPeelOrSustainSupport);
  const backlineDivers = picks.filter((h) => hasHeroTrait(h.slug, 'backline-diver'));

  const earlyCount = picks.filter((h) => getHeroTempo(h) === 'early').length;
  const midCount = picks.filter((h) => getHeroTempo(h) === 'mid').length;
  const lateCount = picks.filter((h) => getHeroTempo(h) === 'late').length;

  const synergies = findTeamSynergies(picks);
  const antiSynergies = findTeamAntiSynergies(picks);

  const highDashCount = picks.filter((h) => hasHeroTrait(h.slug, 'high-dash')).length;
  const healSustainCount = picks.filter((h) => hasHeroTrait(h.slug, 'healer-sustain')).length;
  const womboCcCount = picks.filter((h) => hasHeroTrait(h.slug, 'wombo-cc')).length;
  const fragileBacklineCount = picks.filter((h) => hasHeroTrait(h.slug, 'fragile-backline')).length;

  const hasSquishySupport = picks.some((h) => SQUISHY_UTILITY_SUPPORTS.has(h.slug));
  const hasFrontline = mainTanks.length > 0 || semiTanks.length > 0;

  const pillars: TeamCompPillar[] = [];
  const warnings: string[] = [];
  const strengths: string[] = [];
  let compScore = 0;

  // 1. TB / Frontline (Badan Penahan Damage)
  const frontCarriers = [...mainTanks, ...semiTanks].map((h) => h.name);
  if (mainTanks.length >= 2 || (mainTanks.length >= 1 && semiTanks.length >= 1)) {
    pillars.push({
      id: 'frontline',
      label: 'TB / Frontline',
      status: 'strong',
      statusLabel: 'Kuat',
      carriers: frontCarriers,
      detail: `Dual frontline (${frontCarriers.join(', ')}) — aman buka map, tahan burst, & kontes Lord.`,
    });
    strengths.push(`Frontline solid dengan ${frontCarriers.join(' & ')} sebagai TB.`);
    compScore += 10;
  } else if (mainTanks.length === 1) {
    pillars.push({
      id: 'frontline',
      label: 'TB / Frontline',
      status: 'ok',
      statusLabel: 'Cukup',
      carriers: frontCarriers,
      detail: `${mainTanks[0].name} menjadi TB utama untuk menahan damage di garis depan.`,
    });
    strengths.push(`${mainTanks[0].name} siap menjadi TB utama tim.`);
    compScore += 4;
  } else if (semiTanks.length >= 1) {
    const status: CompPillarStatus = count >= 4 ? 'warn' : 'ok';
    pillars.push({
      id: 'frontline',
      label: 'TB / Frontline',
      status,
      statusLabel: status === 'warn' ? 'Semi-TB Saja' : 'Semi-TB',
      carriers: frontCarriers,
      detail: hasSquishySupport
        ? `Support tipis tanpa Tank utama; hanya ${frontCarriers.join(', ')} sebagai semi-TB.`
        : `Hanya semi-TB (${frontCarriers.join(', ')}) — cukup rentan bila war berlarut tanpa Tank murni.`,
    });
    if (status === 'warn') {
      warnings.push(
        hasSquishySupport
          ? `Roam Support tipis tanpa TB utama — ${frontCarriers.join(', ')} terlalu berat menahan damage sendirian.`
          : `Belum ada TB utama (Tank murni), baru ada semi-TB (${frontCarriers.join(', ')}).`
      );
      compScore -= 8;
    }
  } else if (count >= 3) {
    pillars.push({
      id: 'frontline',
      label: 'TB / Frontline',
      status: 'critical',
      statusLabel: 'Tidak Ada TB',
      carriers: [],
      detail: hasSquishySupport
        ? 'Support healer/utility tanpa TB sama sekali! Wajib isi EXP/Jungler tebal (Fredrinn/Barats/Terizla/Edith).'
        : 'Tidak ada badan penahan damage — tim terlalu kerupuk untuk face-check semak & kontes Turtle/Lord.',
    });
    warnings.push('Tidak ada TB / Frontline! Tambahkan Tank atau Fighter tebal agar tim tidak mudah rata.');
    compScore -= 18;
  } else {
    pillars.push({
      id: 'frontline',
      label: 'TB / Frontline',
      status: 'open',
      statusLabel: 'Belum Terisi',
      carriers: [],
      detail: 'Belum memilih hero TB — pastikan minimal 1 Tank / Fighter tebal di Roam, EXP, atau Jungle.',
    });
  }

  // 2. Crowd Control & Inisiator War
  const ccCarriers = hardCcHeroes.map((h) => h.name);
  if (hardCcHeroes.length >= 3 || (hardCcHeroes.length >= 2 && totalControlScore >= 28)) {
    pillars.push({
      id: 'cc',
      label: 'Crowd Control & Inisiator',
      status: 'strong',
      statusLabel: 'Sangat Kuat',
      carriers: ccCarriers,
      detail: `Chain CC solid (${ccCarriers.join(', ')}) — mudah mengunci Assassin lincah & memulai war.`,
    });
    strengths.push(`Crowd Control & inisiasi sangat kuat lewat ${ccCarriers.slice(0, 3).join(', ')}.`);
    compScore += 9;
  } else if (hardCcHeroes.length >= 2 || (count <= 3 && hardCcHeroes.length === 1)) {
    pillars.push({
      id: 'cc',
      label: 'Crowd Control & Inisiator',
      status: 'ok',
      statusLabel: 'Mencukupi',
      carriers: ccCarriers,
      detail: `Sumber CC utama ada pada ${ccCarriers.join(', ')} (rata-rata CC ${avgControl}/100).`,
    });
    compScore += 4;
  } else if (hardCcHeroes.length === 1 && count >= 4) {
    pillars.push({
      id: 'cc',
      label: 'Crowd Control & Inisiator',
      status: 'warn',
      statusLabel: 'Minim CC',
      carriers: ccCarriers,
      detail: `CC hanya bertumpu pada ${ccCarriers[0]} — rawan jika lawan membawa Purify atau hero mobilitas tinggi.`,
    });
    warnings.push(`Crowd Control minim (hanya ${ccCarriers[0]}) — sulit menghentikan hero lincah / channeling.`);
    compScore -= 9;
  } else if (count >= 3) {
    pillars.push({
      id: 'cc',
      label: 'Crowd Control & Inisiator',
      status: 'critical',
      statusLabel: 'Kurang CC',
      carriers: [],
      detail: 'Belum ada hero Hard CC / inisiator — sangat sulit membuka teamfight dan menangkap core lawan.',
    });
    warnings.push('Belum ada sumber Hard CC / inisiator war — wajib tambah hero CC di slot kosong.');
    compScore -= 16;
  } else {
    pillars.push({
      id: 'cc',
      label: 'Crowd Control & Inisiator',
      status: 'open',
      statusLabel: 'Belum Terisi',
      carriers: [],
      detail: 'Tambahkan hero dengan stun/airborne/suppress untuk inisiasi war.',
    });
  }

  // 3. Keseimbangan Physical vs Magic Damage
  const dmgSummary = `${physicalCount} Phys · ${magicCount} Magic${mixedCount ? ` · ${mixedCount} Mixed` : ''}`;
  if (count >= 3 && magicCount === 0 && mixedCount === 0) {
    pillars.push({
      id: 'damage-balance',
      label: 'Keseimbangan Damage',
      status: 'critical',
      statusLabel: 'Full Physical',
      carriers: [dmgSummary],
      detail: '0 sumber Magic Damage — lawan cukup membeli Antique Cuirass & Blade Armor untuk menahan seluruh tim.',
    });
    warnings.push('Full Physical (0 Magic Damage) — sangat mudah diredam item Physical Defense lawan.');
    compScore -= 14;
  } else if (count >= 3 && physicalCount === 0 && mixedCount === 0) {
    pillars.push({
      id: 'damage-balance',
      label: 'Keseimbangan Damage',
      status: 'critical',
      statusLabel: 'Full Magic',
      carriers: [dmgSummary],
      detail: '0 sumber Physical Damage — lawan cukup membeli Athena’s Shield & Radiant Armor.',
    });
    warnings.push('Full Magic (0 Physical Damage) — sangat mudah diredam Athena’s Shield & Radiant Armor.');
    compScore -= 14;
  } else if (count >= 2 && (physicalCount > 0 || mixedCount > 0) && (magicCount > 0 || mixedCount > 0)) {
    pillars.push({
      id: 'damage-balance',
      label: 'Keseimbangan Damage',
      status: 'strong',
      statusLabel: 'Seimbang',
      carriers: [dmgSummary],
      detail: 'Kombinasi Physical & Magic memaksa lawan membagi slot item defense mereka.',
    });
    strengths.push(`Distribusi damage seimbang (${dmgSummary}).`);
    compScore += 6;
  } else {
    pillars.push({
      id: 'damage-balance',
      label: 'Keseimbangan Damage',
      status: 'open',
      statusLabel: dmgSummary,
      carriers: [dmgSummary],
      detail: 'Pastikan komposisi 5 hero memiliki campuran Physical & Magic Damage.',
    });
  }

  // 4. DPS Objektif (Turret, Lord & Late-Game Carry)
  const dpsNames = dpsCarries.map((h) => h.name);
  if (dpsCarries.length >= 2) {
    pillars.push({
      id: 'objective-dps',
      label: 'DPS Objektif & Late Game',
      status: 'strong',
      statusLabel: 'Kuat',
      carriers: dpsNames,
      detail: `${dpsNames.join(', ')} mampu menghancurkan Turret, Lord, dan Tank tebal dengan cepat.`,
    });
    compScore += 5;
  } else if (dpsCarries.length === 1) {
    pillars.push({
      id: 'objective-dps',
      label: 'DPS Objektif & Late Game',
      status: 'ok',
      statusLabel: 'Cukup',
      carriers: dpsNames,
      detail: `${dpsNames[0]} menjadi tumpuan DPS objektif & push turret — lindungi saat war.`,
    });
    compScore += 2;
  } else if (count >= 4) {
    pillars.push({
      id: 'objective-dps',
      label: 'DPS Objektif & Late Game',
      status: 'warn',
      statusLabel: 'Minim DPS',
      carriers: [],
      detail: 'Tidak ada Marksman/Carry DPS cepat — berisiko kesulitan menembus Tank tebal & menghancurkan base di late game.',
    });
    warnings.push('Minim DPS penghancur Turret & Lord (belum ada carry late game).');
    compScore -= 8;
  }

  // 5. Wave Clear / High Ground Defense
  const clearNames = waveClearers.map((h) => h.name);
  if (waveClearers.length >= 2) {
    pillars.push({
      id: 'wave-clear',
      label: 'Wave Clear & High Ground',
      status: 'ok',
      statusLabel: 'Aman',
      carriers: clearNames,
      detail: `${clearNames.join(', ')} dapat membersihkan minion dari jarak aman saat bertahan dari Lord.`,
    });
    compScore += 3;
  } else if (waveClearers.length === 1) {
    pillars.push({
      id: 'wave-clear',
      label: 'Wave Clear & High Ground',
      status: 'ok',
      statusLabel: 'Cukup',
      carriers: clearNames,
      detail: `${clearNames[0]} bertugas membersihkan wave jarak jauh.`,
    });
  } else if (count >= 4) {
    pillars.push({
      id: 'wave-clear',
      label: 'Wave Clear & High Ground',
      status: 'warn',
      statusLabel: 'Rentan Siege',
      carriers: [],
      detail: 'Seluruh tim jarak dekat (minim Poke/Mage) — sulit menahan push Lord di high ground.',
    });
    warnings.push('Minim Wave Clear jarak jauh — rawan tertekan saat mempertahankan base.');
    compScore -= 6;
  }

  // 6. Akses Backline (Diver / Flanker / Artillery Reach)
  const diverNames = backlineDivers.map((h) => h.name);
  if (backlineDivers.length >= 2) {
    pillars.push({
      id: 'backline-access',
      label: 'Akses Backline (Diver)',
      status: 'strong',
      statusLabel: 'Kuat',
      carriers: diverNames,
      detail: `${diverNames.slice(0, 3).join(', ')} mampu menembus garis belakang untuk mengunci Mage/MM lawan.`,
    });
    compScore += 4;
  } else if (backlineDivers.length === 1) {
    pillars.push({
      id: 'backline-access',
      label: 'Akses Backline (Diver)',
      status: 'ok',
      statusLabel: 'Cukup',
      carriers: diverNames,
      detail: `${diverNames[0]} menjadi tumpuan untuk mengejar & menghabisi backline lawan.`,
    });
    compScore += 2;
  } else if (count >= 4) {
    pillars.push({
      id: 'backline-access',
      label: 'Akses Backline (Diver)',
      status: 'warn',
      statusLabel: 'Sulit Jangkau',
      carriers: [],
      detail: 'Belum ada diver/flanker backline — rawan kesulitan menyentuh Mage/MM jarak jauh di belakang Tank tebal.',
    });
    warnings.push('Minim akses ke backline lawan (belum ada Assassin/Diver/Sniper).');
    compScore -= 6;
  }

  // 7. Kurva Tempo Permainan (Early / Mid / Late Game)
  const tempoSummary = `${earlyCount} Early · ${midCount} Mid · ${lateCount} Late`;
  let tempoLabel = 'Seimbang';
  if (count >= 4 && lateCount >= 4) {
    tempoLabel = 'Terlalu Late';
    pillars.push({
      id: 'tempo',
      label: 'Kurva Tempo Game',
      status: 'critical',
      statusLabel: 'Terlalu Late',
      carriers: [tempoSummary],
      detail: `${tempoSummary} — terlalu rakus farming, sangat rawan di-snowball lawan sebelum menit 8.`,
    });
    warnings.push(`Komposisi terlalu rakus Late Game (${tempoSummary}) — rawan kalah tempo di Early Game.`);
    compScore -= 11;
  } else if (count >= 4 && earlyCount >= 4 && lateCount === 0) {
    tempoLabel = 'Full Early';
    pillars.push({
      id: 'tempo',
      label: 'Kurva Tempo Game',
      status: 'warn',
      statusLabel: 'Wajib Snowball',
      carriers: [tempoSummary],
      detail: `${tempoSummary} — sangat kuat di awal, namun wajib akhiri game cepat karena scaling late game tipis.`,
    });
    warnings.push(`Komposisi Full Early (${tempoSummary}) — berisiko kesulitan jika match tembus menit 18+.`);
    compScore -= 5;
  } else if (count >= 3) {
    tempoLabel =
      earlyCount > lateCount ? 'Agresif Early' : lateCount > earlyCount ? 'Scaling Late' : 'Seimbang';
    pillars.push({
      id: 'tempo',
      label: 'Kurva Tempo Game',
      status: earlyCount >= 1 && lateCount >= 1 ? 'strong' : 'ok',
      statusLabel: tempoLabel,
      carriers: [tempoSummary],
      detail:
        earlyCount >= 1 && lateCount >= 1
          ? `Tempo seimbang (${tempoSummary}) — aman menahan early sekaligus punya jaminan scaling di late game.`
          : `Pola tempo ${tempoLabel.toLowerCase()} (${tempoSummary}).`,
    });
    if (earlyCount >= 1 && lateCount >= 1) compScore += 4;
  }

  // 8. Sinergi Combo & Anti-Sinergi Satu Tim
  if (synergies.length > 0) {
    const topSyn = synergies.slice(0, 3);
    const synCarriers = topSyn.map((s) => `${s.a.name} + ${s.b.name}`);
    pillars.push({
      id: 'synergy',
      label: 'Sinergi Combo Tim',
      status: synergies.length >= 2 ? 'strong' : 'ok',
      statusLabel: `${synergies.length} Combo`,
      carriers: synCarriers,
      detail: `${topSyn[0].a.name} + ${topSyn[0].b.name} (${topSyn[0].label}): ${topSyn[0].detail}`,
    });
    strengths.push(
      `Sinergi combo aktif: ${topSyn.slice(0, 2).map((s) => `${s.a.name} + ${s.b.name} (${s.label})`).join(' · ')}.`
    );
    compScore += Math.min(14, synergies.length * 6);
  }

  if (antiSynergies.length > 0) {
    const topAnti = antiSynergies[0];
    warnings.push(`Anti-sinergi (${topAnti.a.name} + ${topAnti.b.name}): ${topAnti.detail}`);
    compScore -= Math.min(16, antiSynergies.reduce((sum, a) => sum + a.penalty, 0));
  }

  // 9. Cek duplikasi role berisiko (mis. 2 Marksman / 3+ tipis)
  const mmCount = picks.filter((h) => h.roles.includes('Marksman') && !h.roles.includes('Tank')).length;
  if (mmCount >= 2) {
    warnings.push(`Ada ${mmCount} Marksman dalam 1 tim — rawan di-snowball early game & kekurangan badan.`);
    compScore -= 10;
  }

  return {
    count,
    avgDurability,
    avgOffense,
    avgControl,
    totalControlScore,
    physicalCount,
    magicCount,
    mixedCount,
    mainTanks,
    semiTanks,
    hardCcHeroes,
    dpsCarries,
    waveClearers,
    peelSupports,
    backlineDivers,
    earlyCount,
    midCount,
    lateCount,
    tempoLabel,
    synergies,
    antiSynergies,
    highDashCount,
    healSustainCount,
    womboCcCount,
    fragileBacklineCount,
    hasSquishySupport,
    hasFrontline,
    compScore,
    pillars,
    warnings,
    strengths,
  };
};

export const getUnavailableSlugs = (state: DraftState): Set<string> => {
  const set = new Set<string>();
  for (const s of [...state.ally, ...state.enemy, ...state.allyBans, ...state.enemyBans]) {
    if (s) set.add(s);
  }
  return set;
};

export const evaluateDraft5v5 = (
  state: DraftState,
  heroMap: Map<string, MlbbHero>
): DraftEvaluation => {
  const allyHeroes = state.ally
    .map((s) => (s ? heroMap.get(s) ?? null : null))
    .filter((h): h is MlbbHero => Boolean(h));
  const enemyHeroes = state.enemy
    .map((s) => (s ? heroMap.get(s) ?? null : null))
    .filter((h): h is MlbbHero => Boolean(h));

  const allyComp = evaluateTeamComp(allyHeroes);
  const enemyComp = evaluateTeamComp(enemyHeroes);

  let pairwiseTotal = 0;
  const allyLinkMap = new Map<string, { source: MlbbHero; targets: MlbbHero[]; score: number }>();
  const enemyLinkMap = new Map<string, { source: MlbbHero; targets: MlbbHero[]; score: number }>();

  for (const a of allyHeroes) {
    for (const e of enemyHeroes) {
      const pair = evaluatePairwise(a.slug, e.slug);
      pairwiseTotal += pair.score;

      if (pair.allyCountersEnemy) {
        const cur = allyLinkMap.get(a.slug) ?? { source: a, targets: [], score: 0 };
        cur.targets.push(e);
        cur.score += Math.max(10, pair.score);
        allyLinkMap.set(a.slug, cur);
      }
      if (pair.enemyCountersAlly) {
        const cur = enemyLinkMap.get(e.slug) ?? { source: e, targets: [], score: 0 };
        cur.targets.push(a);
        cur.score += Math.max(10, -pair.score);
        enemyLinkMap.set(e.slug, cur);
      }
    }
  }

  // Duel langsung per lane (EXP vs EXP, Jungle vs Jungle, dst.)
  const laneDuels: LaneDuelSummary[] = DRAFT_LANES.map((laneDef) => {
    const aSlug = state.ally[laneDef.idx];
    const eSlug = state.enemy[laneDef.idx];
    const ally = aSlug ? heroMap.get(aSlug) ?? null : null;
    const enemy = eSlug ? heroMap.get(eSlug) ?? null : null;

    if (!ally || !enemy) {
      return {
        laneDef,
        ally,
        enemy,
        status: 'open',
        score: 0,
        note: !ally && !enemy ? 'Belum dipilih' : !ally ? 'Pilih counter di slot ini' : 'Menunggu lawan',
      };
    }

    const pair = evaluatePairwise(ally.slug, enemy.slug);
    if (pair.score > 0) pairwiseTotal += 5;
    else if (pair.score < 0) pairwiseTotal -= 5;

    if (pair.score >= 8) {
      return {
        laneDef,
        ally,
        enemy,
        status: 'ally',
        score: pair.score,
        note: `${ally.name} unggul lawan ${enemy.name}`,
      };
    }
    if (pair.score <= -8) {
      return {
        laneDef,
        ally,
        enemy,
        status: 'enemy',
        score: pair.score,
        note: `${enemy.name} menekan ${ally.name}`,
      };
    }
    return {
      laneDef,
      ally,
      enemy,
      status: 'even',
      score: pair.score,
      note: 'Skill matchup seimbang',
    };
  });

  // Pengaruh nyata komposisi 5-stack (TB, CC, keseimbangan damage, DPS, wave clear) ke skor draft
  let compDelta = 0;
  if (allyHeroes.length >= 2 && enemyHeroes.length >= 2) {
    compDelta += (allyComp.compScore - enemyComp.compScore) * 0.9;
    compDelta += (allyComp.avgControl - enemyComp.avgControl) * 0.16;
    compDelta += (allyComp.avgDurability - enemyComp.avgDurability) * 0.12;
  }

  const netScore = Math.round(pairwiseTotal + compDelta);

  // Konversi halus berbasis tanh ke persentase keunggulan draft (50% = netral, rentang 18%..82%)
  const allyWinSharePct =
    allyHeroes.length === 0 && enemyHeroes.length === 0
      ? 50
      : Math.round(50 + 32 * Math.tanh(netScore / 68));

  let verdictKey: DraftEvaluation['verdictKey'] = 'even';
  let verdictLabel = 'SEIMBANG';
  let verdictSummary = 'Kedua tim memiliki komposisi seimbang — kemenangan bergantung pada eksekusi rotasi & objektif.';

  const allyCriticalCount = allyComp.pillars.filter((p) => p.status === 'critical').length;

  if (allyHeroes.length === 0 && enemyHeroes.length === 0) {
    verdictKey = 'empty';
    verdictLabel = 'SIAP SIMULASI';
    verdictSummary = 'Pilih hero Tim Lawan & Tim Kita (atau klik Contoh Draft 5v5) untuk melihat analisis counter & komposisi tim.';
  } else if (allyHeroes.length === 0) {
    verdictKey = 'empty';
    verdictLabel = 'PILIH TIM KITA';
    verdictSummary = `Tim Lawan sudah memilih ${enemyHeroes.length} hero. Gunakan daftar Rekomendasi Counter di bawah untuk mengisi slot Tim Kita.`;
  } else if (enemyHeroes.length === 0) {
    verdictKey = 'empty';
    verdictLabel = 'PILIH TIM LAWAN';
    verdictSummary = 'Tambahkan hero Tim Lawan agar mesin dapat menghitung keunggulan counter 5v5 & item prioritas.';
  } else if (allyWinSharePct >= 62 && allyCriticalCount === 0) {
    verdictKey = 'ally-strong';
    verdictLabel = 'UNGGUL BESAR';
    verdictSummary = 'Tim Kita mengunci banyak hero kunci lawan dengan komposisi TB, CC, dan damage yang solid.';
  } else if (allyWinSharePct >= 54) {
    verdictKey = 'ally-edge';
    verdictLabel = allyCriticalCount > 0 ? 'UNGGUL (CEK KOMPOSISI)' : 'UNGGUL DRAFT';
    verdictSummary =
      allyCriticalCount > 0
        ? 'Unggul secara matchup counter, tapi ada celah komposisi kritis di Tim Kita (cek panel Komposisi Tim di bawah).'
        : 'Tim Kita memiliki keunggulan counter matchup & komposisi — pertahankan tempo & item counter prioritas.';
  } else if (allyWinSharePct <= 38) {
    verdictKey = 'enemy-strong';
    verdictLabel = 'KALAH DRAFT';
    verdictSummary = 'Tim Kita kalah matchup counter atau kekurangan pilar penting (TB/CC/Damage). Ganti slot rawan di bawah.';
  } else if (allyWinSharePct <= 46) {
    verdictKey = 'enemy-edge';
    verdictLabel = 'RAWAN COUNTER';
    verdictSummary = 'Tim Lawan sedikit unggul di matchup atau komposisi — lengkapi TB/CC & disiplin item defensif.';
  }

  // Agregasi Item & Spell Counter Prioritas terhadap seluruh Tim Lawan
  const itemCounts = new Map<string, { item: CounterItem; targets: MlbbHero[] }>();
  for (const enemy of enemyHeroes) {
    const prof = heroCounterProfiles[enemy.slug];
    if (!prof) continue;
    for (const itemId of prof.counterItems) {
      const def = mlbbCounterItems[itemId];
      if (!def) continue;
      const cur = itemCounts.get(itemId) ?? { item: def, targets: [] };
      cur.targets.push(enemy);
      itemCounts.set(itemId, cur);
    }
  }

  const priorityItems: PriorityCounterItem[] = Array.from(itemCounts.values())
    .map(({ item, targets }) => {
      const count = targets.length;
      const priority: PriorityCounterItem['priority'] =
        count >= 3 ? 'Wajib' : count === 2 ? 'Sangat Disarankan' : 'Situasional';
      return {
        item,
        icon: getCounterItemIcon(item),
        count,
        targets,
        priority,
      };
    })
    .sort((a, b) => b.count - a.count || a.item.name.localeCompare(b.item.name))
    .slice(0, 8);

  // Deteksi pola / arketipe komposisi lawan untuk panduan counter kolektif
  const enemyArchetypeAlerts: string[] = [];
  if (enemyComp.highDashCount >= 2) {
    enemyArchetypeAlerts.push(
      `Lawan punya ${enemyComp.highDashCount} hero mobilitas/dash tinggi — prioritaskan Phoveus, Minsitthar, Khufra, atau Franco.`
    );
  }
  if (enemyComp.healSustainCount >= 2) {
    enemyArchetypeAlerts.push(
      `Lawan condong Heal/Sustain (${enemyComp.healSustainCount} hero) — wajib Anti-Heal cepat & AoE burst (Baxia, Luo Yi, Ixia).`
    );
  }
  if (enemyComp.womboCcCount >= 2) {
    enemyArchetypeAlerts.push(
      `Lawan punya ${enemyComp.womboCcCount} inisiator Wombo-Combo CC — pertimbangkan Diggie, hero kebal CC, atau Purify.`
    );
  }
  if (enemyComp.lateCount >= 3) {
    enemyArchetypeAlerts.push(
      `Komposisi lawan rakus Late Game (${enemyComp.lateCount} hero) — tekan di Early Game & amankan objektif cepat.`
    );
  }
  if (enemyComp.fragileBacklineCount >= 2 && allyComp.backlineDivers.length === 0 && allyHeroes.length >= 2) {
    enemyArchetypeAlerts.push(
      `Lawan punya ${enemyComp.fragileBacklineCount} backline tipis tetapi tim kita belum punya Diver/Flanker untuk menjangkaunya.`
    );
  }

  return {
    allyCount: allyHeroes.length,
    enemyCount: enemyHeroes.length,
    allyWinSharePct,
    netScore,
    verdictKey,
    verdictLabel,
    verdictSummary,
    laneDuels,
    allyCountersEnemy: Array.from(allyLinkMap.values()).sort(
      (a, b) => b.targets.length - a.targets.length || b.score - a.score
    ),
    enemyCountersAlly: Array.from(enemyLinkMap.values()).sort(
      (a, b) => b.targets.length - a.targets.length || b.score - a.score
    ),
    allyComp,
    enemyComp,
    enemyArchetypeAlerts,
    priorityItems,
  };
};

/** Rekomendasi Hero Counter Terbaik yang sekaligus menutupi kekurangan komposisi (TB, CC, Magic/Phys, Sinergi, Tempo, Arketipe & Fase Draft) Tim Kita. */
export const computeCounterRecommendations = (
  state: DraftState,
  allHeroes: MlbbHero[],
  heroMap: Map<string, MlbbHero>,
  laneFilter: HeroLane | 'all' = 'all',
  limit = 8,
  turnCtx?: DraftTurnContext
): CounterPickRecommendation[] => {
  const unavailable = getUnavailableSlugs(state);
  const enemyHeroes = state.enemy
    .map((s) => (s ? heroMap.get(s) ?? null : null))
    .filter((h): h is MlbbHero => Boolean(h));

  const allyHeroes = state.ally
    .map((s) => (s ? heroMap.get(s) ?? null : null))
    .filter((h): h is MlbbHero => Boolean(h));

  const allyComp = evaluateTeamComp(allyHeroes);
  const enemyComp = evaluateTeamComp(enemyHeroes);
  const emptyLaneIndices = DRAFT_LANES.filter((d) => !state.ally[d.idx]).map((d) => d.idx);

  const pickOrder = turnCtx?.orderInSide ?? allyHeroes.length + 1;
  const isEarlyBlindPhase = pickOrder <= 2 && enemyHeroes.length <= 1;
  const isLastPickPhase = pickOrder >= 4 && enemyHeroes.length >= 3;

  const needsMainTank = allyHeroes.length >= 1 && allyComp.mainTanks.length === 0;
  const needsCc = allyHeroes.length >= 1 && allyComp.hardCcHeroes.length < 2;
  const needsMagic = allyHeroes.length >= 2 && allyComp.magicCount === 0 && allyComp.mixedCount === 0;
  const needsPhysical = allyHeroes.length >= 2 && allyComp.physicalCount === 0 && allyComp.mixedCount === 0;
  const needsDps = allyHeroes.length >= 2 && allyComp.dpsCarries.length === 0;
  const needsWaveClear = allyHeroes.length >= 2 && allyComp.waveClearers.length === 0;
  const needsBacklineDiver =
    allyHeroes.length >= 2 &&
    allyComp.backlineDivers.length === 0 &&
    enemyComp.fragileBacklineCount >= 1;

  const openLanesSet = new Set(emptyLaneIndices.map((idx) => DRAFT_LANES[idx].lane));

  const candidates = allHeroes.filter((h) => {
    if (unavailable.has(h.slug)) return false;
    if (laneFilter !== 'all') return h.lanes.includes(laneFilter);
    if (openLanesSet.size > 0 && !h.lanes.some((l) => openLanesSet.has(l))) return false;
    return true;
  });

  const scored: CounterPickRecommendation[] = [];

  for (const cand of candidates) {
    let score = 0;
    const counters: MlbbHero[] = [];
    const risks: MlbbHero[] = [];
    const reasonTags: string[] = [];

    // 1. Skor matchup terhadap seluruh hero lawan (faktor utama)
    for (const enemy of enemyHeroes) {
      const pair = evaluatePairwise(cand.slug, enemy.slug);
      if (pair.allyCountersEnemy) {
        counters.push(enemy);
        score += Math.max(16, pair.score + 2);
      }
      if (pair.enemyCountersAlly) {
        risks.push(enemy);
        score -= Math.max(16, -pair.score + 2);
      }
    }

    // 2. Cocokkan ke slot lane Tim Kita yang masih kosong
    let suggestedSlotIdx = getLaneIndex(cand.lanes[0] ?? 'EXP Laner');
    if (laneFilter !== 'all') {
      suggestedSlotIdx = getLaneIndex(laneFilter);
    } else if (emptyLaneIndices.length > 0) {
      const matchingEmpty = emptyLaneIndices.find((idx) => cand.lanes.includes(DRAFT_LANES[idx].lane));
      if (matchingEmpty !== undefined) {
        suggestedSlotIdx = matchingEmpty;
        score += 7;
      } else {
        score -= 10;
      }
    }

    const directLaneEnemySlug = state.enemy[suggestedSlotIdx];
    if (directLaneEnemySlug && counters.some((e) => e.slug === directLaneEnemySlug)) {
      score += 8;
      reasonTags.push(`Menang lane ${DRAFT_LANES[suggestedSlotIdx].short}`);
    }

    // 3. Prioritas proporsi komposisi Tim Kita (TB, CC, keseimbangan Magic/Phys, DPS, Wave Clear)
    if (needsMainTank && isMainFrontliner(cand)) {
      score += allyComp.hasSquishySupport ? 20 : allyHeroes.length >= 2 ? 15 : 8;
      reasonTags.push('Isi TB / Frontline');
    } else if (needsMainTank && allyHeroes.length >= 2 && isSemiFrontliner(cand)) {
      score += 7;
    }

    if (needsCc && isHardCcHero(cand)) {
      score += allyHeroes.length >= 2 ? 12 : 7;
      reasonTags.push('Tambah CC / Inisiator');
    }

    if (needsMagic && (cand.damageType === 'Magic' || cand.damageType === 'Mixed')) {
      score += 15;
      reasonTags.push('Lengkapi Magic Dmg');
    } else if (allyComp.physicalCount >= 3 && cand.damageType === 'Physical') {
      score -= 9; // Hindari tumpuk 4–5 Physical
    }

    if (needsPhysical && (cand.damageType === 'Physical' || cand.damageType === 'Mixed')) {
      score += 15;
      reasonTags.push('Lengkapi Physical Dmg');
    } else if (allyComp.magicCount >= 3 && cand.damageType === 'Magic') {
      score -= 9; // Hindari tumpuk 4–5 Magic
    }

    if (needsDps && isObjectiveDpsHero(cand)) {
      score += 11;
      reasonTags.push('Tambah DPS Objektif');
    }

    if (needsWaveClear && isWaveClearHero(cand)) {
      score += 9;
      reasonTags.push('Tambah Wave Clear');
    }

    if (allyComp.hasSquishySupport && SQUISHY_UTILITY_SUPPORTS.has(cand.slug)) {
      score -= 18; // Hindari dobel support tipis tanpa TB
    }

    // 3b. Sinergi Combo & Anti-Sinergi dengan hero yang sudah dipilih Tim Kita
    let bestSynergyAlly: MlbbHero | null = null;
    let bestSynergyWeight = 0;
    for (const ally of allyHeroes) {
      const syn = findSynergyRuleBetween(cand.slug, ally.slug);
      if (syn) {
        score += Math.round(syn.weight * 0.9);
        if (syn.weight > bestSynergyWeight) {
          bestSynergyWeight = syn.weight;
          bestSynergyAlly = ally;
        }
      }
      const anti = findAntiSynergyRuleBetween(cand.slug, ally.slug);
      if (anti) {
        score -= anti.penalty;
      }
    }
    if (bestSynergyAlly) {
      reasonTags.push(`Sinergi ${bestSynergyAlly.name}`);
    }

    // 3c. Counter Arketipe Kolektif Lawan (Anti-Dash, Anti-Heal/AoE, Anti-CC, Akses Backline)
    let hitArchetypeCounter = false;
    if (enemyComp.highDashCount >= 2 && hasHeroTrait(cand.slug, 'anti-dash')) {
      score += Math.min(16, enemyComp.highDashCount * 6);
      reasonTags.push(`Anti-Dash (${enemyComp.highDashCount} lawan)`);
      hitArchetypeCounter = true;
    }
    if (enemyComp.healSustainCount >= 2 && hasHeroTrait(cand.slug, 'anti-heal-aoe')) {
      score += Math.min(15, enemyComp.healSustainCount * 5);
      reasonTags.push('Anti-Heal / AoE');
      hitArchetypeCounter = true;
    }
    if (enemyComp.womboCcCount >= 2 && hasHeroTrait(cand.slug, 'anti-cc')) {
      score += Math.min(16, enemyComp.womboCcCount * 6);
      reasonTags.push('Anti-CC Combo');
      hitArchetypeCounter = true;
    }
    if (needsBacklineDiver && hasHeroTrait(cand.slug, 'backline-diver')) {
      score += enemyComp.fragileBacklineCount >= 2 ? 12 : 8;
      reasonTags.push('Incar Backline');
    }

    // 3d. Kurva Tempo Game (Early / Mid / Late Balance & Counter)
    const candTempo = getHeroTempo(cand);
    if (allyComp.lateCount >= 3) {
      if (candTempo === 'late') score -= 9;
      else if (candTempo === 'early') {
        score += 9;
        reasonTags.push('Stabilkan Early');
      } else {
        score += 4;
      }
    } else if (allyComp.earlyCount >= 3 && allyComp.lateCount === 0 && candTempo === 'late') {
      score += 8;
      reasonTags.push('Scaling Late');
    }
    if (enemyComp.lateCount >= 3 && candTempo === 'early') {
      score += 7;
      if (reasonTags.length < 3) reasonTags.push('Tekan Early');
    }

    // 3e. Kesadaran Urutan Giliran Draft (Early Safe/Flex Blind Pick vs Deadly Last Pick)
    if (isEarlyBlindPhase) {
      if (hasHeroTrait(cand.slug, 'cheese-last-pick')) {
        score -= 13; // Hindari blind pick hero yang sangat mudah di-hard counter di Pick 1-2
      }
      if (hasHeroTrait(cand.slug, 'safe-blind-pick')) {
        score += 6;
      }
      if (cand.lanes.length >= 2) {
        score += 5;
        if (reasonTags.length < 2) reasonTags.push('Flex / Aman Blind');
      }
    } else if (isLastPickPhase && hasHeroTrait(cand.slug, 'cheese-last-pick')) {
      if ((counters.length > 0 || hitArchetypeCounter) && risks.length === 0) {
        score += 11; // Momen emas Last Pick (lawan tak bisa merespons lagi!)
        reasonTags.unshift('Last Pick Jitu');
      }
    }

    if (counters.length > 0) {
      reasonTags.unshift(`Counter ${counters.length} lawan`);
    }

    // 4. Bonus hero meta & statistik ladder live (Win Rate & Ban Rate aktual) secara proporsional
    const metaRank = getHeroMetaRank(cand.slug);
    const liveStats = getLiveHeroLadderStats(cand.slug);
    if (metaRank !== null) {
      if (enemyHeroes.length === 0) {
        score += Math.max(2, Math.round(7.5 - (metaRank - 1) * 0.35));
      } else {
        score += Math.max(2, Math.round(5.5 - (metaRank - 1) * 0.22));
      }
      if (reasonTags.length < 2) {
        reasonTags.push(`Meta #${metaRank}`);
      }
    }

    if (liveStats) {
      if (liveStats.winRate >= 51.5) {
        score += Math.min(9, Math.round((liveStats.winRate - 50.5) * 1.3));
      } else if (liveStats.winRate > 0 && liveStats.winRate < 46.5) {
        score -= Math.min(6, Math.round((47.5 - liveStats.winRate) * 1.1));
      }
      if (liveStats.banRate >= 25) {
        // Hero prioritas ban yang lolos ke fase pick -> bernilai tinggi untuk langsung diamankan
        score += Math.min(8, Math.round(liveStats.banRate * 0.11));
      }
      if (reasonTags.length < 3) {
        if (liveStats.banRate >= 40) {
          reasonTags.push(`Open Ban ${liveStats.banRate.toFixed(0)}%`);
        } else if (liveStats.winRate >= 52.5) {
          reasonTags.push(`WR ${liveStats.winRate.toFixed(1)}%`);
        }
      }
    }

    if (enemyHeroes.length === 0) {
      score += Math.round((cand.ratings.offense + cand.ratings.controlEffect + cand.ratings.durability) * 0.65);
      if (cand.lanes.length >= 2) score += 4; // Flex pick bernilai tinggi di blind pick
      if (isMainFrontliner(cand) || isHardCcHero(cand)) score += 3;
    }

    if (counters.length > 0 || enemyHeroes.length === 0 || laneFilter !== 'all' || score >= 12) {
      scored.push({
        hero: cand,
        score: Math.round(score),
        counters,
        risks,
        suggestedSlotIdx,
        reasonTags: reasonTags.slice(0, 3),
      });
    }
  }

  return scored
    .sort((a, b) => b.score - a.score || b.counters.length - a.counters.length || a.hero.name.localeCompare(b.hero.name))
    .slice(0, limit);
};

/** Bangun contoh draft 5v5 realistis berdasarkan hero yang sedang dilihat user di /hero. */
export const buildSampleDraftForHero = (
  activeHero: MlbbHero,
  allHeroes: MlbbHero[],
  heroMap: Map<string, MlbbHero>
): DraftState => {
  const defaultEnemyPool: Record<HeroLane, string[]> = {
    'EXP Laner': ['freya', 'masha', 'sun', 'paquito', 'yu-zhong'],
    Jungler: ['nolan', 'hirara', 'aulus', 'fanny', 'hayabusa'],
    'Mid Laner': ['eudora', 'xavier', 'selena', 'zhuxin', 'pharsa'],
    'Gold Laner': ['obsidia', 'brody', 'granger', 'beatrix', 'harith'],
    Roamer: ['kalea', 'carmilla', 'belerick', 'angela', 'tigreal'],
  };

  const defaultAllyPool: Record<HeroLane, string[]> = {
    'EXP Laner': ['edith', 'cici', 'arlott', 'dyrroth', 'khaleed'],
    Jungler: ['fredrinn', 'joy', 'nolan', 'baxia', 'alpha'],
    'Mid Laner': ['vexana', 'valir', 'xavier', 'yve', 'faramis'],
    'Gold Laner': ['moskov', 'melissa', 'clint', 'brody', 'wanwan'],
    Roamer: ['diggie', 'minotaur', 'akai', 'belerick', 'lolita'],
  };

  const enemy: (string | null)[] = [null, null, null, null, null];
  const ally: (string | null)[] = [null, null, null, null, null];
  const used = new Set<string>();

  const activeLaneIdx = getLaneIndex(activeHero.lanes[0] ?? 'Jungler');
  enemy[activeLaneIdx] = activeHero.slug;
  used.add(activeHero.slug);

  DRAFT_LANES.forEach((d) => {
    if (enemy[d.idx]) return;
    const pick = defaultEnemyPool[d.lane].find((slug) => !used.has(slug) && heroMap.has(slug));
    if (pick) {
      enemy[d.idx] = pick;
      used.add(pick);
    }
  });

  const leaveOpen = new Set<number>([activeLaneIdx, activeLaneIdx === 4 ? 1 : 4]);
  const baseState: DraftState = {
    ally,
    enemy,
    allyBans: ['hirara', 'marcel', 'floryn', null, null],
    enemyBans: ['ling', 'chip', 'novaria', null, null],
  };
  baseState.allyBans = baseState.allyBans.map((s) => (s && !used.has(s) && heroMap.has(s) ? (used.add(s), s) : null));
  baseState.enemyBans = baseState.enemyBans.map((s) => (s && !used.has(s) && heroMap.has(s) ? (used.add(s), s) : null));

  DRAFT_LANES.forEach((d) => {
    if (leaveOpen.has(d.idx)) return;
    const chosen =
      defaultAllyPool[d.lane].find((slug) => !used.has(slug) && heroMap.has(slug)) ?? null;
    if (chosen) {
      ally[d.idx] = chosen;
      used.add(chosen);
    }
  });

  return { ...baseState, ally, enemy };
};

// ============================================================================
// SISTEM URUTAN DRAFT PICK ASLI MLBB (10-BAN: MPL / CUSTOM & 10 BAN AWAL)
// ============================================================================

export type DraftFormat = 'mpl' | 'ranked';
export type DraftSide = 'ally' | 'enemy';
export type DraftActionType = 'ban' | 'pick';

export interface DraftTurnStep {
  stepIndex: number; // 0..19
  stepNum: number; // 1..20
  phaseKey: 'ban1' | 'pick1' | 'ban2' | 'pick2' | 'ban' | 'ban-w1' | 'ban-w2' | 'ban-w3' | 'pick';
  phaseLabel: string;
  side: DraftSide;
  action: DraftActionType;
  orderInSide: number; // 1..5 (Ban 1..5 atau Pick 1..5 milik tim tersebut)
  banSlotIdx?: number; // 0..4 khusus action === 'ban'
  banWave?: number; // 1..3 khusus Ranked Blind-Ban (tersembunyi sampai kedua tim selesai gelombang)
  shortLabel: string; // 'B1'..'B5' / 'P1'..'P5'
}

export interface BanRecommendation {
  hero: MlbbHero;
  score: number;
  reason: string;
  protects: MlbbHero[];
}

type RawStepDef = {
  phaseKey: DraftTurnStep['phaseKey'];
  phaseLabel: string;
  team: 'first' | 'second';
  action: DraftActionType;
  orderInSide: number;
  banWave?: number;
};

/** Urutan resmi Turnamen / Custom 5v5 MLBB (MPL 10-Ban: Ban 1 3v3 → Pick 1 1-2-2-1 → Ban 2 2v2 → Pick 2 1-2-1). */
const MPL_SEQUENCE_TEMPLATE: readonly RawStepDef[] = [
  // Fase Ban 1 (6 ban bergantian: First → Second → First → Second → First → Second)
  { phaseKey: 'ban1', phaseLabel: 'FASE BAN 1', team: 'first', action: 'ban', orderInSide: 1 },
  { phaseKey: 'ban1', phaseLabel: 'FASE BAN 1', team: 'second', action: 'ban', orderInSide: 1 },
  { phaseKey: 'ban1', phaseLabel: 'FASE BAN 1', team: 'first', action: 'ban', orderInSide: 2 },
  { phaseKey: 'ban1', phaseLabel: 'FASE BAN 1', team: 'second', action: 'ban', orderInSide: 2 },
  { phaseKey: 'ban1', phaseLabel: 'FASE BAN 1', team: 'first', action: 'ban', orderInSide: 3 },
  { phaseKey: 'ban1', phaseLabel: 'FASE BAN 1', team: 'second', action: 'ban', orderInSide: 3 },
  // Fase Pick 1 (6 pick pola 1-2-2-1)
  { phaseKey: 'pick1', phaseLabel: 'FASE PICK 1', team: 'first', action: 'pick', orderInSide: 1 },
  { phaseKey: 'pick1', phaseLabel: 'FASE PICK 1', team: 'second', action: 'pick', orderInSide: 1 },
  { phaseKey: 'pick1', phaseLabel: 'FASE PICK 1', team: 'second', action: 'pick', orderInSide: 2 },
  { phaseKey: 'pick1', phaseLabel: 'FASE PICK 1', team: 'first', action: 'pick', orderInSide: 2 },
  { phaseKey: 'pick1', phaseLabel: 'FASE PICK 1', team: 'first', action: 'pick', orderInSide: 3 },
  { phaseKey: 'pick1', phaseLabel: 'FASE PICK 1', team: 'second', action: 'pick', orderInSide: 3 },
  // Fase Ban 2 (4 ban bergantian: Second ban duluan sesuai aturan MPL!)
  { phaseKey: 'ban2', phaseLabel: 'FASE BAN 2', team: 'second', action: 'ban', orderInSide: 4 },
  { phaseKey: 'ban2', phaseLabel: 'FASE BAN 2', team: 'first', action: 'ban', orderInSide: 4 },
  { phaseKey: 'ban2', phaseLabel: 'FASE BAN 2', team: 'second', action: 'ban', orderInSide: 5 },
  { phaseKey: 'ban2', phaseLabel: 'FASE BAN 2', team: 'first', action: 'ban', orderInSide: 5 },
  // Fase Pick 2 (4 pick pola 1-2-1, Second Pick dapat Last Pick!)
  { phaseKey: 'pick2', phaseLabel: 'FASE PICK 2', team: 'second', action: 'pick', orderInSide: 4 },
  { phaseKey: 'pick2', phaseLabel: 'FASE PICK 2', team: 'first', action: 'pick', orderInSide: 4 },
  { phaseKey: 'pick2', phaseLabel: 'FASE PICK 2', team: 'first', action: 'pick', orderInSide: 5 },
  { phaseKey: 'pick2', phaseLabel: 'FASE PICK 2', team: 'second', action: 'pick', orderInSide: 5 },
];

/** Urutan Ranked MLBB 10-Ban Blind-Wave (2+2 rahasia -> reveal, 2+2 rahasia -> reveal, 1+1 rahasia -> reveal, lalu Pick 1-2-2-2-2-1). */
const RANKED_SEQUENCE_TEMPLATE: readonly RawStepDef[] = [
  // Gelombang Ban 1: 2 slot pertama per tim (tersembunyi sampai kedua tim selesai)
  { phaseKey: 'ban-w1', phaseLabel: 'BAN GEL. 1 (RAHASIA)', team: 'first', action: 'ban', orderInSide: 1, banWave: 1 },
  { phaseKey: 'ban-w1', phaseLabel: 'BAN GEL. 1 (RAHASIA)', team: 'first', action: 'ban', orderInSide: 2, banWave: 1 },
  { phaseKey: 'ban-w1', phaseLabel: 'BAN GEL. 1 (RAHASIA)', team: 'second', action: 'ban', orderInSide: 1, banWave: 1 },
  { phaseKey: 'ban-w1', phaseLabel: 'BAN GEL. 1 (RAHASIA)', team: 'second', action: 'ban', orderInSide: 2, banWave: 1 },
  // Gelombang Ban 2: 2 slot berikutnya per tim (tersembunyi sampai kedua tim selesai)
  { phaseKey: 'ban-w2', phaseLabel: 'BAN GEL. 2 (RAHASIA)', team: 'first', action: 'ban', orderInSide: 3, banWave: 2 },
  { phaseKey: 'ban-w2', phaseLabel: 'BAN GEL. 2 (RAHASIA)', team: 'first', action: 'ban', orderInSide: 4, banWave: 2 },
  { phaseKey: 'ban-w2', phaseLabel: 'BAN GEL. 2 (RAHASIA)', team: 'second', action: 'ban', orderInSide: 3, banWave: 2 },
  { phaseKey: 'ban-w2', phaseLabel: 'BAN GEL. 2 (RAHASIA)', team: 'second', action: 'ban', orderInSide: 4, banWave: 2 },
  // Gelombang Ban 3: 1 slot terakhir per tim (tersembunyi sampai kedua tim selesai)
  { phaseKey: 'ban-w3', phaseLabel: 'BAN GEL. 3 (RAHASIA)', team: 'first', action: 'ban', orderInSide: 5, banWave: 3 },
  { phaseKey: 'ban-w3', phaseLabel: 'BAN GEL. 3 (RAHASIA)', team: 'second', action: 'ban', orderInSide: 5, banWave: 3 },
  // Fase Pick (10 pick pola 1-2-2-2-2-1)
  { phaseKey: 'pick', phaseLabel: 'FASE PICK', team: 'first', action: 'pick', orderInSide: 1 },
  { phaseKey: 'pick', phaseLabel: 'FASE PICK', team: 'second', action: 'pick', orderInSide: 1 },
  { phaseKey: 'pick', phaseLabel: 'FASE PICK', team: 'second', action: 'pick', orderInSide: 2 },
  { phaseKey: 'pick', phaseLabel: 'FASE PICK', team: 'first', action: 'pick', orderInSide: 2 },
  { phaseKey: 'pick', phaseLabel: 'FASE PICK', team: 'first', action: 'pick', orderInSide: 3 },
  { phaseKey: 'pick', phaseLabel: 'FASE PICK', team: 'second', action: 'pick', orderInSide: 3 },
  { phaseKey: 'pick', phaseLabel: 'FASE PICK', team: 'second', action: 'pick', orderInSide: 4 },
  { phaseKey: 'pick', phaseLabel: 'FASE PICK', team: 'first', action: 'pick', orderInSide: 4 },
  { phaseKey: 'pick', phaseLabel: 'FASE PICK', team: 'first', action: 'pick', orderInSide: 5 },
  { phaseKey: 'pick', phaseLabel: 'FASE PICK', team: 'second', action: 'pick', orderInSide: 5 },
];

export const buildDraftSequence = (
  format: DraftFormat,
  firstPickSide: DraftSide = 'ally'
): DraftTurnStep[] => {
  const tpl = format === 'ranked' ? RANKED_SEQUENCE_TEMPLATE : MPL_SEQUENCE_TEMPLATE;
  const secondPickSide: DraftSide = firstPickSide === 'ally' ? 'enemy' : 'ally';

  return tpl.map((raw, idx) => ({
    stepIndex: idx,
    stepNum: idx + 1,
    phaseKey: raw.phaseKey,
    phaseLabel: raw.phaseLabel,
    side: raw.team === 'first' ? firstPickSide : secondPickSide,
    action: raw.action,
    orderInSide: raw.orderInSide,
    banSlotIdx: raw.action === 'ban' ? raw.orderInSide - 1 : undefined,
    banWave: raw.banWave,
    shortLabel: `${raw.action === 'ban' ? 'B' : 'P'}${raw.orderInSide}`,
  }));
};

/** Cek apakah suatu gelombang blind-ban sudah selesai (kedua tim selesai mengunci slot di gelombang tsb). */
export const isBanWaveRevealed = (
  banWave: number,
  sequence: readonly DraftTurnStep[],
  currentStepIndex: number
): boolean => {
  let waveEndIdx = -1;
  for (const s of sequence) {
    if (s.banWave === banWave && s.stepIndex > waveEndIdx) {
      waveEndIdx = s.stepIndex;
    }
  }
  return waveEndIdx === -1 || currentStepIndex > waveEndIdx;
};

/** Cek apakah slot ban tertentu masih harus disembunyikan (blind/rahasia) bagi viewerSide. */
export const isBanSlotHiddenFromView = (
  slotSide: DraftSide,
  banIdx: number,
  sequence: readonly DraftTurnStep[],
  currentStepIndex: number,
  viewerSide: DraftSide | null
): boolean => {
  const step = sequence.find(
    (s) => s.action === 'ban' && s.side === slotSide && s.banSlotIdx === banIdx
  );
  if (!step || !step.banWave) return false;
  if (isBanWaveRevealed(step.banWave, sequence, currentStepIndex)) return false;
  if (viewerSide === null) return false;
  return slotSide !== viewerSide;
};

/** Kembalikan salinan DraftState dengan slot ban lawan yang masih rahasia di gelombang aktif disamarkan menjadi null. */
export const maskDraftStateForSide = (
  state: DraftState,
  perspectiveSide: DraftSide,
  sequence: readonly DraftTurnStep[],
  currentStepIndex: number
): DraftState => {
  const allyBans = state.allyBans.map((slug, idx) =>
    isBanSlotHiddenFromView('ally', idx, sequence, currentStepIndex, perspectiveSide) ? null : slug
  );
  const enemyBans = state.enemyBans.map((slug, idx) =>
    isBanSlotHiddenFromView('enemy', idx, sequence, currentStepIndex, perspectiveSide) ? null : slug
  );
  return {
    ally: state.ally,
    enemy: state.enemy,
    allyBans,
    enemyBans,
  };
};

/** Ambil semua indeks slot ban (0..4) milik suatu gelombang blind-ban (mis. Gel. 1 -> [0, 1]). */
export const getBanWaveSlotIndices = (
  banWave: number,
  sequence: readonly DraftTurnStep[]
): number[] =>
  Array.from(
    new Set(
      sequence
        .filter((s) => s.banWave === banWave && s.banSlotIdx !== undefined)
        .map((s) => s.banSlotIdx!)
    )
  ).sort((a, b) => a - b);

/** Pilih slot lane kosong terbaik (0..4) untuk hero yang di-pick pada sisi tertentu. */
export const pickBestOpenLaneForHero = (
  hero: MlbbHero,
  sidePicks: (string | null)[]
): number => {
  const openIndices = DRAFT_LANES.filter((d) => !sidePicks[d.idx]).map((d) => d.idx);
  if (openIndices.length === 0) return getLaneIndex(hero.lanes[0] ?? 'EXP Laner');

  // Prioritaskan lane utama/sekunder hero yang masih kosong
  for (const lane of hero.lanes) {
    const idx = getLaneIndex(lane);
    if (openIndices.includes(idx)) return idx;
  }

  return openIndices[0];
};

const SECONDARY_META_BANS: readonly string[] = [
  'fanny',
  'hayabusa',
  'zhuxin',
  'marcel',
  'suyou',
  'granger',
  'ling',
  'joy',
  'khufra',
  'tigreal',
  'diggie',
  'mathilda',
  'floryn',
  'valentina',
];

const PRIORITY_META_BANS: readonly string[] = [
  ...META_HERO_RANKING,
  ...SECONDARY_META_BANS.filter((slug) => !META_HERO_RANKING.includes(slug)),
];

/** Hitung rekomendasi hero Ban prioritas untuk giliran ban tim aktif (Protect Ban, Synergy Denial, Choke Ban Fase 2 & Ancaman Meta). */
export const computeBanRecommendations = (
  state: DraftState,
  side: DraftSide,
  allHeroes: MlbbHero[],
  heroMap: Map<string, MlbbHero>,
  limit = 6,
  turnCtx?: DraftTurnContext
): BanRecommendation[] => {
  const unavailable = getUnavailableSlugs(state);
  const mySlugs = (side === 'ally' ? state.ally : state.enemy).filter(Boolean) as string[];
  const oppPicks = side === 'ally' ? state.enemy : state.ally;
  const oppOpenLaneDefs = DRAFT_LANES.filter((d) => !oppPicks[d.idx]);
  const oppOpenLanes = new Set(oppOpenLaneDefs.map((d) => d.lane));
  const myHeroes = mySlugs
    .map((s) => heroMap.get(s))
    .filter((h): h is MlbbHero => Boolean(h));
  const oppHeroes = oppPicks
    .map((s) => (s ? heroMap.get(s) ?? null : null))
    .filter((h): h is MlbbHero => Boolean(h));

  const myComp = evaluateTeamComp(myHeroes);
  const isChokeBanPhase =
    turnCtx?.phaseKey === 'ban2' || (oppHeroes.length >= 2 && oppOpenLanes.size > 0 && oppOpenLanes.size <= 3);

  const scored: BanRecommendation[] = [];

  for (const cand of allHeroes) {
    if (unavailable.has(cand.slug)) continue;

    let score = 0;
    const protects: MlbbHero[] = [];
    let synergyDenyTarget: MlbbHero | null = null;
    let archetypeProtectReason = '';

    // 1. Protect Ban: ban hero yang paling keras meng-counter hero yang sudah kita ambil!
    for (const myHero of myHeroes) {
      const pair = evaluatePairwise(myHero.slug, cand.slug);
      if (pair.enemyCountersAlly) {
        protects.push(myHero);
        score += Math.max(22, -pair.score + 12);
      }
    }

    // 1b. Archetype Protection Ban (mis. tim kita punya Wombo-Combo CC -> wajib ban Diggie!)
    if (myComp.womboCcCount >= 2 && cand.slug === 'diggie') {
      score += 24;
      archetypeProtectReason = 'Lindungi Combo CC';
    } else if (myComp.highDashCount >= 2 && (cand.slug === 'phoveus' || cand.slug === 'minsitthar' || cand.slug === 'khufra')) {
      score += 18;
      archetypeProtectReason = 'Lindungi Tim Dash';
    } else if (myComp.healSustainCount >= 2 && (cand.slug === 'baxia' || cand.slug === 'luo-yi')) {
      score += 16;
      archetypeProtectReason = 'Lindungi Sustain';
    }

    // 1c. Synergy Denial Ban: putus pasangan combo mematikan hero yang sudah di-pick lawan!
    const fillsOppOpenLane = oppOpenLanes.size > 0 && cand.lanes.some((l) => oppOpenLanes.has(l));
    if (oppHeroes.length > 0 && (oppOpenLanes.size === 0 || fillsOppOpenLane)) {
      let bestSynWeight = 0;
      for (const oppHero of oppHeroes) {
        const syn = findSynergyRuleBetween(cand.slug, oppHero.slug);
        if (syn && syn.weight > bestSynWeight) {
          bestSynWeight = syn.weight;
          synergyDenyTarget = oppHero;
        }
      }
      if (bestSynWeight > 0) {
        score += Math.round(bestSynWeight * 1.45);
      }
    }

    // 2. Choke Ban Fase 2 / Target Ban ke lane lawan yang masih kosong
    if (oppOpenLanes.size > 0 && oppOpenLanes.size < 5) {
      if (fillsOppOpenLane) {
        if (isChokeBanPhase) {
          score += oppOpenLanes.size <= 2 ? 18 : 12;
        } else {
          score += protects.length > 0 ? 12 : 8;
        }
      } else if (isChokeBanPhase) {
        // Lawan sudah mengunci semua lane milik hero ini -> kecil peluang mereka pick lagi di Ban Fase 2
        score -= protects.length > 0 ? 28 : 24;
      } else if (protects.length === 0 && !archetypeProtectReason) {
        score -= 8;
      }
    }

    // 3. Ancaman seimbang: statistik Ban/Win Rate ladder live + hero meta WSP + stat offense/CC
    const primaryMetaRank = getHeroMetaRank(cand.slug);
    const metaIdx = PRIORITY_META_BANS.indexOf(cand.slug);
    const liveStats = getLiveHeroLadderStats(cand.slug);

    if (liveStats) {
      if (liveStats.banRate >= 8) {
        score += Math.min(24, Math.round(liveStats.banRate * 0.3));
      }
      if (liveStats.winRate >= 52) {
        score += Math.min(8, Math.round((liveStats.winRate - 51) * 1.15));
      }
      if (primaryMetaRank !== null) {
        score += Math.max(3, Math.round(8 - (primaryMetaRank - 1) * 0.3));
      } else if (metaIdx !== -1) {
        score += Math.max(2, Math.round(5 - (metaIdx - META_HERO_RANKING.length) * 0.25));
      }
    } else if (primaryMetaRank !== null) {
      score += Math.max(6, Math.round(14 - (primaryMetaRank - 1) * 0.45));
    } else if (metaIdx !== -1) {
      score += Math.max(6, Math.round(13 - (metaIdx - META_HERO_RANKING.length) * 0.45));
    }
    score += (cand.ratings.offense + cand.ratings.controlEffect) * 0.65;

    let reason = primaryMetaRank !== null ? `Hero Meta #${primaryMetaRank}` : 'Ancaman playmaker / CC';
    if (protects.length >= 2) {
      reason = `Counter ${protects.map((h) => h.name).slice(0, 2).join(' & ')}`;
    } else if (archetypeProtectReason) {
      reason = archetypeProtectReason;
    } else if (protects.length === 1) {
      reason = `Lindungi ${protects[0].name}`;
    } else if (synergyDenyTarget) {
      reason = `Putus combo ${synergyDenyTarget.name}`;
    } else if (isChokeBanPhase && fillsOppOpenLane) {
      const hitDef = oppOpenLaneDefs.find((d) => cand.lanes.includes(d.lane));
      reason = hitDef
        ? `Choke ban ${hitDef.short}${liveStats && liveStats.winRate >= 51 ? ` · WR ${liveStats.winRate.toFixed(0)}%` : ''}`
        : `Target ban lane lawan`;
    } else if (liveStats && liveStats.banRate >= 18) {
      reason = `Ban ${liveStats.banRate.toFixed(1)}% · WR ${liveStats.winRate.toFixed(1)}%`;
    } else if (liveStats && liveStats.winRate >= 53) {
      reason = `WR ${liveStats.winRate.toFixed(1)}% (Meta)`;
    } else if (oppOpenLanes.size > 0 && oppOpenLanes.size < 5) {
      const openHit = cand.lanes.find((l) => oppOpenLanes.has(l));
      if (openHit) reason = `Target ban ${openHit}`;
    }

    scored.push({
      hero: cand,
      score: Math.round(score),
      reason,
      protects,
    });
  }

  return scored
    .sort((a, b) => b.score - a.score || b.protects.length - a.protects.length || a.hero.name.localeCompare(b.hero.name))
    .slice(0, limit);
};

/** Rekomendasi pick terbaik untuk sisi mana pun ('ally' atau 'enemy') dengan mempertimbangkan counter, sinergi, arketipe & komposisi 5-stack. */
export const computeSidePickRecommendations = (
  state: DraftState,
  side: DraftSide,
  allHeroes: MlbbHero[],
  heroMap: Map<string, MlbbHero>,
  laneFilter: HeroLane | 'all' = 'all',
  limit = 8,
  turnCtx?: DraftTurnContext
): CounterPickRecommendation[] => {
  if (side === 'ally') {
    return computeCounterRecommendations(state, allHeroes, heroMap, laneFilter, limit, turnCtx);
  }
  const flipped: DraftState = {
    ally: state.enemy,
    enemy: state.ally,
    allyBans: state.enemyBans,
    enemyBans: state.allyBans,
  };
  return computeCounterRecommendations(flipped, allHeroes, heroMap, laneFilter, limit, turnCtx);
};

// ============================================================================
// MESIN BOT DRAFTER AI (VS BOT STANDAR & VS BOT PRO / COACH)
// ============================================================================

export type BotOpponentMode = 'manual' | 'normal' | 'pro';

export interface BotDraftDecision {
  hero: MlbbHero;
  laneIdx?: number;
  reason: string;
}

const pickWeightedIndex = (weights: number[]): number => {
  const total = weights.reduce((s, w) => s + Math.max(0, w), 0);
  if (total <= 0) return 0;
  let roll = Math.random() * total;
  for (let i = 0; i < weights.length; i += 1) {
    roll -= Math.max(0, weights[i]);
    if (roll <= 0) return i;
  }
  return weights.length - 1;
};

/** Pilih langkah Ban atau Pick yang realistis & strategis untuk Bot AI pada giliran tertentu. */
export const chooseBotDraftMove = (
  state: DraftState,
  step: DraftTurnStep,
  difficulty: Exclude<BotOpponentMode, 'manual'>,
  allHeroes: MlbbHero[],
  heroMap: Map<string, MlbbHero>
): BotDraftDecision | null => {
  const turnCtx: DraftTurnContext = {
    phaseKey: step.phaseKey,
    orderInSide: step.orderInSide,
  };

  if (step.action === 'ban') {
    const poolSize = difficulty === 'pro' ? 3 : 8;
    const candidates = computeBanRecommendations(state, step.side, allHeroes, heroMap, poolSize, turnCtx);
    if (candidates.length === 0) return null;

    let weights: number[];
    if (difficulty === 'pro') {
      const topLead = candidates.length > 1 ? candidates[0].score - candidates[1].score : 10;
      weights =
        candidates[0].protects.length >= 2 || topLead >= 8
          ? [72, 20, 8].slice(0, candidates.length)
          : [52, 30, 18].slice(0, candidates.length);
    } else {
      weights = candidates.map((_, idx) => Math.max(4, 24 - idx * 2.5));
    }

    const picked = candidates[pickWeightedIndex(weights)];
    return {
      hero: picked.hero,
      reason: picked.reason,
    };
  }

  // Fase Pick: cari semua lane yang masih kosong pada sisi Bot
  const sidePicks = state[step.side];
  const openIndices = DRAFT_LANES.filter((d) => !sidePicks[d.idx]).map((d) => d.idx);
  if (openIndices.length === 0) return null;

  // Kumpulkan kandidat lintas semua lane kosong agar Bot selalu menjaga 5 lane utuh & seimbang
  const candidateMap = new Map<string, CounterPickRecommendation>();

  const globalRecs = computeSidePickRecommendations(state, step.side, allHeroes, heroMap, 'all', 24, turnCtx);
  globalRecs.forEach((rec) => {
    if (openIndices.includes(rec.suggestedSlotIdx) && !candidateMap.has(rec.hero.slug)) {
      candidateMap.set(rec.hero.slug, rec);
    }
  });

  // Pastikan setiap lane kosong punya minimal beberapa kandidat kuat (terutama di early pick)
  openIndices.forEach((laneIdx) => {
    const laneDef = DRAFT_LANES[laneIdx];
    const perLane = computeSidePickRecommendations(state, step.side, allHeroes, heroMap, laneDef.lane, 5, turnCtx);
    perLane.forEach((rec) => {
      const existing = candidateMap.get(rec.hero.slug);
      if (!existing || rec.score > existing.score) {
        candidateMap.set(rec.hero.slug, { ...rec, suggestedSlotIdx: laneIdx });
      }
    });
  });

  const allCandidates = Array.from(candidateMap.values());
  if (allCandidates.length === 0) {
    const unavail = getUnavailableSlugs(state);
    const fallback = allHeroes.find((h) => !unavail.has(h.slug));
    if (!fallback) return null;
    const laneIdx = pickBestOpenLaneForHero(fallback, sidePicks);
    return {
      hero: fallback,
      laneIdx,
      reason: `Mengisi ${DRAFT_LANES[laneIdx].lane}`,
    };
  }

  // Penyesuaian strategi draft berdasarkan proporsi tim Bot & counter hero lawan
  const isEarlyPick = step.orderInSide <= 2;
  const oppPickedCount = (step.side === 'ally' ? state.enemy : state.ally).filter(Boolean).length;
  const botPickedHeroes = sidePicks
    .map((s) => (s ? heroMap.get(s) ?? null : null))
    .filter((h): h is MlbbHero => Boolean(h));
  const botComp = evaluateTeamComp(botPickedHeroes);

  const adjusted = allCandidates
    .map((rec) => {
      let score = rec.score;

      // Early pick: utamakan flex / frontline / Mage / Fighter + hero prioritas ban yang lolos
      if (isEarlyPick && oppPickedCount <= 1) {
        if (rec.hero.roles.includes('Tank') || rec.hero.roles.includes('Mage') || rec.hero.roles.includes('Fighter')) {
          score += 5;
        }
        if (rec.hero.lanes.length >= 2) {
          score += 4; // Nilai plus flex pick!
        }
      }

      if (difficulty === 'pro' && isEarlyPick) {
        const live = getLiveHeroLadderStats(rec.hero.slug);
        if (live && live.banRate >= 45) {
          score += 5; // Bot Pro langsung amankan power pick S-tier yang tidak di-ban
        }
      }

      // Perkuat keseimbangan proporsi komposisi Bot (TB, CC, Magic/Phys balance, DPS)
      if (botPickedHeroes.length >= 2) {
        if (botComp.mainTanks.length === 0 && isMainFrontliner(rec.hero)) {
          score += botComp.hasSquishySupport ? 16 : 12;
        }
        if (botComp.hardCcHeroes.length < 2 && isHardCcHero(rec.hero)) {
          score += 9;
        }
        if (botComp.magicCount === 0 && botComp.mixedCount === 0 && (rec.hero.damageType === 'Magic' || rec.hero.damageType === 'Mixed')) {
          score += 12;
        }
        if (botComp.physicalCount === 0 && botComp.mixedCount === 0 && (rec.hero.damageType === 'Physical' || rec.hero.damageType === 'Mixed')) {
          score += 12;
        }
        if (botComp.physicalCount >= 3 && rec.hero.damageType === 'Physical') {
          score -= 10;
        }
        if (botComp.magicCount >= 3 && rec.hero.damageType === 'Magic') {
          score -= 10;
        }
        if (botComp.dpsCarries.length === 0 && isObjectiveDpsHero(rec.hero)) {
          score += 9;
        }
      }

      // Utamakan respons terhadap hero lawan yang sudah terlihat
      if (rec.counters.length > 0) {
        score += rec.counters.length * (difficulty === 'pro' ? 6 : 4);
      }
      if (rec.risks.length > 0) {
        score -= rec.risks.length * (difficulty === 'pro' ? 9 : 5);
      }

      // Variasi natural agar Bot tidak melulu mengambil komposisi identik setiap sesi
      const jitter = difficulty === 'normal' ? (Math.random() - 0.5) * 9 : (Math.random() - 0.5) * 3.5;
      return { rec, finalScore: score + jitter };
    })
    .sort((a, b) => b.finalScore - a.finalScore);

  const topCount = difficulty === 'pro' ? Math.min(4, adjusted.length) : Math.min(8, adjusted.length);
  const topSlice = adjusted.slice(0, topCount);
  const weights =
    difficulty === 'pro'
      ? [50, 26, 15, 9].slice(0, topCount)
      : topSlice.map((_, idx) => Math.max(5, 24 - idx * 2.5));

  const chosen = topSlice[pickWeightedIndex(weights)].rec;
  const laneIdx = openIndices.includes(chosen.suggestedSlotIdx)
    ? chosen.suggestedSlotIdx
    : pickBestOpenLaneForHero(chosen.hero, sidePicks);

  let reason = chosen.reasonTags.slice(0, 2).join(' · ');
  if (chosen.counters.length > 0) {
    const names = chosen.counters.slice(0, 2).map((c) => c.name).join(' & ');
    reason = `Counter ${names}${chosen.reasonTags.some((t) => t.startsWith('Isi TB')) ? ' · Isi TB' : ''}`;
  } else if (!reason) {
    reason = `Power pick ${DRAFT_LANES[laneIdx].lane}`;
  }

  return {
    hero: chosen.hero,
    laneIdx,
    reason,
  };
};
