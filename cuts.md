# Cuts and pricing

A cut is a preset bundle of facets. Four cuts cover the common shapes of
work, and a-la-carte list prices exist for teams that want to assemble
their own combination. One key, one endpoint, any mix.

- Endpoint: `https://graphwiz.ai/mcp`
- Auth: header only, `Authorization: Bearer gw_live_YOUR_KEY`

## The four cuts

| Cut | Price | Facets included | Notes |
| --- | --- | --- | --- |
| Free | EUR 0 | Search, `article`, Receipts demo mode | Daily caps apply |
| Builder | EUR 19/mo | Search + Knowledge | Day-to-day research and lookup |
| Receipts | EUR 79/mo | Knowledge + Intel Feeds + Receipts | Evidence work, feed deltas, exploitability lookups |
| Full Brilliant | EUR 149/mo | All four facets | Highest caps of any cut |

### Free, EUR 0

Search facet, the free `article` tool, and Receipts in demo mode. The demo
mode returns real envelope shapes for a small number of calls so you can
inspect the format before buying. Daily caps apply, and they reset each UTC
day. This cut is the right place to check that your harness connects and
that the receipt format fits your pipeline.

### Builder, EUR 19/mo

Search plus Knowledge. That covers `web_search`, `web_fetch`, `kg_search`,
`cve_lookup`, and the free `article` tool. Use it when the questions are
mostly "find the source" and "what do we already know about this".

### Receipts, EUR 79/mo

Knowledge plus Intel Feeds plus Receipts, and Search is not part of this
cut. Tools: `kg_search`, `cve_lookup`, `article`, `kev_browse`,
`feed_since`, `vex_lookup`. Use it when the output has to hold up in a
review: a verdict, the advisory record behind it, and the exploitability
statement that closes it.

### Full Brilliant, EUR 149/mo

All four facets with the highest caps of any cut. Every documented tool is
available: `web_search`, `web_fetch`, `kg_search`, `cve_lookup`, `article`,
`kev_browse`, `feed_since`, `vex_lookup`.

## A-la-carte list prices

Per month, each facet priced on its own:

| Facet | Tools | List price |
| --- | --- | --- |
| Search | `web_search`, `web_fetch` | EUR 9 |
| Knowledge | `kg_search`, `cve_lookup`, and free `article` | EUR 15 |
| Intel Feeds | `kev_browse`, `feed_since` | EUR 19 |
| Receipts | `vex_lookup` | EUR 59 |

A-la-carte is for combinations the four cuts do not express. If a cut
already matches your mix, the cut is the simpler choice, because it also
carries the combined caps.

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
- [receipts.md](receipts.md): what every call returns
- `https://graphwiz.ai/receipts`: live provider receipts
