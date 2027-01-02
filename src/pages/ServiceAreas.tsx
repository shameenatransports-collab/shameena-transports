import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { CTASection } from "@/components/home/CTASection";
import { CITIES } from "@/lib/seo/cities";
import { PILLARS } from "@/lib/seo/pillars";
import { pillarCityUrl, canonical } from "@/lib/seo/slugs";
import { INTENTS, INTENT_PATHS } from "@/lib/seo/intents";
import { SERVICE_HOME, serviceUrl } from "@/lib/seo/merged-pages";
import { DESTINATIONS, INDUSTRIES, LANES_HUB_PATH, laneUrl, industryUrl } from "@/lib/seo/lanes";
import { AREAS, AREAS_HUB_PATH } from "@/lib/seo/coimbatore-coverage";
import { MapPin, ArrowUpRight } from "lucide-react";

const states = ["Coimbatore"];

const HIRE_PAGES = INTENTS.map((i) => ({ to: INTENT_PATHS(i.slug), label: i.h1 }));
const SERVICE_PAGES = PILLARS.flatMap((p) => p.sub.filter((s) => !SERVICE_HOME[s.slug]).map((s) => ({ to: serviceUrl(s.slug), label: s.name })));
const CARGO_PAGES = INDUSTRIES.map((i) => ({ to: industryUrl(i.slug), label: `${i.name} transport` }));
const ROUTE_PAGES = DESTINATIONS.map((d) => ({ to: laneUrl(d.slug), label: `Coimbatore to ${d.name}` }));
const SERVICE_LIST = [
  { heading: "Lorry, truck and trailer hire", items: HIRE_PAGES },
  { heading: "Transport services", items: SERVICE_PAGES },
  { heading: "Cargo types", items: CARGO_PAGES },
  { heading: "Routes to and from Coimbatore", items: [{ to: LANES_HUB_PATH, label: "All routes from Coimbatore" }, ...ROUTE_PAGES] },
];
export default function ServiceAreas() {
  return <>
    <Helmet>
      <title>Lorry, Truck & Trailer Transport Services List, Coimbatore | STA</title>
      <meta name="description" content="Full list of STA transport services in Coimbatore: lorry, truck and trailer hire, services by cargo, Coimbatore areas and routes to and from Coimbatore. Call +91 94430 33055." />
      <link rel="canonical" href={canonical("/service-areas")} />
      <meta property="og:title" content="Transport Services List, Coimbatore | STA" />
      <meta property="og:description" content="Coimbatore district transport and routes to and from Coimbatore, coordinated from our Podanur office." />
      <meta property="og:url" content={canonical("/service-areas")} />
      <meta property="og:type" content="website" />
    </Helmet>
    <Layout>
      <section className="bg-primary pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="container mx-auto px-4">
          <p className="text-primary-foreground/80 mb-4">Coimbatore District</p>
          <h1 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-6">Transport services list, Coimbatore</h1>
          <p className="text-lg text-primary-foreground/90">Goods transport, trucks on hire and loaders & packers. Enquiries are coordinated from our Podanur, Coimbatore office; these city pages do not represent local branches.</p>
        </div>
      </section>
      <section aria-labelledby="service-list" className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <h2 id="service-list" className="text-2xl md:text-3xl font-semibold text-foreground mb-3">All STA transport services</h2>
          <p className="text-muted-foreground mb-8 max-w-3xl">Every service below is booked through our Podanur, Coimbatore office. Call or WhatsApp <a href="tel:+919443033055" className="text-primary underline">+91 94430 33055</a> or see the <Link to="/contact" className="text-primary underline">lorry transport contact number</Link> page.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICE_LIST.map((group) => <div key={group.heading} className="min-w-0">
              <h3 className="text-lg font-semibold text-foreground mb-3">{group.heading}</h3>
              <ul className="space-y-2 text-sm">{group.items.map((item) => <li key={item.to}><Link to={item.to} className="text-primary hover:underline">{item.label}</Link></li>)}</ul>
            </div>)}
          </div>
          <h3 className="text-lg font-semibold text-foreground mt-10 mb-3">Coimbatore areas covered</h3>
          <p className="text-sm text-muted-foreground max-w-4xl">{AREAS.map((a) => a.name).join(", ")}. <Link to={AREAS_HUB_PATH} className="text-primary underline">What to share for pickups in your area</Link>.</p>
        </div>
      </section>
      <nav aria-label="Districts" className="container mx-auto px-4 py-8 flex flex-wrap gap-x-6 gap-y-3">{states.map(state => <a key={state} href={`#${state.toLowerCase().replace(/ /g, "-")}`} className="text-primary underline underline-offset-4">{state}</a>)}</nav>
      {states.map(state => <section key={state} id={state.toLowerCase().replace(/ /g, "-")} className="py-12 border-t border-border scroll-mt-28">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-8">{state} District</h2>
          <div className="grid grid-fill sm:grid-cols-2 lg:grid-cols-3 gap-8">{CITIES.filter(city => city.district === state).map(city => <article key={city.slug} className="border-b border-border pb-6 min-w-0">
            <h3 className="text-xl font-semibold text-foreground flex items-center gap-2 mb-3"><MapPin className="h-4 w-4 text-primary shrink-0" />{city.name}</h3>
            <p className="text-sm text-muted-foreground mb-4">{city.region}, Tamil Nadu</p>
            <div className="space-y-3">{PILLARS.map(pillar => <Link key={pillar.id} to={pillarCityUrl(pillar, city.slug)} className="flex items-center justify-between gap-3 text-sm text-primary hover:underline"><span>{pillar.name} in {city.name}</span><ArrowUpRight className="h-4 w-4 shrink-0" /></Link>)}</div>
          </article>)}</div>
        </div>
      </section>)}
      <section className="py-12 bg-muted/40"><div className="container mx-auto px-4"><h2 className="text-2xl font-semibold text-foreground mb-4">Confirm your requirements before engagement</h2><p className="text-muted-foreground mb-4">Transport routes, vehicle suitability and loading dates are confirmed per booking.</p><Link to="/transportation" className="text-primary underline">Explore all services</Link></div></section>
      <section className="py-12 bg-background border-t border-border"><div className="container mx-auto px-4"><h2 className="text-2xl font-semibold text-foreground mb-4">Transport from Coimbatore</h2><p className="text-muted-foreground mb-5">Lorry, truck and trailer enquiries from Coimbatore to Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala and Karnataka. Vehicle suitability and freight are confirmed per booking. Inbound return loads are strictly subject to route availability.</p><div className="flex flex-wrap gap-x-6 gap-y-3"><Link to="/transportation/from-coimbatore" className="text-primary underline">Routes from Coimbatore</Link><Link to="/transportation/services/lorry-transport" className="text-primary underline">Lorry transport</Link><Link to="/transportation/services/truck-transport" className="text-primary underline">Truck transport</Link><Link to="/transportation/services/trailer-transport" className="text-primary underline">Trailer transport</Link><Link to="/transportation/services/return-load" className="text-primary underline">Inbound availability enquiries</Link><Link to="/transportation/coimbatore/areas" className="text-primary underline">Coimbatore areas we cover (Podanur, Saravanampatti, Irugur and more)</Link><Link to="/contact" className="text-primary underline">Lorry transport contact number</Link></div></div></section>
      <CTASection />
    </Layout>
  </>;
}
