import { Link } from "react-router-dom";
import { COIMBATORE_OFFICE_CONTENT as office } from "@/lib/seo/local-content";
import { LOCAL_CITATIONS_PATH, OFFICE_MAPS_URL } from "@/lib/seo/local-citations";
import { CITIES } from "@/lib/seo/cities";
import { INDUSTRIES, industryUrl } from "@/lib/seo/lanes";

export function LocalSearchReferences({ path }: { path: string }) {
  const link = "text-primary underline underline-offset-4";
  return <section className="py-12 md:py-16 bg-muted/40" aria-label="Podanur office and local transport links">
    <div className="container mx-auto px-4 max-w-5xl space-y-8">
      <div>
        <h2 className="text-2xl font-semibold text-foreground mb-4">Coordinated from our Podanur office</h2>
        <p className="font-semibold text-foreground mb-2">{office.name}</p>
        <address className="not-italic text-muted-foreground mb-3">{office.address}</address>
        <p className="text-muted-foreground mb-4">Goods transport since 1982. Localities and district towns are pickup and delivery enquiry areas, not additional STA branches. Confirm a visit before travelling.</p>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <a className={link} href="tel:+919443033055">Call {office.phone}</a>
          <a className={link} href={office.whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp {office.phone}</a>
          <a className={link} href={OFFICE_MAPS_URL} target="_blank" rel="noopener noreferrer">Find the Podanur address on Google Maps</a>
          <Link className={link} to={LOCAL_CITATIONS_PATH}>Coimbatore office details &amp; local references</Link>
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-3">Goods transport in Coimbatore district</h3>
        <div className="flex flex-wrap gap-x-6 gap-y-3">{CITIES.filter(city => `/transportation/${city.slug}` !== path).map(city =>
          <Link key={city.slug} className={link} to={`/transportation/${city.slug}`}>{city.name} transport enquiries</Link>
        )}</div>
      </div>
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-3">Industrial cargo from Coimbatore</h3>
        <div className="flex flex-wrap gap-x-6 gap-y-3">{INDUSTRIES.slice(0, 3).filter(industry => industryUrl(industry.slug) !== path).map(industry =>
          <Link key={industry.slug} className={link} to={industryUrl(industry.slug)}>{industry.name}</Link>
        )}</div>
      </div>
    </div>
  </section>;
}