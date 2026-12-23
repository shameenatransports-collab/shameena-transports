import { INTENT_SLUGS } from "./lib/seo/intent-slugs";

// Which page file each address needs. The router (App.tsx) and the build step that tells the browser
// to fetch a page's file straight away (scripts/route-preload-plugin.ts) both read this one list.
// Patterns are matched in order against the path without a trailing slash; the first match wins.
export const ROUTE_MODULES: { pattern: string; module: string }[] = [
  { pattern: "^/$", module: "src/pages/Index.tsx" },
  { pattern: "^/about$", module: "src/pages/About.tsx" },
  { pattern: "^/transportation$", module: "src/pages/Transportation.tsx" },
  { pattern: "^/transportation/services/[^/]+$", module: "src/pages/seo/PillarSubPage.tsx" },
  { pattern: "^/transportation/(from-coimbatore(/[^/]+)?|industries/[^/]+)$", module: "src/pages/seo/LanePages.tsx" },
  { pattern: "^/transportation/coimbatore/areas$", module: "src/pages/seo/CoimbatoreCoverage.tsx" },
  { pattern: `^/(${INTENT_SLUGS.join("|")})$`, module: "src/pages/seo/IntentPages.tsx" },
  { pattern: "^/transportation/[^/]+$", module: "src/pages/seo/PillarCityPage.tsx" },
  { pattern: "^/open-body-lorry-coimbatore$", module: "src/pages/OpenBodyLorry.tsx" },
  { pattern: "^/service-areas$", module: "src/pages/ServiceAreas.tsx" },
  { pattern: "^/contact$", module: "src/pages/Contact.tsx" },
  { pattern: "^/local-citations$", module: "src/pages/LocalCitations.tsx" },
  { pattern: "^/privacy$", module: "src/pages/Privacy.tsx" },
  { pattern: "^/data-request$", module: "src/pages/DataRequest.tsx" },
  { pattern: "^/terms$", module: "src/pages/Terms.tsx" },
  { pattern: ".", module: "src/pages/LegacyRoute.tsx" },
];
