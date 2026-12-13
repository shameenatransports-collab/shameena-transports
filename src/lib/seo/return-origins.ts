import { DESTINATIONS } from "./lanes";
/** Kerala and Karnataka towns from which return-load vehicles may come towards Coimbatore. Inbound only; availability-based. */
export interface ReturnOrigin {
  slug: string;
  name: string;
  region: string;
  state: string;
  note: string; // typical outbound cargo from the origin, hedged
}

export const RETURN_ORIGINS: ReturnOrigin[] = [
  ...DESTINATIONS.map(d => ({ slug: d.slug, name: d.name, region: `${d.name}, ${d.state}`, state: d.state, note: d.context })),
];

export const RETURN_ORIGIN_BY_SLUG: Record<string, ReturnOrigin> = Object.fromEntries(RETURN_ORIGINS.map((o) => [o.slug, o]));
export const returnOriginUrl = (slug: string) => `/transportation/return-load/${slug}`;
export const RETURN_HUB_PATH = "/transportation/services/return-load";
