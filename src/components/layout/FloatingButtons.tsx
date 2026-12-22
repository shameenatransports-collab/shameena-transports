import { Phone, MessageCircle } from "lucide-react";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";

export function FloatingButtons() {
  const handlePhoneClick = () => trackPhoneClick("+919443033055", "floating_button");
  const handleWhatsAppClick = () => trackWhatsAppClick("floating_button");

  // Phones and tablets: a bar along the bottom, so the buttons never cover the text.
  // Laptops and wider: round buttons in the side margin.
  const button = "flex items-center justify-center gap-2 rounded-full text-sm font-semibold shadow-lg transition-all duration-500 ease-apple h-11 flex-1 lg:h-12 lg:w-12 lg:flex-none lg:hover:-translate-y-0.5 lg:hover:shadow-xl";

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t border-border bg-background px-4 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] sm:px-6 lg:inset-x-auto lg:right-2 lg:bottom-6 lg:flex-col lg:border-0 lg:bg-transparent lg:p-0">
      <a
        href="https://wa.me/919443033055?text=Hi%2C%20I%20need%20lorry%20transport%20service"
        target="_blank"
        rel="noopener noreferrer"
        className={`${button} bg-[#25D366] text-[#06351a] lg:text-white`}
        aria-label="Chat on WhatsApp"
        onClick={handleWhatsAppClick}
      >
        <MessageCircle className="h-5 w-5" aria-hidden />
        <span className="lg:hidden">WhatsApp</span>
      </a>

      <a
        href="tel:+919443033055"
        className={`${button} bg-primary text-primary-foreground lg:bg-accent lg:text-accent-foreground`}
        aria-label="Call Now"
        onClick={handlePhoneClick}
      >
        <Phone className="h-5 w-5" aria-hidden />
        <span className="lg:hidden">Call Now</span>
      </a>
    </div>
  );
}
