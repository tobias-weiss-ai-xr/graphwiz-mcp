# GraphWiz MCP

Public client-setup reference for the GraphWiz MCP product.

> Every verdict has a receipt.

One endpoint, four combinable facets, one key. GraphWiz is a single
streamable-HTTP MCP server exposing Search, Knowledge, Intel Feeds, and
Receipts as combinable capabilities. Every tool call returns a receipt
envelope you can verify independently.

- Endpoint: `https://graphwiz.ai/mcp` (alias `https://mcp.graphwiz.ai`)
- Protocol: streamable-HTTP MCP
- Docs: `https://docs.graphwiz.ai`
- Live provider receipts: `https://graphwiz.ai/receipts`

## Quickstart

1. Get a key. Keys look like `gw_live_YOUR_KEY`.
2. Add the server to your harness with the config below.
3. Call any tool. Every response carries a receipt.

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

## Auth

Auth is header only. Send `Authorization: Bearer gw_live_YOUR_KEY` on
every request. Keys are never accepted in URLs, so never place a key in
a query string.

Harnesses that support custom headers on remote MCP servers connect
directly with the snippet above. Harnesses that do not use the
`mcp-remote` shim:

```json
{
  "mcpServers": {
    "graphwiz": {
      "command": "npx",
      "args": [
        "mcp-remote",
        "https://graphwiz.ai/mcp",
        "--header",
        "Authorization: Bearer gw_live_YOUR_KEY"
      ]
    }
  }
}
```

## Facets and tools

One product, four facets. Enable the facets your cut includes and
combine them in any mix.

| Facet | Tools | Notes |
| --- | --- | --- |
| Search | `web_search`, `web_fetch` | Included in the free tier |
| Knowledge | `kg_search`, `cve_lookup`, `article` | `article` is free on every cut |
| Intel Feeds | `kev_browse`, `feed_since` | KEV browsing and feed deltas |
| Receipts | `vex_lookup` | Further evidence tools planned |

## Cuts and pricing

| Cut | Price | Includes |
| --- | --- | --- |
| Free | EUR 0 | Search, `article`, receipts demo mode (capped) |
| Builder | EUR 19/mo | Search + Knowledge |
| Receipts | EUR 79/mo | Knowledge + Feeds + Receipts |
| Full Brilliant | EUR 149/mo | All facets |

A-la-carte list prices: Search EUR 9, Knowledge EUR 15, Feeds EUR 19,
Receipts EUR 59.

## Receipts

Every tool call returns a receipt envelope: `key_id`, `facet`, `tool`,
`took_ms`, `ts`, `upstream_receipt`. Live provider receipts are
published at `https://graphwiz.ai/receipts`.

## Connect matrix

| Harness | Config | Setup guide |
| --- | --- | --- |
| Claude Desktop | JSON | `claude-desktop` |
| Claude Code | CLI | `claude-code` |
| Cursor | JSON | `cursor` |
| Windsurf | JSON | `windsurf` |
| Cline | JSON | `cline` |
| VS Code (Copilot) | JSON | `vscode-copilot` |
| Zed | JSON | `zed` |
| Goose | YAML | `goose` |
| Gemini CLI | JSON | `gemini-cli` |
| Codex | TOML | `codex` |
| Pi | JSON | `pi` |
| OpenCode | JSON | `opencode` |
| Any other harness | shim | `generic` (mcp-remote) |

Per-harness guides live under `harnesses/` in this repo.

## Support

Open an issue on GitHub. That is the only support channel.