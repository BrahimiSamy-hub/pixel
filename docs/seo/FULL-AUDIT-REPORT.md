# SEO audit: pixelcreativeagency.net (21 December 2026)

Local creative agency (Batna and Alger studios), site in French, English and Arabic. The audit crawled the 165 pages listed in the sitemap, read the site's code, checked the structured data and the old domain, fixed what could be fixed in code and data, deployed, and crawled again (171 pages after the new articles).

## Score

| Category | Weight | Before | After |
|---|---|---|---|
| Technical SEO | 22 % | 88 | 94 |
| Content quality | 23 % | 62 | 70 |
| On-page SEO | 20 % | 72 | 92 |
| Structured data | 10 % | 80 | 88 |
| Performance | 10 % | 90 | 90 |
| AI search readiness | 10 % | 85 | 87 |
| Images | 5 % | 70 | 85 |
| **Overall** | | **77** | **86** |

The scores are an estimate from this audit, not a Google measurement. Search Console and the Google Business Profile give the real figures.

## What was already good
- Every sitemap page returns 200, with one H1, a self canonical, `hreflang` for fr-DZ / en / ar-DZ / x-default, and the right `lang` and `dir` (RTL for Arabic).
- Pages are served from cache: 0.2–0.3 s on the main pages, about 1 s on the home page. Mobile Lighthouse: 93 performance, 100 SEO.
- `robots.txt` allows Google and the AI crawlers and lists the sitemap; `llms.txt` is published.
- The old domain `pixeldz.store` (and `www`) 301-redirects page by page to the new one.
- The structured data covers the business, services, FAQs, breadcrumbs, products, the blog, reviews and the mobile app.

## Issues found and fixed (live since 21/12)

| Issue | Pages | Fix |
|---|---|---|
| Product addresses were database IDs (`/product/674624e7…`) | 39 | Readable addresses (`/product/poster-one-piece-wanted`); old addresses redirect permanently |
| Product titles ended in "Pixel" twice | 39 | New title pattern: "{name} – livraison en Algérie \| Pixel" |
| Titles cut off by Google (over 60 characters) | 30 | Shorter titles for development, quotes, wedding (en), shop and blog articles (a separate short title for Google) |
| Fr and en portfolio categories had the same title | 8 | One title and description per category and language |
| Titles too short (shop categories, legal pages, reviews) | 13 | Rewritten around what people search for |
| Descriptions too long or too short | 16 | Rewritten (12 fixed; 4 are still slightly off, see the action plan) |
| Images without alt text: blog covers, shop categories, products, service cards | about 60 | Alt text from the title or name. Logos placed next to their name stay empty on purpose (accessibility rule). |
| Sitemap "last modified" was always "now" | 165 | Real dates for articles and products; none on the other pages |
| Business structured data with no postal code, price range "DZD" | all | Postal codes 05000 (Batna) and 16000 (Alger), "Dès 1 000 DA", accepted payments |
| No pages answering price searches | n/a | 2 new articles × 3 languages: website prices in Algeria, illuminated sign prices per m² (prices taken from the service pages) |
| Typo "PMAA" on the posters category | 1 | "PMMA" |

## Still open
See [ACTION-PLAN.md](ACTION-PLAN.md). The biggest gains left are outside the code: Google Business Profile, reviews, links from other sites, and unique content for the city pages.
