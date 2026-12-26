# Facets and tools

GraphWiz is one MCP server with four facets. A facet is a group of related
tools, and every facet is usable on its own. A key can carry several facets
at once, so you combine them in any mix your cut includes.

- Endpoint: `https://graphwiz.ai/mcp` (alias `https://mcp.graphwiz.ai`)
- Protocol: streamable-HTTP MCP
- Auth: header only, `Authorization: Bearer gw_live_YOUR_KEY`

| Facet | Tools | Access |
| --- | --- | --- |
| Search | `web_search`, `web_fetch` | Free tier |
| Knowledge | `kg_search`, `cve_lookup`, `article` | `article` is free on every cut, the other two need a paid cut |
| Intel Feeds | `kev_browse`, `feed_since` | Paid cuts only |
| Receipts | `vex_lookup` | Paid cuts only, further evidence tools are planned |

Free tier summary, stated plainly: `web_search`, `web_fetch`, and `article`
work on the Free cut. `kg_search`, `cve_lookup`, `kev_browse`, `feed_since`,
and `vex_lookup` require a paid cut.

## Receipt envelope

Every tool call, on every facet, returns a receipt envelope next to its
result. The envelope is the same shape everywhere:

```json
{
  "key_id": "gw_live_YOUR_KEY",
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
questions, source discovery, and page retrieval.

### `web_search`

Runs a web query and returns ranked results with titles, URLs, and
snippets.

Argument sketch:

| Argument | Type | Required | Notes |
| --- | --- | --- | --- |
| `query` | string | yes | The search query. |
| `limit` | integer | no | Maximum number of results, server default applies when omitted. |

Returns: a result list plus the receipt envelope.

### `web_fetch`

Retrieves one page and returns extracted text for the model to read.

Argument sketch:

| Argument | Type | Required | Notes |
| --- | --- | --- | --- |
| `url` | string | yes | Absolute http or https URL. |

Returns: page text and metadata plus the receipt envelope.

## Knowledge

Knowledge answers questions from a curated knowledge graph and from public
advisory and vulnerability data. Data sources are public CVE and advisory
feeds, plus the curated graph.

### `kg_search`

Searches the knowledge graph for entities, relations, and short summaries.

Argument sketch:

| Argument | Type | Required | Notes |
| --- | --- | --- | --- |
| `query` | string | yes | Entity, product, or concept to look up. |
| `limit` | integer | no | Maximum number of graph hits. |

Returns: matched entities with relations plus the receipt envelope.

### `cve_lookup`

Looks up a CVE identifier in public vulnerability data and returns the
advisory facts attached to it.

Argument sketch:

| Argument | Type | Required | Notes |
| --- | --- | --- | --- |
| `cve_id` | string | yes | Identifier such as `CVE-2021-44228`. |

Returns: advisory record, severity, and references plus the receipt
envelope.

### `article`

Returns reference article text for a topic. This tool is free on every cut,
including the Free cut.

Argument sketch:

| Argument | Type | Required | Notes |
| --- | --- | --- | --- |
| `slug` | string | yes | Article identifier. |
| `query` | string | no | Free-text hint when the exact slug is unknown. |

Returns: article text plus the receipt envelope.

## Intel Feeds

Intel Feeds exposes public threat-intel feeds as browsable, time-windowed
queries.

### `kev_browse`

Browses the public known-exploited vulnerability catalog with paging and
filters.

Argument sketch:

| Argument | Type | Required | Notes |
| --- | --- | --- | --- |
| `cursor` | string | no | Paging cursor from the previous response. |
| `limit` | integer | no | Page size. |
| `vendor` | string | no | Filter by vendor or product string. |

Returns: a page of entries plus the receipt envelope.

### `feed_since`

Returns feed items newer than a timestamp, which is the delta pattern for
keeping a local view current.

Argument sketch:

| Argument | Type | Required | Notes |
| --- | --- | --- | --- |
| `since` | string | yes | ISO 8601 UTC timestamp. |
| `feed` | string | no | Feed name, all feeds when omitted. |
| `limit` | integer | no | Maximum number of items. |

Returns: feed items plus the receipt envelope.

## Receipts

The Receipts facet turns collected facts into evidence you can cite and
audit.

### `vex_lookup`

Looks up vulnerability exploitability statements for a product and a
vulnerability, so a verdict can be backed by a statement rather than an
assumption.

Argument sketch:

| Argument | Type | Required | Notes |
| --- | --- | --- | --- |
| `cve_id` | string | yes | Identifier such as `CVE-2024-3094`. |
| `product` | string | yes | Product or package name. |
| `version` | string | no | Version string to narrow the statement. |

Returns: exploitability statements with provider references plus the
receipt envelope.

Further evidence tools for this facet are planned. They are not part of the
current tool list.

## Asking for a facet

Tools that are not part of your current cut are not listed for your key. To
add a facet, see [cuts.md](cuts.md): one key edit is enough, and the new
tools appear the next time your harness starts a session.
