# Cuts and pricing

A cut is a preset bundle of facets. Five cuts cover the common shapes of
work, and a-la-carte list prices exist for teams that want to assemble
their own combination. One key, one endpoint, any mix.

- Endpoint: `https://graphwiz.ai/mcp`
- Auth: header only, `Authorization: Bearer gw_live_YOUR_KEY`

## The five cuts

| Cut | Price | Facets included | Notes |
| --- | --- | --- | --- |
| Free | EUR 0 | Search, `article`, Receipts demo mode | Daily caps apply |
| Dev | EUR 9/mo | Search | Single-facet entry cut (`web_search`, `web_fetch`), daily caps apply |
| Builder | EUR 19/mo | Search + Knowledge | Day-to-day research and lookup |
| Receipts | EUR 79/mo | Knowledge + Intel Feeds + Receipts + Supplier | Evidence work, feed deltas, exploitability lookups, supplier exposure |
| Full Brilliant | EUR 149/mo | All facets | Highest caps of any cut |

### Free, EUR 0

Search facet, the free `article` tool, and Receipts in demo mode. The demo
mode returns real envelope shapes for a small number of calls so you can
inspect the format before buying. Daily caps apply, and they reset each UTC
day. This cut is the right place to check that your harness connects and
that the receipt format fits your pipeline.

### Dev, EUR 9/mo

Search only, which makes it the single-facet entry cut. Tools:
`web_search` and `web_fetch`, plus the free `article` tool that every cut
carries. Daily caps apply and reset each UTC day. Nothing else is included,
so `kg_search`, `cve_lookup`, `kev_browse`, `feed_since`, `vex_lookup`, and
`supplier-exposure` stay closed until you move up a cut.

The keyless path sits in front of this cut and needs no key at all: an
anonymous visitor without a key gets 20 keyless requests per day on the
Search facet, free. Add an email key when you want that usage to persist
and the caps to rise.

### Builder, EUR 19/mo

Search plus Knowledge. That covers `web_search`, `web_fetch`, `kg_search`,
`cve_lookup`, and the free `article` tool. Use it when the questions are
mostly "find the source" and "what do we already know about this".

### Receipts, EUR 79/mo

Knowledge plus Intel Feeds plus Receipts plus Supplier, and Search is not
part of this cut. Tools: `kg_search`, `cve_lookup`, `article`, `kev_browse`,
`feed_since`, `vex_lookup`, `supplier-exposure`. Use it when the output has
to hold up in a review: a verdict, the advisory record behind it, the
exploitability statement that closes it, and the supplier exposure that
sits in someone else's stack.

### Full Brilliant, EUR 149/mo

All facets with the highest caps of any cut. Every documented tool is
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
