import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { BUYER_ANSWER_GROUPS, buyerFaqSchema } from "@/lib/seo/local-citations";

export function BuyerAnswers({ compact = false }: { compact?: boolean }) {
  const groups = compact ? BUYER_ANSWER_GROUPS.slice(0, 1) : BUYER_ANSWER_GROUPS;
  return <section className="py-16 md:py-20 bg-muted/40" aria-labelledby="buyer-answers-heading">
    <Helmet><script type="application/ld+json">{JSON.stringify(buyerFaqSchema(groups))}</script></Helmet>
    <div className="container mx-auto px-4">
      <p className="text-eyebrow text-primary mb-3">Coimbatore transport answers</p>
      <h2 id="buyer-answers-heading" className="text-3xl md:text-4xl font-semibold text-foreground mb-5">Plan your goods transport</h2>
      <p className="text-muted-foreground leading-relaxed max-w-3xl mb-8">Practical answers for factories, traders, distributors, construction teams and house or office moves. Enquiries are handled by our Podanur office for Coimbatore district and dedicated routes between Coimbatore and Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala and Karnataka.</p>
      {compact && <Link to="/local-citations#answers-moving" className="inline-block text-primary underline underline-offset-4 mb-8">House &amp; office moving questions</Link>}
      {!compact && <nav aria-label="Transport question topics" className="flex flex-wrap gap-x-6 gap-y-3 mb-10">{groups.map(group => <a key={group.id} href={`#answers-${group.id}`} className="text-primary underline underline-offset-4">{group.title}</a>)}</nav>}
      <div className="space-y-10">{groups.map(group => <div key={group.id} id={`answers-${group.id}`}>
        <h3 className="text-xl md:text-2xl font-semibold text-foreground mb-5">{group.title}</h3>
        <div className="space-y-3">{group.answers.map(answer => <details key={answer.q} className="rounded-xl border border-border bg-background p-5">
          <summary className="font-semibold text-foreground cursor-pointer">{answer.q}</summary>
          <p className="text-muted-foreground leading-relaxed mt-4">{answer.a}</p>
          <Link to={answer.path} className="inline-block text-primary underline underline-offset-4 mt-4">Related service details</Link>
        </details>)}</div>
      </div>)}</div>
      <div className="flex flex-wrap gap-x-6 gap-y-3 mt-8">
        <Link to="/local-citations" className="text-primary underline underline-offset-4">Office details &amp; local answers</Link>
        <a href="/transport-answers.txt" className="text-primary underline underline-offset-4">Read the plain-text answer reference</a>
        <a href="tel:+919443033055" className="text-primary underline underline-offset-4">Call +91 94430 33055</a>
        <a href="https://wa.me/919443033055" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">WhatsApp enquiry</a>
      </div>
    </div>
  </section>;
}