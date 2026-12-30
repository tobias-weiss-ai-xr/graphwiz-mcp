# Cuts and pricing

A cut is a preset bundle of facets. Five cuts cover the common shapes of
work, and a-la-carte list prices exist for teams that want to assemble
their own combination. One key, one endpoint, any mix. A keyless teaser
sits in front of the five cuts and needs no key at all.

- Endpoint: `https://graphwiz.ai/mcp`
- Auth: header only, `Authorization: Bearer gw_live_YOUR_KEY`

The cut mapping below is the published copy of the audit in
[docs/audit/gw-offerings-r1-cut-mapping.md](docs/audit/gw-offerings-r1-cut-mapping.md),
which is the single source of truth for cut claims. If the two ever
disagree, the audit wins and this page is the bug.

## The five cuts

| Cut | Price | Facets included | Named tools | Notes |
| --- | --- | --- | --- | --- |
| Free | EUR 0 | Search | `web_search`, `web_fetch`, `article` | Daily caps apply, reset each UTC day |
| Dev | EUR 9/mo | Search + Knowledge + Intel Feeds | `web_search`, `web_fetch`, `cve_lookup`, `article`, `kev_browse`, `feed_since` | CVE and KEV lookups at the entry price, `kg_search` not included |
| Builder | EUR 19/mo | Search + Knowledge | `web_search`, `web_fetch`, `kg_search`, `cve_lookup`, `article` | Day-to-day research and lookup, adds the graph tool |
| Receipts | EUR 79/mo | Search + Knowledge + Intel Feeds + Receipts + Supplier | `web_search`, `web_fetch`, `kg_search`, `cve_lookup`, `article`, `kev_browse`, `feed_since`, `vex_lookup`, `supplier-exposure` | Evidence work, feed deltas, exploitability lookups, supplier exposure |
| Full Brilliant | EUR 149/mo | All five facets | `web_search`, `web_fetch`, `kg_search`, `cve_lookup`, `article`, `kev_browse`, `feed_since`, `vex_lookup`, `supplier-exposure` | Highest caps of any cut |

### Keyless, no key

No key, no signup, no `Authorization` header. An anonymous caller is served
on the Search facet under the keyless teaser: 20 requests per hashed IP per
UTC day, 5 requests per minute with a burst of 3, and Search only. Nothing
persists until an email key is added, which moves the caller onto the Free
cut and raises the caps.

### Free, EUR 0

The Search facet, plus the free `article` tool. Tools: `web_search`,
`web_fetch`, and `article`. Daily caps apply, and they reset each UTC day.
There is no Receipts facet on this cut, so `vex_lookup` is not callable;
what you can inspect for free is the receipt envelope itself, because every
call returns one. This cut is the right place to check that your harness
connects and that the receipt format fits your pipeline.

### Dev, EUR 9/mo

Search, Knowledge lookups, and Intel Feeds at the entry price. Tools:
`web_search`, `web_fetch`, `cve_lookup`, `article`, `kev_browse`, and
`feed_since`. That is the CVE and KEV pair in one cut: `cve_lookup` returns
the advisory record behind a CVE id, `kev_browse` says whether it sits in
the exploited catalog, and `feed_since` gives you the delta since your last
check. Caps apply on each facet the cut carries.

One Knowledge tool stays closed here, and it is the one people ask about:
`kg_search` is never free and starts at Builder. A Dev key calling
`kg_search` gets the error that names the missing facet. `vex_lookup` and
`supplier-exposure` also stay closed until you move up to Receipts.

### Builder, EUR 19/mo

Search plus Knowledge. That covers `web_search`, `web_fetch`, `kg_search`,
`cve_lookup`, and the free `article` tool. Builder is the cut that adds
`kg_search`, the graph tool, which is the whole delta over Dev. Use it when
the questions are mostly "find the source" and "what do we already know
about this".

### Receipts, EUR 79/mo

Search plus Knowledge plus Intel Feeds plus Receipts plus Supplier. Tools:
`web_search`, `web_fetch`, `kg_search`, `cve_lookup`, `article`,
`kev_browse`, `feed_since`, `vex_lookup`, `supplier-exposure`. Search is
part of this cut, so a receipts workflow finds its own sources instead of
switching keys. Use it when the output has to hold up in a review: a
verdict, the advisory record behind it, the exploitability statement that
closes it, and the supplier exposure that sits in someone else's stack.

### Full Brilliant, EUR 149/mo

All five facets with the highest caps of any cut. Every documented tool is
available: `web_search`, `web_fetch`, `kg_search`, `cve_lookup`, `article`,
`kev_browse`, `feed_since`, `vex_lookup`, `supplier-exposure`.

## A-la-carte list prices

Per month, each facet priced on its own:

| Facet | Tools | List price |
| --- | --- | --- |
| Search | `web_search`, `web_fetch` | EUR 9 |
| Knowledge | `kg_search`, `cve_lookup`, and free `article` | EUR 15 |
| Intel Feeds | `kev_browse`, `feed_since` | EUR 19 |
| Receipts | `vex_lookup` | EUR 59 |
| Supplier | `supplier-exposure` | Not sold standalone: included in Receipts (EUR 79/mo) and Full Brilliant (EUR 149/mo) |

A-la-carte is for combinations the five cuts do not express. Supplier is the
exception worth naming: there is no standalone price for it, because
`supplier-exposure` ships with the Receipts and Full Brilliant cuts. If a
cut already matches your mix, the cut is the simpler choice, because it also
carries the combined caps.

## Watch and bundles (planned)

Watch and Evidence bundles are planned, not sold. They are registered as
facets, but no cut entitles them today: no key lists `watch_add`,
`watch_list`, `watch_delete`, `alerts_since`, `bundle_create`, `bundle_get`,
or `bundle_verify`. The gateway wiring behind them is deferred, and until
that decision lands they are not part of any cut on this page and not
available now. The design intent and the tool list are in
[facets.md](facets.md); when the wiring lands, this page gets the cut
mapping.

## Upgrading, downgrading, mixing

Changes are one key edit on the account side. Nothing else moves:

1. Update the facets on the key.
2. Restart or reload your harness session.
3. The tools for the new facets appear in the tool list.

There is no re-onboarding step. The endpoint, the auth header, and the
existing harness config all stay exactly as they are. Downgrades work the
same way: the tools that are no longer included disappear from the tool
list on the next session, and calls to them return an error that names the
missing facet.

## Payment and access

Payment links are not published yet. For access, pricing questions, or a
trial of a paid cut, open an issue on GitHub. That is the only support
channel, and it is also where access requests are coordinated.

## See also

- [facets.md](facets.md): the tool list per facet with argument sketches
- [docs/audit/gw-offerings-r1-cut-mapping.md](docs/audit/gw-offerings-r1-cut-mapping.md):
  the cut-mapping audit and the single source of truth for the table above
- [receipts.md](receipts.md): what every call returns
- `https://graphwiz.ai/receipts`: live provider receipts
