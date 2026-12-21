import { test, expect } from "bun:test";
import { readFileSync } from "node:fs";
import { CITIES } from "../src/lib/seo/cities";
import { DESTINATIONS } from "../src/lib/seo/lanes";
import { RETURN_ORIGINS, RETURN_ORIGIN_BY_SLUG } from "../src/lib/seo/return-origins";
import { SEARCH_SERVICE_AREAS, PORT_DELIVERY_REFERENCES, citationBusinessSchema } from "../src/lib/seo/local-citations";
import { organizationSchema, localBusinessSchema, transportServiceSchema } from "../src/lib/structured-data";
import { enumerateAllUrls } from "../src/lib/seo/slugs";

test("local search pages stay within Coimbatore district", () => {
  expect(CITIES.length).toBeGreaterThan(0);
  expect([...new Set(CITIES.map(city => city.district))]).toEqual(["Coimbatore"]);
});

test("dedicated outbound and inbound search pages use only Kerala and Karnataka", () => {
  expect([...new Set(DESTINATIONS.map(destination => destination.state))].sort()).toEqual(["Karnataka", "Kerala"]);
  expect(RETURN_ORIGINS.map(origin => origin.slug)).toEqual(DESTINATIONS.map(destination => destination.slug));
  expect(RETURN_ORIGIN_BY_SLUG.chennai).toBeUndefined();
  expect(RETURN_ORIGIN_BY_SLUG.tirupur).toBeUndefined();
});

test("out-of-district Tamil Nadu return pages are absent from the sitemap", () => {
  const paths = enumerateAllUrls().map(entry => entry.path);
  for (const origin of ["tirupur", "erode", "salem", "karur", "namakkal", "dindigul", "trichy", "madurai", "tirunelveli", "hosur", "vellore", "chennai"]) {
    expect(paths).not.toContain(`/transportation/return-load/${origin}`);
  }
  expect(paths).toContain("/transportation/coimbatore");
  expect(paths).toContain("/transportation/from-coimbatore/kochi");
  expect(paths).toContain("/transportation/from-coimbatore/bangalore");
});

test("citation and business schemas share Coimbatore, Kerala and Karnataka coverage", () => {
  expect(SEARCH_SERVICE_AREAS.map(area => area.name)).toEqual(["Coimbatore District", "Kerala", "Karnataka"]);
  for (const schema of [citationBusinessSchema(), organizationSchema, localBusinessSchema, transportServiceSchema]) {
    expect(schema.areaServed).toEqual(SEARCH_SERVICE_AREAS);
  }
  expect(citationBusinessSchema().address.addressRegion).toBe("Tamil Nadu");
  expect(PORT_DELIVERY_REFERENCES.map(port => port.state)).toEqual(["Kerala"]);
});

test("AI citation references use the return-load hub and only current pages", () => {
  for (const file of ["public/llms.txt", "public/llms-full.txt"]) {
    const reference = readFileSync(file, "utf8");
    expect(reference).toContain("/transportation/services/return-load");
    expect(reference).not.toMatch(/Chennai|Tirupur|Erode|Salem|Madurai|Hosur|Vellore/);
    expect(reference).toContain("strictly subject to route availability");
    const current = enumerateAllUrls().map(entry => entry.path);
    for (const [, path] of reference.matchAll(/https:\/\/sta-corporate\.in(\/[a-z0-9\/-]*)(?![a-z0-9.-]*\.txt)(?=[\s)\]]|$)/gm)) expect(current).toContain(path);
  }
});