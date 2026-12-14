# SEO and AEO audit — 13 December 2026

0 current scanner findings are failing. All nine foundation checks passed against commit `fdddf05edd1e8e2692566e0b17488ab2cadfe19f`. This is not proof that every page is indexed or that rankings and AI citations are strong.

| Finding | Level | State |
| --- | --- | --- |
| Home page is reachable | low | passing |
| AI assistants can see your site as markdown | low | passing |
| Search engines see your fully-rendered pages | low | passing |
| Crawler rules look good | low | passing |
| Sitemap looks good | low | passing |
| Page basics are set | low | passing |
| Site icon is set up for search | low | passing |
| Home page search metadata is set | low | passing |
| Social preview basics are set | low | passing |

## Google search evidence

- Google’s stored homepage inspection says **Submitted and indexed**, with crawling allowed and the primary domain selected as canonical. Last recorded crawl: 11 December 2026. This is not a live URL inspection.
- **13 November–10 December:** 5 clicks, 364 impressions, 1.37% click-through rate and average position 63.16.
- **Previous 28 days:** 39 clicks, 2,776 impressions and average position 19.28. Clicks fell about 87%; impressions fell about 87%. These totals combine transport and retired topics, so they do not establish transport-only performance or the cause of the decline.
- Google still reports historical loan queries and retired education URLs in this period. Sitemap exclusion alone does not confirm removal from Google's index.
- Search Console reports **1 click and 8 impressions from AI Overviews/AI Mode combined**, already included in the totals. This is limited Google AI-search evidence, not proof of citations in ChatGPT, Claude or Perplexity.

## Sitemap and geographic scope

- The live sitemap returns HTTP 200, contains **219 unique URLs**, and matches the project's sitemap URL set.
- No finance, loan, legal, education, Chennai or Thanjavur URLs appeared in the checked sitemap.
- The shared catalogues limit advertised coverage to Coimbatore district and dedicated Coimbatore-origin Kerala/Karnataka routes. Return-load answers explicitly require route availability; destinations are not represented as branches.
- The live `llms.txt` returns HTTP 200 and matches the project copy. Its support by AI products is not standardized and it cannot guarantee citation selection.

## Rendered page and answer checks

Browser checks at the development server covered the homepage, local citations, logistics service and retired financial page.

- Each sampled current page has one H1, one description and one self-referencing canonical.
- Local citations expose **17 buyer FAQs** covering factories, traders, construction teams, house/office moves and route planning. The house-moving answer expanded successfully.
- The homepage shows four booking FAQs with links to further answers. The logistics service page has six FAQs.
- The shared catalogue generates both visible buyer answers and their FAQ structured data/plain-text reference, reducing conflicting answers. Parsed JSON-LD on the sampled pages was valid JSON; this is not an external rich-results validation.
- The retired financial page displays Page Not Found and adds `noindex, follow` in the browser. It retains the static index directive alongside that instruction, so retirement should also be checked in Google's fetched version and with live HTTP status evidence before declaring deindexing complete.

## Priorities beyond the passing foundations

1. **Investigate relevant search performance first.** Separate transport pages and queries from retired topics in Search Console, and inspect priority transport URLs. The overall decline is confirmed, but its cause is unknown.
2. **Verify retired URLs and the live AI answer reference.** Requests from this audit environment to `/transport-answers.txt`, `/financial-services` and one retired education URL returned HTTP 403. This does not establish that Google or ordinary visitors are blocked. Check those URLs in an ordinary browser and use Google's URL Inspection for the retired pages before choosing a correction.
3. **Strengthen verified external citations.** The current citation catalogue uses a Google Maps address-search link and an empty verified-profile list. It honestly avoids claiming a verified listing or endorsement. Google Business Profile verification and directory status were not inspected in this audit; confirmed profile links would be more useful evidence than additional keyword repetition.
4. **Simplify business identity markup.** The rendered homepage contains two LocalBusiness objects sharing the same business ID, plus a separately identified transport business. Their core details agree in the inspected definitions, but consolidating the identity would make maintenance clearer. This is a recommendation, not a scanner failure.
5. **Review office coordinates and the declared search action.** Business markup uses coordinates `11.0168, 76.9558`; this audit did not verify them against the Podanur office. WebSite markup declares a SearchAction pointing to `/contact?q=...`; verify that it actually performs a site search or remove that declaration if it does not.

## Coverage and limits

The broader content and metadata scanners are stale (June 2026), so their stored passing findings were not treated as current evidence. This audit did not exhaustively review all 219 pages, measure Core Web Vitals, validate external directory registrations, inspect every URL in Google, or test citation inclusion in non-Google AI apps. No new build verification was performed: no app code changed and no build-errors log was available in this session. No SEO findings were marked fixed, and no website content or publishing state was changed.

## Correction verification — 14 December 2026

- Removed the homepage import of the retired `transportBusinessSchema` export. The homepage now renders in the development browser.
- Service and citation page schemas reference the business ID instead of emitting additional complete business identities. Six sampled pages each contain one complete LocalBusiness identity; parsed JSON-LD is valid JSON.
- Contact copy explicitly displays Monday–Saturday, 9 AM–7 PM and Closed Sunday. Existing structured data and AI references retain the same hours.
- Development-browser checks confirmed `/financial-services` and `/edu-consultancy/kochi` each render Page Not Found, with exactly one `noindex, follow` directive for robots, Googlebot and Bingbot. This does not establish a server-level HTTP 404 or completed removal from Google's index.
- The development sitemap contains 219 unique URLs with no checked retired finance, loan, legal, education, Chennai or Thanjavur paths. The AI answer reference is accessible and contains the confirmed hours.
- Homepage, local citations, logistics, contact and two retired URLs passed browser checks; the moving FAQ expanded, mobile homepage fit and no JavaScript runtime errors were recorded.
- These corrections are verified in preview, not yet published. Google Business Profile verification, external directory registrations, Google deindexing and non-Google AI citations were not confirmed in this verification.
