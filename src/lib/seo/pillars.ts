// Service catalogue for the transportation pillar (the only business line).
// Each sub-item becomes a programmatic page template seeded by city + intent.

export type PillarId = "transportation";

export interface SubService {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  keywords: string[]; // seed keywords (mapped from corpus)
  benefits: string[];
  /** Search description, when the visible description is too long for a result snippet. */
  metaDescription?: string;
  /** Answer-first summary shown at the top of the page (also used for AI answers). */
  answer?: string;
  /** What the customer should tell us to get a quote. */
  tell?: string[];
  /** Honest limits of the open-body lorry for this cargo. */
  caution?: string;
  /** Brief page-specific FAQs. */
  faqs?: { q: string; a: string }[];
}

export interface Pillar {
  id: PillarId;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  path: string;
  subPath: string; // e.g. "services" | "products" | "practice" | "programs" | "categories"
  subLabel: string; // human label for sub category
  sub: SubService[];
  cityIntro: (cityName: string) => string;
}

export const PILLARS: Pillar[] = [
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "transportation",
    name: "Transportation",
    shortName: "Transport",
    tagline: "Full-load freight movement across Coimbatore district",
    description:
      "Dedicated lorry transport and factory shifting operating since 1982.",
    path: "/transportation",
    subPath: "services",
    subLabel: "Service",
    cityIntro: (c) =>
      `Reliable full-load lorry transport in and out of ${c}. Dedicated trucks, transparent pricing, and direct dispatch — serving manufacturers, traders and project sites across the region.`,
    sub: [
      {
        slug: "open-body-lorry", name: "Open-Body Lorry Hire & Transport", shortName: "Open-Body Lorry",
        description: "Open-body lorry hire and goods transport in Coimbatore district for building material, steel, pipes, packed goods, textile bales and crated cargo.",
        answer: "An open-body lorry is a goods truck with a flat platform and high side walls but no fixed roof. STA Corporate Solutions provides open-body lorry transport and hire in Coimbatore district for building material, steel, pipes, packed goods, textile bales and crated cargo.",
        keywords: ["open body lorry", "open truck on hire", "open body truck booking", "goods lorry", "lorry booking", "open lorry transport"],
        benefits: ["Side and rear loading", "Tarpaulin cover for weather-sensitive cargo", "Suited to long and bulky items", "Vehicle and load confirmed per booking"],
        tell: ["Pickup and delivery addresses", "Cargo type, weight and packing", "Longest item length, if any", "Loading and unloading help needed", "Preferred date and time"],
        caution: "Not suited to containers, loose sand or gravel, liquids, temperature-controlled goods or oversize machinery. Loose sand, gravel and soil go by tipper lorry instead.",
        faqs: [
          { q: "How do I book an open-body lorry in Coimbatore?", a: "Call or WhatsApp +91 94430 33055 with pickup, destination, cargo and date. Vehicle, load and freight are confirmed per booking." },
          { q: "Do you quote a fixed price?", a: "No fixed rate card. Freight depends on distance, cargo weight, loading and unloading time, and waiting. You get a quote after sharing the details." },
        ],
      },
      {
        slug: "return-load", name: "Return Load to Coimbatore — Availability Only", shortName: "Return Load",
        description: "Goods transport into Coimbatore from Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala and Karnataka on vehicles returning to Coimbatore, strictly subject to route availability.",
        answer: "A return load is cargo carried on a vehicle returning towards Coimbatore. STA arranges return loads into Coimbatore from Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala and Karnataka strictly subject to route availability: share pickup town, cargo, weight and date on +91 94430 33055 and we confirm if a vehicle is coming your way.",
        metaDescription: "Goods into Coimbatore on returning vehicles from Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala and Karnataka, when available. Call +91 94430 33055.",
        keywords: ["return load to coimbatore", "return load coimbatore", "back load coimbatore", "return lorry to coimbatore", "kerala to coimbatore goods transport", "karnataka to coimbatore goods transport", "return truck load coimbatore"],
        benefits: ["Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala and Karnataka towards Coimbatore", "Lorry, truck or trailer, as the returning vehicle allows", "Confirmed per enquiry", "Told plainly when no vehicle is available"],
        tell: ["Pickup town and state", "Delivery address in Coimbatore", "Cargo type, weight and dimensions", "Preferred date and flexibility"],
        caution: "A return load depends on a vehicle returning to Coimbatore on that day, so it is never guaranteed. It covers goods coming into Coimbatore from Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala or Karnataka. STA does not offer cargo insurance.",
        faqs: [
          { q: "What is a return load to Coimbatore?", a: "Cargo carried on a vehicle that is returning to Coimbatore. It is booked on availability and confirmed per enquiry." },
          { q: "Which towns can a return load come from?", a: "Chennai, Madurai, Hosur, Salem and Tiruppur in Tamil Nadu, and Kerala and Karnataka cities such as Palakkad, Thrissur, Kochi, Kozhikode, Bangalore, Mysuru and Mangaluru, towards Coimbatore only and strictly subject to route availability." },
          { q: "How quickly will I know if a return vehicle is available?", a: "Send pickup town, cargo, weight and date on WhatsApp or call +91 94430 33055 (Mon–Sat, 9 AM–7 PM). We check vehicles heading back to Coimbatore and reply with a clear yes or no." },
          { q: "Is a return load cheaper than a normal booking?", a: "It can work out economical because the vehicle is already travelling to Coimbatore, but freight is quoted per enquiry and depends on distance, weight and loading." },
          { q: "What if no return vehicle is available on my date?", a: "We tell you plainly. If your date is flexible we can check the next days, or you can book a regular dedicated trip instead." },
          { q: "What goods are suitable for a return load?", a: "Goods that travel well on an open-body lorry under tarpaulin, such as textile bales, steel, machinery parts, construction material and bagged goods. Cargo is confirmed per booking." },
          { q: "Is cargo insurance included?", a: "No. STA does not offer cargo insurance or accident cover, so arrange your own cover if your goods need it." },
        ],
      },
      {
        slug: "lorry-transport", name: "Lorry Transport in Coimbatore", shortName: "Lorry Transport",
        description: "Goods lorry transport in Coimbatore district for factories, shops, warehouses, builders and individuals, with experienced drivers and loaders.",
        answer: "STA Corporate Solutions provides lorry transport in Coimbatore district, from single full-load trips to daily or monthly hire. Share pickup, destination, cargo and date on +91 94430 33055 and we confirm the vehicle and freight.",
        metaDescription: "Goods lorry transport in Coimbatore district for factories, shops, warehouses and builders, from single trips to monthly hire. Call +91 94430 33055.",
        keywords: ["lorry transport in coimbatore", "lorry transport coimbatore", "goods lorry coimbatore", "lorry booking coimbatore", "lorry service coimbatore", "lorry for hire coimbatore", "transport service coimbatore"],
        benefits: ["Full load trips", "Factory, warehouse and shop deliveries", "Experienced drivers and loaders", "Coordinated from our Podanur office"],
        tell: ["Pickup and delivery addresses", "Cargo type and weight", "Loading and unloading help needed", "Preferred date and time"],
        faqs: [{ q: "How do I book a lorry in Coimbatore?", a: "Call or WhatsApp +91 94430 33055 with pickup, destination, cargo and date. Vehicle and freight are confirmed per booking." }],
      },
      {
        slug: "truck-transport", name: "Truck Transport in Coimbatore", shortName: "Truck Transport",
        description: "Truck transport and truck hire in Coimbatore district: 12-wheeler, 14-wheeler and open trucks with a 40 ft platform, on a daily, monthly or contract basis.",
        answer: "STA Corporate Solutions offers truck transport in Coimbatore district, including 12-wheeler and 14-wheeler trucks and open trucks with a 40 ft platform, on daily, monthly or contract hire. Own lorries and trailers are supported by partnered vehicles.",
        metaDescription: "Truck transport in Coimbatore: 12-wheeler, 14-wheeler and 40 ft open trucks for full loads, by trip, day, month or contract. WhatsApp +91 94430 33055.",
        keywords: ["truck transport in coimbatore", "truck transport coimbatore", "truck on hire coimbatore", "truck booking coimbatore", "12 wheeler truck coimbatore", "14 wheeler truck coimbatore", "40 feet open truck coimbatore", "truck hire coimbatore"],
        benefits: ["12-wheeler and 14-wheeler trucks", "Open trucks with 40 ft platform", "Daily, monthly or contract hire", "Own and partnered vehicles"],
        tell: ["Cargo type, weight and length", "Pickup and delivery addresses", "Hire period: single trip, daily, monthly or contract", "Loading equipment at either end"],
        faqs: [
          { q: "Which trucks can I hire in Coimbatore?", a: "12-wheeler and 14-wheeler trucks and open trucks with a 40 ft platform, confirmed per booking. Share your cargo and date to confirm." },
          { q: "Can I book a truck from Coimbatore to Chennai, Bangalore or Kochi?", a: "Yes, full-load trucks run to Chennai, Madurai, Hosur, Salem and Tiruppur and on Kerala and Karnataka corridors, confirmed per booking." },
          { q: "Do you serve SIDCO Kurichi and Malumichampatti units?", a: "Yes. Pickups are arranged across Coimbatore industrial areas, coordinated from Podanur." },
          { q: "What is the truck transport contact number in Coimbatore?", a: "Call or WhatsApp +91 94430 33055, or sales on +91 90477 21209. Email stacbe@gmail.com. Office hours are Monday to Saturday, 9 AM to 7 PM." },
        ],
      },
      {
        slug: "trailer-transport", name: "Trailer Transport in Coimbatore", shortName: "Trailer Transport",
        description: "Trailer transport in Coimbatore district for company equipment shifting, machinery and construction material.",
        answer: "STA Corporate Solutions runs trailer transport in Coimbatore district for company equipment shifting and construction material. Share the equipment or material, dimensions, weight and route on +91 94430 33055 and we confirm whether a trailer suits the load.",
        keywords: ["trailer transport in coimbatore", "trailer transport coimbatore", "trailer lorry coimbatore", "trailer on hire coimbatore", "equipment transport coimbatore", "machinery transport coimbatore", "construction equipment transport coimbatore"],
        benefits: ["Company equipment shifting", "Construction material transport", "Machinery and bulk loads", "Suitability confirmed per booking"],
        tell: ["Equipment or material, with dimensions and weight", "Pickup and delivery addresses", "Loading and unloading equipment at either end", "Preferred date"],
        caution: "Trailer suitability, permitted load and route access are confirmed for each booking. STA does not offer cargo insurance.",
        faqs: [
          { q: "What does a trailer carry?", a: "Company equipment shifting and construction material are the common loads. Tell us the dimensions and weight and we confirm if a trailer suits it." },
          { q: "Can you move factory machinery out of Coimbatore?", a: "Yes, for loads a trailer can legally carry. Share the machine dimensions, weight and loading crane availability." },
          { q: "Do you run trailers to Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala and Karnataka?", a: "Yes, on corridors such as Palakkad, Kochi and Bangalore, confirmed per booking." },
          { q: "What is the trailer transport contact number in Coimbatore?", a: "Call or WhatsApp +91 94430 33055, or sales on +91 90477 21209. Email stacbe@gmail.com. Office hours are Monday to Saturday, 9 AM to 7 PM." },
        ],
      },
      {
        slug: "freight-transport", name: "Freight Transport in Coimbatore", shortName: "Freight Transport",
        description: "Full-load freight transport from Coimbatore by lorry, truck and trailer, within Coimbatore district and to Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala and Karnataka, coordinated from our Podanur office.",
        answer: "STA Corporate Solutions moves full-load freight from Coimbatore by lorry, truck and trailer, within the district and on routes from Coimbatore to Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala and Karnataka. Freight is quoted per trip after you share pickup, destination, cargo, weight and date on +91 94430 33055.",
        metaDescription: "Full-load freight from Coimbatore to Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala and Karnataka. Per-trip quote on +91 94430 33055.",
        keywords: ["freight transport coimbatore", "freight services in coimbatore", "goods freight coimbatore", "coimbatore to kerala freight", "coimbatore to bangalore freight", "full load freight coimbatore", "road freight logistics coimbatore"],
        benefits: ["Full-load, one dedicated vehicle per trip", "Lorry, truck or trailer to suit the cargo", "Coimbatore district plus Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala and Karnataka routes", "Per-trip quote, no fixed rate card"],
        tell: ["Pickup and delivery addresses", "Cargo type, weight and dimensions", "Loading and unloading help needed", "Preferred date"],
        caution: "Full-load trips only. Freight is confirmed per booking and STA does not offer cargo insurance.",
        faqs: [
          { q: "How are freight charges calculated from Coimbatore?", a: "By distance, vehicle type, cargo weight, loading and unloading time, tolls and waiting. Share the details on WhatsApp for a per-trip quote." },
          { q: "Do you carry freight from Coimbatore to other cities?", a: "Yes. Routes include Chennai, Madurai, Hosur, Salem, Tiruppur, Palakkad, Thrissur, Kochi, Kozhikode, Bangalore, Mysuru and Mangaluru, confirmed per booking." },
          { q: "Can I bring goods back to Coimbatore?", a: "Inbound return loads from Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala and Karnataka are possible strictly subject to route availability." },
          { q: "Which Coimbatore areas do you pick up from?", a: "Industrial areas across the district, including SIDCO Kurichi, Ganapathy, Peelamedu, Podanur, Malumichampatti, Kinathukadavu, Pollachi and Mettupalayam." },
        ],
      },
      {
        slug: "logistics", name: "Logistics & Transport Coordination in Coimbatore", shortName: "Logistics",
        description: "Road logistics for Coimbatore manufacturers and traders: vehicle planning, loading coordination and dispatch of full-load lorries, trucks and trailers.",
        answer: "STA Corporate Solutions handles road logistics for Coimbatore businesses: choosing the right lorry, truck or trailer, coordinating loading times and dispatching full-load trips within the district and to Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala and Karnataka. Contract and monthly arrangements are available for regular dispatches.",
        metaDescription: "Road logistics for Coimbatore manufacturers and traders: vehicle planning, loading coordination and full-load dispatch. Call +91 94430 33055.",
        keywords: ["logistics company in coimbatore", "logistics coimbatore", "transport and logistics coimbatore", "road logistics coimbatore", "logistics services coimbatore", "industrial logistics coimbatore"],
        benefits: ["Vehicle planned to the cargo", "Loading and dispatch coordinated by phone", "Daily, monthly or contract arrangements", "Own fleet of 6 lorries and 2 trailers plus partnered vehicles"],
        tell: ["What you dispatch and how often", "Typical weights and dimensions", "Pickup and delivery points", "Preferred hire basis: per trip, monthly or contract"],
        caution: "STA provides road transport only: no warehousing, part load or cargo insurance.",
        faqs: [
          { q: "Do you offer monthly logistics contracts in Coimbatore?", a: "Yes, for regular full-load dispatches. Share your volume and routes and we confirm vehicles and terms." },
          { q: "Do you provide warehousing?", a: "No. STA provides road transport and dispatch coordination only." },
          { q: "Where is your office?", a: "No 10/135-G, Gurusamy Pillai St Extn, Podanur, Coimbatore 641023. Enquiries are handled on WhatsApp +91 94430 33055." },
        ],
      },
      {
        slug: "cement-transport", name: "Cement & Bagged Building Material Transport", shortName: "Cement Transport",
        description: "Cement bags and bagged building material by open-body lorry for dealers, contractors and builders in Coimbatore district.",
        answer: "Cement bags travel well on an open-body lorry when loaded flat and covered with tarpaulin against rain. STA arranges cement and bagged building material transport in Coimbatore district for dealers, contractors and builders.",
        keywords: ["cement transport", "cement lorry", "cement bag transport", "building material lorry"],
        benefits: ["Flat, stable loading of bags", "Tarpaulin cover against rain", "Delivery to site or godown", "Loading and unloading help on request"],
        tell: ["Number of bags and total weight", "Loading point (dealer, godown or plant)", "Site access for a lorry", "Who will unload", "Delivery date"],
        caution: "Cement bags go by open-body lorry. Loose sand and gravel go by tipper lorry, arranged separately.",
        faqs: [{ q: "Is cement protected from rain on the lorry?", a: "Bags are sheeted with tarpaulin. Tell us if the trip is in wet weather so extra cover is arranged." }],
      },
      {
        slug: "steel-transport", name: "Steel, TMT Bar & Rod Transport", shortName: "Steel Transport",
        description: "TMT bars, rods, angles, channels and structural steel by open-body lorry in Coimbatore district.",
        answer: "Long steel such as TMT bars, rods, angles and channels fits on an open platform. Tell STA the longest length and total weight so we can confirm the lorry body and load are suitable for your steel transport in Coimbatore district.",
        keywords: ["steel transport", "TMT bar transport", "rod transport lorry", "steel lorry"],
        benefits: ["Open platform for long items", "Secure tie-down", "Plant-to-site delivery", "Weight and length confirmed per booking"],
        tell: ["Item type and bundle count", "Longest length", "Total weight", "Loading equipment (crane, forklift)", "Delivery site access"],
        caution: "Very long or heavy structural sections are checked against the vehicle and permitted overhang before we confirm.",
        faqs: [{ q: "How long can steel bars be on your lorry?", a: "It depends on the vehicle allotted. Share the longest length at booking and we confirm whether it fits safely." }],
      },
      {
        slug: "pipe-transport", name: "Pipe Transport (PVC, GI & Ductile)", shortName: "Pipe Transport",
        description: "PVC, GI, HDPE and ductile iron pipes by open-body lorry for contractors and suppliers in Coimbatore district.",
        answer: "Pipes are stacked, chocked and tied down on an open-body lorry. STA transports PVC, GI, HDPE and ductile pipes for contractors and suppliers in Coimbatore district; share diameter, length and count so we can confirm the load.",
        keywords: ["pipe transport", "pvc pipe lorry", "gi pipe transport", "pipe lorry coimbatore"],
        benefits: ["Stacked and chocked loading", "Suited to long lengths", "Supplier-to-site delivery", "Careful handling of coated pipes"],
        tell: ["Pipe material and diameter", "Length and count", "Total weight", "Loading and unloading arrangement", "Site access"],
        caution: "Heavy large-diameter pipes need lifting equipment at both ends.",
        faqs: [{ q: "Do you supply the crane for unloading pipes?", a: "Loaders and packers can help with handling. Heavy pipes need lifting equipment, which we discuss at booking." }],
      },
      {
        slug: "bagged-goods-transport", name: "Bagged & Packed Goods Transport", shortName: "Bagged Goods Transport",
        description: "Rice, fertiliser, cattle feed, sacks and packed cartons by open-body lorry for traders and distributors in Coimbatore district.",
        answer: "Bagged and packed goods such as rice, fertiliser, cattle feed and cartons suit an open-body lorry with tarpaulin cover. STA moves them for traders, dealers and distributors in Coimbatore district.",
        keywords: ["bagged goods transport", "rice bag lorry", "fertiliser transport", "packed goods lorry"],
        benefits: ["Easy loading and unloading", "Tarpaulin cover", "Trader and distributor friendly", "Loaders available on request"],
        tell: ["Bag or carton count", "Total weight", "Loading godown address", "Delivery points", "Preferred date"],
        caution: "Goods that must stay dry or cool need a covered or temperature-controlled vehicle, which we do not run.",
        faqs: [{ q: "Can you carry food grains?", a: "Bagged grains and feed can be carried sheeted on an open-body lorry. Goods needing a closed, clean or cool vehicle are not suitable." }],
      },
      {
        slug: "pump-motor-transport", name: "Pump, Motor & Engineering Goods Transport", shortName: "Pump & Motor Transport",
        description: "Crated pumps, motors, castings and engineering goods by open-body lorry from Coimbatore industrial units.",
        answer: "Crated pumps, motors and engineering goods that fit within the body height can travel on an open-body lorry. STA moves them from Coimbatore industrial units; share crate size and weight so we can confirm the load.",
        keywords: ["pump transport", "motor transport", "engineering goods lorry", "machinery transport coimbatore"],
        benefits: ["Crated and palletised loads", "Unit-to-customer delivery", "Loading aid coordination", "Tie-down and cover"],
        tell: ["Crate or pallet size and count", "Weight per piece", "Loading equipment (forklift, crane)", "Delivery address", "Date"],
        caution: "Over-height or oversize machinery is not suited to an open-body lorry.",
        faqs: [{ q: "What size of crate can you carry?", a: "It depends on the vehicle allotted. Share crate dimensions and weight at booking and we confirm if it fits within the body height." }],
      },
      {
        slug: "foundry-casting-transport", name: "Foundry Casting & Metal Parts Transport", shortName: "Casting Transport",
        description: "Foundry castings and machined metal parts in bins, crates or pallets by open-body lorry in Coimbatore district.",
        answer: "Castings and metal parts are dense, so weight per load matters more than volume. STA moves them in bins, crates or pallets by open-body lorry in Coimbatore district; share weight per pallet and loading equipment to confirm the load.",
        keywords: ["casting transport", "foundry lorry", "metal parts transport", "casting lorry coimbatore"],
        benefits: ["Bins, crates and pallets", "Foundry-to-customer delivery", "Weight-based load planning", "Forklift and crane coordination"],
        tell: ["Weight per pallet or bin", "Number of pallets", "Loading equipment at both ends", "Delivery address", "Date"],
        caution: "Very heavy single castings need lifting equipment and a vehicle check before we confirm.",
        faqs: [{ q: "Is weight limited?", a: "Every vehicle has a permitted load. We check your total weight against it before confirming the booking." }],
      },
      {
        slug: "full-load", name: "Full Load Lorry Transport", shortName: "Full Load",
        description: "A dedicated truck exclusively for your cargo. Vehicle suitability and permitted load confirmed per booking for factory-to-factory movements, and time-sensitive shipments.",
        keywords: ["full load lorry", "dedicated truck", "lorry booking", "goods transport", "freight service"],
        benefits: ["Dedicated vehicle, no intermediate stops", "Open-body lorry, sheeted where needed", "Transit planning per booking", "Door-to-door pickup & delivery"],
      },
      {
        slug: "textile-cargo", name: "Textile & Yarn Cargo Transport", shortName: "Textile Cargo",
        description: "Specialist movement of textile bales, garment cartons and yarn cones along the Coimbatore textile and engineering belt.",
        keywords: ["textile transport", "yarn transport", "garment cargo", "textile transport coimbatore"],
        benefits: ["Careful tarpaulin loading", "Bale & carton expertise", "Knit & woven fabric cargo", "Coimbatore industrial belt specialists"],
      },
      {
        slug: "construction-material", name: "Construction Material Transport", shortName: "Construction",
        description: "Cement bags, steel, TMT rods, pipes, plywood and bricks by open-body lorry for builders, dealers and contractors in Coimbatore district.",
        keywords: ["construction material transport", "building material lorry", "cement transport", "steel transport"],
        benefits: ["Open-body lorry", "Site-direct delivery", "Builder & contractor friendly", "Bagged and bundled material handling"],
      },
      {
        slug: "factory-shifting", name: "Factory & Warehouse Shifting", shortName: "Factory Shifting",
        description: "Transport for factory, plant and warehouse shifting by lorry, truck or trailer. Dismantling, assembly and re-installation of machinery are not included.",
        metaDescription: "Factory and warehouse shifting transport in Coimbatore by lorry, truck or trailer. Machinery dismantling and re-installation not included. +91 94430 33055.",
        answer: "STA Corporate Solutions transports machinery, equipment and stock when a factory or warehouse shifts, by lorry, truck or trailer. STA does not dismantle, assemble or re-install machinery: your own team or technician does that before loading and after delivery. Call or WhatsApp +91 94430 33055 with the item list, sizes and weights.",
        keywords: ["factory shifting", "warehouse shifting", "industrial relocation", "plant shifting"],
        benefits: ["Lorry, truck or trailer matched to each item", "Several vehicles or trips planned together", "Loaders available on request", "Transport only: no dismantling or re-installation"],
        tell: ["Item list with sizes and weight per piece", "Pickup and delivery addresses, with gate access", "Crane or forklift available at both ends", "Date the machinery will be disconnected and ready to load"],
        caution: "Machinery must be disconnected, dismantled where needed and ready to load before the vehicle arrives. STA does not dismantle, assemble or re-install machinery.",
        faqs: [
          { q: "Do you dismantle or re-install machinery when shifting a factory?", a: "No. STA provides the transport only. Arrange your own technician to disconnect and dismantle machinery before loading, and to assemble and install it after delivery." },
          { q: "Which vehicle is used for factory shifting?", a: "A lorry, truck or trailer, depending on the size and weight of each item. Larger shifts may need several vehicles or trips, confirmed per booking." },
          { q: "Do you provide a crane or forklift?", a: "Lifting equipment is not automatically included. Tell us what is available at both ends so loading and unloading can be planned before booking." },
        ],
      },
      {
        slug: "trucks-on-hire", name: "Trucks on Hire", shortName: "Trucks on Hire",
        description: "Trucks on hire for local and long-distance transport needs in Coimbatore district — 12-wheeler and 14-wheeler trucks and open trucks with a 40 ft platform, on a daily, monthly or contract basis.",
        keywords: ["trucks on hire", "truck hire coimbatore", "lorry on rent", "12 wheeler on hire", "14 wheeler on hire", "40 feet open truck"],
        answer: "STA Corporate Solutions offers trucks on hire in Coimbatore district: 12-wheeler and 14-wheeler trucks and open trucks with a 40 ft platform, on a daily, monthly or contract basis.",
        benefits: ["12-wheeler / 14-wheeler trucks", "Open trucks (40 ft platform)", "Daily, monthly or contract basis", "Experienced drivers"],
      },
      {
        slug: "loaders-packers", name: "Loaders & Packers Services", shortName: "Loaders & Packers",
        description: "Professional loaders and helpers for safe and efficient handling — house shifting, office relocation, and loading and unloading services.",
        metaDescription: "Loaders and packers in Coimbatore for house shifting, office relocation, loading and unloading. Share addresses and items on +91 94430 33055.",
        keywords: ["loaders and packers", "packers and movers coimbatore", "loading unloading service", "office relocation", "house shifting"],
        benefits: ["House shifting", "Office relocation", "Loading & unloading", "Skilled, careful loaders"],
      },
    ],
  },
];

export const PILLAR_BY_ID = Object.fromEntries(PILLARS.map((p) => [p.id, p])) as Record<PillarId, Pillar>;

export function getPillar(id?: string) {
  return id && id in PILLAR_BY_ID ? PILLAR_BY_ID[id as PillarId] : undefined;
}

export function getSub(pillar: Pillar, slug: string) {
  return pillar.sub.find((s) => s.slug === slug);
}
