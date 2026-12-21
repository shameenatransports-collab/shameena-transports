// Coimbatore localities. Neutral by design: no claims about what industries sit where.
// The areas hub lists these; every entry is about enquiries originating in Coimbatore, handled from the Podanur office.
// No prices, no insurance, no delivery-time guarantees. Vehicles: lorry, truck, trailer only.

export const AREAS_HUB_PATH = "/transportation/coimbatore/areas";

export interface Area {
  slug: string;
  name: string;
  share: string; // what to share for pickups here
}

export const AREAS: Area[] = [
  { slug: "podanur", name: "Podanur", share: "Exact loading point, road width for lorry access and preferred loading time." },
  { slug: "kurichi", name: "Kurichi (SIDCO Industrial Estate)", share: "Unit address, gate and dock access, loading equipment and the cargo dimensions." },
  { slug: "ganapathy", name: "Ganapathy", share: "Pickup address, entry timings and whether the vehicle can reach the door." },
  { slug: "singanallur", name: "Singanallur", share: "Unit address, loading help available and the cargo type and weight." },
  { slug: "peelamedu", name: "Peelamedu", share: "Pickup address, access restrictions and preferred time of day." },
  { slug: "saravanampatti", name: "Saravanampatti", share: "Pickup and delivery pins, floor and lift access for loading, and dates." },
  { slug: "thudiyalur", name: "Thudiyalur", share: "Crate or pallet details, weight, and whether a forklift or crane is available." },
  { slug: "kalapatti", name: "Kalapatti", share: "Pickup address, cargo dimensions and unloading arrangements." },
  { slug: "vilankurichi", name: "Vilankurichi", share: "Exact address, road access and cargo details." },
  { slug: "neelambur", name: "Neelambur", share: "Godown address, dock height, loading help and the cargo list." },
  { slug: "irugur", name: "Irugur", share: "Unit address, bale or carton count, and weight." },
  { slug: "ukkadam", name: "Ukkadam", share: "Shop or godown address, narrow-lane access and the best loading window." },
  { slug: "town-hall-oppanakara-street", name: "Town Hall and Oppanakara Street", share: "Shop address, nearest vehicle halt point and loading help." },
  { slug: "rs-puram", name: "RS Puram", share: "Address, access for a lorry, and whether loaders are needed." },
  { slug: "vadavalli", name: "Vadavalli", share: "Pickup and delivery addresses, floors, lift access and list of items." },
  { slug: "kovaipudur", name: "Kovaipudur", share: "Both addresses, road width for the vehicle and the list of items." },
  { slug: "kuniyamuthur", name: "Kuniyamuthur", share: "Pickup address, cargo type and loading arrangements." },
  { slug: "eachanari", name: "Eachanari", share: "Address, cargo dimensions and whether the load is going towards Pollachi, Kerala or elsewhere." },
  { slug: "malumichampatti", name: "Malumichampatti", share: "Pickup address, cargo and loading help needed." },
];
export const AREA_BY_SLUG = Object.fromEntries(AREAS.map((a) => [a.slug, a]));
