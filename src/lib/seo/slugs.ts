import { DESTINATIONS, INDUSTRIES, LANES_HUB_PATH, laneUrl, industryUrl } from "./lanes";
import { CITIES } from "./cities";
import { Pillar, PILLARS } from "./pillars";
import { LOCAL_CITATIONS_PATH } from "./local-citations";
import { AREAS_HUB_PATH } from "./coimbatore-coverage";
import { INTENTS, INTENT_PATHS } from "./intents";
import { isRetiredSection } from "./legacy-routes";
import { SERVICE_HOME, serviceUrl } from "./merged-pages";

export const SITE_URL = "https://sta-corporate.in";

export const pillarUrl = (p: Pillar) => p.path;
/** The page that covers a service, including services merged into another page. */
export const pillarSubUrl = (_p: Pillar, sub: string) => serviceUrl(sub);
export const pillarCityUrl = (p: Pillar, city: string) => `${p.path}/${city}`;

export const OPEN_BODY_GUIDE_PATH = "/open-body-lorry-coimbatore";

export const canonical = (path: string) => `${SITE_URL}${path}`;

// Enumerate every indexable URL for sitemap
export interface SitemapEntry { path: string; priority?: string; changefreq?: string }

export function enumerateAllUrls(): SitemapEntry[] {
  const out: SitemapEntry[] = [];

  // Static
  out.push(
    { path: "/", priority: "1.0", changefreq: "weekly" },
    { path: "/about", priority: "0.7", changefreq: "monthly" },
    { path: "/contact", priority: "0.7", changefreq: "monthly" },
    { path: LOCAL_CITATIONS_PATH, priority: "0.6", changefreq: "monthly" },
    { path: OPEN_BODY_GUIDE_PATH, priority: "0.9", changefreq: "monthly" },
    { path: "/service-areas", priority: "0.6", changefreq: "monthly" },
    { path: "/privacy", priority: "0.3", changefreq: "yearly" },
    { path: "/terms", priority: "0.3", changefreq: "yearly" },
  );

  // Pillar, its own service pages and district towns
  for (const p of PILLARS) {
    out.push({ path: p.path, priority: "0.9", changefreq: "weekly" });
    for (const s of p.sub.filter((x) => !SERVICE_HOME[x.slug])) {
      out.push({ path: pillarSubUrl(p, s.slug), priority: "0.8", changefreq: "monthly" });
    }
    for (const c of CITIES) out.push({ path: pillarCityUrl(p, c.slug), priority: "0.75", changefreq: "monthly" });
  }

  // Outbound routes, Coimbatore areas, hire/buyer pages and cargo guides
  out.push({ path: LANES_HUB_PATH, priority: "0.9", changefreq: "monthly" });
  for (const d of DESTINATIONS) out.push({ path: laneUrl(d.slug), priority: "0.8", changefreq: "monthly" });
  out.push({ path: AREAS_HUB_PATH, priority: "0.85", changefreq: "monthly" });
  for (const i of INTENTS) out.push({ path: INTENT_PATHS(i.slug), priority: "0.85", changefreq: "monthly" });
  for (const i of INDUSTRIES) out.push({ path: industryUrl(i.slug), priority: "0.7", changefreq: "monthly" });
  // Retired finance/loan sections must never be advertised to crawlers again.
  return out.filter(entry => !isRetiredSection(entry.path));
}
