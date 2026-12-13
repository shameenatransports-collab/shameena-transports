import { DESTINATIONS, VEHICLES, INDUSTRIES, LANES_HUB_PATH, laneUrl, industryUrl } from "./lanes";
import { CITIES, CORRIDORS, City } from "./cities";
import { RETURN_ORIGINS, returnOriginUrl } from "./return-origins";
import { Pillar, PILLARS } from "./pillars";
import { LOCAL_CITATIONS_PATH } from "./local-citations";
import { AREAS, AREAS_HUB_PATH, areaUrl } from "./coimbatore-coverage";
import { INTENTS, INTENT_PATHS } from "./intents";
import { isRetiredSection } from "./legacy-routes";

export const SITE_URL = "https://sta-corporate.in";

export const pillarUrl = (p: Pillar) => p.path;
export const pillarSubUrl = (p: Pillar, sub: string) => `${p.path}/${p.subPath}/${sub}`;
export const pillarCityUrl = (p: Pillar, city: string) => `${p.path}/${city}`;
export const pillarCitySubUrl = (p: Pillar, city: string, sub: string) =>
  `${p.path}/${city}/${sub}`;
export const corridorUrl = (slug: string) => `/transportation/routes/${slug}`;

// Towns get these pages in the sitemap; Coimbatore (tier 1) gets every sub-service.
const TOWN_SUBS = [
  "lorry-transport", "truck-transport", "trailer-transport", "open-body-lorry", "full-load", "trucks-on-hire", "cement-transport",
  "steel-transport", "construction-material", "bagged-goods-transport", "loaders-packers",
];
export const isIndexableCitySub = (city: City, subSlug: string) =>
  subSlug !== "return-load" && (city.tier === 1 || TOWN_SUBS.includes(subSlug));

export const OPEN_BODY_GUIDE_PATH = "/open-body-lorry-coimbatore";

export const canonical = (path: string) => `${SITE_URL}${path}`;

// City selection per pillar (top tiers + hubs)
export function citiesForPillar(pillarId: string): City[] {
  // Tier limits per pillar (controls page count)
  const limits: Record<string, number> = {
    transportation: 10,
  };
  const n = limits[pillarId] ?? 25;
  return [...CITIES].sort((a, b) => a.tier - b.tier).slice(0, n);
}

// Sub × city combos shipped per pillar (cap)
export function subsForCityPage(pillarId: string): string[] {
  const p = PILLARS.find((x) => x.id === pillarId);
  if (!p) return [];
  // Ship all sub items in tier-1 cities, top 6 in others (handled by sitemap layer)
  return p.sub.map((s) => s.slug);
}

// Enumerate every indexable URL for sitemap
export interface SitemapEntry { path: string; priority?: string; changefreq?: string }

export function enumerateAllUrls(): SitemapEntry[] {
  const out: SitemapEntry[] = [];

  // Static
  out.push(
    { path: "/", priority: "1.0", changefreq: "weekly" },
    { path: "/services/transport-categories", priority: "0.7", changefreq: "monthly" },
    { path: "/about", priority: "0.7", changefreq: "monthly" },
    { path: "/contact", priority: "0.7", changefreq: "monthly" },
    { path: LOCAL_CITATIONS_PATH, priority: "0.6", changefreq: "monthly" },
    { path: OPEN_BODY_GUIDE_PATH, priority: "0.9", changefreq: "monthly" },
    { path: "/service-areas", priority: "0.6", changefreq: "monthly" },
    { path: "/privacy", priority: "0.3", changefreq: "yearly" },
    { path: "/terms", priority: "0.3", changefreq: "yearly" },
  );

  // Pillars + subs
  for (const p of PILLARS) {
    out.push({ path: p.path, priority: "0.9", changefreq: "weekly" });
    for (const s of p.sub) {
      out.push({ path: pillarSubUrl(p, s.slug), priority: "0.8", changefreq: "monthly" });
    }
    // City + city×sub
    const cities = citiesForPillar(p.id);
    for (const c of cities) {
      out.push({ path: pillarCityUrl(p, c.slug), priority: "0.75", changefreq: "monthly" });
      // City×sub combos — Coimbatore: all; towns: priority subs only (others are noindex)
      for (const s of p.sub.filter((x) => isIndexableCitySub(c, x.slug))) {
        out.push({ path: pillarCitySubUrl(p, c.slug, s.slug), priority: "0.65", changefreq: "monthly" });
      }
    }
  }

  // Transportation corridors
  for (const c of CORRIDORS) {
    out.push({ path: corridorUrl(c.slug), priority: "0.7", changefreq: "monthly" });
  }

  // Return load origins (Kerala/Karnataka towards Coimbatore)
  for (const o of RETURN_ORIGINS) {
    out.push({ path: returnOriginUrl(o.slug), priority: "0.6", changefreq: "monthly" });
  }

  out.push({ path: LANES_HUB_PATH, priority: "0.9", changefreq: "monthly" });
  // Coimbatore local coverage: areas and customer types
  out.push({ path: AREAS_HUB_PATH, priority: "0.85", changefreq: "monthly" });
  for (const a of AREAS) out.push({ path: areaUrl(a.slug), priority: "0.7", changefreq: "monthly" });
  for (const i of INTENTS) out.push({ path: INTENT_PATHS(i.slug), priority: "0.85", changefreq: "monthly" });
  for (const d of DESTINATIONS) {
    out.push({ path: laneUrl(d.slug), priority: "0.8", changefreq: "monthly" });
    for (const v of VEHICLES) out.push({ path: laneUrl(d.slug, v.slug), priority: "0.7", changefreq: "monthly" });
  }
  for (const i of INDUSTRIES) out.push({ path: industryUrl(i.slug), priority: "0.7", changefreq: "monthly" });
  // Retired finance/loan sections must never be advertised to crawlers again.
  return out.filter(entry => !isRetiredSection(entry.path));
}
