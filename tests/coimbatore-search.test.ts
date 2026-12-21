import { test, expect } from "bun:test";
import { CITIES } from "../src/lib/seo/cities";
import { AREAS, AREAS_HUB_PATH } from "../src/lib/seo/coimbatore-coverage";
import { INTENTS, INTENT_PATHS } from "../src/lib/seo/intents";
import { INDUSTRY_GUIDES, industryUrl } from "../src/lib/seo/lanes";
import { enumerateAllUrls } from "../src/lib/seo/slugs";
import { transportEnquiryUrl } from "../src/lib/transport-enquiry";

test("all 19 locality and buyer-intent handoffs retain service and source at one WhatsApp destination", () => {
  expect(AREAS).toHaveLength(19);
  const contexts = [
    ...AREAS.map(area => ({ path: AREAS_HUB_PATH, route: `${area.name}, Coimbatore to Kochi`, service: "Goods transport" })),
    ...INTENTS.map(intent => ({ path: INTENT_PATHS(intent.slug), route: "Coimbatore to Pollachi", service: intent.h1 })),
  ];
  for (const context of contexts) {
    const url = new URL(transportEnquiryUrl({ ...context, name: "Test Customer", phone: "9443033055" }, context.path));
    expect(url.pathname).toBe("/919443033055");
    expect(url.searchParams.get("text")).toContain(`Page: https://sta-corporate.in${context.path}`);
    expect(url.searchParams.get("text")).toContain(`Service: ${context.service}`);
    expect(url.searchParams.get("text")).toContain(`Route/City: ${context.route}`);
  }
});

test("five requested district hubs each have exactly one public canonical route", () => {
  const paths = enumerateAllUrls().map(entry => entry.path);
  for (const slug of ["sulur", "annur", "pollachi", "mettupalayam", "madukkarai"]) {
    expect(CITIES.some(city => city.slug === slug)).toBe(true);
    expect(paths.filter(path => path === `/transportation/${slug}`)).toHaveLength(1);
  }
});

test("three requested cargo guides reuse existing industry routes in the sitemap", () => {
  const paths = enumerateAllUrls().map(entry => entry.path);
  for (const slug of ["engineering-pumps", "foundry-castings", "textiles-yarn"]) {
    expect(INDUSTRY_GUIDES[slug].checks.length).toBeGreaterThanOrEqual(3);
    expect(paths.filter(path => path === industryUrl(slug))).toHaveLength(1);
  }
});