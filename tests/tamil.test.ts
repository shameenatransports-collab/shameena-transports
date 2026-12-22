import { expect, test } from "bun:test";
import ta from "../src/i18n/ta.json";
import { langFromPath, pathIn, taPath } from "../src/i18n/lang";
import { lookup, setDictionary, t, translateChildren, translateSchema } from "../src/i18n/translate";
import { citationBusinessSchema } from "../src/lib/seo/local-citations";

const entries = Object.entries(ta as Record<string, string>);

test("Tamil addresses mirror the English ones", () => {
  expect(taPath("/")).toBe("/ta");
  expect(pathIn("ta", "/about")).toBe("/ta/about");
  expect(pathIn("en", "/about")).toBe("/about");
  expect(langFromPath("/ta")).toBe("ta");
  expect(langFromPath("/ta/about")).toBe("ta");
  expect(langFromPath("/tamil")).toBe("en");
});

test("every Tamil entry is filled in, matchable and free of leftover placeholders", () => {
  for (const [en, tamil] of entries) {
    expect(en).toBe(en.trim().replace(/\s+/g, " "));
    expect(tamil.trim().length).toBeGreaterThan(0);
    expect(tamil).not.toMatch(/\{\d/);
  }
});

test("phone numbers and postcodes are the same in both languages", () => {
  for (const [en, tamil] of entries) {
    for (const number of en.match(/\d{5} \d{5}|\b\d{6}\b/g) ?? []) expect(tamil).toContain(number);
  }
});

test("Tamil keeps the limits on machinery work, insurance and return loads", () => {
  for (const [en, tamil] of entries) {
    if (/does not dismantle/.test(en)) expect(tamil).toMatch(/பிரிப்பதோ/);
    if (/does not (provide|offer) cargo insurance|offers no cargo insurance/.test(en)) expect(tamil).toMatch(/வழங்குவதில்லை/);
    if (/never guaranteed/.test(en)) expect(tamil).toMatch(/உறுதி அல்ல/);
  }
});

test("lookup joins split sentences, keeps spacing and falls back to English", () => {
  setDictionary({ "Transport in Pollachi": "பொள்ளாச்சியில் போக்குவரத்து", Home: "முகப்பு" });
  expect(translateChildren(["Transport in ", "Pollachi"])).toEqual(["பொள்ளாச்சியில் போக்குவரத்து"]);
  expect(lookup(" Home ")).toBe(" முகப்பு ");
  expect(t("Not translated yet")).toBe("Not translated yet");
  setDictionary(null);
  expect(t("Home")).toBe("Home");
});

test("the business keeps one identity in both languages", () => {
  setDictionary(ta as Record<string, string>);
  expect(translateSchema(citationBusinessSchema())).toEqual(citationBusinessSchema());
  setDictionary(null);
});
