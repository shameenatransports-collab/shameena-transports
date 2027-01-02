// Search-intent pages: written around the phrases buyers actually type
// (hire, rent, booking, transporter, contractor, factory, builder, trader), all for Coimbatore.
// Vehicles are limited to what STA runs: lorry (open-body), truck (12/14-wheeler, 40 ft open), trailer.
// No prices, no insurance, no delivery-time guarantees, no container loads on trailers.

export type Buyer = "all" | "companies" | "builders" | "traders" | "individuals";
export type VehicleKey = "lorry" | "truck" | "trailer";

export interface Intent {
  slug: string; // URL is /{slug}
  h1: string;
  primary: string; // main search phrase
  variants: string[];
  buyer: Buyer;
  answer: string;
  vehicles: VehicleKey[];
  guideTitle: string;
  guide: string[];
  tell: string[];
  faqs: { q: string; a: string }[];
  related: string[]; // intent slugs
}

export const INTENT_PATHS = (slug: string) => `/${slug}`;
export const BUYER_LABEL: Record<Buyer, string> = {
  all: "Hire, rent and booking",
  companies: "Companies, factories and industries",
  builders: "Builders and contractors",
  traders: "Traders, dealers and shops",
  individuals: "Individuals and households",
};

export const INTENTS: Intent[] = [
  // ---------- Hire, rent and booking ----------
  { slug: "lorry-on-hire-coimbatore", h1: "Lorry on Hire and Rent in Coimbatore", primary: "lorry on hire in coimbatore", variants: ["lorry for hire coimbatore", "hire lorry in coimbatore", "goods lorry on hire coimbatore", "lorry hire near me coimbatore", "lorry service coimbatore", "lorry on rent in coimbatore", "lorry rental coimbatore", "lorry booking in coimbatore", "lorry booking number coimbatore", "lorry for rent in coimbatore", "lorry booking office coimbatore", "lorry booking office coimbatore phone number"], buyer: "all",
    answer: "STA Corporate Solutions has lorries on hire and for rent in Coimbatore, booked through its Podanur lorry booking office, for a single trip, daily use, monthly use or a contract, with experienced drivers and loaders. Call or WhatsApp +91 94430 33055 with your cargo, pickup and delivery points and date to confirm the vehicle.",
    vehicles: ["lorry", "truck"], guideTitle: "Hiring a lorry: what decides the vehicle",
    guide: ["Cargo type and packing: loose, bagged, crated, bundled or long items.", "Total weight and the longest item, so the body length and sides are right.", "Trip type: one-time, daily, monthly or a contract with a fixed pattern.", "Loading help: whether loaders are needed or a forklift or crane is available.", "Per trip suits one-time movements such as a site delivery or a godown transfer.", "Daily rental suits several runs in a day between fixed points; monthly or contract hire suits regular dispatches."],
    tell: ["Pickup and delivery addresses", "Cargo, weight and longest item", "Single trip or daily, monthly or contract hire", "Date and loading time"],
    faqs: [{ q: "How do I hire a lorry in Coimbatore?", a: "Call or WhatsApp +91 94430 33055 with cargo, addresses and date. We confirm the vehicle and freight for that booking." }, { q: "Can I hire a lorry for one trip only?", a: "Yes. Single trips, daily hire, monthly hire and contracts are all arranged, subject to availability." }, { q: "Do lorries come with a driver and loaders?", a: "Lorries run with experienced drivers. Loaders can be arranged on request." }, { q: "Is lorry rent fixed per km or per day?", a: "There is no fixed rate card. The freight depends on trip type, distance, cargo, loading effort and dates, and is confirmed per booking." }, { q: "Where is the lorry booking office in Coimbatore?", a: "STA's booking office is at No 10/135-G, Gurusamy Pillai St Extn, Podanur, Coimbatore 641023. Call or WhatsApp +91 94430 33055, Monday to Saturday, 9 AM to 7 PM." }, { q: "What is the lorry booking number in Coimbatore?", a: "Call or WhatsApp +91 94430 33055 (also +91 90477 21209). Office hours are Monday to Saturday, 9 AM to 7 PM." }, { q: "How soon can a lorry be arranged?", a: "It depends on availability on your date. Enquire early and we confirm what can be arranged." }],
    related: ["lorry-monthly-contract-coimbatore", "full-truck-load-coimbatore", "truck-on-hire-coimbatore"] },
  { slug: "truck-on-hire-coimbatore", h1: "Truck on Hire and Rent in Coimbatore", primary: "truck on hire in coimbatore", variants: ["hire truck coimbatore", "truck hire coimbatore", "12 wheeler truck on hire coimbatore", "14 wheeler truck on hire coimbatore", "40 feet open truck on hire coimbatore", "truck rental in coimbatore", "truck on rent coimbatore", "truck booking coimbatore", "trucks on hire coimbatore", "truck for rent in coimbatore", "coimbatore truck transport contact number"], buyer: "all",
    answer: "STA Corporate Solutions offers trucks on hire and for rent in Coimbatore: 12-wheeler and 14-wheeler trucks and open trucks with a 40 ft platform, on a daily, monthly or contract basis. Call or WhatsApp +91 94430 33055 with your cargo and dates.",
    vehicles: ["truck"], guideTitle: "Which truck for which load",
    guide: ["12-wheeler and 14-wheeler trucks suit heavier and bulk loads.", "A 40 ft open platform suits long or bulky items that do not fit a standard body.", "Daily, monthly or contract hire suits regular dispatch patterns.", "Share dimensions and weight so we confirm the right truck."],
    tell: ["Cargo type, weight and length", "Hire period", "Loading equipment at both ends", "Start date"],
    faqs: [{ q: "What is the truck transport contact number in Coimbatore?", a: "Call or WhatsApp +91 94430 33055, or sales on +91 90477 21209. Email stacbe@gmail.com. Office hours are Monday to Saturday, 9 AM to 7 PM." }, { q: "Which trucks can I hire in Coimbatore?", a: "12-wheeler, 14-wheeler and 40 ft open trucks, subject to availability." }, { q: "Can I rent a truck by the day, month or contract?", a: "Yes. Per trip, daily, monthly and contract hire are available, subject to availability." }, { q: "What is the difference between a truck and a lorry here?", a: "A lorry is the open-body goods vehicle for full loads. Trucks are the 12 and 14-wheeler and 40 ft open vehicles on hire." }],
    related: ["lorry-on-hire-coimbatore", "trailer-on-hire-coimbatore", "lorry-monthly-contract-coimbatore"] },
  { slug: "trailer-on-hire-coimbatore", h1: "Trailer on Hire in Coimbatore", primary: "trailer on hire in coimbatore", variants: ["trailer transport coimbatore", "trailer lorry coimbatore", "trailer for rent coimbatore", "trailer service coimbatore", "trailer booking coimbatore", "coimbatore trailer transport contact number"], buyer: "all",
    answer: "STA Corporate Solutions has trailers in Coimbatore for company equipment shifting and construction material. STA trailers do not carry container loads. Share dimensions, weight and route on +91 94430 33055 and we confirm whether a trailer suits the load.",
    vehicles: ["trailer"], guideTitle: "When a trailer is the right choice",
    guide: ["Heavy or long equipment that is awkward on a standard lorry body.", "Company equipment moving between plants, sites or cities.", "Construction material and site equipment moving in volume.", "Not for containers: our trailers do not carry container loads."],
    tell: ["Equipment dimensions, weight and height", "Crane or forklift at both ends", "Route access at delivery", "Date"],
    faqs: [{ q: "What is the trailer transport contact number in Coimbatore?", a: "Call or WhatsApp +91 94430 33055, or sales on +91 90477 21209. Email stacbe@gmail.com. Office hours are Monday to Saturday, 9 AM to 7 PM." }, { q: "Can a trailer carry a container?", a: "No. STA trailers do not support container loads. We can transport goods up to container yards near the port." }, { q: "Do you provide a crane for loading?", a: "Tell us your loading arrangement at both ends. Where cranes or forklifts are needed, confirm availability before booking." }],
    related: ["machinery-transport-coimbatore", "truck-on-hire-coimbatore", "construction-material-lorry-coimbatore"] },
  { slug: "lorry-rent-per-km-coimbatore", h1: "Lorry Rent per km in Coimbatore and Tamil Nadu: How Freight Is Worked Out", primary: "lorry rent per km in tamil nadu", variants: ["lorry rent per km", "lorry rent per km coimbatore", "truck rent per km", "truck rent per km in india", "lorry rate per km coimbatore", "lorry freight charges coimbatore", "lorry service rates coimbatore", "truck transport charges coimbatore"], buyer: "all",
    answer: "STA Corporate Solutions does not publish a per-km rate card. Lorry, truck and trailer freight from Coimbatore is quoted on enquiry for each trip, from the distance, the vehicle needed, the cargo and the loading and waiting time. Call or WhatsApp +91 94430 33055 with the route, cargo and date for a quote.",
    vehicles: ["lorry", "truck", "trailer"], guideTitle: "What goes into a lorry freight quote",
    guide: ["Distance and route: pickup and delivery points, including any local delivery inside a city or industrial estate.", "Vehicle: a lorry, a 12-wheeler or 14-wheeler truck, a 40 ft open truck or a trailer, chosen for the cargo's weight and longest item.", "Cargo: type, packing, total weight and dimensions decide which vehicle is legal and safe to use.", "Loading and unloading: loaders, forklift or crane availability and the expected waiting time at each end.", "Trip type: a single trip, daily hire, monthly hire or a contract with a regular pattern.", "Return journey: an outbound trip is priced on its own; a returning vehicle towards Coimbatore depends on route availability."],
    tell: ["Pickup and delivery addresses", "Cargo type, total weight and longest item", "Single trip, daily, monthly or contract", "Preferred date and loading arrangements"],
    faqs: [{ q: "What is the lorry rent per km in Tamil Nadu?", a: "STA does not quote a fixed per-km rate. Each trip is quoted on enquiry from the distance, vehicle, cargo and loading time, so two trips of the same distance can cost differently." }, { q: "Why is there no fixed per-km rate?", a: "Loading effort, waiting time, vehicle size and whether a return load is available change the cost of a trip. A quote for your exact route and cargo is more accurate than a per-km figure." }, { q: "How do I get a quote for a lorry from Coimbatore?", a: "Call or WhatsApp +91 94430 33055 (also +91 90477 21209) with pickup and delivery points, cargo, weight and date. Office hours are Monday to Saturday, 9 AM to 7 PM." }, { q: "Is truck or trailer rent worked out the same way?", a: "Yes. Trucks and trailers are quoted the same way, with the vehicle chosen for the cargo's weight and dimensions." }],
    related: ["lorry-on-hire-coimbatore", "truck-on-hire-coimbatore", "lorry-monthly-contract-coimbatore"] },
  { slug: "full-truck-load-coimbatore", h1: "Full Truck Load (FTL) Transport in Coimbatore", primary: "full truck load transport in coimbatore", variants: ["ftl transport coimbatore", "full load lorry coimbatore", "full load transport from coimbatore", "dedicated lorry coimbatore", "full vehicle load coimbatore"], buyer: "all",
    answer: "STA Corporate Solutions provides full truck load transport from Coimbatore: a dedicated lorry or truck for your cargo only, to destinations in Coimbatore district and on Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala and Karnataka routes. Return loads are strictly on availability. Call or WhatsApp +91 94430 33055.",
    vehicles: ["lorry", "truck", "trailer"], guideTitle: "What a full load means here",
    guide: ["The vehicle carries only your cargo, from pickup to delivery.", "STA handles full loads. Part loads and warehousing are not offered.", "The vehicle (lorry, truck or trailer) depends on cargo, weight and dimensions.", "Outbound is arranged from Coimbatore; the return leg depends on availability."],
    tell: ["Cargo and total weight", "Pickup and delivery", "Date", "Loading and unloading arrangements"],
    faqs: [{ q: "Do you do part load?", a: "No. STA handles full-load transport only." }, { q: "Is full-load transport door to door?", a: "Yes. The vehicle is loaded at your pickup point and goes directly to the delivery address, without transhipment or a godown stop." }, { q: "Do you run full loads outside Coimbatore?", a: "Yes, from Coimbatore to Chennai, Madurai, Hosur, Salem and Tiruppur, and to Kerala and Karnataka destinations, confirmed per booking." }],
    related: ["lorry-on-hire-coimbatore", "truck-on-hire-coimbatore", "transporters-in-coimbatore"] },
  { slug: "transporters-in-coimbatore", h1: "Transporters and Transport Company in Coimbatore", primary: "transporters in coimbatore", variants: ["transporter coimbatore", "goods transporters coimbatore", "road transport coimbatore", "lorry transporters coimbatore", "transport service providers coimbatore", "transport company in coimbatore", "goods transport company coimbatore", "transport office podanur coimbatore", "transport service in coimbatore", "lorry transport service in coimbatore"], buyer: "all",
    answer: "STA Corporate Solutions (formerly Shameena Transports) is a transport company in Podanur, Coimbatore, operating since 1982, with its own 6 lorries and 2 trailers plus partnered vehicles. Its lorry transport service in Coimbatore covers full-load goods transport, trucks on hire, and loaders and packers in Coimbatore and to Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala and Karnataka.",
    vehicles: ["lorry", "truck", "trailer"], guideTitle: "What to check when choosing a transporter",
    guide: ["How long they have been operating and whether they have a fixed office.", "Whether they own vehicles and how they handle partnered vehicles.", "What they clearly do not offer, so there are no surprises later.", "How quickly and clearly they respond to your enquiry."],
    tell: ["Cargo and route", "Date", "Hire type", "Contact on WhatsApp or phone"],
    faqs: [{ q: "How long has STA been a transporter in Coimbatore?", a: "Since 1982, from Podanur, Coimbatore." }, { q: "Does STA own its vehicles?", a: "STA runs its own 6 lorries and 2 trailers, supported by partnered vehicles." }, { q: "Where is the STA office and when is it open?", a: "No 10/135-G, Gurusamy Pillai St Extn, Podanur, Coimbatore 641023. Call Monday to Saturday, 9 AM to 7 PM, on +91 94430 33055." }, { q: "What does STA not offer?", a: "Cargo insurance, warehousing, part loads, container loads on trailers, shipping or customs clearance." }],
    related: ["goods-transport-service-coimbatore", "lorry-on-hire-coimbatore", "full-truck-load-coimbatore"] },

  // ---------- Companies, factories and industries ----------
  { slug: "goods-transport-service-coimbatore", h1: "Goods Transport Service in Coimbatore for Companies", primary: "goods transport service in coimbatore", variants: ["goods transport coimbatore", "goods carrier coimbatore", "commercial goods transport coimbatore", "industrial goods transport coimbatore", "cargo transport coimbatore", "goods transport services coimbatore", "coimbatore goods transport"], buyer: "companies",
    answer: "STA Corporate Solutions provides goods transport services for companies in Coimbatore: finished goods, raw material, machinery parts and packed cargo by lorry, truck or trailer, on single trips or contract dispatch. Call or WhatsApp +91 94430 33055.",
    vehicles: ["lorry", "truck", "trailer"], guideTitle: "How companies usually book goods transport",
    guide: ["Single dispatches: share each load's cargo, weight and delivery.", "Regular dispatches: agree a monthly or contract arrangement for repeat movements.", "Heavy or odd-sized goods: confirm the truck or trailer before the day.", "Share unit gate and dock details so the vehicle reaches the loading point."],
    tell: ["Unit address and dock access", "Cargo, weight and packing", "Single trip or regular dispatch", "Delivery points"],
    faqs: [{ q: "Can you serve regular dispatches from our unit?", a: "Yes. Monthly and contract arrangements are possible, subject to availability." }, { q: "Do you handle both local and outstation deliveries?", a: "Local Coimbatore deliveries, and outbound to Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala and Karnataka, confirmed per booking." }],
    related: ["factory-goods-transport-coimbatore", "lorry-monthly-contract-coimbatore", "machinery-transport-coimbatore"] },
  { slug: "factory-goods-transport-coimbatore", h1: "Factory Goods Transport in Coimbatore", primary: "factory goods transport in coimbatore", variants: ["lorry for factory coimbatore", "truck for manufacturers coimbatore", "pump motor transport coimbatore", "foundry casting transport coimbatore", "textile goods transport coimbatore", "factory shifting coimbatore"], buyer: "companies",
    answer: "STA Corporate Solutions moves factory goods in Coimbatore: crated pumps and motors, castings, textile bales and cartons, packed finished goods and factory shifting loads, by lorry, truck or trailer. Call or WhatsApp +91 94430 33055.",
    vehicles: ["lorry", "truck", "trailer"], guideTitle: "Matching the vehicle to factory cargo",
    guide: ["Crated pumps, motors and parts usually go on a lorry or truck, tied down on the open body.", "Heavy castings and plant equipment may need a truck or trailer.", "Textile bales and cartons are loaded flat and sheeted against weather.", "Share crate or pallet sizes and weights so the load is planned correctly."],
    tell: ["Crate or pallet dimensions and weights", "Dock height and forklift availability", "Pickup unit and delivery address", "Single trip or regular dispatch"],
    faqs: [{ q: "Do you move pumps and motors?", a: "Yes, crated, within the vehicle's height and weight limits, confirmed per booking." }, { q: "Do you move factory machinery when shifting units?", a: "Yes, as transport only. Share dimensions and weight; a truck or trailer may be used. STA does not dismantle, assemble or re-install machinery." }],
    related: ["goods-transport-service-coimbatore", "machinery-transport-coimbatore", "lorry-monthly-contract-coimbatore"] },
  { slug: "machinery-transport-coimbatore", h1: "Machinery and Equipment Transport in Coimbatore", primary: "machinery transport in coimbatore", variants: ["equipment shifting coimbatore", "machine shifting coimbatore", "plant shifting lorry coimbatore", "heavy equipment transport coimbatore", "trailer for machinery coimbatore"], buyer: "companies",
    answer: "STA Corporate Solutions transports machinery and company equipment in Coimbatore on trailers, trucks or lorries, depending on dimensions and weight. Share size, weight and loading arrangements on +91 94430 33055 and we confirm the vehicle.",
    vehicles: ["trailer", "truck", "lorry"], guideTitle: "Planning a machinery move",
    guide: ["Measure length, width and height, and note the weight.", "Confirm crane or forklift availability at pickup and delivery.", "Check access roads and gates at the delivery site.", "Not suited: oversize loads beyond permitted limits, which are checked per booking."],
    tell: ["Length, width, height and weight", "Crane or forklift at both ends", "Route and access", "Preferred date"],
    faqs: [{ q: "Which vehicle moves heavy equipment?", a: "A trailer or truck, depending on dimensions and weight, confirmed per booking." }, { q: "Can you shift a whole workshop?", a: "Factory and workshop shifting loads are handled; share the item list and sizes first." }, { q: "Do you dismantle or re-install machines?", a: "No. Your own technician should disconnect the machine before loading and install it after delivery. STA provides the transport." }],
    related: ["trailer-on-hire-coimbatore", "factory-goods-transport-coimbatore", "truck-on-hire-coimbatore"] },
  { slug: "lorry-monthly-contract-coimbatore", h1: "Monthly and Contract Lorry Hire in Coimbatore", primary: "monthly lorry hire in coimbatore", variants: ["contract lorry coimbatore", "lorry on monthly rent coimbatore", "monthly truck contract coimbatore", "regular goods transport coimbatore", "lorry contract for company coimbatore"], buyer: "companies",
    answer: "STA Corporate Solutions offers lorries and trucks on monthly and contract hire in Coimbatore for companies with regular dispatches. Share your pattern of runs, cargo and route on +91 94430 33055 and we confirm what can be arranged.",
    vehicles: ["lorry", "truck"], guideTitle: "Setting up a contract arrangement",
    guide: ["Describe the routine: how many runs, to where, and how often.", "State cargo type, weight and loading time windows.", "We confirm vehicle and driver availability for the period.", "Freight is agreed per arrangement; no public rate card."],
    tell: ["Pattern of runs and routes", "Cargo and weight", "Start date and duration", "Loading and unloading windows"],
    faqs: [{ q: "Is there a minimum contract period?", a: "This is agreed per arrangement. Share your requirement and we confirm." }, { q: "Can the arrangement include loaders?", a: "Loaders can be arranged on request." }],
    related: ["lorry-on-hire-coimbatore", "goods-transport-service-coimbatore", "truck-on-hire-coimbatore"] },

  // ---------- Builders and contractors ----------
  { slug: "construction-material-lorry-coimbatore", h1: "Lorry for Construction Material in Coimbatore", primary: "construction material transport in coimbatore", variants: ["building material lorry coimbatore", "cement transport coimbatore", "steel transport coimbatore", "lorry for builders coimbatore", "lorry for contractors coimbatore", "construction material lorry on hire"], buyer: "builders",
    answer: "STA Corporate Solutions moves construction material in Coimbatore: cement bags, steel and TMT bars, pipes, tiles, plywood and site equipment, by lorry, truck or trailer, to sites in Coimbatore district and beyond. Call or WhatsApp +91 94430 33055.",
    vehicles: ["lorry", "truck", "trailer"], guideTitle: "What builders should tell us",
    guide: ["Material list with bag counts, bar lengths or pipe sizes and total weight.", "Site address, access road width and unloading arrangement.", "One delivery or several, and the dates.", "Cement bags are suitable. Loose sand and gravel are not suited."],
    tell: ["Material list and weight", "Site address and access", "Unloading help on site", "Dates and number of deliveries"],
    faqs: [{ q: "Do you carry cement and steel?", a: "Yes. Cement bags are sheeted with tarpaulin; steel and pipes go on the open body." }, { q: "Do you carry sand or gravel?", a: "No. Loose sand and gravel are not suited to our vehicles. Cement bags are fine." }, { q: "Can I get a lorry for several site deliveries?", a: "Yes. Daily or monthly hire is available, subject to availability." }],
    related: ["transport-contractor-coimbatore", "lorry-on-hire-coimbatore", "trailer-on-hire-coimbatore"] },
  { slug: "transport-contractor-coimbatore", h1: "Transport Contractor in Coimbatore for Building Sites", primary: "transport contractor in coimbatore", variants: ["transportation contractor coimbatore", "lorry contractor coimbatore", "material transport contractor coimbatore", "site material transport coimbatore", "lorry supply for construction coimbatore"], buyer: "builders",
    answer: "STA Corporate Solutions works as a transport contractor in Coimbatore for builders and contractors, supplying lorries, trucks and trailers for material and equipment on a trip, daily, monthly or contract basis. Call or WhatsApp +91 94430 33055.",
    vehicles: ["lorry", "truck", "trailer"], guideTitle: "How contractors arrange site transport",
    guide: ["Share the project schedule and expected daily or weekly runs.", "Specify materials and which need weather cover.", "Confirm site access and the unloading arrangement.", "We confirm vehicle availability for the period."],
    tell: ["Project location and schedule", "Material types", "Expected runs per day or week", "Unloading arrangement"],
    faqs: [{ q: "Can you supply vehicles for the length of a project?", a: "Monthly and contract arrangements are possible, subject to availability." }, { q: "Do you provide earthmoving or material handling machinery?", a: "No. STA provides transport vehicles: lorries, trucks and trailers." }],
    related: ["construction-material-lorry-coimbatore", "lorry-monthly-contract-coimbatore", "trailer-on-hire-coimbatore"] },

  // ---------- Traders, dealers and shops ----------
  { slug: "lorry-for-traders-coimbatore", h1: "Lorry for Traders and Dealers in Coimbatore", primary: "lorry for traders in coimbatore", variants: ["wholesale goods transport coimbatore", "bagged goods transport coimbatore", "lorry for dealers coimbatore", "godown to shop lorry coimbatore", "stock transport coimbatore", "rice bag transport coimbatore"], buyer: "traders",
    answer: "STA Corporate Solutions moves stock for traders and dealers in Coimbatore: bagged rice, grain, feed and fertiliser, cartons and packed goods, between godowns, shops and customers, by lorry or truck, on a trip or regular hire basis.",
    vehicles: ["lorry", "truck"], guideTitle: "What traders should share",
    guide: ["Number of bags or cartons and total weight.", "Godown and shop addresses, with the best loading window.", "Whether loaders are needed at either end.", "Regular days or a one-time movement."],
    tell: ["Bags or cartons and weight", "Godown and delivery addresses", "Loaders needed or not", "Dates"],
    faqs: [{ q: "Do you move bagged goods?", a: "Yes. Bags are loaded flat, tied down and sheeted against rain." }, { q: "Can you do regular deliveries to my customers?", a: "Yes, on daily, monthly or contract hire, subject to availability." }],
    related: ["goods-transport-service-coimbatore", "lorry-on-hire-coimbatore", "lorry-monthly-contract-coimbatore"] },

  // ---------- Individuals ----------
  { slug: "house-shifting-lorry-coimbatore", h1: "Lorry for House Shifting in Coimbatore", primary: "house shifting lorry in coimbatore", variants: ["home shifting coimbatore", "loaders and packers coimbatore", "office shifting coimbatore", "house shifting vehicle coimbatore", "packers and movers lorry coimbatore"], buyer: "individuals",
    answer: "STA Corporate Solutions offers house shifting and office relocation in Coimbatore with loaders and packers and a lorry or truck for your goods. Call or WhatsApp +91 94430 33055 with both addresses, floors and your list of items.",
    vehicles: ["lorry", "truck"], guideTitle: "Planning a house or office shift",
    guide: ["List major items, furniture and appliances, and approximate boxes.", "Note floors, lift or staircase access at both addresses.", "Check vehicle access to the lane or gate.", "Tell us if you need packing, loading and unloading or loading only."],
    tell: ["Both addresses and floors", "Lift or staircase access", "Item list", "Date and time"],
    faqs: [{ q: "Do you provide loaders for house shifting?", a: "Yes, loaders and packers services cover house shifting, office relocation and loading and unloading." }, { q: "Is goods insurance provided?", a: "No. STA does not provide cargo insurance or accident cover." }],
    related: ["lorry-on-hire-coimbatore", "transporters-in-coimbatore"] },
];
export const INTENT_BY_SLUG = Object.fromEntries(INTENTS.map((i) => [i.slug, i]));
