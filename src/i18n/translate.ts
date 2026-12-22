import { taPath } from "./lang";

const SITE = "https://sta-corporate.in";
let dictionary: Record<string, string> | null = null;
export const setDictionary = (entries: Record<string, string> | null) => { dictionary = entries; };

/** Text without a letter (numbers, phone numbers, symbols), already in Tamil, or with only a URL or email needs no translation. */
export const needsTranslation = (text: string) => /[A-Za-z]{2}/.test(text) && !/[\u0B80-\u0BFF]/.test(text) && !/^(https?:\/\/|www\.)?\S+\.(in|com|txt)\S*$|^\S+@\S+$/.test(text.trim());

type Collector = { __i18nMissing?: Set<string> };
function report(text: string) {
  const missing = (globalThis as Collector).__i18nMissing;
  if (missing && needsTranslation(text)) missing.add(text);
}

/** Exact lookup that keeps surrounding spaces. Returns undefined when there is no Tamil text yet. */
export function lookup(text: string): string | undefined {
  const core = text.trim().replace(/\s+/g, " ");
  if (!dictionary || !core) return undefined;
  const found = dictionary[core];
  return found === undefined ? undefined : text.match(/^\s*/)![0] + found + text.match(/\s*$/)![0];
}

/** Tamil when available, otherwise the English text unchanged. */
export function t(text: string): string {
  const found = lookup(text);
  if (found === undefined && dictionary) report(text);
  return found ?? text;
}

/** Adjacent text pieces form one sentence ("Transport in " + "Pollachi"), so they are looked up together first. */
export function translateChildren(children: unknown): unknown {
  if (typeof children === "string") return t(children);
  if (!Array.isArray(children)) return children;
  const out: unknown[] = [];
  let run: (string | number)[] = [];
  const flush = () => {
    if (!run.length) return;
    const joined = run.join("");
    out.push(lookup(joined) ?? (report(joined), run.map((piece) => lookup(String(piece)) ?? String(piece)).join("")));
    run = [];
  };
  for (const child of children) {
    if (typeof child === "string" || typeof child === "number") run.push(child);
    else { flush(); out.push(child); }
  }
  flush();
  return out;
}

export const toTamilUrl = (url: string) => (url.startsWith(SITE) ? SITE + taPath(url.slice(SITE.length) || "/") : url);

const TEXT_KEYS = new Set(["name", "headline", "description", "text", "serviceType"]);
/** Structured data must match the visible page: translate its text and point page links at the Tamil address. */
export function translateSchema(value: unknown, parent = "", key = ""): unknown {
  if (Array.isArray(value)) return value.map((item) => translateSchema(item, parent, key));
  if (value && typeof value === "object") {
    const node = value as Record<string, unknown>;
    const type = String(node["@type"] ?? parent);
    // The business is one entity in every language, so its identity stays as registered.
    if (/LocalBusiness|Organization|PostalAddress|AdministrativeArea|State|City|Place|WebSite/.test(type)) return node;
    return Object.fromEntries(Object.entries(node).map(([k, v]) => [k, translateSchema(v, type, k)]));
  }
  if (typeof value !== "string") return value;
  if (TEXT_KEYS.has(key)) return t(value);
  if ((parent === "ListItem" && key === "item") || (/WebPage|FAQPage|Service|HowTo/.test(parent) && key === "url")) return toTamilUrl(value);
  return key === "inLanguage" ? "ta-IN" : value;
}
