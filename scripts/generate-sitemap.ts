// Generates public/sitemap.xml from the full SEO data layer.
// Runs as predev + prebuild via package.json scripts.

import { readFileSync, writeFileSync } from "fs";
import { resolve } from "path";
import { enumerateAllUrls, SITE_URL } from "../src/lib/seo/slugs";
import { taPath } from "../src/i18n/lang";
import { citationBusinessSchema, transportAnswerReference } from "../src/lib/seo/local-citations";

const entries = enumerateAllUrls();

// Every page exists in English and in Tamil (/ta). Each address is listed with both, so search engines pair them.
function urlsXml() {
  return entries
    .flatMap((e) => {
      const alternates = [["en-IN", e.path], ["ta-IN", taPath(e.path)], ["x-default", e.path]].map(
        ([lang, path]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${SITE_URL}${path}"/>`,
      );
      return [e.path, taPath(e.path)].map((path) =>
        [
          `  <url>`,
          `    <loc>${SITE_URL}${path}</loc>`,
          ...alternates,
          e.changefreq && `    <changefreq>${e.changefreq}</changefreq>`,
          e.priority && `    <priority>${e.priority}</priority>`,
          `  </url>`,
        ].filter(Boolean).join("\n"),
      );
    })
    .join("\n");
}

const xml = [
  `<?xml version="1.0" encoding="UTF-8"?>`,
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">`,
  urlsXml(),
  `</urlset>`,
].join("\n");

writeFileSync(resolve("public/sitemap.xml"), xml);
console.log(`sitemap.xml written (${entries.length} pages in 2 languages)`);
writeFileSync(resolve("public/transport-answers.txt"), transportAnswerReference());
console.log("transport-answers.txt refreshed from the shared FAQ catalogue");

// Static crawlers can identify the business even before the app renders.
const headPath = resolve("index.html");
const head = readFileSync(headPath, "utf8");
const business = JSON.stringify({ "@context": "https://schema.org", ...citationBusinessSchema() }).replace(/</g, "\\u003c");
const businessScript = `<script id="sta-business-schema" type="application/ld+json">${business}</script>`;
const updatedHead = head.includes('id="sta-business-schema"')
  ? head.replace(/<script id="sta-business-schema" type="application\/ld\+json">[\s\S]*?<\/script>/, businessScript)
  : head.replace("</head>", `    ${businessScript}\n</head>`);
if (updatedHead !== head) writeFileSync(headPath, updatedHead);
