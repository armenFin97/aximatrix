# Aximatrix SEO Roadmap

Last updated: 2026-12-30

## Business goal

Grow qualified inbound leads from organic search for custom operational platforms (CRM/ERP workflows, automation, industry verticals, Caspio).

## Current site baseline (2026-12-30)

| Area | Status |
|------|--------|
| Public URLs in sitemap | 13 (`https://aximatrix.com/sitemap.xml`) |
| robots.txt | Allows crawl; sitemap declared |
| On-page meta | Title, description, canonical, OG/Twitter on all HTML pages |
| Schema.org | JSON-LD on all pages (ProfessionalService / Service / WebPage variants) |
| GTM | Present on all pages (`GTM-5DLLJR6V`) |
| GSC property | `sc-domain:aximatrix.com` (domain property) |
| Sitemap in GSC | Submitted 2026-12-29, 0 errors; 13 URLs submitted |
| Sample indexing | `/services/` — coverage **Submitted and indexed** (crawl 2026-12-30) |
| GSC search performance | No query rows yet (early indexing / low volume) |
| GA4 (last 28 days) | 15 sessions, channel **Direct** only; 0 conversions in default report |

Evidence: repository HTML/sitemap; GSC sitemap + URL Inspection API; GA4 Data API (read-only).

## Strategic pillars (12 months)

1. **Technical foundation** — crawlability, indexing, speed, structured data, share previews.
2. **Commercial landing pages** — strengthen service and vertical pages for priority keywords.
3. **Trust & conversion** — clear CTAs, internal paths to contact, measurement of leads.
4. **Authority** — relevant directories, partnerships, and editorial placements (no paid link schemes).

## Priority keyword themes

| Theme | Primary targets | Primary URLs |
|-------|-----------------|--------------|
| Core platform | custom operational platform; custom CRM/ERP development | `/`, `/services/` |
| Spreadsheet replacement | replace spreadsheets with custom software | `/services/` (section), future article |
| Caspio | Caspio development partner | `/caspio-development/` |
| Verticals | healthcare / logistics / construction operations software | `/healthcare/`, `/logistics/`, `/construction/` |
| Proof | operational platform case outlines | `/cases/*` |

## Competitor set (monitor quarterly)

Watkyn, Solutions Afoot, After Premise, SolviLab, Appycodes, Mondren, ProgGenius, Knack, Blaze — compare service page depth, FAQ, schema, and SERP features; do not copy content.

## 30-day plan (2026-12-30 → 2026-01-29)

### Week 1 — Baseline & P0/P1 fixes

- Establish SEO backlog and daily log (this repo).
- Fix automation GSC site URL (`sc-domain:aximatrix.com`).
- Replace empty `favicon.ico`; add default `og:image` asset and meta on all pages.
- Confirm GA4 organic channel and key events (contact submit) with owner.
- Submit any delayed URLs in GSC; monitor indexed count vs. sitemap.

### Week 2 — On-page & internal linking

- Add discoverable nav or footer links to vertical and Caspio pages (currently sitemap-only paths).
- Enrich `/services/` with spreadsheet-replacement and BPA wording aligned to guidelines.
- Expand JSON-LD where low-risk (e.g. `Organization` + `WebSite` on home).

### Week 3 — Content & SERP research

- One competitor SERP review per vertical (healthcare, logistics, construction).
- Draft outline for one long-form article (spreadsheet replacement or Caspio migration) — implement only after review.

### Week 4 — Measurement & links

- Weekly KPI snapshot from GSC + GA4 (minimum 7-day windows).
- Shortlist 5–10 relevant directory/partner link prospects; outreach owned by business.

## KPIs (review weekly once data stabilizes)

- GSC: impressions, clicks, average position (brand + non-brand queries).
- GSC: indexed pages vs. sitemap URLs.
- GA4: organic sessions, engaged sessions, contact conversions.
- Lead proxy: contact form submissions attributed to organic landing pages.

## Out of scope for the agent

- DNS, merges to `main`, buying links, fabricated case studies, HIPAA compliance claims without evidence.