# SEO Daily Log — Aximatrix

---

## 2027-01-02 — Indexing crawl paths (SEO-012, SEO-013)

**Trigger:** Scheduled automation (cron 05:00 UTC).

### Main task — SEO-012 / SEO-013

**Problem:** URL Inspection (2027-01-01): `caspio-development`, `healthcare`, `logistics` discovered but not indexed; `/contact/` unknown to Google. Indexed homepage had no body links to vertical service URLs (only footer and case study cards).

**Changes:**

- Homepage: body links to `/services/`, all four industry/Caspio URLs (services + cases sections); link to `/contact/` from contacts section.
- Homepage JSON-LD: `@graph` with `WebSite`, `Organization` + `contactPoint` → `/contact/`, `ProfessionalService`.
- `contact/`, `healthcare/`, `logistics/`, `caspio-development/`: stronger cross-links; ContactPage `isPartOf` WebSite.
- `sitemap.xml` `lastmod` for `/`, contact, healthcare, logistics, caspio → 2027-01-02.

**Verification:**

- `grep` on repo: homepage contains `Full services hub`, `Industry service pages`, `Dedicated contact page`, `@type": "WebSite"`.
- Live 2027-01-02: `/services/` still 200 with spreadsheet section (pre-PR deploy); indexing fix verified after merge via same grep on production.

**Expected effect:** Stronger crawl priority from indexed `/` to four lagging URLs; contact discovery via body link and schema. Index state to be rechecked on next weekly GSC inspection.

**Also:** SEO-011 marked Done (PR #6 live).

### Pull request

- https://github.com/armenFin97/aximatrix/pull/7 — homepage indexing internal links (`cursor/seo-indexing-internal-links-2027-01-02`).

### Next

1. Re-run URL Inspection on all four URLs after deploy (weekly 2027-01-08 or sooner).
2. **SEO-007** — GA4 organic channel (owner/GTM).
3. **SEO-009** — Competitor SERP snapshot (due January).

---

## 2027-01-01 — Weekly check & services on-page (SEO-011)

**Trigger:** Scheduled automation (cron 05:00 UTC).

### Weekly SEO report

*GSC lag: current 2026-12-23–2026-12-29 vs previous 2026-12-16–2026-12-22. Source: Search Console & GA4 Data API (read-only).*

| Source | Metric | Current | Previous |
|--------|--------|---------|----------|
| GSC | Clicks | 0 | 0 |
| GSC | Impressions | 11 | 0 |
| GSC | CTR | 0% | — |
| GSC | Avg position | 6.9 | 0 (no rows) |
| GA4 | Organic sessions | 0 | 0 |
| GA4 | Engaged organic sessions | 0 | 0 |
| GA4 | Organic conversions | 0 | 0 |
| GA4 | Organic landing pages | (none) | — |

**Indexing (sitemap):** 13 URLs in `https://aximatrix.com/sitemap.xml`. Live fetch 2027-01-01: all 13 URLs, `robots.txt`, and `sitemap.xml` → HTTP 200; canonicals match loc on each page. GSC sitemap summary: 13 submitted, `indexed: 0` in batch summary (API 2027-01-01). URL Inspection (`sc-domain:aximatrix.com`): **9** Submitted and indexed, **4** not — `caspio-development`, `healthcare`, `logistics` (Discovered – currently not indexed); `/contact/` (URL unknown to Google). Logged as **SEO-012**.

**Trend:** Impressions increased week-over-week (0 → 11). Clicks and GA4 organic remain zero. Sample too small for reliable CTR or ranking conclusions.

**Technical weekly:** Title, canonical, and meta verified on all sitemap URLs via live curl (2027-01-01). No broken sitemap URLs.

### Main task — SEO-011

**Problem:** `/services/` did not target spreadsheet-replacement or business process automation intents in body copy or meta, despite roadmap week-2 priority.

**Changes:**

- Added section “Replace spreadsheets with one operational platform” with intro copy and three cards (source of truth, BPA, integrations).
- Updated meta description, Open Graph, and Twitter descriptions on `/services/`.
- Expanded Service JSON-LD with description and provider Organization.
- `sitemap.xml` `lastmod` for `/services/` → 2027-01-01.

**Verification:**

- `grep` on `services/index.html` confirms section heading, “business process automation”, and “Replace spreadsheets” in meta/JSON-LD.
- Local HTML structure unchanged (header/footer); H1 remains single in hero.

**Expected effect:** Clearer relevance for spreadsheet-replacement and BPA queries on the primary services URL; no ranking claim until GSC shows query/impression growth.

### Pull request

- https://github.com/armenFin97/aximatrix/pull/6 — services spreadsheet/BPA on-page (`cursor/seo-services-spreadsheet-bpa-2027-01-01`).

### Next

1. **SEO-012** — Monitor and improve indexing for Caspio, healthcare, logistics, and contact URLs.
2. **SEO-007** — GA4 organic channel and lead events (owner/GTM).
3. **SEO-009** — Monthly competitor SERP snapshot (due January; not run this launch — on-page task took priority).

---

*Older entries: `SEO-LOG-ARCHIVE.md`.*