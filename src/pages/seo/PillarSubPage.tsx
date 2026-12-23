import { RETURN_ORIGINS } from "@/lib/seo/return-origins";
import { DESTINATIONS, laneUrl } from "@/lib/seo/lanes";
import { SERVICE_HOME } from "@/lib/seo/merged-pages";
import { composeDescription } from "@/lib/seo/meta";
import NotFound from "../NotFound";
import { practiceHeritage } from "@/lib/seo/local-content";
import { useParams, useLocation, Link, Navigate } from "react-router-dom";
import { getPillar, getSub } from "@/lib/seo/pillars";
import { CITIES } from "@/lib/seo/cities";
import { PillarPageShell } from "@/components/seo/PillarPageShell";
import { pillarUrl, pillarSubUrl, pillarCityUrl } from "@/lib/seo/slugs";
import { CoimbatoreOfficeContent } from "@/components/seo/CoimbatoreOfficeContent";
import { LocalCitationsLink } from "@/components/seo/LocalCitationsLink";
import { COIMBATORE_OFFICE_CONTENT as office } from "@/lib/seo/local-content";
import { CITATION_SERVICE_SLUGS, OFFICE_MAPS_URL } from "@/lib/seo/local-citations";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { TransportEnquirySection } from "@/components/lead/TransportEnquirySection";

/**
 * Programmatic pillar sub-service page (no city).
 * Route: /:pillar/(services|products|practice|programs|categories)/:sub
 */

export default function PillarSubPage() {
  const { sub: subSlug } = useParams();
  const location = useLocation();
  const pillarId = location.pathname.split("/").filter(Boolean)[0];
  const pillar = getPillar(pillarId);
  if (!pillar) return <Navigate to="/" replace />;
  const sub = subSlug ? getSub(pillar, subSlug) : undefined;
  if (subSlug && SERVICE_HOME[subSlug]) return <Navigate to={SERVICE_HOME[subSlug]} replace />;
  if (!sub) return <NotFound />;

  const path = pillarSubUrl(pillar, sub.slug);
  const isLocalCore = pillar.id === "transportation" && CITATION_SERVICE_SLUGS.includes(sub.slug);
  const metaTitle = isLocalCore ? `${sub.shortName} in Coimbatore | Podanur Office | STA` : sub.slug === "return-load" ? "Return Load to Coimbatore | STA" : `${sub.shortName} in Coimbatore | STA`;
  const metaDescription = sub.metaDescription ?? composeDescription(sub.description, "Call or WhatsApp +91 94430 33055.");
  const keywords = sub.keywords;

  const faqs = [
    ...(sub.faqs ?? []),
    { q: `What is ${sub.name}?`, a: sub.description },
    {
      q: `Where is ${sub.shortName} available?`,
      a: sub.slug === "return-load" ? "From Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala and Karnataka towards Coimbatore only, strictly subject to route availability." : `In Coimbatore district. Enquiries are coordinated from Coimbatore; availability depends on your location and requirements.`,
    },
    {
      q: `How do I get a ${sub.shortName} quote?`,
      a: `Call +91 94430 33055 or WhatsApp us. Availability, fees and next steps are confirmed individually.`,
    },
  ].filter(Boolean) as { q: string; a: string }[];

  return (
    <PillarPageShell
      title={sub.name}
      heroAccent={pillar.name}
      metaTitle={metaTitle}
      metaDescription={metaDescription}
      path={path}
      eyebrow={`${pillar.name} · ${sub.shortName}`}
      intro={sub.description}
      stats={[
        practiceHeritage(pillar.id),
        { value: "Coimbatore", label: "Based in" },
        { value: "WhatsApp", label: "Quotes via" },
        { value: "Coimbatore", label: "Coverage" },
      ]}
      breadcrumbs={[
        { name: "Home", url: "/" },
        { name: pillar.name, url: pillarUrl(pillar) },
        { name: sub.shortName, url: path },
      ]}
      serviceName={sub.name}
      serviceArea={sub.slug === "return-load" ? "Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala and Karnataka towards Coimbatore" : "Coimbatore district, Tamil Nadu"}
      faqs={faqs}
      keywords={keywords}
      answer={sub.answer}
    >
      {sub.slug === "logistics" && <TransportEnquirySection path={path} route="Coimbatore to " service={sub.shortName} />}
      {/* Benefits */}
      <section className="py-20 md:py-24 bg-background">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12">
          <div>
            <span className="text-eyebrow text-primary">What you get</span>
            <h2 className="text-display-lg text-foreground mt-3 mb-5">
              {sub.shortName} delivered with clarity
            </h2>
            <p className="text-muted-foreground leading-relaxed">{sub.description}</p>
          </div>
          <ul className="space-y-3">
            {sub.benefits.map((b) => (
              <li key={b} className="flex items-start gap-3 rounded-xl border border-border/60 bg-card p-4">
                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" strokeWidth={2} />
                <span className="text-foreground">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {(sub.tell || sub.caution) && (
        <section className="py-16 bg-muted/40">
          <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8">
            {sub.tell && (
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-4">What to tell us for a quote</h2>
                <ul className="space-y-2 text-foreground">
                  {sub.tell.map((t) => (
                    <li key={t} className="flex items-start gap-2.5"><CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />{t}</li>
                  ))}
                </ul>
              </div>
            )}
            {sub.caution && (
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-4">Good to know</h2>
                <p className="text-muted-foreground leading-relaxed">{sub.caution}</p>
                <p className="text-muted-foreground leading-relaxed mt-3">STA does not offer cargo insurance. Freight is confirmed per booking; there is no fixed rate card.</p>
                <p className="mt-4 text-sm"><Link to="/open-body-lorry-coimbatore" className="text-primary underline">Open-body lorry guide for Coimbatore</Link></p>
              </div>
            )}
          </div>
        </section>
      )}

      {isLocalCore && <CoimbatoreOfficeContent />}
      {isLocalCore && (
        <section className="py-12 bg-muted/40">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-semibold text-foreground mb-4">Find STA Corporate Solutions in Coimbatore</h2>
            <dl className="grid sm:grid-cols-3 gap-6 text-foreground">
              <div><dt className="text-sm text-muted-foreground">Business name</dt><dd className="font-semibold">{office.name}</dd></div>
              <div><dt className="text-sm text-muted-foreground">Office</dt><dd>{office.address}</dd></div>
              <div><dt className="text-sm text-muted-foreground">Phone / WhatsApp</dt><dd><a href={office.whatsappUrl} className="text-primary underline">{office.phone}</a></dd></div>
            </dl>
            <p className="mt-6 text-sm"><a href={OFFICE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="text-primary underline">Open our Podanur office on Google Maps</a> · Serving Coimbatore city, Podanur, Kurichi, Sulur, Pollachi, Mettupalayam and routes between Coimbatore and Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala and Karnataka.</p>
            <p className="mt-4"><LocalCitationsLink /></p>
          </div>
        </section>
      )}

      {sub.slug === "return-load" && (
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-xl font-semibold text-foreground mb-4">Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala and Karnataka origins towards Coimbatore</h2>
            <div className="flex flex-wrap gap-2">
              {RETURN_ORIGINS.map((o) => (
                <span key={o.slug} className="px-4 py-2 rounded-full border border-border/60 text-sm text-foreground/80">
                  {o.name} to Coimbatore
                </span>
              ))}
            </div>
            <h3 className="text-lg font-semibold text-foreground mt-10 mb-3">How a return load works</h3>
            <ol className="list-decimal pl-5 space-y-2 text-muted-foreground">
              <li>Share the pickup town in Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala or Karnataka, delivery address in Coimbatore, cargo, weight and date.</li>
              <li>We check whether a vehicle is returning to Coimbatore on that route.</li>
              <li>If one is, we confirm vehicle suitability and freight for that booking. If not, we tell you plainly so you can plan another vehicle.</li>
            </ol>
            <h3 className="text-lg font-semibold text-foreground mt-10 mb-3">Sending goods the other way?</h3>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              {DESTINATIONS.map((d) => <Link key={d.slug} to={laneUrl(d.slug)} className="text-primary underline underline-offset-4">Coimbatore to {d.name}</Link>)}
            </div>
          </div>
        </section>
      )}

      {/* Local services do not imply return origins. */}
      {sub.slug !== "return-load" && <section className="py-20 md:py-24 bg-muted/40">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mb-12">
            <span className="text-eyebrow text-primary">Where we deliver</span>
            <h2 className="text-display-lg text-foreground mt-3">{sub.shortName} in Coimbatore district</h2>
          </div>
          <div className="grid grid-fill sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CITIES.map((c) => (
              <Link
                key={c.slug}
                to={pillarCityUrl(pillar, c.slug)}
                className="group rounded-2xl border border-border/60 bg-card p-5 hover:border-primary/40 transition-colors flex items-center justify-between"
              >
                <span>
                  <span className="block font-semibold text-foreground">Goods transport in {c.name}</span>
                  <span className="block text-xs text-muted-foreground">{c.region}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </section>}

    </PillarPageShell>
  );
}
