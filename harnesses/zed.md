# Zed - Connect to GraphWiz MCP

Connect Zed editor to GraphWiz MCP for Search, Knowledge, Intel Feeds,
and Receipts.

## Prerequisites

- Zed editor installed
- A GraphWiz API key: `gw_live_YOUR_KEY`

## Canonical endpoint

`https://graphwiz.ai/mcp`

## Setup

Zed supports MCP servers through its settings.json file. Remote HTTP servers
use the standard streamable-HTTP transport with custom request headers.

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

## Verification

After adding the config and restarting Zed, ask the AI to perform a knowledge
graph search. You should see a tool call to `kg_search`.

## Troubleshooting

- **401 Unauthorized**: Verify the Authorization header is set to
  `Bearer gw_live_YOUR_KEY`. Check for case-sensitivity issues.
- Restart Zed after editing settings for changes to take effect.
- If remote header auth is unavailable, the `mcp-remote` shim pattern
  documented in the generic guide is a reliable alternative.
