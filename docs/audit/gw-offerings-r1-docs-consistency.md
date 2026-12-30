# Docs consistency audit (gw-offerings-review-r1, AUD-DOCS-CONSISTENCY)

Every claim below is checked against the canonical gateway truth (cuts.json,
facets.json, the keyless limits, the price points, and the live probe of
2026-12-29), which is the source of truth for this audit and was not
re-derived here. Line numbers are the line numbers of the files as they exist
in this worktree, verified by reading each file, not by memory.

Files read for this pass: `README.md`, `cuts.md`, `facets.md`, `faq.md`,
`use-cases.md`, `receipts.md`, `registry/server.json`, `pages/index.html`,
`pages/connect.html`, `pages/faq.html`, `pages/pricing.html`,
`pages/trust.html`, `pages/use-cases.html`, `pages/receipts.html`, plus
`docs/listings.md` because it publishes the same funnel numbers.

Two facts about the current state, so nobody re-fixes what is already fixed:

- `facets.md` already carries a `## Supplier` section (line 218) with
  `supplier-exposure`, a Supplier row in both facet tables (lines 20 and 31),
  and a `## Watch and Evidence bundles (planned)` section (line 260) naming
  all seven not-yet-routed tools. The stale claim that facets.md has four
  facet sections and no Supplier section no longer holds; only the residual
  wording problems below remain.
- `pages/*.html` no longer links to `https://graphwiz.ai/connect` or
  `https://graphwiz.ai/receipts`. The remaining dead links sit in the repo
  markdown, `registry/server.json`, and `docs/listings.md`.

## Mismatches

| # | file:line | expected (truth) | actual | severity (P0/P1/P2) |
| --- | --- | --- | --- | --- |
| 1 | README.md:35 | Cuts start at EUR 9/mo: the Dev cut is EUR 9 and carries the Search facet only | "Cuts start at EUR 19/mo if you need the knowledge graph and beyond" | P0 |
| 2 | cuts.md:12 | Six cuts exist: keyless (no key), Free EUR 0, Dev EUR 9, Builder EUR 19, Receipts EUR 79, Full Brilliant EUR 149 | Section is titled "The four cuts" and the table has four rows: Free, Builder, Receipts, Full Brilliant. No Dev row, no keyless row | P0 |
| 3 | cuts.md:17 | Full Brilliant carries five facets including Supplier | "All four facets", and `supplier-exposure` appears nowhere in cuts.md (zero mentions of supplier or Supplier in the whole file) | P0 |
| 4 | cuts.md:51 | A-la-carte pricing covers every facet, so a Supplier line (or an explicit "no a-la-carte supplier price") belongs in the table | Table has four facet rows: Search EUR 9, Knowledge EUR 15, Intel Feeds EUR 19, Receipts EUR 59. Supplier missing | P0 |
| 5 | registry/server.json:7 | websiteUrl must be the live human page, https://docs.graphwiz.ai/connect.html (probe 200) | "websiteUrl": "https://graphwiz.ai/connect" (probe 502). The registry is the public storefront, so this is the one dead link with the widest reach | P0 |
| 6 | registry/server.json:26 | Key issuance copy points at the live human page https://docs.graphwiz.ai/connect.html | Variable description sends readers to https://graphwiz.ai/connect (probe 502) | P0 |
| 7 | README.md:68 | Keyless is a supported mode: no header needed, 20 requests per hashed IP per UTC-day, 5/min burst 3, search cap 20 | "Unauthenticated \| HTTP 401 with a Bearer challenge, no anonymous access" | P0 |
| 8 | README.md:70 | Requests with no key are served under the keyless limits, not rejected | "Requests without a valid key are rejected with 401 before any tool runs" | P0 |
| 9 | README.md:160 | A no-header initialize call succeeds under the keyless teaser, so the smoke test must not demand 401 | Step 1 of the quickstart asserts an unauthenticated 401 and hard-fails otherwise at README.md:165 | P0 |
| 10 | docs/listings.md:11 | Human page is https://docs.graphwiz.ai/connect.html | "Human page: `https://graphwiz.ai/connect`", repeated at docs/listings.md:30, docs/listings.md:86, docs/listings.md:106, docs/listings.md:113, docs/listings.md:130, docs/listings.md:160, docs/listings.md:187 (eight occurrences, all probe 502) | P0 |
| 11 | cuts.md:14 | Free cut facets are exactly [search]; `article` is free on every cut; there is no Receipts facet on Free | "Free \| EUR 0 \| Search, `article`, Receipts demo mode" | P1 |
| 12 | cuts.md:21 | No receipts tool is callable on the Free cut | "Receipts in demo mode. The demo mode returns real envelope shapes for a small number of calls" | P1 |
| 13 | README.md:33 | Free tier is the Search facet plus the always-free `article` tool | "Free tier: web search, the `article` tool, and a capped receipts demo" | P1 |
| 14 | README.md:206 | Free cut = Search facet, `article` free everywhere, EUR 0 | "Free \| EUR 0 \| Search, `article`, capped receipts demo" | P1 |
| 15 | README.md:40 | Five facets: Search, Knowledge, Intel Feeds, Receipts, Supplier | "**Four facets, one key**: Search, Knowledge, Intel Feeds, Receipts" | P1 |
| 16 | README.md:204 | Pricing table needs the Dev row (EUR 9/mo, Search facet) between Free and Builder | Table has four cut rows and no Dev row | P1 |
| 17 | README.md:193 | Receipts facet access plus a pointer to the named planned tools | "Further evidence tools planned", with no name and no link to the planned list | P2 |
| 18 | README.md:77 | Registry version quoted must match registry/server.json | README claims "ai.graphwiz/mcp v1.0.0"; registry/server.json:6 declares "1.2.0" | P1 |
| 19 | facets.md:25 | Access table needs a Keyless row (search facet, 20/day, no header) and the Dev cut named for Search | Five facet rows, no Keyless row; Search access reads "Free tier" only, Dev never appears in facets.md | P1 |
| 20 | facets.md:44 | Nine tools are live on the gateway: web_search, web_fetch, kg_search, cve_lookup, article, kev_browse, feed_since, vex_lookup, supplier-exposure | "one parser covers all eight tools" | P2 |
| 21 | facets.md:30 | Receipts facet row should name the planned tools or point at the planned section | "Paid cuts only, further evidence tools are planned" with no cross-reference | P2 |
| 22 | facets.md:17 | Search is served on free, keyless, dev, builder and full | Cut column reads "Free" only | P2 |
| 23 | faq.md:41 | Free path is keyless first (no key, 20 requests per hashed IP per UTC-day), then the Free cut with Search plus free `article` | Answer names only the Free cut and adds "Receipts in demo mode with daily caps" at faq.md:43; the keyless teaser is absent from the whole file | P1 |
| 24 | faq.md:52 | Five preset cuts plus the keyless teaser | "If one of the four preset cuts matches your mix" | P2 |
| 25 | use-cases.md:87 | Free cut has no Receipts facet, so no receipts demo calls exist | "Any cut; the Free cut demo mode returns real envelope shapes for a small number of calls" | P1 |
| 26 | use-cases.md:92 | Cut table needs a Keyless row and a Dev row (Search facet, EUR 9) | Four rows: Free, Builder, Receipts, Full Brilliant; Free row promises "receipt demo mode" at use-cases.md:94 | P1 |
| 27 | pages/index.html:33 | Five facets including Supplier | "four combinable facets: Search, Knowledge, Intel Feeds, and Receipts" | P1 |
| 28 | pages/index.html:6 | Page title should match the five-facet product | Title reads "one endpoint, four facets" | P2 |
| 29 | pages/index.html:59 | Supplier tools cell names the tool `supplier-exposure` | Tools cell reads "Zero-integration supplier monitoring", tool name absent from the page | P2 |
| 30 | pages/index.html:58 | Receipts row should name the planned tools or link the planned section | "Paid cuts only, further evidence tools planned" | P2 |
| 31 | pages/pricing.html:48 | Full Brilliant = all five facets (Search, Knowledge, Intel Feeds, Receipts, Supplier) | "All four facets + supplier exposure", which still counts four and treats Supplier as an add-on | P1 |
| 32 | pages/faq.html:70 | Same as row 31 | "All four facets + supplier exposure" | P1 |
| 33 | pages/pricing.html:44 | Free cut = Search facet plus free `article` | "Search, `article`, Receipts demo mode"; repeated at pages/pricing.html:55 | P1 |
| 34 | pages/faq.html:66 | Free cut = Search facet plus free `article` | "Search, `article`, Receipts demo mode" | P1 |
| 35 | pages/pricing.html:41 | Keyless: 20 requests per hashed IP per UTC-day, 5/min burst 3, search cap 20 | "20 requests per day free": no per-IP scope, no UTC-day window, no burst limit, no search cap | P1 |
| 36 | pages/faq.html:50 | Same keyless precision as row 35 | "20 requests per day, free" with the same three limits missing | P2 |
| 37 | pages/connect.html:92 | Same keyless precision as row 35 | "Keyless teaser calls send no header at all and are capped at 20 requests per day" | P2 |
| 38 | pages/use-cases.html:87 | Free cut has no Receipts facet | "the Free cut demo mode returns real envelope shapes for a small number of calls" | P1 |
| 39 | pages/use-cases.html:92 | Cut table needs a Dev row | Four rows only, no Dev row, Free row promises "receipt demo mode" | P1 |
| 40 | pages/receipts.html:74 | Receipt envelope fields are exactly key_id, facet, tool, took_ms, ts, upstream_receipt | Verification flow introduces `vexpath` as an envelope-level provenance field, repeated at pages/receipts.html:77 | P2 |
| 41 | receipts.md:32 | `key_id` is a short non-secret identifier, never the full key (as receipts.md:43 itself states) | Envelope example prints "key_id": "gw_live_YOUR_KEY", the live key format | P1 |
| 42 | registry/server.json:35 | Keywords should cover the advertised surface: supplier and TPRM terms are present, but watch, alerts, monitoring and evidence-bundle terms are missing while facets.md advertises those seven tools as planned | 26 keywords, all CVE, KEV, VEX, supplier, receipt, compliance and graph terms; zero watch, alerts, evidence-bundle or monitoring keywords | P2 |
| 43 | docs/listings.md:22 | Keyless teaser limits stated in full: 20 requests per hashed IP per UTC-day, 5/min burst 3 | "The keyless teaser is 20 requests per day with no key" | P2 |

Notes on rows that were checked and found correct, so they are not re-litigated:
`facets.md:218` (Supplier section), `facets.md:260` (planned Watch and
Evidence bundles, all seven tool names present), `facets.md:31` and
`facets.md:38` (supplier-exposure and kg_search correctly flagged as never
free), `facets.md:19` and `facets.md:21` (feeds and receipts cut mapping),
`pages/pricing.html:45` (Dev EUR 9/mo, Search facet, correct),
`pages/pricing.html:47` (Receipts cut includes supplier exposure, correct),
`pages/faq.html:67` and `pages/faq.html:69` (Dev and Receipts rows correct),
`pages/connect.html:98` (the 405 on `/mcp` is documented correctly, matching
the probe), and the six receipt field names in `facets.md:57`,
`receipts.md:41`, `pages/receipts.html:58` and `pages/trust.html:61`.

## Dead or wrong URLs

Probe results are the live probes of 2026-12-29 and were not re-fetched here
(this worktree has no network access).

| URL | where referenced (file:line) | probe result | suggested live target |
| --- | --- | --- | --- |
| https://graphwiz.ai/connect | registry/server.json:7 (websiteUrl), registry/server.json:26 (key variable description), docs/listings.md:11, docs/listings.md:30, docs/listings.md:86, docs/listings.md:106, docs/listings.md:113, docs/listings.md:130, docs/listings.md:160, docs/listings.md:187 | 502 | https://docs.graphwiz.ai/connect.html (probe 200) |
| https://graphwiz.ai/receipts | README.md:27, README.md:46, README.md:79, README.md:198, cuts.md:86, facets.md:67, faq.md:65, use-cases.md:85, receipts.md:10, receipts.md:55, docs/listings.md:153, examples/prompts.md:54, AGENTS.md:37 | 502 | https://docs.graphwiz.ai/receipts.html (page exists as pages/receipts.html) |
| https://docs.graphwiz.ai/connect | not referenced anywhere today, and it must stay that way: the static server has no clean-URL routes | 404 | https://docs.graphwiz.ai/connect.html |
| https://docs.graphwiz.ai/receipts | not referenced anywhere today, same clean-URL trap | 404 | https://docs.graphwiz.ai/receipts.html |
| https://graphwiz.ai/ | not referenced in any doc (listed defensively, because any new "visit graphwiz.ai" copy would hit it) | 502 | https://docs.graphwiz.ai (probe 200) |
| https://graphwiz.ai/mcp | README.md:64, README.md:118, README.md:141, cuts.md:7, facets.md:9, faq.md:5, use-cases.md:8, receipts.md:11, registry/server.json:15, pages/index.html:50, pages/connect.html:60, pages/pricing.html:83, pages/use-cases.html:43 | 405 on GET (alive streamable-HTTP endpoint; GET is refused by protocol, POST works) | keep as is, this is the agent endpoint, not a bug |
| https://mcp.graphwiz.ai | README.md:65, facets.md:9, faq.md:5, pages/index.html:49, pages/connect.html:47, pages/connect.html:94, pages/faq.html:50, pages/pricing.html:83, pages/use-cases.html:43 | not probed (documented alias of the same agent endpoint) | keep as is, but probe it before any listing ships the alias as the primary URL |
| https://docs.graphwiz.ai | README.md:16, and the footer of every page under pages/ | 200 | keep as is |

## Summary

- P0, funnel and price: `registry/server.json:7` and `registry/server.json:26` still publish `https://graphwiz.ai/connect` (502) as the registry website URL and key-issuance link, and `docs/listings.md` repeats the same dead URL eight times (docs/listings.md:11 through docs/listings.md:187); replace all with `https://docs.graphwiz.ai/connect.html`.
- P0, auth model: `README.md:68`, `README.md:70` and the quickstart assertion at `README.md:160` and `README.md:165` still claim no anonymous access and a mandatory 401, which contradicts the keyless teaser (no header, 20 requests per hashed IP per UTC-day, 5/min burst 3) that `pages/connect.html:45` and `pages/faq.html:50` already advertise.
- P0, cuts: `README.md:35` says cuts start at EUR 19/mo and `README.md:204` has no Dev row, while `cuts.md:12` lists only four cuts and never mentions the Dev cut (EUR 9, Search facet) or the Supplier facet (`cuts.md:17`, `cuts.md:51`); truth is six cuts: keyless, Free 0, Dev 9, Builder 19, Receipts 79, Full Brilliant 149.
- P1, facet and free-tier overstatement: five facets exist (Supplier included) but `README.md:40`, `pages/index.html:33` and `pages/index.html:6` still say four, and at least a dozen places promise a "Receipts demo mode" on the Free cut (`cuts.md:14`, `cuts.md:21`, `README.md:33`, `README.md:206`, `faq.md:43`, `use-cases.md:87`, `use-cases.md:94`, `pages/pricing.html:44`, `pages/pricing.html:55`, `pages/faq.html:66`, `pages/use-cases.html:87`, `pages/use-cases.html:92`) although the Free cut is the Search facet only.
- P2, precision and hygiene: `receipts.md:32` shows the live key format as a `key_id` value, `README.md:77` quotes registry version 1.0.0 against `registry/server.json:6` at 1.2.0, `facets.md:44` counts eight live tools where nine exist, `facets.md:25` has no Keyless or Dev row, and `registry/server.json:35` keywords carry no watch, alerts or evidence-bundle terms.
