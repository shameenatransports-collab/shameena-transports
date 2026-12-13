import { LeadEnquiryForm } from "./LeadEnquiryForm";

export function TransportEnquirySection({ path, route, service, city = "Coimbatore" }: { path: string; route: string; service: string; city?: string }) {
  return (
    <section className="py-12 md:py-16 bg-background" aria-label="Transport enquiry">
      <div className="container mx-auto px-4 max-w-3xl">
        <LeadEnquiryForm key={path} city={city} route={route} service={service} />
      </div>
    </section>
  );
}