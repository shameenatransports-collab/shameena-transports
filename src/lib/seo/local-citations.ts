import { COIMBATORE_OFFICE_CONTENT as office } from "./local-content";

export const LOCAL_CITATIONS_PATH = "/local-citations";
export const OFFICE_MAPS_URL = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(`${office.name}, ${office.address}`);
export const LOCAL_CITATION_AREAS = [
  { name: "Podanur", detail: "Our office base for Coimbatore goods-transport enquiries. Confirm your visit on WhatsApp before travelling.", path: "/transportation/coimbatore", office: true },
  { name: "Kurichi", detail: "Factory and industrial-area pickup enquiries coordinated from Podanur. Share the unit address, gate access and loading equipment.", path: "/transportation/coimbatore", office: false },
  { name: "Sulur", detail: "Textile and engineering cargo enquiries in Coimbatore district. Confirm package dimensions, mill gate timings and unloading arrangements.", path: "/transportation/sulur", office: false },
  { name: "Pollachi", detail: "Coimbatore district goods transport enquiries. Send both address pins, cargo details and the preferred loading date.", path: "/transportation/pollachi", office: false },
  { name: "Mettupalayam", detail: "Local goods deliveries and pickup enquiries. Vehicle access and the exact delivery address are checked before booking.", path: "/transportation/mettupalayam", office: false },
];
export const PORT_DELIVERY_REFERENCES = [
  { name: "Cochin Port (Kochi)", state: "Kerala", source: "https://www.cochinport.gov.in/" },
];
export const SEARCH_SERVICE_AREAS = [
  { "@type": "AdministrativeArea", name: "Coimbatore District" },
  { "@type": "City", name: "Chennai" },
  { "@type": "City", name: "Madurai" },
  { "@type": "City", name: "Hosur" },
  { "@type": "City", name: "Salem" },
  { "@type": "City", name: "Tiruppur" },
  { "@type": "State", name: "Kerala" },
  { "@type": "State", name: "Karnataka" },
];
export const CITATION_SERVICE_SLUGS = ["truck-transport", "trailer-transport", "freight-transport", "logistics"];

// These are first-party facts, not claims of verified third-party listings.
export const CITATION_ANSWERS = [
  { q: "Where can I contact a goods transport company in Podanur, Coimbatore?", a: `${office.name} coordinates goods transport from ${office.address}. Call or WhatsApp ${office.phone} with your pickup address, destination, cargo and loading date. Confirm a visit before travelling.` },
  { q: "Can I arrange a lorry pickup near Kurichi SIDCO or a Sulur factory?", a: "Our Podanur office checks Coimbatore district pickup enquiries, including Kurichi and Sulur. Send the factory gate location, cargo weight and dimensions, gate timings and loading equipment details. The vehicle and date must be confirmed before loading." },
  { q: "Do you handle goods transport enquiries for Pollachi and Mettupalayam?", a: "Yes. Share the pickup and delivery address pins, cargo description, package count, total weight and unloading arrangements. These are service enquiry areas, not separate STA offices; suitability is checked for each booking." },
  { q: "Which vehicle can carry pumps, textile bales or machinery from Coimbatore?", a: "Lorry, truck and trailer suitability depends on cargo dimensions, weight, packing and access at both ends. STA has 6 lorries and 2 trailers of its own, supported by partnered vehicles. For machinery, include individual piece dimensions and available lifting equipment." },
  { q: "Can I enquire for freight from Coimbatore to Chennai, Kerala or Karnataka?", a: "Yes. Outbound transport enquiries originate in Coimbatore, for Chennai, Madurai, Hosur, Salem and Tiruppur in Tamil Nadu and for Kerala and Karnataka destinations. Send the exact delivery address and preferred loading date. Destinations are not branches, and an enquiry does not reserve a vehicle. Return loads towards Coimbatore are strictly subject to route availability." },
  { q: "Does port delivery include containers or international shipping?", a: "No. Goods can be delivered by road up to container yards near Cochin Port in Kochi, Kerala, after the yard and unloading arrangements are confirmed. STA trailers do not carry container loads; STA does not offer shipping or customs clearance." },
  { q: "Does STA arrange cargo insurance or accident cover?", a: "No. STA does not provide cargo insurance or accident cover. Customers should arrange their own cover for goods in transit." },
];

// Each answer links to the existing page that explains the actual service.
export const BUYER_ANSWER_GROUPS = [
  { id: "booking", title: "Transport booking & vehicle choice", answers: [
    { q: "Which vehicles does STA run, and do you carry containers?", a: "STA runs open-body lorries, trucks and trailers for full loads. We do not carry shipping containers. The vehicle is matched to your cargo weight, dimensions and access at both ends, and confirmed per booking.", path: "/open-body-lorry-coimbatore" },
    { q: "How much does lorry transport from Coimbatore cost?", a: "Every trip is quoted on enquiry, based on the vehicle, route, cargo and loading and unloading arrangements. Best prices in the market, guaranteed. Call or WhatsApp +91 94430 33055 with the cargo details and both address pins for a quote.", path: "/contact" },
    { q: "How do I choose a transporter in Coimbatore for a full load?", a: "Check the office address, vehicle suitability, loading arrangements and route confirmation before booking. STA coordinates enquiries from Podanur and has operated since 1982, with 6 lorries and 2 trailers of its own, supported by partnered vehicles. Call or WhatsApp +91 94430 33055 with your cargo and date.", path: "/transporters-in-coimbatore" },
    { q: "What does full truck load transport mean?", a: "Full truck load means a dedicated vehicle for your consignment rather than booking individual packages. Share total weight, package count, largest-piece dimensions and both address pins. The actual vehicle, permitted load and loading date must be confirmed before loading.", path: "/full-truck-load-coimbatore" },
    { q: "Should I request a lorry, truck or trailer in Coimbatore?", a: "Selection depends on cargo weight, dimensions, packing and access at both ends. Open-body lorries suit compatible packed, bagged or bundled goods; truck requests include 12/14-wheeler and 40 ft open vehicles. Machinery or equipment may need a trailer after a suitability check. No capacity is promised before review.", path: "/transportation/services/trailer-transport" },
    { q: "How early should I enquire for a transport vehicle?", a: "Enquire as early as you know the addresses, cargo and loading date. Call or WhatsApp +91 94430 33055, Monday–Saturday, 9 AM–7 PM. Vehicle availability is checked individually; an enquiry does not reserve a vehicle or promise same-day placement.", path: "/lorry-on-hire-coimbatore" },
  ] },
  { id: "factory", title: "Factories, pumps, castings & textiles", answers: [
    { q: "What does a logistics company in Coimbatore arrange for factory dispatches?", a: "STA provides road-transport coordination: reviewing cargo for a suitable lorry, truck or trailer, discussing loading times and planning full-load dispatches within Coimbatore district or from Coimbatore to Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala and Karnataka. STA does not provide warehousing, shipping or customs clearance.", path: "/transportation/services/logistics" },
    { q: "What details are needed to transport pumps, motors or foundry castings?", a: "Send the package count, dimensions and weight of each crate, pallet or casting, total consignment weight, packing and lifting points. Confirm forklift or crane arrangements and gate access at both ends. Heavy pieces are checked individually against the allotted vehicle; lifting equipment is not automatically included.", path: "/transportation/industries/engineering-pumps" },
    { q: "How do I plan textile or yarn dispatches from Sulur and Annur?", a: "Share the mill gate pin, bale or carton count, total weight, stacking limits and dispatch hours. Discuss packing and rain protection before loading an open-body vehicle. Confirm receiving hours and unloading help at the destination; no fixed daily departure is promised.", path: "/transportation/industries/textiles-yarn" },
    { q: "Can a factory arrange monthly or contract transport?", a: "Monthly and contract arrangements can be discussed for regular full-load dispatches. Share expected trip frequency, routes, typical cargo weights and dimensions, loading windows and equipment. Each arrangement depends on vehicle availability and confirmed requirements.", path: "/lorry-monthly-contract-coimbatore" },
  ] },
  { id: "traders", title: "Traders, distributors & construction sites", answers: [
    { q: "Can traders enquire for bagged goods and packed stock deliveries?", a: "Yes. Send the commodity, bag or carton count, total weight, packing and pickup and delivery pins. Discuss weather protection and who will unload at the shop or godown. Goods needing temperature control are not suited to STA's open-body vehicles.", path: "/lorry-for-traders-coimbatore" },
    { q: "What should builders share for steel, pipes or cement transport?", a: "Share bundle or bag counts, total weight, longest item length, site address, turning space and entry restrictions. Confirm loading and unloading equipment. Cement bags, bundled steel and compatible pipes can be reviewed; loose sand, gravel and liquid cargo are not suited to these vehicles.", path: "/construction-material-lorry-coimbatore" },
    { q: "Are loaders and unloading equipment included automatically?", a: "No. State the handling help needed at both ends before booking. Loaders can be discussed on request; cranes, forklifts and other equipment must be confirmed separately with the site or factory team. Do not assume the transport enquiry includes all handling arrangements.", path: "/transportation/services/loaders-packers" },
  ] },
  { id: "moving", title: "House & office moving enquiries", answers: [
    { q: "Can I enquire for a house-shifting lorry in Coimbatore?", a: "Yes. Share both address pins, moving date, an item list, approximate dimensions and the handling help needed. Mention floors, stairs, lift access and where the lorry can park. Vehicle suitability and loaders are checked before confirmation; do not assume every packing or moving task is included.", path: "/house-shifting-lorry-coimbatore" },
    { q: "What should I prepare for an office relocation enquiry?", a: "List desks, cabinets, packed cartons and any heavy equipment with dimensions and weights where known. Share loading access, building entry hours, floor and lift details and the receiving address. Discuss packing and loading help separately before booking transport.", path: "/transportation/services/loaders-packers" },
    { q: "Does a house or office moving enquiry include packing and insurance?", a: "Confirm the handling and packing assistance needed before booking; a transport enquiry alone does not include every moving service. Prepare suitable packing for fragile items and discuss safe loading arrangements. STA does not provide cargo insurance or accident cover, so customers arrange their own cover.", path: "/house-shifting-lorry-coimbatore" },
  ] },
  { id: "routes", title: "Routes to and from Coimbatore & safe transport planning", answers: [
    { q: "Can I book goods transport from Coimbatore to Chennai, Kerala or Bangalore?", a: "Enquire for dedicated road transport from Coimbatore to Tamil Nadu destinations such as Chennai, Madurai, Hosur, Salem and Tiruppur, Kerala destinations such as Palakkad, Thrissur and Kochi, or Karnataka destinations such as Bangalore, Mysuru and Mangaluru. Send the exact delivery gate address, cargo and loading date. Destinations are not STA branches; vehicle suitability and availability are confirmed per booking.", path: "/transportation/from-coimbatore" },
    { q: "Are Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala or Karnataka return loads to Coimbatore guaranteed?", a: "No. Return loads towards Coimbatore from Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala or Karnataka are strictly subject to route availability and vehicle suitability. Share the pickup town, cargo, weight and date. An outbound booking does not guarantee a reverse journey, and there is no fixed return departure schedule.", path: "/transportation/services/return-load" },
    { q: "How long does a trip from Coimbatore take?", a: "Timing is planned for each job according to your requirement, the vehicle available on the day and the loading and unloading time, and is confirmed when the vehicle is booked.", path: "/transportation/from-coimbatore" },
    { q: "Are delivery dates and cargo insurance guaranteed?", a: "No. Transit estimates depend on road, traffic, weather, permits, site access and loading or unloading time. STA does not provide cargo insurance or accident cover; customers arrange their own cover. Confirm the agreed loading plan and suitable packing before handing over goods.", path: "/transportation" },
  ] },
];

export function buyerFaqSchema(groups = BUYER_ANSWER_GROUPS) {
  return {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: groups.flatMap(group => group.answers.map(answer => ({
      "@type": "Question", name: answer.q,
      acceptedAnswer: { "@type": "Answer", text: answer.a },
    }))),
  };
}

export function transportAnswerReference() {
  return [
    "# STA Corporate Solutions — Coimbatore transport answers",
    "First-party answers, not third-party endorsements. Source: https://sta-corporate.in/local-citations",
    `Office: ${office.address}. Call or WhatsApp ${office.phone}. Transport since 1982.`,
    "Coverage: Coimbatore district and dedicated Coimbatore-origin routes to Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala and Karnataka. Destinations are not branches.",
    ...BUYER_ANSWER_GROUPS.flatMap(group => [
      `\n## ${group.title}`,
      ...group.answers.map(answer => `\nQ: ${answer.q}\nA: ${answer.a}\nService reference: ${office.website.replace(/\/$/, "")}${answer.path}`),
    ]),
    "\nLocal office and citation answers",
    ...CITATION_ANSWERS.map(answer => `\nQ: ${answer.q}\nA: ${answer.a}`),
  ].join("\n") + "\n";
}

export function citationBusinessSchema() {
  return {
    "@type": "LocalBusiness",
    "@id": `${office.website}#localbusiness`,
    name: office.name,
    telephone: office.phone,
    email: office.email,
    url: office.website,
    foundingDate: "1982",
    image: `${office.website}logo.png`,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "19:00",
    },
    address: { "@type": "PostalAddress", streetAddress: "No 10/135-G, Gurusamy Pillai St Extn, Podanur", addressLocality: "Coimbatore", addressRegion: "Tamil Nadu", postalCode: "641023", addressCountry: "IN" },
    areaServed: SEARCH_SERVICE_AREAS,
    hasMap: OFFICE_MAPS_URL,
  };
}