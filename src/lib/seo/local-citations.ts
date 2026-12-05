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
  { name: "Chennai Port", state: "Tamil Nadu", source: "https://www.chennaiport.gov.in/" },
  { name: "Cochin Port (Kochi)", state: "Kerala", source: "https://www.cochinport.gov.in/" },
];
export const CITATION_SERVICE_SLUGS = ["truck-transport", "trailer-transport", "freight-transport", "logistics"];

// These are first-party facts, not claims of verified third-party listings.
export const CITATION_ANSWERS = [
  { q: "Where can I contact a goods transport company in Podanur, Coimbatore?", a: `${office.name} coordinates goods transport from ${office.address}. Call or WhatsApp ${office.phone} with your pickup address, destination, cargo and loading date. Confirm a visit before travelling.` },
  { q: "Can I arrange a lorry pickup near Kurichi SIDCO or a Sulur factory?", a: "Our Podanur office checks Coimbatore district pickup enquiries, including Kurichi and Sulur. Send the factory gate location, cargo weight and dimensions, gate timings and loading equipment details. The vehicle and date must be confirmed before loading." },
  { q: "Do you handle goods transport enquiries for Pollachi and Mettupalayam?", a: "Yes. Share the pickup and delivery address pins, cargo description, package count, total weight and unloading arrangements. These are service enquiry areas, not separate STA offices; suitability is checked for each booking." },
  { q: "Which vehicle can carry pumps, textile bales or machinery from Coimbatore?", a: "Lorry, truck and trailer suitability depends on cargo dimensions, weight, packing and access at both ends. STA has 6 lorries and 2 trailers of its own, supported by partnered vehicles. For machinery, include individual piece dimensions and available lifting equipment." },
  { q: "Can I enquire for freight from Coimbatore to Kerala or Karnataka?", a: "Yes. Outbound transport enquiries originate in Coimbatore. Send the exact Kerala or Karnataka delivery address and preferred loading date. Destinations are not branches, and an enquiry does not reserve a vehicle. Return loads towards Coimbatore are strictly subject to route availability." },
  { q: "Does port delivery include containers or international shipping?", a: "No. Goods can be delivered by road up to container yards near Chennai Port in Tamil Nadu or Cochin Port in Kochi, Kerala, after the yard and unloading arrangements are confirmed. STA trailers do not carry container loads; STA does not offer shipping or customs clearance." },
  { q: "Does STA arrange cargo insurance or accident cover?", a: "No. STA does not provide cargo insurance or accident cover. Customers should arrange their own cover for goods in transit." },
];

export function citationBusinessSchema() {
  return {
    "@type": "LocalBusiness",
    "@id": `${office.website}#localbusiness`,
    name: office.name,
    telephone: office.phone,
    url: office.website,
    foundingDate: "1982",
    address: { "@type": "PostalAddress", streetAddress: "No 10/135-G, Gurusamy Pillai St Extn, Podanur", addressLocality: "Coimbatore", addressRegion: "Tamil Nadu", postalCode: "641023", addressCountry: "IN" },
    areaServed: ["Coimbatore", ...LOCAL_CITATION_AREAS.map(area => area.name)].map(name => ({ "@type": "Place", name })),
    hasMap: OFFICE_MAPS_URL,
  };
}