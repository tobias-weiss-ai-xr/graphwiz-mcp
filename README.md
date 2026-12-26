# GraphWiz MCP

> Every verdict has a receipt.

GraphWiz MCP is one streamable-HTTP MCP server that answers security and
research questions with evidence attached. Four combinable facets (Search,
Knowledge, Intel Feeds, Receipts), one endpoint, one key. Every tool call
returns a receipt envelope (`key_id`, `facet`, `tool`, `took_ms`, `ts`,
`upstream_receipt`) so any answer can be checked against its live upstream
evidence. This repo is the public docs site at `https://docs.graphwiz.ai`.

## Endpoint

| Property | Value |
| --- | --- |
| Canonical URL | `https://graphwiz.ai/mcp` |
| Alias URL | `https://mcp.graphwiz.ai` |
| Protocol | streamable-HTTP MCP |
| Auth | `Authorization: Bearer gw_live_YOUR_KEY` |

Auth is header only. Never place a key in a URL, a query string, or a path.
Keys are issued as `gw_live_YOUR_KEY`; use your real key where the
placeholder appears below.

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
| Any other streamable-HTTP client | Works with headers natively | [generic-streamable-http.md](harnesses/generic-streamable-http.md) |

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

Then call any tool from your facet cut. Every response ends with a receipt
envelope.

## Facets

One product, four combinable facets. See [facets.md](facets.md) for tools
and behavior, and [cuts.md](cuts.md) for preset cuts and pricing.

| Facet | Tools | Notes |
| --- | --- | --- |
| Search | `web_search`, `web_fetch` | Free, included in the free tier |
| Knowledge | `kg_search`, `cve_lookup`, `article` | `article` is free on every cut; `kg_search` and `cve_lookup` are paid |
| Intel Feeds | `kev_browse`, `feed_since` | KEV browsing and feed deltas |
| Receipts | `vex_lookup` | Further evidence tools planned |

## Trust surface

Live provider receipts are published at
[https://graphwiz.ai/receipts](https://graphwiz.ai/receipts). Check them
before trusting any verdict: the receipt envelope on each tool call ties the
answer back to the same upstream evidence.

## Support

Open an issue on GitHub. That is the only support channel.
