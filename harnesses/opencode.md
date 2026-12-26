# OpenCode - Connect to GraphWiz MCP

Connect OpenCode to GraphWiz MCP for Search, Knowledge, Intel Feeds,
and Receipts.

## Prerequisites

- OpenCode installed and configured
- A GraphWiz API key: `gw_live_YOUR_KEY`

## Canonical endpoint

`https://graphwiz.ai/mcp`

## Setup

OpenCode reads MCP server configuration from `opencode.json`. The mcp section
supports url and headers for streamable-HTTP servers. The key
`commercial:false` controls access to commercial-tier tools.

```json
{
  "mcp": {
    "graphwiz": {
      "type": "http",
      "url": "https://graphwiz.ai/mcp",
      "headers": {
        "Authorization": "Bearer gw_live_YOUR_KEY"
      },
      "commercial": false
    }
  }
}
```

## Verification

After adding the config and restarting OpenCode, ask it to run a knowledge
lookup. You should see a tool call to `cve_lookup` or `kg_search`.

## Troubleshooting

- **401 Unauthorized**: Ensure the Authorization header is exactly
  `Bearer gw_live_YOUR_KEY`. Verify there are no trailing spaces or typos.
- Restart OpenCode after editing `opencode.json` for changes to take effect.
- If remote header auth is not supported in your OpenCode version, use the
  `mcp-remote` shim pattern documented in the generic guide.
