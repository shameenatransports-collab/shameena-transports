import { test, expect } from "bun:test";
import { COIMBATORE_OFFICE_CONTENT as office } from "../src/lib/seo/local-content";
import { LOCAL_CITATION_AREAS, PORT_DELIVERY_REFERENCES, LOCAL_CITATIONS_PATH, citationBusinessSchema, BUYER_ANSWER_GROUPS, buyerFaqSchema, transportAnswerReference } from "../src/lib/seo/local-citations";
import { enumerateAllUrls } from "../src/lib/seo/slugs";
import { readFileSync } from "node:fs";

test("citation identity matches the managed Podanur Google profile", () => {
  expect(office.name).toBe("STA Corporate Solutions");
  expect(office.address).toBe("No 10/135-G, Gurusamy Pillai St Extn, Podanur, Coimbatore, Tamil Nadu 641023");
  expect(office.phone).toBe("+91 94430 33055");
  expect(office.website).toBe("https://sta-corporate.in/");
});
test("requested local areas represent one Podanur office", () => {
  expect(LOCAL_CITATION_AREAS.map(a => a.name)).toEqual(["Podanur", "Kurichi", "Sulur", "Pollachi", "Mettupalayam"]);
  expect(LOCAL_CITATION_AREAS.filter(a => a.office).map(a => a.name)).toEqual(["Podanur"]);
});
test("port citations are limited to Kochi in Kerala", () => {
  expect(PORT_DELIVERY_REFERENCES.map(p => [p.name, p.state])).toEqual([["Cochin Port (Kochi)", "Kerala"]]);
});
test("local citations are discoverable once in the sitemap", () => {
  expect(enumerateAllUrls().filter(e => e.path === LOCAL_CITATIONS_PATH)).toHaveLength(1);
});

test("citation structured data identifies the single Podanur office", () => {
  const business = citationBusinessSchema();
  expect(business.address).toEqual({ "@type": "PostalAddress", streetAddress: "No 10/135-G, Gurusamy Pillai St Extn, Podanur", addressLocality: "Coimbatore", addressRegion: "Tamil Nadu", postalCode: "641023", addressCountry: "IN" });
  expect(business.telephone).toBe("+91 94430 33055");
  expect(business["@id"]).toBe("https://sta-corporate.in/#localbusiness");
});

test("citation structured data preserves the 1982 transport heritage", () => {
  expect(citationBusinessSchema().foundingDate).toBe("1982");
});

test("buyer answers link only to existing public service pages", () => {
  const paths = enumerateAllUrls().map(entry => entry.path);
  const answers = BUYER_ANSWER_GROUPS.flatMap(group => group.answers);
  expect(answers.length).toBeGreaterThan(0);
  for (const answer of answers) expect(paths).toContain(answer.path);
});

test("generated AI reference and static business identity agree with the catalogue", () => {
  expect(readFileSync("public/transport-answers.txt", "utf8")).toBe(transportAnswerReference());
  const head = readFileSync("index.html", "utf8");
  const script = head.match(/<script id="sta-business-schema" type="application\/ld\+json">([\s\S]*?)<\/script>/);
  expect(script).not.toBeNull();
  expect(JSON.parse(script![1])).toEqual({ "@context": "https://schema.org", ...citationBusinessSchema() });
});

test("compact FAQ schema describes only the selected visible answer group", () => {
  const selected = BUYER_ANSWER_GROUPS.slice(0, 1);
  expect(buyerFaqSchema(selected).mainEntity.map(question => question.name)).toEqual(selected[0].answers.map(answer => answer.q));
  expect(buyerFaqSchema().mainEntity.length).toBeGreaterThan(buyerFaqSchema(selected).mainEntity.length);
});