# Codex - Connect to GraphWiz MCP

Connect Codex (OpenAI) to GraphWiz MCP for Search, Knowledge, Intel Feeds,
and Receipts.

## Prerequisites

- Codex installed and configured
- A GraphWiz API key: `gw_live_YOUR_KEY`

## Canonical endpoint

`https://graphwiz.ai/mcp`

## Setup

Codex reads MCP server configuration from its TOML settings file. Remote HTTP
servers use the streamable-HTTP transport with custom headers for auth.

```toml
[server.graphwiz]
type = "http"
url = "https://graphwiz.ai/mcp"

[server.graphwiz.headers]
Authorization = "Bearer gw_live_YOUR_KEY"
```

## Verification

After adding the config and restarting Codex, ask it to run a knowledge graph
search. You should see a tool call to `kg_search`.

## Troubleshooting

- **401 Unauthorized**: Ensure the TOML header value matches exactly
  `"Bearer gw_live_YOUR_KEY"`. Check for quoting issues in TOML syntax.
- Restart Codex after editing the TOML file for changes to take effect.
- If remote header auth is unsupported, use the `mcp-remote` shim pattern
  documented in the generic guide.
