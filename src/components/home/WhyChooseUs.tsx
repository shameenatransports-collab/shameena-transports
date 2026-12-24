import { Shield, Clock, Headphones, Award, MapPin, Truck } from "lucide-react";
import { ScrollReveal, ScrollRevealItem } from "@/components/ui/scroll-reveal";

const features = [
  { icon: Award, title: "44+ years in transport", description: "Coimbatore-rooted transportation business since 1982 — service excellence backed by decades of fleet operations." },
  { icon: Shield, title: "Careful handling", description: "Experienced drivers and loaders handle every load with care." },
  { icon: Clock, title: "Disciplined follow-up", description: "Clear coordination from enquiry to delivery, with a single point of contact." },
  { icon: Truck, title: "Built for industry cargo", description: "Construction, steel, textile, engineering and agri cargo moved across the Coimbatore industrial belt." },
  { icon: MapPin, title: "Coimbatore focus", description: "Local knowledge of the Coimbatore industrial belt, coordinated from our Podanur office." },
  { icon: Headphones, title: "Responsive support", description: "Reachable by phone or WhatsApp for bookings, enquiries, and consultations." },
];

export function WhyChooseUs() {
  return (
    <section className="relative py-section bg-primary text-primary-foreground overflow-hidden">
      {/* Ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[600px] w-[600px] rounded-full opacity-20 blur-3xl"
        style={{ background: "hsl(var(--primary-glow))" }}
      />

      <div className="container mx-auto px-4 relative">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center mb-16 md:mb-20">
            <p className="text-eyebrow text-accent-bright mb-5">Why STA</p>
            <h2 className="text-display-xl mb-6">
              44+ years in transport,
              <br />
              <span className="text-primary-foreground/60">lorry transport for Coimbatore.</span>
            </h2>
            <p className="text-headline text-primary-foreground/70 max-w-2xl mx-auto">
              Transportation since 1982, for businesses in Coimbatore district.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal stagger>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-primary-foreground/10 rounded-3xl overflow-hidden border border-primary-foreground/10">
            {features.map((f) => (
              <ScrollRevealItem key={f.title}>
                <div className="bg-primary p-8 md:p-10 h-full transition-colors duration-500 ease-apple hover:bg-primary-foreground/[0.04]">
                  <div className="w-11 h-11 rounded-xl bg-secondary/15 flex items-center justify-center mb-5">
                    <f.icon className="h-5 w-5 text-accent-bright" strokeWidth={2} />
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight mb-2">{f.title}</h3>
                  <p className="text-sm text-primary-foreground/65 leading-relaxed">{f.description}</p>
                </div>
              </ScrollRevealItem>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
