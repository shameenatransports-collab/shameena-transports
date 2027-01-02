import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { INDIAN_MOBILE, schema, text } from "@/lib/validate";
import {
  trackContactFormStart,
  trackContactFormSubmit,
  trackPhoneClick,
  trackWhatsAppClick,
} from "@/lib/analytics";
import { createBreadcrumbSchema } from "@/lib/structured-data";
const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: ["+91 94430 33055", "+91 90477 21209"],
    action: "tel:+919443033055",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    details: ["+91 94430 33055"],
    action: "https://wa.me/919443033055",
  },
  {
    icon: Mail,
    title: "Email",
    details: ["stacbe@gmail.com"],
    action: "mailto:stacbe@gmail.com",
  },
  {
    icon: MapPin,
    title: "Address",
    details: ["No 10/135-G, Gurusamy Pillai St Extn, Podanur, Coimbatore, Coimbatore South, Tamil Nadu, India, 641023"],
    action: null,
  },
  {
    icon: Clock,
    title: "Working Hours",
    details: ["Mon–Sat, 9 AM–7 PM", "Closed Sunday"],
    action: null,
  },
];

type ContactForm = { name: string; phone: string; pickup: string; destination: string; goods: string; message?: string };

const contactSchema = schema<ContactForm>({
  name: text({ min: [2, "Enter your name"], max: [100, "Name is too long"] }),
  phone: text({ pattern: [INDIAN_MOBILE, "Enter a valid Indian mobile number"] }),
  pickup: text({ min: [2, "Enter pickup location"], max: [120, "Pickup is too long"] }),
  destination: text({ min: [2, "Enter destination"], max: [120, "Destination is too long"] }),
  goods: text({ min: [2, "Enter goods or service type"], max: [120, "Goods detail is too long"] }),
  message: text({ max: [500, "Details must be under 500 characters"], optional: true }),
});

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    pickup: "",
    destination: "",
    goods: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [formStarted, setFormStarted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = contactSchema.safeParse(formData);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        nextErrors[String(issue.path[0])] = issue.message;
      });
      setErrors(nextErrors);
      return;
    }

    setIsSubmitting(true);

    const d = parsed.data;
    const text = `Hello STA Corporate Solutions,\nI would like a quote.\nName: ${d.name}\nPhone: ${d.phone}\nPickup: ${d.pickup}\nDestination: ${d.destination}\nGoods/Service: ${d.goods}${d.message ? `\nDetails: ${d.message}` : ""}`;
    window.open(`https://wa.me/919443033055?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");

    // Track successful submission
    trackContactFormSubmit({
      source_city: parsed.data.pickup,
      destination_city: parsed.data.destination,
      service_type: parsed.data.goods,
    });

    toast({
      title: "Opening WhatsApp",
      description: "Send the pre-filled message to complete your enquiry.",
    });

    setFormData({
      name: "",
      phone: "",
        pickup: "",
      destination: "",
      goods: "",
      message: "",
    });
    setIsSubmitting(false);
    setFormStarted(false);
    setErrors({});
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    // Track form start on first interaction
    if (!formStarted) {
      setFormStarted(true);
      trackContactFormStart();
    }
    const { name, value } = e.target;
    const nextValue = name === "phone" ? value.replace(/[^0-9+\s-]/g, "") : value;
    setFormData({ ...formData, [name]: nextValue });
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handlePhoneClick = (phone: string) => {
    trackPhoneClick(phone, "contact_page");
  };

  const handleWhatsAppClick = () => {
    trackWhatsAppClick("contact_page");
  };

  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", url: "https://sta-corporate.in" },
    { name: "Contact", url: "https://sta-corporate.in/contact" },
  ]);

  return (
    <>
      <Helmet>
        <title>Coimbatore Lorry Transport Contact Number: 94430 33055 | STA</title>
        <meta name="description" content="STA lorry transport contact number in Coimbatore: call or WhatsApp +91 94430 33055, sales +91 90477 21209, email stacbe@gmail.com. Lorry booking office in Podanur, Mon–Sat 9 AM–7 PM." />
        <link rel="canonical" href="https://sta-corporate.in/contact" />
        <meta property="og:title" content="Coimbatore Lorry Transport Contact Number | STA" />
        <meta property="og:description" content="Call or WhatsApp +91 94430 33055, sales +91 90477 21209, email stacbe@gmail.com." />
        <meta property="og:url" content="https://sta-corporate.in/contact" />
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>
      <Layout>
        {/* Hero Section */}
        <section className="relative isolate min-h-[60svh] flex items-center overflow-hidden bg-primary">
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-br from-primary via-primary to-primary/90" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_hsl(var(--secondary)/0.25),_transparent_55%)]" />
          <div className="container mx-auto px-4 pt-32 pb-20 md:pt-40 md:pb-28 relative">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-background text-[11px] font-bold tracking-[0.18em] uppercase text-primary shadow-xl ring-1 ring-primary-foreground/40 mb-8">
                <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                Contact · Coimbatore HQ
              </div>
              <h1 className="text-display-2xl text-primary-foreground mb-6">
                Let's start
                <br />
                <span className="bg-gradient-to-r from-accent-bright via-accent-bright to-primary-foreground bg-clip-text text-transparent">
                  the conversation.
                </span>
              </h1>
              <p className="text-headline text-primary-foreground/85 max-w-2xl">
                Need a lorry or a freight quote? Reach us by phone, WhatsApp, or send a
                detailed enquiry below.
              </p>
              <div className="mt-6 max-w-2xl text-primary-foreground">
                <h2 className="text-lg font-semibold mb-2">Lorry transport contact number and booking office, Coimbatore</h2>
                <ul className="space-y-1 text-base text-primary-foreground/90">
                  <li>Call or WhatsApp: <a href="tel:+919443033055" className="font-semibold underline underline-offset-4">+91 94430 33055</a></li>
                  <li>Sales: <a href="tel:+919047721209" className="font-semibold underline underline-offset-4">+91 90477 21209</a></li>
                  <li>Email: <a href="mailto:stacbe@gmail.com" className="font-semibold underline underline-offset-4">stacbe@gmail.com</a></li>
                  <li>Office: Podanur, Coimbatore · Mon–Sat, 9 AM–7 PM</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              {contactInfo.map((info, index) => (
                <Card key={index} className="border-border hover:border-accent transition-colors">
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 rounded-full bg-accent mx-auto flex items-center justify-center mb-4">
                      <info.icon className="h-6 w-6 text-accent-foreground" />
                    </div>
                    <h2 className="font-semibold text-foreground mb-2">{info.title}</h2>
                    {info.details.map((detail, idx) => (
                      <div key={idx} className="text-sm text-muted-foreground">
                        {info.action ? (
                          <a href={info.action} className="hover:text-accent">
                            {detail}
                          </a>
                        ) : (
                          detail
                        )}
                      </div>
                    ))}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form & Map */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Enquiry Form */}
              <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                Send Enquiry
              </h2>
              <Card className="border-border">
                  <CardContent className="p-6">
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="contact-name" className="text-sm font-medium text-foreground mb-1 block">
                            Your Name *
                          </label>
                          <Input
                            id="contact-name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            maxLength={100}
                            placeholder="Enter your name"
                          />
                          {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
                        </div>
                        <div>
                          <label htmlFor="contact-phone" className="text-sm font-medium text-foreground mb-1 block">
                            Phone Number *
                          </label>
                          <Input
                            id="contact-phone"
                            name="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            maxLength={15}
                            placeholder="+91 98765 43210"
                          />
                          {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone}</p>}
                        </div>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="contact-pickup" className="text-sm font-medium text-foreground mb-1 block">
                            Pickup Location *
                          </label>
                          <Input
                            id="contact-pickup"
                            name="pickup"
                            value={formData.pickup}
                            onChange={handleChange}
                            required
                            maxLength={120}
                            placeholder="e.g., Coimbatore"
                          />
                          {errors.pickup && <p className="mt-1 text-xs text-destructive">{errors.pickup}</p>}
                        </div>
                        <div>
                          <label htmlFor="contact-destination" className="text-sm font-medium text-foreground mb-1 block">
                            Destination *
                          </label>
                          <Input
                            id="contact-destination"
                            name="destination"
                            value={formData.destination}
                            onChange={handleChange}
                            required
                            maxLength={120}
                            placeholder="e.g., Pollachi"
                          />
                          {errors.destination && <p className="mt-1 text-xs text-destructive">{errors.destination}</p>}
                        </div>
                      </div>
                      <div>
                        <label htmlFor="contact-goods" className="text-sm font-medium text-foreground mb-1 block">
                          Type of Goods *
                        </label>
                        <Input
                          id="contact-goods"
                          name="goods"
                          value={formData.goods}
                          onChange={handleChange}
                          required
                          maxLength={120}
                          placeholder="e.g., Textile, Machinery, Construction Material"
                        />
                        {errors.goods && <p className="mt-1 text-xs text-destructive">{errors.goods}</p>}
                      </div>
                      <div>
                        <label htmlFor="contact-message" className="text-sm font-medium text-foreground mb-1 block">
                          Additional Details
                        </label>
                        <Textarea
                          id="contact-message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          maxLength={500}
                          placeholder="Weight, dimensions, preferred date, special requirements..."
                          rows={4}
                        />
                        {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
                      </div>
                      <Button type="submit" size="lg" className="w-full gap-2" disabled={isSubmitting}>
                        <Send className="h-5 w-5" />
                        {isSubmitting ? "Submitting..." : "Submit Enquiry"}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Map & Address */}
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                  Visit Our Office
                </h2>
                <Card className="border-border overflow-hidden">
                  <div className="aspect-video bg-muted">
                    <iframe
                      src="https://www.google.com/maps?q=No+10%2F135-G%2C+Gurusamy+Pillai+St+Extn%2C+Podanur%2C+Coimbatore%2C+Tamil+Nadu+641023&output=embed"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="STA Corporate Solutions Location"
                    />
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <MapPin className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">
                          STA Corporate Solutions
                        </h3>
                        <p className="text-muted-foreground text-sm">
                          No 10/135-G, Gurusamy Pillai St Extn,<br />
                          Podanur, Coimbatore, Coimbatore South,<br />
                          Tamil Nadu, India, 641023
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Contact */}
                <div className="mt-6 p-6 bg-primary rounded-lg text-primary-foreground">
                  <h3 className="font-semibold text-lg mb-4">Need Immediate Assistance?</h3>
                  <div className="flex flex-col sm:flex-row gap-3">
                  <a 
                    href="tel:+919443033055" 
                    className="flex-1"
                    onClick={() => handlePhoneClick("+919443033055")}
                  >
                      <Button variant="secondary" size="lg" className="w-full gap-2">
                        <Phone className="h-5 w-5" />
                        Call Now
                      </Button>
                    </a>
                    <a
                      href="https://wa.me/919443033055?text=Hi%2C%20I%20need%20lorry%20transport%20service"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1"
                      onClick={handleWhatsAppClick}
                    >
                      <Button
                        variant="outline"
                        size="lg"
                        className="w-full gap-2 bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                      >
                        <MessageCircle className="h-5 w-5" />
                        WhatsApp
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Contact;
