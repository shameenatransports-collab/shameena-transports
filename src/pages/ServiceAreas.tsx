import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { CTASection } from "@/components/home/CTASection";
import { CITIES } from "@/lib/seo/cities";
import { PILLARS } from "@/lib/seo/pillars";
import { pillarCityUrl, canonical } from "@/lib/seo/slugs";
import { MapPin, ArrowUpRight } from "lucide-react";

const states = ["Coimbatore"];
export default function ServiceAreas() {
  return <>
    <Helmet>
      <title>Coimbatore, Tamil Nadu, Kerala & Karnataka Transport | STA</title>
      <meta name="description" content="Coimbatore district lorry, truck and trailer enquiries, plus Tamil Nadu, Kerala and Karnataka routes from Podanur. Confirm availability by Call or WhatsApp." />
      <link rel="canonical" href={canonical("/service-areas")} />
      <meta property="og:title" content="Coimbatore, Tamil Nadu, Kerala & Karnataka Transport | STA" />
      <meta property="og:description" content="Coimbatore district transport and Tamil Nadu, Kerala and Karnataka route enquiries, coordinated from our Podanur office." />
      <meta property="og:url" content={canonical("/service-areas")} />
      <meta property="og:type" content="website" />
    </Helmet>
    <Layout>
      <section className="bg-primary pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="container mx-auto px-4">
          <p className="text-primary-foreground/80 mb-4">Coimbatore District</p>
          <h1 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-6">Coimbatore service directory</h1>
          <p className="text-lg text-primary-foreground/90">Goods transport, trucks on hire and loaders & packers. Enquiries are coordinated from our Podanur, Coimbatore office; these city pages do not represent local branches.</p>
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
      <section className="py-12 bg-background border-t border-border"><div className="container mx-auto px-4"><h2 className="text-2xl font-semibold text-foreground mb-4">Transport from Coimbatore</h2><p className="text-muted-foreground mb-5">Lorry, truck and trailer enquiries from Coimbatore to Tamil Nadu, Kerala and Karnataka. Vehicle suitability and freight are confirmed per booking. Inbound return loads are strictly subject to route availability.</p><div className="flex flex-wrap gap-x-6 gap-y-3"><Link to="/transportation/from-coimbatore" className="text-primary underline">Routes from Coimbatore</Link><Link to="/transportation/services/lorry-transport" className="text-primary underline">Lorry transport</Link><Link to="/transportation/services/truck-transport" className="text-primary underline">Truck transport</Link><Link to="/transportation/services/trailer-transport" className="text-primary underline">Trailer transport</Link><Link to="/transportation/services/return-load" className="text-primary underline">Inbound availability enquiries</Link></div></div></section>
      <CTASection />
    </Layout>
  </>;
}
