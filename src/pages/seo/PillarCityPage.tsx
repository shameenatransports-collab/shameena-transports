import { useParams, useLocation, Link, Navigate } from "react-router-dom";
import { getPillar } from "@/lib/seo/pillars";
import { getCity, CITIES } from "@/lib/seo/cities";
import {
  PillarPageShell,
} from "@/components/seo/PillarPageShell";
import {
  pillarUrl,
  pillarCityUrl,
  pillarSubUrl,
} from "@/lib/seo/slugs";
import NotFound from "../NotFound";
import { COIMBATORE_OFFICE_CONTENT, localPageContent, districtTransportFaqs } from "@/lib/seo/local-content";
import { LocalSearchReferences } from "@/components/seo/LocalSearchReferences";
import { CoimbatoreOfficeContent } from "@/components/seo/CoimbatoreOfficeContent";
import { ArrowUpRight } from "lucide-react";
import { TransportEnquirySection } from "@/components/lead/TransportEnquirySection";
import { DESTINATIONS, laneUrl, LANES_HUB_PATH } from "@/lib/seo/lanes";

/**
 * Programmatic city page for any pillar.
 * Route: /:pillar/:city  (e.g. /transportation/coimbatore)
 * Pillar is inferred from the first path segment.
 */
export default function PillarCityPage() {
  const { city: citySlug } = useParams();
  const location = useLocation();
  const pillarId = location.pathname.split("/").filter(Boolean)[0];
  const pillar = getPillar(pillarId);
  const city = getCity(citySlug);

  if (!pillar) return <Navigate to="/" replace />;
  if (!city) return <NotFound />;


  const path = pillarCityUrl(pillar, city.slug);
  const content = localPageContent(pillar, city);
  const { metaTitle, metaDescription } = content;
  const keywords = city.slug === "coimbatore"
    ? ["transporters in coimbatore", "road logistics coimbatore", "lorry transport coimbatore", "truck transport coimbatore", "trailer transport coimbatore", "coimbatore transport office"]
    : [content.heading.toLowerCase(), `${pillar.shortName.toLowerCase()} ${city.name.toLowerCase()}`];
  const faqs = city.slug === "coimbatore" ? COIMBATORE_OFFICE_CONTENT.faqs : districtTransportFaqs(city);

  return (
    <PillarPageShell
      title={content.heading}
      metaTitle={metaTitle}
      metaDescription={metaDescription}
      heroAccent={`${city.stateName} · ${city.region}`}
      path={path}
      eyebrow={`${pillar.name} · ${city.name}`}
      intro={content.intro}
      stats={[content.heritage, { value: "Coimbatore", label: "Based in" }, { value: city.name, label: "Enquiries from" }]}
      breadcrumbs={[
        { name: "Home", url: "/" },
        { name: pillar.name, url: pillarUrl(pillar) },
        { name: city.name, url: path },
      ]}
      serviceName={city.slug === "coimbatore" ? "Coimbatore goods transport and road logistics" : `${pillar.name} in ${city.name}`}
      serviceArea={`${city.name}, ${city.stateName}, India`}
      answer={city.slug === "coimbatore" ? "STA Corporate Solutions is a Podanur-based goods-transport business serving Coimbatore since 1982. Enquire for lorry, truck or trailer transport of pumps, motors, castings, textiles and packed commercial goods within Coimbatore district or from Coimbatore to Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala and Karnataka. Call or WhatsApp +91 94430 33055 with both addresses, cargo weight, dimensions and loading date; vehicle suitability and availability are checked before booking." : `STA Corporate Solutions provides open-body lorry transport for pickups in ${city.name}${content.typical ? `, including ${content.typical}` : ""}. Call or WhatsApp +91 94430 33055 with cargo, weight and date to confirm the vehicle and freight.`}
      faqs={faqs}
      keywords={keywords}
    >
      <TransportEnquirySection path={path} city={city.name} route={`${city.name} to `} service="Goods transport" />
      {city.slug === "coimbatore" && <CoimbatoreOfficeContent />}
      {city.slug === "coimbatore" && (
        <section className="py-12 md:py-16 bg-muted/40" aria-label="Coimbatore road logistics planning">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-semibold text-foreground mb-4">{COIMBATORE_OFFICE_CONTENT.roadLogistics.heading}</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">{COIMBATORE_OFFICE_CONTENT.roadLogistics.description}</p>
            <ol className="grid md:grid-cols-3 gap-6 list-decimal list-inside">
              {COIMBATORE_OFFICE_CONTENT.roadLogistics.steps.map(step => <li key={step.title} className="rounded-lg border border-border bg-background p-5 font-semibold text-foreground"><span>{step.title}</span><p className="mt-3 font-normal text-muted-foreground leading-relaxed">{step.detail}</p></li>)}
            </ol>
            <h3 className="text-xl font-semibold text-foreground mt-10 mb-3">From Coimbatore to Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala and Karnataka</h3>
            <p className="text-muted-foreground leading-relaxed mb-5">Choose the actual delivery city for route-specific cargo and access guidance. These are outbound enquiry destinations, not STA branches or scheduled departures. Return journeys towards Coimbatore are strictly subject to route availability.</p>
            <div className="flex flex-wrap gap-x-6 gap-y-3">{DESTINATIONS.map(destination => <Link key={destination.slug} to={laneUrl(destination.slug)} className="text-primary underline underline-offset-4">Coimbatore to {destination.alias === "Bengaluru" ? destination.alias : destination.name}</Link>)}</div>
            <Link to={LANES_HUB_PATH} className="inline-block mt-5 text-primary underline underline-offset-4">All transport routes from Coimbatore</Link>
          </div>
        </section>
      )}
      {/* Towns link to the service pages; only the Coimbatore hub repeats their summaries. */}
      {!city.hub && (
        <section className="py-12 md:py-16 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-semibold text-foreground mb-3">Transport services for {city.name} pickups</h2>
            <p className="text-muted-foreground mb-5">Each page explains what the vehicle carries, its limits and what to tell us for a quote.</p>
            <div className="flex flex-wrap gap-x-6 gap-y-3">{pillar.sub.map((s) => <Link key={s.slug} to={pillarSubUrl(pillar, s.slug)} className="text-primary underline underline-offset-4">{s.shortName}</Link>)}</div>
          </div>
        </section>
      )}
      {city.hub && <section className="py-20 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mb-12">
            <span className="text-eyebrow text-primary">{pillar.subLabel}s in {city.name}</span>
            <h2 className="text-display-lg text-foreground mt-3">
              {pillar.subLabel} options for {city.name} clients
            </h2>
          </div>
          <div className="grid grid-fill sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {pillar.sub.map((s) => (
              <Link
                key={s.slug}
                to={pillarSubUrl(pillar, s.slug)}
                className="group rounded-lg border border-border/60 bg-card p-6 hover:border-primary/40 transition-opacity hover:opacity-90"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-semibold text-foreground leading-tight">{s.shortName}</h3>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <p className="text-sm text-muted-foreground line-clamp-3">{s.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>}

      <section className="py-16 md:py-20 bg-muted/40">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-display-lg text-foreground mb-5">Planning your enquiry from {city.name}</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">{content.localNote}</p>
            <p className="text-muted-foreground leading-relaxed mb-4">{content.boundary}</p>
            <p className="text-sm text-muted-foreground">{content.heritage.description}</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-4">What to share before a quote</h2>
            <ul className="list-disc pl-5 space-y-3 text-muted-foreground">{content.preparation.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>
      </section>
      {pillar.id === "transportation" && city.slug === "coimbatore" && (
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-semibold text-foreground mb-3">Lorry, truck and trailer across Coimbatore</h2>
            <p className="text-muted-foreground mb-4">For companies and individuals in every part of the city.</p>
            <Link to="/transportation/coimbatore/areas" className="text-primary underline underline-offset-4">Browse Coimbatore areas and customer types</Link>
          </div>
        </section>
      )}
      {!city.hub && (
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-semibold text-foreground mb-3">Beyond {city.name}</h2>
            <p className="text-muted-foreground mb-4">Local connections: {content.connections}. Journeys between Coimbatore and Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala and Karnataka are confirmed per booking.</p>
            <Link to={LANES_HUB_PATH} className="text-primary underline underline-offset-4">Routes from Coimbatore</Link>
          </div>
        </section>
      )}
      {/* Nearby city links */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <p className="text-eyebrow text-primary mb-4">{pillar.name} in Coimbatore district</p>
          <div className="flex flex-wrap gap-2">
            {CITIES.filter((c) => c.slug !== city.slug).map((c) => (
              <Link
                key={c.slug}
                to={pillarCityUrl(pillar, c.slug)}
                className="px-4 py-2 rounded-full border border-border/60 text-sm text-foreground/80 hover:border-primary hover:text-primary transition-colors"
              >
                {pillar.shortName} in {c.name}
              </Link>
            ))}
            <Link
              to={pillarUrl(pillar)}
              className="px-4 py-2 rounded-full bg-foreground text-background text-sm font-medium"
            >
              All {pillar.name} →
            </Link>
            <Link to="/service-areas" className="px-4 py-2 text-primary underline">Coimbatore directory</Link>
          </div>
        </div>
      </section>
      <LocalSearchReferences path={path} />
    </PillarPageShell>
  );
}
