# Facets and tools

GraphWiz is one MCP server with four facets. A facet is a group of related
tools, and every facet is usable on its own. A key can carry several facets
at once, so you combine them in any mix your cut includes.

- Endpoint: `https://graphwiz.ai/mcp` (alias `https://mcp.graphwiz.ai`)
- Protocol: streamable-HTTP MCP
- Auth: header only, `Authorization: Bearer gw_live_YOUR_KEY`

## Which facet answers which question

| When the question is | Reach for | Cut |
| --- | --- | --- |
| "What does the web say about this?" | Search | Free |
| "What do we already know about this product or actor?" | Knowledge | Builder and up |
| "Is this CVE in the exploited catalog?" | Intel Feeds (`kev_browse` on the CISA KEV catalog) | Receipts and up |
| "Can I prove this verdict to a reviewer?" | Receipts | Receipts and up |
| "Give me the reference background on a topic" | Knowledge, `article` tool | Free |

| Facet | Tools | Access |
| --- | --- | --- |
| Search | `web_search`, `web_fetch` | Free tier |
| Knowledge | `kg_search`, `cve_lookup`, `article` | `article` is free on every cut, the other two need a paid cut |
| Intel Feeds | `kev_browse`, `feed_since` | CISA KEV catalog and feed deltas, paid cuts only |
| Receipts | `vex_lookup` | Paid cuts only, further evidence tools are planned |

Free tier summary, stated plainly: `web_search`, `web_fetch`, and `article`
work on the Free cut. `kg_search`, `cve_lookup`, `kev_browse`, `feed_since`,
and `vex_lookup` require a paid cut.

## Receipt envelope

Every tool call, on every facet, returns a receipt envelope next to its
result. The envelope is the same shape everywhere, so one parser covers all
eight tools:

```json
{
  "key_id": "key_9f2c7ab1",
  "facet": "search",
  "tool": "web_search",
  "took_ms": 412,
  "ts": "2026-01-04T09:12:31Z",
  "upstream_receipt": "rcpt_01HZX9K2Q7"
}
```

| Field | Meaning |
| --- | --- |
| `key_id` | Which key made the call. A short, non-secret identifier, never the full key. |
| `facet` | The facet that served the call, for example `search` or `knowledge`. |
| `tool` | The tool name that ran. |
| `took_ms` | Wall-clock duration of the call in milliseconds. |
| `ts` | UTC timestamp of the call. |
| `upstream_receipt` | The provider-side receipt reference for the underlying data fetch. |

Receipts are described further in [receipts.md](receipts.md), and live
provider receipts are published at `https://graphwiz.ai/receipts`.

## Search

Search covers the public web. It is the entry point for general research
questions, source discovery, and page retrieval, and it is the facet the
Free cut gives you, so you can start with zero commitment.

### `web_search`

Runs a web query and returns ranked results with titles, URLs, and
snippets. Use it when the answer lives out on the web and you need the
candidate sources, not just a summary.

Argument sketch:

| Argument | Type | Required | Notes |
| --- | --- | --- | --- |
| `query` | string | yes | The search query. |
| `limit` | integer | no | Maximum number of results, 1-20, default 10. |

Returns: a result list plus the receipt envelope.

### `web_fetch`

Retrieves one page and returns extracted text for the model to read. Pair
it with `web_search`: search finds the pages, fetch reads them, and the
receipt on the fetch proves what was actually read.

Argument sketch:

| Argument | Type | Required | Notes |
| --- | --- | --- | --- |
| `url` | string | yes | Absolute http or https URL. |
| `max_chars` | integer | no | Maximum characters of page text to return, minimum 500, default 2000. |

Returns: page text and metadata plus the receipt envelope.

## Knowledge

Knowledge answers questions from a curated knowledge graph and from public
advisory and vulnerability data. Data sources are public CVE and advisory
feeds, plus the curated graph. Use it when the question is about something
specific and named, a product, a vendor, a CVE, an actor, and a web search
would only give you opinions about it.

### `kg_search`

Searches the knowledge graph for entities, relations, and short summaries.
This is the "what do we already know" tool: it returns connected facts, not
just a text match.

Argument sketch:

| Argument | Type | Required | Notes |
| --- | --- | --- | --- |
| `query` | string | yes | Entity, product, or concept to look up. |
| `limit` | integer | no | Maximum number of graph hits, 1-100, default 10. |

Returns: matched entities with relations plus the receipt envelope.

### `cve_lookup`

Looks up a CVE identifier in public vulnerability data and returns the
advisory facts attached to it: severity, references, affected products. Use
it the moment a CVE id enters the conversation, before anyone argues about
what it means.

Argument sketch:

| Argument | Type | Required | Notes |
| --- | --- | --- | --- |
| `cve_id` | string | yes | Identifier matching `CVE-YYYY-NNNNN`, for example `CVE-2021-44228`. |

Returns: advisory record, severity, and references plus the receipt
envelope.

### `article`

Returns reference article text for a topic. This tool is free on every cut,
including the Free cut, so background reading never costs anything.

Argument sketch:

| Argument | Type | Required | Notes |
| --- | --- | --- | --- |
| `slug` | string | no | Article slug. Provide `slug` or `id`, one of the two. |
| `id` | string | no | Article database id, the alternative to `slug`. |

Returns: article text plus the receipt envelope.

## Intel Feeds

Intel Feeds exposes public threat-intel feeds as browsable, time-windowed
queries. Use it for "what is new" questions: the delta since your last
check, and whether something is actively exploited.

### `kev_browse`

Browses recent Known Exploited Vulnerabilities (KEV) catalog entries. Use it to answer "is this being exploited in the wild", which
a severity score alone cannot tell you. Without `since`, the default window is the last 30 days.

Argument sketch:

| Argument | Type | Required | Notes |
| --- | --- | --- | --- |
| `since` | string | no | ISO 8601 date, for example `2026-01-01`. Entries newer than this date are returned; omitted means the last 30 days. |
| `limit` | integer | no | Maximum number of entries, 1-100, default 25. |

Returns: a list of KEV entries plus the receipt envelope.

### `feed_since`

Returns feed items newer than a timestamp, which is the delta pattern for
keeping a local view current. Store the `ts` of your last run and pass it
as `since` on the next one; you get only what changed.

Argument sketch:

| Argument | Type | Required | Notes |
| --- | --- | --- | --- |
| `feed` | string | yes | Feed name: `cve`, `kev`, or `vex`. |
| `since` | string | no | ISO 8601 UTC timestamp; only newer items are returned. |
| `limit` | integer | no | Maximum number of items, 1-100, default 25. |

Returns: feed items plus the receipt envelope.

## Receipts

The Receipts facet turns collected facts into evidence you can cite and
audit. Use it when the output has to hold up in front of someone else: a
verdict, a review, an audit.

### `vex_lookup`

Looks up vulnerability exploitability (VEX) statements for one asset, so a verdict can be backed by a statement rather than an
assumption. The asset is either a CVE id or a company/product name; this is the tool that closes a triage: advisory says what the
bug is, KEV says whether it is exploited, VEX says whether it applies to the product you actually run.

Argument sketch:

| Argument | Type | Required | Notes |
| --- | --- | --- | --- |
| `asset` | string | yes | A CVE id such as `CVE-2024-3400`, or a company or product name such as `Siemens Healthineers`. |

Returns: exploitability statements with provider references plus the
receipt envelope.

Further evidence tools for this facet are planned. They are not part of the
current tool list.

## Combining facets in one workflow

The facets are built to chain. A full CVE triage in one agent session:

1. `cve_lookup` (Knowledge): what the advisory says.
2. `kev_browse` (Feeds): recent KEV entries, filtered on your side for the affected vendor.
3. `vex_lookup` with the CVE id or the product name as `asset` (Receipts): whether it applies to your product.
4. Every step returns its own receipt envelope, so the verdict arrives
   with three checkable receipts attached.

See [use-cases.md](use-cases.md) for this and four more workflows with
copy-paste prompts.

## Asking for a facet

Tools that are not part of your current cut are not listed for your key. To
add a facet, see [cuts.md](cuts.md): one key edit is enough, and the new
tools appear the next time your harness starts a session.
