import { expect, test } from "bun:test";
import { CITIES, CORRIDORS } from "../src/lib/seo/cities";
import { AREAS, AREAS_HUB_PATH } from "../src/lib/seo/coimbatore-coverage";
import { DESTINATIONS, laneUrl } from "../src/lib/seo/lanes";
import { legacyDestination } from "../src/lib/seo/legacy-routes";
import { localPageContent } from "../src/lib/seo/local-content";
import { MERGED_PAGES, SERVICE_HOME } from "../src/lib/seo/merged-pages";
import { composeDescription, MAX_DESCRIPTION } from "../src/lib/seo/meta";
import { PILLARS } from "../src/lib/seo/pillars";
import { RETURN_HUB_PATH, RETURN_ORIGINS } from "../src/lib/seo/return-origins";
import { enumerateAllUrls } from "../src/lib/seo/slugs";

const paths = enumerateAllUrls().map(entry => entry.path);

test("every merged address redirects once, straight to a current page", () => {
  const old = [
    ...Object.keys(MERGED_PAGES),
    ...Object.keys(SERVICE_HOME).map(slug => `/transportation/services/${slug}`),
    ...DESTINATIONS.flatMap(d => ["lorry", "truck", "trailer"].map(v => `${laneUrl(d.slug)}/${v}`)),
    ...RETURN_ORIGINS.map(o => `/transportation/return-load/${o.slug}`),
    ...AREAS.map(a => `${AREAS_HUB_PATH}/${a.slug}`),
    ...CORRIDORS.map(c => `/transportation/routes/${c.slug}`),
    ...CITIES.flatMap(c => [...PILLARS[0].sub.map(s => s.slug), ...Object.keys(SERVICE_HOME)].map(s => `/transportation/${c.slug}/${s}`)),
  ];
  for (const path of old) {
    const destination = legacyDestination(path);
    expect(destination, path).toBeDefined();
    expect(paths, path).toContain(destination!);
    expect(paths, path).not.toContain(path);
  }
});

test("merged addresses keep the visitor's place, vehicle and direction", () => {
  expect(legacyDestination("/transportation/pollachi/cement-transport")).toBe("/transportation/pollachi");
  expect(legacyDestination("/transportation/coimbatore/cement-transport")).toBe("/transportation/services/cement-transport");
  expect(legacyDestination("/transportation/from-coimbatore/kochi/trailer/")).toBe("/transportation/from-coimbatore/kochi");
  expect(legacyDestination("/transportation/return-load/kochi")).toBe(RETURN_HUB_PATH);
  expect(legacyDestination("/transportation/routes/coimbatore-to-sulur")).toBe("/transportation/sulur");
});

test("out-of-area transport pages are not redirected, so they show the noindex 404", () => {
  for (const path of ["/transportation/sivakasi/containerized", "/transportation/chennai/full-load", "/transportation/from-coimbatore/chennai/lorry", "/transportation/return-load/chennai", "/transportation/pollachi/no-such-service"]) {
    expect(legacyDestination(path)).toBeUndefined();
  }
});

test("search descriptions are whole sentences within the display limit and unique", () => {
  const services = PILLARS[0].sub.filter(s => !SERVICE_HOME[s.slug]).map(s => s.metaDescription ?? composeDescription(s.description, "Call or WhatsApp +91 94430 33055."));
  const towns = CITIES.map(city => localPageContent(PILLARS[0], city).metaDescription);
  const all = [...services, ...towns];
  for (const text of all) { expect(text.length, text).toBeLessThanOrEqual(MAX_DESCRIPTION); expect(text).not.toContain("…"); }
  expect(new Set(all).size).toBe(all.length);
});
