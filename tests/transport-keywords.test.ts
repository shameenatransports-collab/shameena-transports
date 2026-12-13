import { expect, test } from "bun:test";
import { PILLARS } from "../src/lib/seo/pillars";
import { INTENTS } from "../src/lib/seo/intents";
import { INDUSTRY_GUIDES } from "../src/lib/seo/lanes";

test("search keyword catalogues exclude finance, loans, property and education", () => {
  const keywords = [
    ...PILLARS.flatMap(pillar => pillar.sub.flatMap(service => service.keywords)),
    ...INTENTS.flatMap(intent => [intent.primary, ...intent.variants]),
    ...Object.values(INDUSTRY_GUIDES).flatMap(guide => guide.keywords),
  ];
  expect(keywords.length).toBeGreaterThan(0);
  for (const keyword of keywords) {
    expect(keyword).not.toMatch(/\b(loan|loans|financial|finance|funding|legal|education|tuition|mortgage)\b|real estate|property investment/i);
  }
});

test("logistics keyword coverage remains tied to Coimbatore road transport", () => {
  const logistics = PILLARS.flatMap(pillar => pillar.sub).find(service => service.slug === "logistics");
  expect(logistics?.keywords).toContain("road logistics coimbatore");
  expect(logistics?.keywords).toContain("transport and logistics coimbatore");
});