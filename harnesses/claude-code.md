# Claude Code - Connect to GraphWiz MCP

Connect Claude Code (CLI) to GraphWiz MCP for Search, Knowledge, Intel Feeds,
and Receipts.

## Prerequisites

- Claude Code installed and working
- A GraphWiz API key: `gw_live_YOUR_KEY`

## Canonical endpoint

`https://graphwiz.ai/mcp`

## Setup

Claude Code reads MCP servers from `.mcp-config.json` or via the `--mcp` flag.
The CLI harness supports custom request headers natively on remote HTTP servers,
so you can send the Authorization header directly.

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

Or pass it inline:

```bash
claude --mcp '{"url":"https://graphwiz.ai/mcp","headers":{"Authorization":"Bearer gw_live_YOUR_KEY"}}'
```

## Verification

Run `claude "list available tools"` and confirm you see tool names such as
`web_search`, `kg_search`, and `cve_lookup`.

## Troubleshooting

- **401 Unauthorized**: Double-check that the header name is exactly
  `Authorization` and the value format is `Bearer gw_live_YOUR_KEY`
  (case-sensitive).
- If your harness version does not support custom headers on remote servers,
  use the `mcp-remote` shim pattern documented in the generic guide.
