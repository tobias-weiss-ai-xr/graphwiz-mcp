# GraphWiz MCP

![GraphWiz MCP: a knowledge graph whose verdict node carries a verified receipt seal. Every verdict has a receipt.](assets/hero.svg)

> Every verdict has a receipt.

Most agent answers end at a confident sentence. GraphWiz MCP ends at the
evidence behind it. Point your coding agent or chat client at one endpoint
and it gets web search, a curated security knowledge graph, CISA KEV and
feed intel, and VEX receipts for security and OSINT research work. Every
tool call returns a receipt envelope
(`key_id`, `facet`, `tool`, `took_ms`, `ts`, `upstream_receipt`), so you
can check what the agent said against the live upstream evidence, and not
against the agent.

The public docs site at `https://docs.graphwiz.ai` is served from the `pages/` directory of this repo.

## Why receipts

Three questions come up whenever an agent gives you a security answer:

1. Did it actually look anything up, or did it guess fluently?
2. Which source says this, and is that source current?
3. Can I show this to someone else and have them verify it?

The receipt envelope answers all three on every call. The provider receipt
is published at [https://graphwiz.ai/receipts](https://graphwiz.ai/receipts)
and tied to the `upstream_receipt` field in the response. If you can't
verify a verdict, you have a receipt for why not.

## What it costs to try

- Free tier: web search plus the free `article` tool. EUR 0, no card.
- Cuts start at EUR 9/mo: the Dev cut carries Search, the Knowledge
  lookups, and Intel Feeds, so `cve_lookup` and `kev_browse` answer the CVE
  and KEV questions at the entry price. EUR 19/mo (Builder) adds the
  knowledge graph with `kg_search`. Full list in [cuts.md](cuts.md).

## What you get

- **Five facets, one key**: Search, Knowledge, Intel Feeds, Receipts,
  Supplier. Details in [facets.md](facets.md).
- **A free tier to start**: `web_search`, `web_fetch`, and `article` on the
  Free cut, EUR 0, and every call returns the receipt envelope, so you can
  inspect the format before paying anything.
- **The CVE and KEV lookups at EUR 9**: `cve_lookup` and `kev_browse` ride
  the Dev cut, so the advisory record and the exploited-catalog check are
  entry-price tools. `kg_search`, the graph tool, starts at Builder.
- **Receipts on every call**: `key_id`, `facet`, `tool`, `took_ms`, `ts`,
  `upstream_receipt`, verifiable at `https://graphwiz.ai/receipts`.
- **Thirteen harness guides** plus ready-made configs in `examples/`, and
  minimal zero-dependency clients for bash, Python, TypeScript, Go, and
  Rust in [languages.md](languages.md).

## What you can do with it

Five workflows with the exact tool chain and a copy-paste prompt for each:
CVE triage closed with a VEX statement, feed deltas since a timestamp,
primary-source hunting on the free tier, knowledge-graph lookups, and
audit trails a reviewer can verify. See [use-cases.md](use-cases.md) and
[examples/prompts.md](examples/prompts.md). Common questions are answered
in [faq.md](faq.md).

## Endpoint

| Property | Value |
| --- | --- |
| Canonical URL | `https://graphwiz.ai/mcp` |
| Alias URL | `https://mcp.graphwiz.ai` |
| Protocol | streamable-HTTP MCP |
| Auth | `Authorization: Bearer gw_live_YOUR_KEY` |
| Unauthenticated | HTTP 401 with a Bearer challenge, no anonymous access |

Auth is header only. Never place a key in a URL, a query string, or a path.
Requests without a valid key are rejected with 401 before any tool runs.
Keys are issued as `gw_live_YOUR_KEY`; use your real key where the
placeholder appears below.

## Listings

- Official MCP registry: `ai.graphwiz/mcp` v1.0.0, status active (manifest in `registry/server.json`)
- Glama connector listing: `https://glama.ai/mcp/connectors/ai.graphwiz/mcp`
- Live provider receipts: `https://graphwiz.ai/receipts`

## Connect matrix

Thirteen harnesses, one of two verdicts each: works with headers natively,
or needs the `mcp-remote` shim. Full step-by-step setup for each harness
lives in the linked guide under `harnesses/`.

| Harness | Verdict | Setup guide |
| --- | --- | --- |
| Claude Desktop | Needs `mcp-remote` shim | [claude-desktop.md](harnesses/claude-desktop.md) |
| Claude Code | Works with headers natively | [claude-code.md](harnesses/claude-code.md) |
| Cursor | Works with headers natively | [cursor.md](harnesses/cursor.md) |
| Windsurf | Works with headers natively | [windsurf.md](harnesses/windsurf.md) |
| Cline | Works with headers natively | [cline.md](harnesses/cline.md) |
| VS Code Copilot | Works with headers natively | [vscode-copilot.md](harnesses/vscode-copilot.md) |
| Zed | Works with headers natively | [zed.md](harnesses/zed.md) |
| Goose | Needs `mcp-remote` shim | [goose.md](harnesses/goose.md) |
| Gemini CLI | Needs `mcp-remote` shim | [gemini-cli.md](harnesses/gemini-cli.md) |
| Codex | Needs `mcp-remote` shim | [codex.md](harnesses/codex.md) |
| Pi | Works with headers natively | [pi.md](harnesses/pi.md) |
| OpenCode | Works with headers natively | [opencode.md](harnesses/opencode.md) |
| Any other streamable-HTTP client | custom headers, or the shim | [generic-streamable-http.md](harnesses/generic-streamable-http.md) |

Any streamable-HTTP client not listed above works too, in any language.
See [languages.md](languages.md) for minimal clients in bash, Python,
TypeScript, Go, and Rust.

## Auth compatibility matrix

GraphWiz accepts the key only in the `Authorization` header. Harnesses split
into two camps:

| Camp | How auth is sent | Harnesses |
| --- | --- | --- |
| Custom headers supported | `Authorization: Bearer` header on the remote MCP request, configured in the harness config | Claude Code, Cursor, Windsurf, Cline, VS Code Copilot, Zed, Pi, OpenCode, generic streamable-HTTP clients |
| Custom headers not supported | `mcp-remote` shim process speaks to GraphWiz on the harness's behalf and injects the header | Claude Desktop, Goose, Gemini CLI, Codex |

The shim pattern: `mcp-remote` runs as a local command, the harness talks to
it over stdio, and `mcp-remote` forwards requests to `https://graphwiz.ai/mcp`
with your `Authorization` header attached. Keep the token in an environment
variable, never in a URL or a committed file:

```bash
export GW_API_KEY=gw_live_YOUR_KEY
npx mcp-remote https://graphwiz.ai/mcp --header "Authorization: Bearer ${GW_API_KEY}"
```

Never append the key to the endpoint URL as a query parameter. GraphWiz
rejects key-in-URL requests by design.

## 30-second quickstart

Add GraphWiz as a streamable-HTTP server with your key in the
`Authorization` header. This generic client config works in any harness that
supports custom headers on remote MCP servers:

```json
{
  "mcpServers": {
    "graphwiz": {
      "type": "http",
      "url": "https://graphwiz.ai/mcp",
      "headers": {
        "Authorization": "Bearer gw_live_YOUR_KEY"
      }
    }
  }
}
```

### Verify your setup

Run this quick smoke test to confirm your endpoint and key work. Paste the
whole block into your terminal and replace `gw_live_YOUR_KEY` with your real
key. The same check ships as a ready-made script, so you can also just run
`bash scripts/verify-connection.sh` with `GW_API_KEY` set.

```bash
export GW_API_KEY=gw_live_YOUR_KEY

# 1) Verify unauthenticated request returns 401
RESP=$(curl -s -o /dev/null -w '%{http_code}' -X POST https://graphwiz.ai/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{},"clientInfo":{"name":"smoke","version":"0.1.0"}}}')
echo $RESP
[ "$RESP" = "401" ] || exit 1

# 2) Initialize with auth to see serverInfo
RESP=$(curl -s -N -X POST https://graphwiz.ai/mcp \
  -H 'Content-Type: application/json' \
  -H "Authorization: Bearer \${GW_API_KEY}" \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{},"clientInfo":{"name":"smoke","version":"0.1.0"}}}')
echo "$RESP" | sed -n 's/^data: //p'

# 3) One tool call - web_search with a trivial query
curl -s -N -X POST https://graphwiz.ai/mcp \
  -H 'Content-Type: application/json' \
  -H "Authorization: Bearer \${GW_API_KEY}" \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools\/call","params":{"id":"s1","name":"web_search","arguments":{"query":"test"}}}' | sed -n 's/^data: //p'
```

Every response ends with a receipt envelope.

## Facets

One product, five combinable facets. See [facets.md](facets.md) for tools
and behavior, and [cuts.md](cuts.md) for preset cuts and pricing.

| Facet | Tools | Notes |
| --- | --- | --- |
| Search | `web_search`, `web_fetch` | Free, included in the free tier |
| Knowledge | `kg_search`, `cve_lookup`, `article` | `article` is free on every cut; `cve_lookup` starts at Dev, `kg_search` starts at Builder |
| Intel Feeds | `kev_browse`, `feed_since` | KEV browsing and feed deltas, Dev and up |
| Receipts | `vex_lookup` | Further evidence tools planned |
| Supplier | `supplier-exposure` | Receipts and Full Brilliant only, never Free or Dev |

## Trust surface

Live provider receipts are published at
[https://graphwiz.ai/receipts](https://graphwiz.ai/receipts). Check them
before trusting any verdict: the receipt envelope on each tool call ties the
answer back to the same upstream evidence.

## Pricing

| Cut | Price | What you get |
| --- | --- | --- |
| Free | EUR 0 | Search, plus the free `article` tool |
| Dev | EUR 9/mo | Search + Knowledge + Intel Feeds, with `cve_lookup`, `kev_browse`, and `feed_since` |
| Builder | EUR 19/mo | Search + Knowledge, adds `kg_search` |
| Receipts | EUR 79/mo | Search + Knowledge + Feeds + Receipts + Supplier |
| Full Brilliant | EUR 149/mo | Every facet |

A-la-carte list prices: Search EUR 9, Knowledge EUR 15, Feeds EUR 19,
Receipts EUR 59. Supplier is not sold standalone, it ships with Receipts and
Full Brilliant. Details in [cuts.md](cuts.md).

## Support

Open an issue on GitHub. That is the only support channel.
