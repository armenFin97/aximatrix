# SEO Backlog — Aximatrix

Statuses: `Backlog` | `To Do` | `In Progress` | `Review` | `Done`

---

## SEO-001 — SEO operating system (roadmap, backlog, log)

| Field | Value |
|-------|--------|
| **Priority** | P1 |
| **Status** | Done |
| **Problem** | No persistent SEO strategy or task tracking in the repo. |
| **Goal** | Document baseline audit, priorities, and 30-day plan. |
| **Expected result** | `SEO-ROADMAP.md`, `SEO-BACKLOG.md`, `SEO-LOG.md` maintained. |
| **Acceptance** | Files exist with dated audit evidence and prioritized tasks. |
| **Links** | This PR; `sitemap.xml`; GSC domain property `sc-domain:aximatrix.com`. |

---

## SEO-002 — GSC API site URL for automation

| Field | Value |
|-------|--------|
| **Priority** | P0 |
| **Status** | Done |
| **Problem** | `GSC_SITE_URL=https://aximatrix.com/` returns 403 from Search Console API; property is domain-type. |
| **Goal** | Daily jobs read GSC without permission errors. |
| **Expected result** | Env `GSC_SITE_URL=sc-domain:aximatrix.com` in automation secrets. |
| **Acceptance** | Search Analytics query succeeds for last 28 days (may return empty rows). |
| **Links** | Search Analytics query for 2026-11-30–2026-12-27 succeeded on 2026-12-30 (0 clicks, 8 impressions). |

---

## SEO-003 — Empty favicon

| Field | Value |
|-------|--------|
| **Priority** | P1 |
| **Status** | Review |
| **Problem** | `favicon.ico` is 0 bytes in repo; weak browser/tab branding and minor quality signal. |
| **Goal** | Valid favicon served from `https://aximatrix.com/favicon.ico`. |
| **Expected result** | ICO or PNG referenced by all pages; file size &gt; 0. |
| **Acceptance** | `curl -sI` shows non-zero content-length; displays in browser tab. |
| **Links** | `/workspace/favicon.ico` |

---

## SEO-004 — Open Graph image missing

| Field | Value |
|-------|--------|
| **Priority** | P1 |
| **Status** | Review |
| **Problem** | No `og:image` / `twitter:image` on any page; poor link previews in Slack, LinkedIn, iMessage. |
| **Goal** | Consistent share card with branded image (recommended 1200×630 PNG). |
| **Expected result** | `og:image`, `og:image:width`, `og:image:height`, `twitter:image` on all indexable pages. |
| **Acceptance** | Facebook/LinkedIn debugger shows image (manual check after deploy). |
| **Links** | All `*/index.html` heads |

---

## SEO-005 — Vertical pages weak internal linking

| Field | Value |
|-------|--------|
| **Priority** | P2 |
| **Status** | Done |
| **Problem** | `/healthcare/`, `/logistics/`, `/construction/`, `/caspio-development/` are not in primary header nav; discovery relies on sitemap and scattered CTAs. |
| **Goal** | Crawl paths and user paths to money pages from home, services, and footer. |
| **Expected result** | Footer and/or services hub links to all four URLs; optional nav dropdown later. |
| **Acceptance** | Each vertical URL has ≥3 internal followed links from unique templates. |
| **Links** | Footer `// Solutions` on all 13 `index.html`; industry grid on `services/index.html` (2026-12-31). |

---

## SEO-006 — Homepage H1 visibility

| Field | Value |
|-------|--------|
| **Priority** | P3 |
| **Status** | Backlog |
| **Problem** | Homepage uses `h1.visually-hidden` while visual hero uses other headings; acceptable for a11y but worth monitoring in GSC HTML improvements. |
| **Goal** | Keep one clear primary H1 without breaking design. |
| **Expected result** | Decision documented; change only if GSC or UX review recommends. |
| **Acceptance** | Single H1 in DOM; matches primary keyword intent. |
| **Links** | `index.html` line ~96 |

---

## SEO-007 — GA4 organic attribution & conversions

| Field | Value |
|-------|--------|
| **Priority** | P1 |
| **Status** | Backlog |
| **Problem** | GA4 28-day report shows only Direct sessions; organic channel and contact conversions not verified for SEO reporting. |
| **Goal** | Reliable organic sessions and lead events for weekly KPIs. |
| **Expected result** | GA4 organic channel populated; `generate_lead` or form event on contact success. |
| **Acceptance** | Owner confirms in GA4 UI; agent can read non-zero organic or documented lag. |
| **Links** | GTM `GTM-5DLLJR6V`; `js/form.js`, `js/track.js` |

---

## SEO-008 — Third-party Unsplash images on homepage

| Field | Value |
|-------|--------|
| **Priority** | P3 |
| **Status** | Backlog |
| **Problem** | Case teasers load images from `images.unsplash.com` (external LCP dependency). |
| **Goal** | Self-hosted optimized images under `/assets/images/`. |
| **Expected result** | Local WebP/PNG with width/height; no hotlink. |
| **Acceptance** | No unsplash URLs in `index.html`; PageSpeed LCP stable or improved. |
| **Links** | `index.html` cases section |

---

## SEO-009 — Competitor SERP snapshot (verticals)

| Field | Value |
|-------|--------|
| **Priority** | P2 |
| **Status** | Backlog |
| **Problem** | No documented SERP/competitor gap analysis for healthcare, logistics, construction software queries. |
| **Goal** | Inform H2 structure and FAQ additions on vertical pages. |
| **Expected result** | One markdown brief per vertical in backlog comments or log (no new thin pages). |
| **Acceptance** | 3 competitor URLs + 5 content gaps noted per vertical. |
| **Links** | Competitor list in `SEO-ROADMAP.md` |

---

## SEO-010 — Long-form content: spreadsheet replacement

| Field | Value |
|-------|--------|
| **Priority** | P2 |
| **Status** | Backlog |
| **Problem** | No editorial content targeting informational/commercial hybrid queries for spreadsheet replacement. |
| **Goal** | Qualified traffic funnel to `/services/` and `/contact/`. |
| **Expected result** | Approved outline + single article page (HTML) when ready. |
| **Acceptance** | Unique copy, internal links, meta, schema; owner approves claims. |
| **Links** | Keyword theme in roadmap |

---

## SEO-011 — Services hub: spreadsheet replacement & BPA on-page

| Field | Value |
|-------|--------|
| **Priority** | P2 |
| **Status** | Done |
| **Problem** | `/services/` lacked dedicated copy for “replace spreadsheets with custom software” and business process automation intents (roadmap week 2). |
| **Goal** | Strengthen commercial landing page for core keyword themes without a thin article. |
| **Expected result** | New H2 section + three benefit cards; meta description and Service JSON-LD updated. |
| **Acceptance** | Live page contains section heading and BPA/spreadsheet phrasing; meta/JSON-LD match; sitemap `lastmod` for `/services/`. |
| **Links** | PR #6 merged 2027-01-01; live `https://aximatrix.com/services/` contains “Replace spreadsheets” (curl 2027-01-02). |

---

## SEO-012 — Four sitemap URLs not indexed (GSC)

| Field | Value |
|-------|--------|
| **Priority** | P1 |
| **Status** | Review |
| **Problem** | URL Inspection API (2027-01-01): `caspio-development`, `healthcare`, `logistics` — Discovered, not indexed; `/contact/` — unknown to Google. Nine other sitemap URLs are Submitted and indexed. |
| **Goal** | All 13 sitemap URLs indexed. |
| **Expected result** | Coverage moves to indexed; contact URL discovered via crawl/internal links. |
| **Acceptance** | Re-inspection shows Submitted and indexed (or equivalent) for all four URLs. |
| **Links** | GSC URL Inspection 2027-01-01; homepage body links + WebSite/contactPoint schema (PR 2027-01-02); footer Solutions links (SEO-005). |
| **Acceptance note** | Re-inspection pending after deploy; not Done until GSC shows indexed. |

---

## SEO-013 — Homepage crawl paths to contact URL

| Field | Value |
|-------|--------|
| **Priority** | P2 |
| **Status** | Review |
| **Problem** | GSC listed `/contact/` as unknown while nav/footer linked it; homepage main content only exposed `#contacts` anchor. |
| **Goal** | Explicit `/contact/` discovery from indexed homepage and structured data. |
| **Expected result** | Body link to `/contact/`; ContactPoint URL in homepage JSON-LD; ContactPage `isPartOf` WebSite. |
| **Acceptance** | grep confirms links and schema on `index.html` and `contact/index.html`; sitemap `lastmod` for `/contact/` updated. |
| **Links** | Part of indexing PR 2027-01-02 with SEO-012. |