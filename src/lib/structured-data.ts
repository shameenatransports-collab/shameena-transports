import { SEARCH_SERVICE_AREAS, citationBusinessSchema } from "./seo/local-citations";

// Centralized JSON-LD Schema definitions for SEO
// Optimized for local search dominance in Coimbatore district and Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala and Karnataka routes

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://sta-corporate.in/#organization",
  "name": "STA Corporate Solutions",
  "legalName": "STA Corporate Solutions",
  "url": "https://sta-corporate.in",
  "logo": "https://sta-corporate.in/logo.png",
  "description": "STA Corporate Solutions — lorry transport since 1982 (44+ years) for businesses in Coimbatore district, headquartered in Coimbatore.",
  "foundingDate": "1982",
  "email": "stacbe@gmail.com",
  "slogan": "Lorry Transport Since 1982 · Coimbatore",
  "address": citationBusinessSchema().address,
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "telephone": "+91-94430-33055",
      "email": "stacbe@gmail.com",
      "contactType": "customer service",
      "areaServed": ["Coimbatore", "Chennai", "Madurai", "Hosur", "Salem", "Tiruppur", "Kerala", "Karnataka"],
      "availableLanguage": ["English", "Tamil"]
    },
    {
      "@type": "ContactPoint",
      "telephone": "+91-90477-21209",
      "contactType": "sales",
      "areaServed": ["Coimbatore", "Chennai", "Madurai", "Hosur", "Salem", "Tiruppur", "Kerala", "Karnataka"],
      "availableLanguage": ["English", "Tamil"]
    }
  ],
  "knowsAbout": [
    "Full Load Lorry Transport",
    "Factory Shifting"
  ],
  "areaServed": SEARCH_SERVICE_AREAS,
  "sameAs": []
};

// The generated static head is the sole emitter of this business identity.
export const localBusinessSchema = {
  "@context": "https://schema.org",
  ...citationBusinessSchema(),
};

export const transportServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://sta-corporate.in/transportation#service",
  "name": "Full Load Lorry Transport Service Coimbatore",
  "serviceType": "Full Truck Load Transport",
  "provider": {
    "@type": "LocalBusiness",
    "name": "STA Corporate Solutions",
    "@id": "https://sta-corporate.in/#localbusiness"
  },
  "areaServed": SEARCH_SERVICE_AREAS,
  "description": "Lorry, truck and trailer transport from Coimbatore since 1982; outbound Chennai, Madurai, Hosur, Salem, Tiruppur, Kerala and Karnataka routes confirmed per booking, inbound Kerala and Karnataka return loads strictly subject to route availability."
};

export const createCityTransportSchema = (city: { name: string; slug: string; metaDescription: string; geo: { lat: string; lng: string } }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `https://sta-corporate.in/${city.slug}#transport-service`,
  "name": `Full Load Lorry Transport in ${city.name}, Tamil Nadu`,
  "serviceType": "Full Truck Load Transport",
  "description": city.metaDescription,
  "provider": { "@id": "https://sta-corporate.in/#localbusiness" },
  "areaServed": {
    "@type": "City",
    "name": city.name,
    "geo": { "@type": "GeoCoordinates", "latitude": city.geo.lat, "longitude": city.geo.lng }
  }
});

export const createBreadcrumbSchema = (items: { name: string; url: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": item.name,
    "item": item.url
  }))
});

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://sta-corporate.in/#website",
  "url": "https://sta-corporate.in",
  "name": "STA Corporate Solutions",
  "description": "STA Corporate Solutions — lorry transport since 1982 for Coimbatore district.",
  "publisher": {
    "@id": "https://sta-corporate.in/#organization"
  }
};

export const openBodyLorrySchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://sta-corporate.in/open-body-lorry-coimbatore#service",
  "name": "Open-Body Lorry Goods Transport, Coimbatore",
  "serviceType": "Open body lorry goods transport",
  "provider": { "@type": "LocalBusiness", "name": "STA Corporate Solutions", "@id": "https://sta-corporate.in/#localbusiness" },
  "areaServed": { "@type": "AdministrativeArea", "name": "Coimbatore District, Tamil Nadu" },
  "description": "Open-body lorry for building material, steel, pipes, bagged and packed goods, textile bales and crated cargo in Coimbatore district. Not suited to containers, loose sand or gravel, liquids, temperature-controlled goods or oversize machinery. Vehicle suitability and permitted load are confirmed per booking.",
  "audience": { "@type": "BusinessAudience", "audienceType": "Businesses" }
};
