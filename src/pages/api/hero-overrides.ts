import type { APIRoute } from 'astro';
import { heroBySlug, mlbbCounterItems } from '../../data/heroes';
import {
  getEmblemIcon,
  getEmblemStats,
  getItemIcon,
  getSpellIcon,
  getSpellInfo,
  getTalentIcon,
  getTalentInfo,
} from '../../data/mlbb-assets';
import {
  getAllHeroOverrides,
  getHeroOverride,
  type HeroOverrideRecord,
} from '../../lib/hero-overrides';

export const prerender = false;

const json = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });

const resolveOverrideForPage = (ov: HeroOverrideRecord) => {
  const resolved: Record<string, unknown> = {};

  if (ov.build !== undefined) {
    resolved.buildItems = ov.build.map((name) => ({
      name,
      icon: getItemIcon(name),
    }));
  }

  if (ov.emblem !== undefined) {
    const [embPart, talentsPart = ''] = ov.emblem.split('·');
    const emblem = embPart.trim();
    const talents = talentsPart
      .split('/')
      .map((t) => t.trim())
      .filter(Boolean)
      .map((name) => {
        const info = getTalentInfo(name);
        return {
          name,
          icon: getTalentIcon(name),
          tierLabel: info?.tierLabel ?? '',
          effect: info?.effect ?? '',
        };
      });
    resolved.emblemSpec = {
      raw: ov.emblem,
      emblem,
      emblemIcon: getEmblemIcon(emblem),
      stats: getEmblemStats(emblem),
      talents,
    };
  }

  if (ov.spell !== undefined) {
    const sInfo = getSpellInfo(ov.spell);
    resolved.spellInfo = {
      name: ov.spell,
      icon: getSpellIcon(ov.spell),
      cooldown: sInfo?.cooldown ?? '',
      effect: sInfo?.effect ?? '',
    };
  }

  if (ov.playstyle !== undefined) {
    resolved.playstyle = ov.playstyle;
  }

  if (ov.counteredBy !== undefined) {
    resolved.counteredByHeroes = ov.counteredBy
      .map((s) => heroBySlug.get(s))
      .filter((h): h is NonNullable<typeof h> => Boolean(h))
      .map((h) => ({
        slug: h.slug,
        name: h.name,
        icon: h.icon,
        meta: h.lanes[0] ?? h.roles[0] ?? '',
      }));
  }

  if (ov.strongAgainst !== undefined) {
    resolved.strongAgainstHeroes = ov.strongAgainst
      .map((s) => heroBySlug.get(s))
      .filter((h): h is NonNullable<typeof h> => Boolean(h))
      .map((h) => ({
        slug: h.slug,
        name: h.name,
        icon: h.icon,
      }));
  }

  if (ov.counterItems !== undefined) {
    resolved.counterItemsList = ov.counterItems
      .map((id) => mlbbCounterItems[id])
      .filter((it): it is NonNullable<typeof it> => Boolean(it))
      .map((it) => ({
        id: it.id,
        name: it.name,
        category: it.category,
        effect: it.effect,
        icon: it.category === 'Battle Spell' ? getSpellIcon(it.name) : getItemIcon(it.name),
      }));
  }

  if (ov.tips !== undefined) {
    resolved.tips = ov.tips;
  }

  return resolved;
};

export const GET: APIRoute = async ({ url }) => {
  const slug = (url.searchParams.get('slug') || '').trim().toLowerCase();

  try {
    if (slug) {
      const { storage, override } = await getHeroOverride(slug);
      return json({
        ok: true,
        slug,
        storage,
        override,
        resolved: override ? resolveOverrideForPage(override) : null,
      });
    }
    const { storage, overrides } = await getAllHeroOverrides();
    return json({
      ok: true,
      storage,
      count: Object.keys(overrides).length,
      overrides,
    });
  } catch (err) {
    return json(
      {
        ok: false,
        error: err instanceof Error ? err.message : 'Gagal memuat data kustomisasi hero.',
        overrides: {},
      },
      500
    );
  }
};
