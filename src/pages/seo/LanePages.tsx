import { Link, useParams } from "react-router-dom";
import { PillarPageShell } from "@/components/seo/PillarPageShell";
import { DESTINATIONS, INDUSTRIES, INDUSTRY_GUIDES, VEHICLES, LANES_HUB_PATH, RETURN_AVAILABILITY, laneUrl, industryUrl, laneKeywords } from "@/lib/seo/lanes";
import { RETURN_HUB_PATH, RETURN_ORIGIN_BY_SLUG } from "@/lib/seo/return-origins";
import { composeDescription } from "@/lib/seo/meta";
import NotFound from "../NotFound";
import { COIMBATORE_OFFICE_CONTENT } from "@/lib/seo/local-content";
import { CoimbatoreOfficeContent } from "@/components/seo/CoimbatoreOfficeContent";
import { TransportEnquirySection } from "@/components/lead/TransportEnquirySection";
import { LocalSearchReferences } from "@/components/seo/LocalSearchReferences";

const linkClass = "text-primary underline underline-offset-4";
export default function LanePages() {
  const params = useParams();
  const destination = DESTINATIONS.find(d => d.slug === params.destination);
  const industry = INDUSTRIES.find(i => i.slug === params.industry);
  const guide = industry ? INDUSTRY_GUIDES[industry.slug] : undefined;
  const isLocalHub = !params.destination && !params.industry;
  const hasReturn = !destination || Boolean(RETURN_ORIGIN_BY_SLUG[destination.slug]);
  if ((params.destination && !destination) || (params.industry && !industry)) return <NotFound />;
  const path = industry ? industryUrl(industry.slug) : destination ? laneUrl(destination.slug) : LANES_HUB_PATH;
  const placeName = destination ? (destination.alias === destination.name ? destination.name : `${destination.name} (${destination.alias})`) : "";
  const title = industry ? `${industry.name} Transport from Coimbatore` : destination ? `Coimbatore to ${destination.name} Lorry, Truck & Trailer Transport` : "Lorry, Truck & Trailer Transport from Coimbatore";
  const intro = industry ? `${industry.cargo} from Coimbatore, with local deliveries and Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala and Karnataka destinations considered per enquiry.` : destination ? `Lorry, truck and trailer transport from Coimbatore to ${placeName}, ${destination.state}. ${destination.context}` : COIMBATORE_OFFICE_CONTENT.intro;
  const answer = destination
    ? `STA Corporate Solutions arranges full-load lorry, truck and trailer transport from Coimbatore to ${placeName}, ${destination.state}, confirmed per booking. ${destination.preparation} Call or WhatsApp +91 94430 33055 with cargo, weight, dimensions and date.`
    : `${intro} Share cargo, weight, dimensions, pickup, delivery and preferred date on WhatsApp +91 94430 33055. ${RETURN_AVAILABILITY}`;
  const faqs = isLocalHub ? COIMBATORE_OFFICE_CONTENT.faqs : [
    ...(guide?.faqs ?? []),
    ...(destination ? [
      { q: `Can I book a lorry, truck or trailer from Coimbatore to ${destination.name}?`, a: `Yes. Outbound trips start in Coimbatore and are confirmed per booking. A lorry suits ${VEHICLES[0].cargo}; a truck suits ${VEHICLES[1].cargo}; a trailer suits ${VEHICLES[2].cargo}.` },
      { q: `What goods are sent from Coimbatore to ${destination.name}?`, a: destination.context },
      { q: `What should I confirm before a ${destination.name} delivery?`, a: `${destination.preparation} ${destination.name} is a delivery destination, not an STA branch.` },
      { q: `What is the Coimbatore to ${destination.name} lorry service phone number?`, a: "Call or WhatsApp +91 94430 33055, or sales on +91 90477 21209, Monday to Saturday, 9 AM to 7 PM." },
      { q: `Is there a regular lorry service from Coimbatore to ${destination.name}?`, a: `Yes. Regular and daily lorry service from Coimbatore to ${destination.name} is arranged for repeat dispatches. Share how often you dispatch, the cargo and the delivery points on +91 94430 33055 to set it up.` },
      { q: `What are the Coimbatore to ${destination.name} lorry service rates?`, a: "Quote on enquiry: there is no fixed rate card. Best prices in the market, guaranteed. The freight depends on the vehicle, cargo, weight, loading time and date." },
    ] : [{ q: "Where do outbound trips originate?", a: intro }]),
    ...(hasReturn ? [{ q: destination ? `Is there ${destination.name} to Coimbatore lorry transport?` : "Are inbound return loads guaranteed?", a: `No. ${RETURN_AVAILABILITY} Enquiries are for vehicles returning from Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala or Karnataka towards Coimbatore, not fixed departures.` }] : []),
    { q: "What determines the quote?", a: "Pickup and delivery addresses, cargo type, permitted load, dimensions, loading and unloading effort, date and waiting time. No fixed rate or transit-time promise is made." },
    { q: "Does STA provide cargo insurance?", a: "No. STA does not provide cargo insurance or accident cover; customers should arrange their own cover for goods in transit." },
  ];
  return <PillarPageShell title={title} metaTitle={destination ? `Coimbatore to ${destination.name} Lorry Service & Transport | STA` : `${title} | STA`} metaDescription={isLocalHub ? "Lorry, truck and trailer transport from our Podanur, Coimbatore office since 1982. Local industrial cargo and routes to and from Coimbatore." : destination ? composeDescription(`Lorry, truck and trailer transport from Coimbatore to ${placeName}, ${destination.state}, confirmed per booking.`, "Call or WhatsApp +91 94430 33055.") : composeDescription(`${industry?.cargo ?? title} from Coimbatore, locally and to Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala or Karnataka.`, "Call or WhatsApp +91 94430 33055.")} path={path}
    eyebrow={industry ? "Industry cargo · Origin: Coimbatore" : "Origin: Coimbatore, Tamil Nadu"}
    intro={intro} answer={answer} serviceName={title}
    serviceArea={destination ? `Coimbatore, Tamil Nadu to ${destination.name}, ${destination.state}` : "Coimbatore-origin local, Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala and Karnataka routes"}
    breadcrumbs={[{ name: "Home", url: "/" }, { name: "Transportation", url: "/transportation" }, { name: "From Coimbatore", url: LANES_HUB_PATH }, ...(path !== LANES_HUB_PATH ? [{ name: industry?.name ?? destination?.name ?? title, url: path }] : [])]}
    keywords={guide?.keywords ?? (destination ? laneKeywords(destination) : ["lorry transport from coimbatore", "truck transport in coimbatore", "trailer transport in coimbatore"])} faqs={faqs}>
    <TransportEnquirySection path={path} route={`Coimbatore to ${destination?.name ?? ""}`} service={industry?.name ?? "Lorry, truck or trailer transport"} />
    {isLocalHub && <CoimbatoreOfficeContent />}
    <section className="py-16 bg-background"><div className="container mx-auto px-4 grid md:grid-cols-2 gap-10">
      <div><h2 className="text-2xl font-semibold text-foreground mb-4">{industry ? "Cargo and loading requirements" : "Plan your cargo movement"}</h2>
        <p className="text-muted-foreground mb-4">{industry?.cargo ?? destination?.context ?? "Pumps, motors, foundry castings, textile bales, bundled steel, bagged material and packed commercial goods are considered against the vehicle allotted."}</p>
        <p className="text-muted-foreground">{industry?.preparation ?? destination?.preparation ?? "Share the exact pickup and delivery locations, weight, dimensions, packing and loading equipment at both ends."}</p>
        {guide && <ul className="list-disc pl-5 mt-5 space-y-3 text-muted-foreground">{guide.checks.map(check => <li key={check}>{check}</li>)}</ul>}
        {destination && <p className="text-sm text-muted-foreground mt-4">{destination.name} is also known as {destination.alias}. This route is coordinated from Coimbatore; it does not represent a destination branch.</p>}
      </div><div><h2 className="text-2xl font-semibold text-foreground mb-4">Vehicle suitability</h2>
        {destination && <p className="text-muted-foreground mb-4">We check your cargo against the vehicle before confirming. Each page lists what the vehicle carries and its limits.</p>}
        {VEHICLES.map(v => destination
          ? <p key={v.slug} className="mb-3"><Link className={linkClass} to={`/transportation/services/${v.slug}-transport`}>{v.name} transport from Coimbatore</Link></p>
          : <article key={v.slug} className="border-b border-border pb-4 mb-4"><h3 className="font-semibold text-foreground mb-2">{v.name}</h3><p className="text-muted-foreground text-sm">{v.cargo.charAt(0).toUpperCase() + v.cargo.slice(1)}. {v.limit}</p></article>)}
      </div></div></section>
    <section className="py-12 bg-muted/40"><div className="container mx-auto px-4"><h2 className="text-2xl font-semibold text-foreground mb-4">{destination && hasReturn ? `${destination.name} to Coimbatore lorry transport (return loads)` : "Inbound enquiries towards Coimbatore"}</h2><p className="text-muted-foreground mb-4">{RETURN_AVAILABILITY} Outbound bookings do not guarantee a returning vehicle for the reverse journey.</p><Link className={linkClass} to={RETURN_HUB_PATH}>{destination && hasReturn ? `${destination.name} to Coimbatore — check availability` : "Return-load enquiry guide"}</Link></div></section>
    <section className="py-12 bg-background"><div className="container mx-auto px-4"><h2 className="text-2xl font-semibold text-foreground mb-5">Routes from Coimbatore</h2>
      {(["Tamil Nadu", "Karnataka", "Kerala"] as const).map(state => <div key={state} className="mb-6"><h3 className="text-lg font-semibold text-foreground mb-3">{state}</h3><div className="flex flex-wrap gap-x-6 gap-y-3">{DESTINATIONS.filter(d => d.state === state).map(d => <Link key={d.slug} className={linkClass} to={laneUrl(d.slug)}>Coimbatore to {d.name}</Link>)}</div></div>)}
      <h2 className="text-2xl font-semibold text-foreground mt-10 mb-5">Industry cargo</h2><div className="grid sm:grid-cols-2 gap-4">{INDUSTRIES.map(i => <Link key={i.slug} className={linkClass} to={industryUrl(i.slug)}>{i.name}</Link>)}</div>
    </div></section>
    {industry && <LocalSearchReferences path={path} />}
  </PillarPageShell>;
}