// Google Analytics 4 Tracking Library
// Measurement ID should be set in index.html

declare global {
  interface Window {
    gtag: (...args: unknown[]) => void;
    dataLayer: unknown[];
    GA_MEASUREMENT_ID?: string;
  }
}

// ============ BOT / AUTOMATION GUARD ============
export const GTM_CONTAINER_ID = "GTM-PGQNX4PJ";

// Unknown container tags may use either purpose. Require both permissions;
// analytics-only visitors retain the existing independently configured GA4.
export const initTagManager = (consent: { analytics: boolean; marketing: boolean }): void => {
  if (typeof window === "undefined" || !consent.analytics || !consent.marketing) return;
  if (document.getElementById("sta-google-tag-manager")) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.id = "sta-google-tag-manager";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_CONTAINER_ID}`;
  document.head.appendChild(script);
};

// Suppresses GA4 events fired by crawlers, headless browsers, link-preview
// fetchers and synthetic monitoring so GSC/GA4 numbers reflect real users.

const BOT_UA_RE = /(bot|crawler|spider|crawling|headless|puppeteer|playwright|lighthouse|gtmetrix|pingdom|monitor|preview|scrape|fetch|wget|curl|http-client|axios|node-fetch|facebookexternalhit|whatsapp|telegrambot|slackbot|linkedinbot|twitterbot|discordbot|embedly|skypeuripreview|google-inspectiontool|google-pagespeed|google-extended|chatgpt|gptbot|claudebot|perplexitybot|anthropic-ai|ccbot|bytespider|amazonbot|applebot)/i;

let _botCache: boolean | null = null;
export const isLikelyBot = (): boolean => {
  if (typeof window === "undefined" || typeof navigator === "undefined") return true;
  if (_botCache !== null) return _botCache;
  try {
    // navigator.webdriver is true for Selenium / Playwright / Puppeteer in headless mode
    if (navigator.webdriver === true) return (_botCache = true);
    if (BOT_UA_RE.test(navigator.userAgent || "")) return (_botCache = true);
    // No language usually = bot. No plugins on a desktop UA = often bot.
    if (!navigator.languages || navigator.languages.length === 0) return (_botCache = true);
    return (_botCache = false);
  } catch {
    return (_botCache = false);
  }
};

// Track custom events
export const trackEvent = (
  eventName: string,
  parameters?: Record<string, unknown>
) => {
  if (isLikelyBot()) return;
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", eventName, parameters);
  }
};

// ============ FUNNEL EVENTS ============

// Contact Form Funnel
export const trackContactFormStart = () => {
  trackEvent("contact_form_start", {
    event_category: "engagement",
    event_label: "Contact Form Started",
  });
};

export const trackContactFormSubmit = (formData?: {
  service_type?: string;
  source_city?: string;
  destination_city?: string;
}) => {
  trackEvent("generate_lead", {
    event_category: "conversion",
    event_label: "Contact Form Submitted",
    currency: "INR",
    value: 100, // Estimated lead value
    ...formData,
  });
};

export const trackContactFormError = (errorMessage: string) => {
  trackEvent("form_error", {
    event_category: "engagement",
    event_label: errorMessage,
  });
};

// Phone Call Tracking
export const trackPhoneClick = (phoneNumber: string, location: string) => {
  trackEvent("phone_click", {
    event_category: "contact",
    event_label: phoneNumber,
    click_location: location,
  });

  // Also track as conversion
  trackEvent("generate_lead", {
    event_category: "conversion",
    event_label: "Phone Call Intent",
    lead_type: "phone",
    currency: "INR",
    value: 150,
  });
};

// WhatsApp Tracking
export const trackWhatsAppClick = (location: string) => {
  trackEvent("whatsapp_click", {
    event_category: "contact",
    event_label: "WhatsApp Contact",
    click_location: location,
  });

  trackEvent("generate_lead", {
    event_category: "conversion",
    event_label: "WhatsApp Intent",
    lead_type: "whatsapp",
    currency: "INR",
    value: 120,
  });
};

// ============ PAGE ENGAGEMENT ============

// Track scroll depth milestones
export const trackScrollDepth = (percentage: number) => {
  trackEvent("scroll_depth", {
    event_category: "engagement",
    event_label: `${percentage}%`,
    percent_scrolled: percentage,
  });
};

// Track time on page
export const trackTimeOnPage = (seconds: number) => {
  trackEvent("time_on_page", {
    event_category: "engagement",
    event_label: `${seconds} seconds`,
    engagement_time_msec: seconds * 1000,
  });
};

// Track section views
export const trackSectionView = (sectionName: string) => {
  trackEvent("section_view", {
    event_category: "engagement",
    event_label: sectionName,
  });
};

// Track CTA clicks
export const trackCTAClick = (ctaName: string, location: string) => {
  trackEvent("cta_click", {
    event_category: "engagement",
    event_label: ctaName,
    click_location: location,
  });
};

// ============ PAGE VIEWS ============

export const trackPageView = (pagePath: string, pageTitle: string) => {
  if (isLikelyBot()) return;
  const measurementId = getGAMeasurementId();
  if (typeof window !== "undefined" && window.gtag && measurementId) {
    window.gtag("event", "page_view", {
      page_path: pagePath,
      page_title: pageTitle,
      page_location: window.location.href,
    });
  }
};

// ============ E-COMMERCE STYLE EVENTS ============

export const trackServiceView = (serviceName: string) => {
  trackEvent("view_item", {
    event_category: "service",
    items: [
      {
        item_name: serviceName,
        item_category: "Transport Service",
      },
    ],
  });
};

export const trackServiceInterest = (serviceName: string) => {
  trackEvent("add_to_wishlist", {
    event_category: "service",
    items: [
      {
        item_name: serviceName,
        item_category: "Transport Service",
      },
    ],
  });
};

// Resolves the GA4 measurement ID. The Lovable Cloud connector syncs the
// Browser-tracking Measurement ID into this env var; a manually set
// window.GA_MEASUREMENT_ID acts as fallback. The "G-XXXXXXXXXX" template
// placeholder is treated as "no ID configured" so we never ship a fake ID.
export const getGAMeasurementId = (): string | undefined => {
  const fromEnv = import.meta.env.VITE_LOVABLE_CONNECTOR_GOOGLE_ANALYTICS_API_KEY as string | undefined;
  const fromWindow = window.GA_MEASUREMENT_ID;
  const id = fromEnv || fromWindow;
  if (!id || /^G-XXXXXXXXXX$/.test(id)) return undefined;
  return id;
};

// Loads gtag.js with the real measurement ID once, after Consent Mode v2
// defaults are already set in index.html. No-op when no real ID exists so the
// site never sends events to a placeholder property.
let _gaInitialized = false;
export const initAnalytics = (): void => {
  if (_gaInitialized || isLikelyBot()) return;
  const measurementId = getGAMeasurementId();
  if (!measurementId) return;
  _gaInitialized = true;

  window.GA_MEASUREMENT_ID = measurementId;
  // The setup commands go into the queue now, so page views stay in order; the gtag.js library itself
  // is fetched once the page has loaded and the browser is idle, then sends everything queued.
  const load = () => {
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.appendChild(script);
  };
  const whenIdle = () =>
    typeof window.requestIdleCallback === "function" ? window.requestIdleCallback(load, { timeout: 4000 }) : setTimeout(load, 1500);
  if (document.readyState === "complete") whenIdle();
  else window.addEventListener("load", whenIdle, { once: true });

  window.gtag("js", new Date());
  window.gtag("config", measurementId, {
    send_page_view: false, // SPA tracks page views manually
    cookie_flags: "SameSite=None;Secure",
  });
};

// ============ ENGAGEMENT TRACKER HOOK ============

export const initEngagementTracking = () => {
  if (typeof window === "undefined") return;
  if (isLikelyBot()) return; // skip listeners entirely for bots

  const scrollMilestones = [25, 50, 75, 90, 100];
  const trackedMilestones: number[] = [];
  const startTime = Date.now();
  const timeIntervals = [30, 60, 120, 300]; // seconds
  const trackedTimes: number[] = [];

  // Scroll tracking
  const handleScroll = () => {
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = Math.round((window.scrollY / scrollHeight) * 100);

    scrollMilestones.forEach((milestone) => {
      if (scrollPercent >= milestone && !trackedMilestones.includes(milestone)) {
        trackedMilestones.push(milestone);
        trackScrollDepth(milestone);
      }
    });
  };

  // Time tracking
  const checkTime = () => {
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    timeIntervals.forEach((interval) => {
      if (elapsed >= interval && !trackedTimes.includes(interval)) {
        trackedTimes.push(interval);
        trackTimeOnPage(interval);
      }
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  const timeInterval = setInterval(checkTime, 5000);

  // Cleanup function
  return () => {
    window.removeEventListener("scroll", handleScroll);
    clearInterval(timeInterval);
  };
};
