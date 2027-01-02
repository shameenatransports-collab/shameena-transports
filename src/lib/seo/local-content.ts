import type { City } from "./cities";
import { CORRIDORS } from "./cities";
import type { Pillar } from "./pillars";
import { composeDescription } from "./meta";

export const COIMBATORE_OFFICE_CONTENT = {
  name: "STA Corporate Solutions",
  phone: "+91 94430 33055",
  email: "stacbe@gmail.com",
  whatsappUrl: "https://wa.me/919443033055",
  website: "https://sta-corporate.in/",
  address: "No 10/135-G, Gurusamy Pillai St Extn, Podanur, Coimbatore, Tamil Nadu 641023",
  intro: "Looking for transporters in Coimbatore for a factory dispatch, mill load or commercial delivery? STA Corporate Solutions coordinates lorry, truck and trailer road transport from our Podanur office. Serving goods-transport customers since 1982, we check Coimbatore district pickups and outbound Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala and Karnataka journeys against your cargo, loading access and delivery address.",
  roadLogistics: {
    heading: "Road logistics for Coimbatore dispatches",
    description: "Our road-logistics service focuses on moving goods by lorry, truck or trailer. We review the pickup and delivery locations, cargo suitability, vehicle access and requested loading date before confirming a booking. It is not a warehousing or international freight-forwarding service.",
    steps: [
      { title: "Describe the load", detail: "Send the goods description, package count, total weight and largest-piece dimensions. Include packing and stacking restrictions for pumps, castings, textile bales or machinery." },
      { title: "Confirm access at both ends", detail: "Share factory or godown address pins, gate timings and turning space. Confirm who provides loading and unloading equipment, especially for heavy crates and machinery." },
      { title: "Check the vehicle and date", detail: "Our Podanur office reviews lorry, truck or trailer suitability and availability. Sending a WhatsApp enquiry is not a vehicle reservation or a delivery-time guarantee." },
    ],
  },
  industries: [
    { name: "Pumps, motors and engineering goods", detail: "Coimbatore’s pump and motor manufacturers and engineering suppliers move crates, components and machinery. Tell our Podanur office the crate dimensions, total weight and whether a forklift or crane will be ready at each end." },
    { name: "Foundries and metalworking", detail: "For castings, machine parts and bundled metal, share individual piece weights, lifting points and securing requirements. Vehicle suitability is checked before a booking is confirmed." },
    { name: "Textiles and textile machinery", detail: "For mill dispatches around Coimbatore, Sulur and Annur, share bale or package counts, packing, stacking limits and mill gate timings. Machinery requires dimensions and loading-equipment details rather than a package count alone." },
    { name: "Building materials and commercial stock", detail: "For pipes, steel and packed goods moving to a godown or project site, confirm turning space, entry restrictions and who will unload. Rain protection and packing requirements should be discussed before loading." },
  ],
  distances: [
    { destination: "Pollachi", distance: "About 44 km", route: "Coimbatore–Pollachi via the NH83 corridor, through the Kinathukadavu side.", source: "https://cabbazar.com/taxi/coimbatore-to-pollachi" },
    { destination: "Mettupalayam via Annur", distance: "About 51 km", route: "Coimbatore–Annur–Mettupalayam; this is the via-Annur route, not the direct Mettupalayam Road distance.", source: "https://www.distancesfrom.com/in/map-from-Coimbatore-to-Mettupalayam-via-Annur/MapHistory/10528373.aspx" },
  ],
  faqs: [
    { q: "What does road logistics in Coimbatore mean at STA?", a: "STA provides goods movement by lorry, truck and trailer, coordinated from Podanur. We review cargo details, pickup and delivery access, vehicle suitability and the requested loading date. Our service is road transport, not warehousing or international freight forwarding." },
    { q: "How do I choose a lorry, truck or trailer for my cargo?", a: "Send total weight, package counts, individual heavy-piece weights and dimensions, plus loading and unloading arrangements. We check the actual cargo and route before confirming the vehicle. Machinery or a heavy casting does not automatically require a trailer, and no capacity is promised before review." },
    { q: "Can manufacturers enquire about repeated factory dispatches?", a: "Yes. Share the pickup factory, delivery destinations, cargo details and preferred loading dates. Each vehicle and date needs confirmation; a recurring requirement does not imply a fixed daily departure or guaranteed availability." },
    { q: "Where is your Coimbatore office?", a: "Our office is at No 10/135-G, Gurusamy Pillai St Extn, Podanur, Coimbatore, Tamil Nadu 641023. WhatsApp +91 94430 33055 to coordinate your enquiry or confirm a visit before travelling." },
    { q: "Can you arrange a pickup from a Coimbatore factory or mill?", a: "Share the exact factory or mill address, loading date, cargo weight and dimensions on WhatsApp. Include gate timings, lorry entry restrictions and loading equipment. We confirm the suitable vehicle and freight individually; sending an enquiry does not reserve a vehicle." },
    { q: "Can I enquire for Pollachi, Sulur, Annur or Mettupalayam deliveries?", a: "Yes. Our Podanur office coordinates Coimbatore district enquiries. Share both address pins and unloading arrangements so we can check the actual route, vehicle access and suitability for your load." },
    { q: "Are these distances measured from your Podanur office?", a: "No. They are approximate published Coimbatore-to-town road references. Your factory or godown address, the delivery gate and the route suitable for the allotted vehicle determine the actual journey distance. They are not freight quotes or delivery-time promises." },
    { q: "What details are needed for pump, casting or textile cargo?", a: "Send the cargo description, number of packages, total weight, largest-piece dimensions, packing and loading photos if available. For machinery or heavy castings, also confirm lifting equipment at pickup and delivery; for textile bales, include stacking and rain-protection requirements." },
    { q: "Do you arrange transport from Coimbatore to other cities?", a: "Outbound enquiries originate in Coimbatore and can be checked for Chennai, Madurai, Hosur, Salem and Tiruppur in Tamil Nadu, and for Kerala and Karnataka destinations. Share the exact delivery address and date. Vehicle suitability and freight are confirmed per booking; destination cities are not STA branches." },
    { q: "Can I ask about a vehicle returning to Coimbatore?", a: "Only on enquiry, and strictly subject to route availability. A vehicle returning from Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala or Karnataka is not guaranteed, and an outbound booking does not guarantee a reverse journey." },
    { q: "Does STA provide cargo insurance or accident cover?", a: "No. STA does not provide cargo insurance or accident cover. Customers should arrange their own cover for goods in transit." },
  ],
};

// Geographic context is not a claim of local offices or scheduled departures.
const LOCAL_CONTEXT: Record<string, { connections: string; typical: string; planning: string }> = {
  coimbatore: { connections: "Pollachi, Mettupalayam, Sulur, Annur and Madukkarai", typical: "pumps, motors and engineering goods, foundry castings, textile cargo and building material", planning: "For Coimbatore pickups, share the loading address, gate access and loading equipment before requesting a vehicle." },
  pollachi: { connections: "Coimbatore, Kinathukadavu and Sulur", typical: "agricultural produce, coconut-related goods, timber and building material", planning: "For Pollachi godown or agricultural-goods pickups, share bag counts, packing, total weight and the exact loading address. Tell us about narrow approach roads, loading help and unloading access. Perishable or temperature-controlled cargo must not be assumed suitable for an open-body vehicle." },
  mettupalayam: { connections: "Coimbatore and Sulur", typical: "agricultural produce, packed goods and building material", planning: "For Mettupalayam packed-goods or building-material enquiries, confirm the shop, godown or site address, longest item and total weight. Share turning space and unloading arrangements. A Mettupalayam enquiry does not include an onward hill-route commitment; the actual destination and road access must be checked." },
  sulur: { connections: "Coimbatore, Annur and Madukkarai", typical: "industrial-area cargo such as textile, engineering goods and factory shifting loads", planning: "For Sulur mill or engineering-unit dispatches, send the factory gate pin, package counts, crate dimensions and total weight. Include mill gate timings, loading equipment and who will unload at delivery. Machinery movement requires individual piece weights and lifting arrangements before vehicle selection." },
  annur: { connections: "Coimbatore and Mettupalayam", typical: "textile and yarn cargo, packed goods and building material", planning: "For Annur textile and yarn dispatches, share bale or carton counts, total weight, stacking limits and the mill gate address. Confirm packing, rain-protection needs and loading and receiving hours. Repeated mill dispatches require a separate vehicle and date confirmation; there is no fixed departure schedule." },
  madukkarai: { connections: "Coimbatore and Kinathukadavu", typical: "industrial-estate cargo, building material and engineering goods", planning: "For Madukkarai industrial or building-material pickups, share bag counts or bundled-item lengths, total weight and the loading gate pin. Confirm site turning space and lifting equipment for heavy goods. Open-body enquiries cover suitable packed or bundled material, not loose sand, gravel or liquids." },
  kinathukadavu: { connections: "Coimbatore, Pollachi and Madukkarai", typical: "agricultural produce, packed goods and building material", planning: "For Kinathukadavu pickups, share the loading address, cargo type, weight and preferred date." },
};

export function practiceHeritage(_pillarId: string) {
  return { value: "1982", label: "Transport since", description: "STA Corporate Solutions has operated from Coimbatore since 1982." };
}

export function districtTransportFaqs(city: City) {
  const local = LOCAL_CONTEXT[city.slug];
  const route = CORRIDORS.find((corridor) => corridor.to === city.slug);
  return [
    ...(route ? [{ q: `How far is ${city.name} from Coimbatore by road?`, a: `About ${route.distanceKm} km. The actual journey depends on your pickup and delivery points and the road suitable for the vehicle, so distance alone does not set the freight or delivery time.` }] : []),
    { q: `How do I book lorry or truck transport in ${city.name}?`, a: `Call or WhatsApp ${COIMBATORE_OFFICE_CONTENT.phone} with the ${city.name} pickup pin, delivery address, cargo description, weight, dimensions and loading date. Our Podanur office checks vehicle suitability and availability. Sending an enquiry does not reserve a vehicle.` },
    { q: `What should I prepare for a ${city.name} goods pickup?`, a: local?.planning ?? "Share exact addresses, cargo details, site access and loading arrangements." },
    { q: `Which goods can I enquire about in ${city.name}?`, a: `Enquiry categories include ${local?.typical ?? "packed commercial goods"}. Acceptance depends on the actual cargo, packing, permitted load, vehicle and access at both ends; this is not a guarantee of handling every load.` },
    { q: `Does STA have a branch in ${city.name}?`, a: `Our office is at ${COIMBATORE_OFFICE_CONTENT.address}. ${city.name} is a Coimbatore district enquiry area, not an additional branch. Confirm a visit by Call or WhatsApp before travelling.` },
    { q: "Can I request a returning vehicle towards Coimbatore?", a: "Return loads from Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala or Karnataka towards Coimbatore are strictly subject to route availability and vehicle suitability. No daily departure or reverse journey is guaranteed." },
    { q: "Is cargo insurance included?", a: "No. STA does not provide cargo insurance or accident cover. Customers should arrange their own cover for goods in transit." },
  ];
}

export function localPageContent(pillar: Pillar, city: City) {
  const local = LOCAL_CONTEXT[city.slug];
  const heritage = practiceHeritage(pillar.id);
  const headings: Record<string, string> = {
    transportation: city.slug === "coimbatore" ? "Transport & Road Logistics in Coimbatore" : `Lorry Transport and Lorry Booking in ${city.name}`,
  };
  const preparation: Record<string, string[]> = {
    transportation: ["Pickup and delivery addresses, including site access", "Cargo type, weight, dimensions and packaging", "Preferred loading date and loading/unloading arrangements"],
  };
  const boundaries: Record<string, string> = {
    transportation: "Vehicle suitability, loading date and freight are confirmed for each booking.",
  };
  const heading = headings[pillar.id] ?? `${pillar.name} in ${city.name}`;
  return {
    heading,
    metaTitle: city.slug === "coimbatore" ? "Coimbatore Transport & Road Logistics | Podanur | STA" : `Lorry Transport & Lorry Booking in ${city.name} | STA`,
    metaDescription: city.slug === "coimbatore" ? "Coimbatore lorry, truck & trailer transport from Podanur since 1982. Factory cargo and routes to and from Coimbatore. Call or WhatsApp 94430 33055." : composeDescription(`Lorry, truck and trailer transport in ${city.name} for ${local?.typical ?? "packed goods"}.`, "Call or WhatsApp +91 94430 33055."),
    intro: city.slug === "coimbatore" ? COIMBATORE_OFFICE_CONTENT.intro : `Lorry, truck and trailer enquiries in ${city.name}, Coimbatore district, coordinated from our Podanur office since 1982. Lorry booking for ${city.name} is handled by our Coimbatore booking office on +91 94430 33055; there is no separate ${city.name} office. Enquire about ${local?.typical ?? "packed goods"}; vehicle suitability and the loading date are confirmed individually.`,
    localNote: local?.planning ?? `For ${city.name} enquiries in ${city.region}, share the exact pickup and delivery addresses, cargo details and preferred date so vehicle suitability and route availability can be checked.`,
    connections: local?.connections,
    typical: local?.typical,
    preparation: preparation[pillar.id] ?? [],
    boundary: boundaries[pillar.id] ?? "Confirm service availability before engagement.",
    heritage,
  };
}