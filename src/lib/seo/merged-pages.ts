/**
 * One page per distinct search. Addresses that repeated another page's content now
 * redirect to the page that covers them (resolved in legacy-routes.ts, never advertised).
 */

/** Services covered in full by another page. */
export const SERVICE_HOME: Record<string, string> = {
  "open-body-lorry": "/open-body-lorry-coimbatore",
  "trucks-on-hire": "/truck-on-hire-coimbatore",
  "full-load": "/full-truck-load-coimbatore",
  "door-to-door": "/full-truck-load-coimbatore",
  "construction-material": "/construction-material-lorry-coimbatore",
  "textile-cargo": "/transportation/industries/textiles-yarn",
  "pump-motor-transport": "/transportation/industries/engineering-pumps",
  "foundry-casting-transport": "/transportation/industries/foundry-castings",
  "intercity-freight": "/transportation/services/freight-transport",
};

export const serviceUrl = (slug: string) => SERVICE_HOME[slug] ?? `/transportation/services/${slug}`;

/** Single pages merged into a stronger page for the same search. */
export const MERGED_PAGES: Record<string, string> = {
  "/lorry-on-rent-coimbatore": "/lorry-on-hire-coimbatore",
  "/lorry-booking-coimbatore": "/lorry-on-hire-coimbatore",
  "/truck-rental-coimbatore": "/truck-on-hire-coimbatore",
  "/transport-company-coimbatore": "/transporters-in-coimbatore",
  "/transportation/industries/construction-steel": "/construction-material-lorry-coimbatore",
  "/transportation/industries/equipment-shifting": "/machinery-transport-coimbatore",
  "/transportation/industries/packed-goods": "/transportation/services/bagged-goods-transport",
  "/services/transport-categories": "/transportation",
};
