import { Link } from "react-router-dom";
import { PillarPageShell } from "@/components/seo/PillarPageShell";
import { AREAS, AREAS_HUB_PATH } from "@/lib/seo/coimbatore-coverage";
import { INTENT_PATHS, BUYER_LABEL } from "@/lib/seo/intents";
import { groupedIntents } from "@/pages/seo/IntentPages";
import { TransportEnquirySection } from "@/components/lead/TransportEnquirySection";
import { LocalSearchReferences } from "@/components/seo/LocalSearchReferences";

const link = "text-primary underline underline-offset-4";
const pill = "px-4 py-2 rounded-full border border-border/60 text-sm text-foreground/80 hover:border-primary hover:text-primary";
const NOTE = "Vehicle, load and date are confirmed per booking. STA does not provide cargo insurance or accident cover. Return loads are strictly subject to route availability.";
const CONTACT = "WhatsApp or call +91 94430 33055";
const crumbs = [{ name: "Home", url: "/" }, { name: "Transportation", url: "/transportation" }, { name: "Coimbatore", url: "/transportation/coimbatore" }];

export function AreasHub() {
  return (
    <PillarPageShell title="Lorry, Truck & Trailer Transport by Coimbatore Area" metaTitle="Lorry, Truck & Trailer by Coimbatore Area | STA" metaDescription="Goods transport in Podanur, Kurichi SIDCO, Peelamedu, Ganapathy, RS Puram and other Coimbatore areas. What to share for a pickup. Call +91 94430 33055." path={AREAS_HUB_PATH} eyebrow="Coimbatore · Hire, rent and booking" intro="Pickups and deliveries across Coimbatore, coordinated from our Podanur office. See what to share for your area, or open the page for your type of load." answer={`STA Corporate Solutions provides lorry, truck and trailer transport across Coimbatore, from the Podanur office, for companies and individuals. Areas include ${AREAS.slice(0, 8).map((a) => a.name.replace(/ \(.*\)/, "")).join(", ")} and more. ${CONTACT} with cargo, addresses and date. ${NOTE}`} breadcrumbs={[...crumbs, { name: "Areas", url: AREAS_HUB_PATH }]} serviceName="Lorry, Truck and Trailer Transport in Coimbatore" serviceArea="Coimbatore, Tamil Nadu" keywords={["lorry transport in coimbatore", "truck transport in coimbatore", "trailer transport in coimbatore", "lorry booking coimbatore", "goods transport coimbatore"]}
      faqs={[{ q: "Which parts of Coimbatore do you serve?", a: `${AREAS.map((a) => a.name.replace(/ \(.*\)/, "")).join(", ")}, and the rest of Coimbatore city and district. All enquiries are coordinated from our Podanur office; these areas are not separate branches.` }, { q: "Do you serve individuals as well as companies?", a: "Yes. Companies, shops and factories as well as individuals shifting house or moving goods." }, { q: "Is cargo insured?", a: "No. STA does not provide cargo insurance or accident cover." }]}>
      <TransportEnquirySection path={AREAS_HUB_PATH} route="Coimbatore to " service="Lorry, truck or trailer transport" />
      <section className="py-16 bg-background"><div className="container mx-auto px-4 space-y-10">
        <div><h2 className="text-2xl font-semibold text-foreground mb-4">By area in Coimbatore</h2><p className="text-muted-foreground mb-6">What to send us for a pickup or delivery in each area.</p><div className="grid sm:grid-cols-2 gap-x-10 sm:[&>:last-child:nth-child(odd)]:col-span-2">{AREAS.map((a) => <article key={a.slug} id={a.slug} className="border-b border-border py-4 scroll-mt-28"><h3 className="font-semibold text-foreground mb-1">{a.name}</h3><p className="text-sm text-muted-foreground">{a.share}</p></article>)}</div></div>
        {groupedIntents().map(([buyer, list]) => (
          <div key={buyer}><h2 className="text-2xl font-semibold text-foreground mb-4">{BUYER_LABEL[buyer]}</h2><div className="flex flex-wrap gap-2">{list.map((i) => <Link key={i.slug} to={INTENT_PATHS(i.slug)} className={pill}>{i.h1}</Link>)}</div></div>
        ))}
        <p className="text-sm text-muted-foreground">{NOTE} Outbound routes: <Link className={link} to="/transportation/from-coimbatore">Coimbatore to Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala and Karnataka</Link>.</p>
      </div></section>
      <LocalSearchReferences path={AREAS_HUB_PATH} />
    </PillarPageShell>
  );
}
