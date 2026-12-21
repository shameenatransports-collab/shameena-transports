import { getCity, CORRIDOR_BY_SLUG } from "./cities";
import { DESTINATIONS, laneUrl } from "./lanes";
import { RETURN_ORIGIN_BY_SLUG, RETURN_HUB_PATH } from "./return-origins";
import { AREA_BY_SLUG, AREAS_HUB_PATH } from "./coimbatore-coverage";
import { PILLAR_BY_ID, getSub } from "./pillars";
import { MERGED_PAGES, SERVICE_HOME, serviceUrl } from "./merged-pages";

const clean = (pathname: string) => pathname.replace(/\/+$/, "") || "/";

/** Retired non-transport sections: shown as a noindex 404 so search engines drop them. */
export function isRetiredSection(pathname: string): boolean {
  const path = clean(pathname);
  return ["financial-services", "legal-services", "edu-consultancy", "real-estate", "startup-funding-guide", "msme-loan-guide", "overseas-real-estate", "dubai-real-estate"].some(p => path === `/${p}` || path.startsWith(`/${p}/`));
}

/** Near-duplicate templates now covered by one page. Unknown places stay undefined and show the noindex 404. */
function mergedDestination(path: string): string | undefined {
  if (MERGED_PAGES[path]) return MERGED_PAGES[path];
  const [root, section, item, detail, extra] = path.split("/").filter(Boolean);
  if (root !== "transportation" || !item || extra) return undefined;
  if (section === "services") return detail ? undefined : SERVICE_HOME[item];
  if (section === "from-coimbatore") return ["lorry", "truck", "trailer"].includes(detail) && DESTINATIONS.some(d => d.slug === item) ? laneUrl(item) : undefined;
  if (section === "coimbatore" && item === "areas") return detail && AREA_BY_SLUG[detail] ? AREAS_HUB_PATH : undefined;
  if (detail) return undefined;
  if (section === "return-load") return RETURN_ORIGIN_BY_SLUG[item] ? RETURN_HUB_PATH : undefined;
  if (section === "routes") return CORRIDOR_BY_SLUG[item] ? `/transportation/${CORRIDOR_BY_SLUG[item].to}` : undefined;
  const city = getCity(section);
  if (!city || !(getSub(PILLAR_BY_ID.transportation, item) || SERVICE_HOME[item])) return undefined;
  if (item === "return-load") return RETURN_HUB_PATH;
  return city.hub ? serviceUrl(item) : `/transportation/${city.slug}`;
}

/** Old page names resolve to current transport pages without duplicate listings. */
export function legacyDestination(pathname: string): string | undefined {
  const path = clean(pathname);
  const replacements: Record<string, string> = {
    "/coimbatore": "/transportation/coimbatore",
    "/services": "/transportation",
    "/fleet": "/open-body-lorry-coimbatore",
    "/return-loads": "/transportation/services/return-load",
    "/tiruppur": "/service-areas",
  };
  if (replacements[path]) return replacements[path];
  if (["chennai", "madurai", "erode", "salem", "trichy", "tirunelveli"].some(c => path === `/${c}`)) return "/service-areas";
  return mergedDestination(path);
}
