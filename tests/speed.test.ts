import { expect, test } from "bun:test";
import { INTENTS } from "../src/lib/seo/intents";
import { INTENT_SLUGS } from "../src/lib/seo/intent-slugs";
import { ROUTE_MODULES } from "../src/route-modules";
import { enumerateAllUrls } from "../src/lib/seo/slugs";
import { enquirySchema } from "../src/lib/transport-enquiry";
import { readFileSync, existsSync } from "fs";

test("the router's list of intent pages matches their content", () => {
  expect([...INTENT_SLUGS]).toEqual(INTENTS.map((i) => i.slug));
});

const moduleFor = (path: string) => ROUTE_MODULES.find((r) => new RegExp(r.pattern).test(path))!.module;

test("every page in the sitemap preloads a real page file, never the old-address fallback", () => {
  const paths = enumerateAllUrls().map((e) => e.path.replace(/\/+$/, "") || "/");
  expect(paths.length).toBeGreaterThan(50);
  for (const path of paths) expect(moduleFor(path)).not.toBe("src/pages/LegacyRoute.tsx");
  for (const r of ROUTE_MODULES) expect(existsSync(r.module)).toBe(true);
  expect(moduleFor("/")).toBe("src/pages/Index.tsx");
  expect(moduleFor("/transportation/coimbatore")).toBe("src/pages/seo/PillarCityPage.tsx");
  expect(moduleFor("/transportation/coimbatore/areas")).toBe("src/pages/seo/CoimbatoreCoverage.tsx");
  expect(moduleFor("/transportation/from-coimbatore/kochi")).toBe("src/pages/seo/LanePages.tsx");
  expect(moduleFor("/truck-on-hire-coimbatore")).toBe("src/pages/seo/IntentPages.tsx");
  expect(moduleFor("/some-old-address")).toBe("src/pages/LegacyRoute.tsx");
});

test("every page route in App.tsx is covered by the preload list", () => {
  const app = readFileSync("src/App.tsx", "utf8");
  const routes = [...app.matchAll(/<Route path="([^"]+)"/g)].map((m) => m[1]).filter((p) => p !== "*");
  for (const route of routes) {
    const sample = route.replace(/:[a-z]+/g, "sample");
    expect(moduleFor(sample)).not.toBe("src/pages/LegacyRoute.tsx");
  }
});

test("the enquiry form keeps its messages", () => {
  const bad = enquirySchema.safeParse({ name: "A", phone: "12345", route: "", service: "x".repeat(121), details: "y".repeat(501) });
  expect(bad.success).toBe(false);
  expect(Object.fromEntries(bad.error.issues.map((i) => [i.path[0], i.message]))).toEqual({
    name: "Enter your name",
    phone: "Enter a valid Indian mobile number",
    route: "Enter pickup and delivery city",
    service: "Service is too long",
    details: "Details must be under 500 characters",
  });
  const ok = enquirySchema.safeParse({ name: " Ravi ", phone: "+91 94430 33055".replace(/ (\d)/g, "$1"), route: "Coimbatore to Kochi", service: "Full load" });
  expect(ok.success).toBe(true);
  expect(ok.data?.name).toBe("Ravi");
});

test("no page asks Google Fonts or loads analytics before the page", () => {
  const html = readFileSync("index.html", "utf8");
  expect(html).not.toContain("fonts.googleapis.com");
  expect(html).not.toMatch(/<script src="https:\/\/analytics\.ahrefs\.com/);
  for (const w of [400, 500, 600, 700]) expect(existsSync(`src/assets/fonts/work-sans-${w}.woff2`)).toBe(true);
  expect(html).toContain('href="/src/assets/fonts/work-sans-400.woff2"');
  expect(html).not.toMatch(/"\/(hero-bg[\w-]*\.webp|fonts\/work-sans)/);
});
