# Cut-mapping audit (gw-offerings-improve-r1, M5-PIVOT-DRIFT)

This file is the single source of truth for every cut claim the docs
publish: which facets ride which cut, which tools a key can actually call on
each cut, and what each cut costs. When any other document in this repo
disagrees with the table below, the table below wins until the gateway
config changes again, and the other document is the bug.

The gateway truth was baked on 2026-12-30, after the round-2 gateway task
that sets the cut config landed. It is treated here as ground truth, not
re-derived, and no network probe was run for this pass because this
worktree is offline.

## Scope and method

Compared: the gateway cut config (`cuts.json`), the facet registry
(`facets.json`), the keyless limits, the price points, and the never-free
tool list, against the published docs.

Rewritten in this pass: `cuts.md`, `README.md`.

Deliberately not touched, because another task of the same round owns them:
`pages/*.html` (the funnel pages), `facets.md`, `registry/`, `examples/`,
`harnesses/`.

## Cut mapping (truth, 2026-12-30)

Prices are EUR per month. Facets and named tools are what a key on that cut
can call, not what the facet registry defines.

| Cut | EUR/mo | Facets | Named tools | Notes |
| --- | --- | --- | --- | --- |
| Keyless (no key) | 0 | Search | `web_search`, `web_fetch` | No `Authorization` header, no signup. 20 requests per hashed IP per UTC day, 5 per minute with a burst of 3, search only. Usage does not persist. |
| Free | 0 | Search | `web_search`, `web_fetch`, `article` | Email key, daily caps apply. `article` is free on every cut, so it rides along here. No Receipts facet, so no receipts tool is callable. |
| Dev | 9 | Search + Knowledge + Intel Feeds | `web_search`, `web_fetch`, `cve_lookup`, `article`, `kev_browse`, `feed_since` | The entry cut now carries the CVE and KEV lookups, so one key answers "what is this CVE" and "is it exploited". `kg_search` is NOT on Dev: it is on the never-free list and starts at Builder. |
| Builder | 19 | Search + Knowledge | `web_search`, `web_fetch`, `kg_search`, `cve_lookup`, `article` | Day-to-day research and lookup. Builder's only delta over Dev is `kg_search`, the graph tool. |
| Receipts | 79 | Search + Knowledge + Intel Feeds + Receipts + Supplier | `web_search`, `web_fetch`, `kg_search`, `cve_lookup`, `article`, `kev_browse`, `feed_since`, `vex_lookup`, `supplier-exposure` | Evidence work: advisory record, feed deltas, exploitability statement, supplier exposure. Search IS part of this cut, so a receipts workflow finds its own sources. |
| Full Brilliant | 149 | All five facets | every documented tool: `web_search`, `web_fetch`, `kg_search`, `cve_lookup`, `article`, `kev_browse`, `feed_since`, `vex_lookup`, `supplier-exposure` | Highest caps of any cut. |

Five cuts, plus the keyless teaser in front of them. The five prices are
unchanged from round 1: Free 0, Dev 9, Builder 19, Receipts 79, Full
Brilliant 149.

## Which tool rides which cut

Read this as the entitlement matrix: a tool is callable on exactly the cuts
in the middle column.

| Tool | Facet | Callable on | Never free |
| --- | --- | --- | --- |
| `web_search` | Search | keyless, Free, Dev, Builder, Receipts, Full Brilliant | no |
| `web_fetch` | Search | keyless, Free, Dev, Builder, Receipts, Full Brilliant | no |
| `article` | Knowledge | every cut, keyless excluded | no, free on every cut |
| `cve_lookup` | Knowledge | Dev, Builder, Receipts, Full Brilliant | no |
| `kg_search` | Knowledge | Builder, Receipts, Full Brilliant | yes |
| `kev_browse` | Intel Feeds | Dev, Receipts, Full Brilliant | no |
| `feed_since` | Intel Feeds | Dev, Receipts, Full Brilliant | no |
| `vex_lookup` | Receipts | Receipts, Full Brilliant | no |
| `supplier-exposure` | Supplier | Receipts, Full Brilliant | yes |

Two consequences worth stating plainly, because round-1 docs got both wrong:

- The Dev cut is no longer a single-facet cut. It carries Search, the
  Knowledge lookups (`cve_lookup` plus the always-free `article`), and
  Intel Feeds (`kev_browse`, `feed_since`).
- Knowledge is not an all-or-nothing facet. `cve_lookup` starts at Dev,
  `kg_search` starts at Builder, because `kg_search` is on the never-free
  list. A Dev key calling `kg_search` gets the missing-facet error.

## A-la-carte list prices

Unchanged: Search EUR 9, Knowledge EUR 15, Intel Feeds EUR 19, Receipts
EUR 59. Supplier has no standalone price: `supplier-exposure` ships with
Receipts (EUR 79/mo) and Full Brilliant (EUR 149/mo) and nowhere else.

## Watch and bundles: planned, on no cut

Watch and Evidence bundles are registered as facets, but they are entitled
on no cut today. No key lists `watch_add`, `watch_list`, `watch_delete`,
`alerts_since`, `bundle_create`, `bundle_get`, or `bundle_verify`, and the
gateway wiring is deferred (decision D-03, still pending). Until it lands,
these tools are planned in every doc that mentions them and must never be
marketed as included in a cut or as available now.

When D-03 lands, this table is the place that changes first, then
`cuts.md`, `facets.md`, and the pricing page follow it.

## Drift against round 1

What the docs said before this pass, what the gateway says now, and where
the fix landed. Line numbers refer to the files as they stood at the base
commit of this task.

| # | Where (round 1) | Round-1 docs said | Gateway truth | Fixed in | Severity |
| --- | --- | --- | --- | --- | --- |
| 1 | `cuts.md:15` | Dev = Search, "single-facet entry cut" | dev = search + knowledge + feeds | `cuts.md` cut table, Dev section | P0 |
| 2 | `cuts.md:30-34` | Dev tools are `web_search`, `web_fetch`, `article`; `cve_lookup`, `kev_browse`, `feed_since` "stay closed until you move up a cut" | Dev carries `cve_lookup`, `kev_browse`, `feed_since` | `cuts.md` Dev section | P0 |
| 3 | `cuts.md:15`, `README.md:208` | No mention of `kg_search` being split out of Knowledge | `kg_search` is never free and starts at Builder, Dev does not get it | `cuts.md` Dev section, `README.md` facets and pricing tables | P0 |
| 4 | `cuts.md:14`, `cuts.md:22` | Free = "Search, `article`, Receipts demo mode" with real envelope shapes | free = search; no Receipts facet, so no receipts tool is callable | `cuts.md` Free row and section, `README.md` free-tier bullets and pricing row | P0 |
| 5 | `cuts.md:17`, `cuts.md:49` | Receipts = Knowledge + Intel Feeds + Receipts + Supplier, "Search is not part of this cut" | receipts = search + knowledge + feeds + receipts + supplier | `cuts.md` Receipts row and section, `README.md` pricing row | P0 |
| 6 | `cuts.md:36-39` | Keyless = "20 keyless requests per day on the Search facet" | 20 requests per hashed IP per UTC day, 5 per minute with a burst of 3, search only | `cuts.md` keyless section | P1 |
| 7 | `cuts.md` (absent) | Watch and bundles not mentioned at all | registered as facets, entitled on no cut, planned (D-03 pending) | `cuts.md` planned section; `facets.md` was already correct | P1 |
| 8 | `cuts.md:12-18`, `cuts.md:71-76` | Free 0, Dev 9, Builder 19, Receipts 79, Full 149; a-la-carte 9 / 15 / 19 / 59 | identical | no drift, prices untouched | none |
| 9 | `cuts.md:17`, `cuts.md:63` | Supplier on Receipts and Full Brilliant only, never Free or Dev | identical | no drift, wording kept | none |

## What still drifts after this pass

Out of this task's file scope, so recorded here instead of being fixed:

| # | Where | Still says | Should say | Owner |
| --- | --- | --- | --- | --- |
| 1 | `pages/pricing.html:45`, `pages/pricing.html:56` | Dev = "Search facet", tools `web_search`, `web_fetch` | Dev = Search + Knowledge + Intel Feeds, with `cve_lookup`, `kev_browse`, `feed_since` | funnel copy task (M6) |
| 2 | `pages/faq.html:67` | Dev = "Search facet" | same as above | funnel copy task (M6) |
| 3 | `pages/pricing.html:44`, `pages/faq.html:66` | Free = "Search, `article`, Receipts demo mode" | Free = Search, `article` free everywhere | funnel copy task (M6) |
| 4 | `pages/pricing.html:47`, `pages/pricing.html:48`, `pages/faq.html:69`, `pages/faq.html:70` | Receipts without Search, Full Brilliant as "all four facets" | Receipts includes Search; five facets in total | funnel copy task (M6) |
| 5 | `faq.md:43`, `faq.md:52` | Free includes "Receipts in demo mode"; "four preset cuts" | Free is Search plus free `article`; five cuts | follow-up, unscoped |
| 6 | `use-cases.md:87`, `use-cases.md:94` | Free "receipt demo mode"; cut table without a Dev row | Free has no receipts tool; add the Dev row | follow-up, unscoped |
| 7 | `README.md` auth table and smoke test | "no anonymous access", mandatory 401 on a no-header call | keyless teaser answers a no-header call under its own limits | follow-up, unscoped: the 401 assertion is also wired into the snippet checks, so it needs its own task |

One open question for the next pass, not a drift: cap figures. The baked
truth carries prices and facets, not call caps, so `cuts.md` states only
that caps apply and does not print numbers. The pricing page prints
per-facet figures that were not re-verified here; confirm them against the
gateway before either document quotes a number.

## Summary

- The pivot is real and it is in the cut config: Dev is Search + Knowledge +
  Intel Feeds at EUR 9/mo, which makes the CVE and KEV lookups
  (`cve_lookup`, `kev_browse`) entry-price tools and leaves `kg_search` as
  the reason to buy Builder.
- Free is Search only. Every "Receipts demo mode" promise was wrong and is
  gone from `cuts.md` and `README.md`; the receipt envelope itself is still
  returned on every call, which is what lets a free key inspect the format.
- Receipts does include Search now, so no cut forces a second key just to
  find a source.
- Watch and bundles stay planned on every cut until D-03 lands.
- Five prices unchanged, supplier still Receipts and Full Brilliant only,
  keyless still 20 per day on hashed IP, 5 per minute, burst 3.
