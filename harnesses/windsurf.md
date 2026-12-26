# Windsurf - Connect to GraphWiz MCP

Connect Windsurf to GraphWiz MCP for Search, Knowledge, Intel Feeds,
and Receipts.

## Prerequisites

- Windsurf editor installed
- A GraphWiz API key: `gw_live_YOUR_KEY`

## Canonical endpoint

`https://graphwiz.ai/mcp`

## Setup

Windsurf supports MCP server configuration through its JSON settings file.
Remote HTTP servers use the streamable-HTTP transport with header auth.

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

After adding the config and restarting Windsurf, ask the AI to perform a
knowledge search. You should see a tool call to `kg_search`.

## Troubleshooting

- **401 Unauthorized**: Ensure the header name is exactly `Authorization` and
  the value is `Bearer gw_live_YOUR_KEY`. Check for extra spaces or typos.
- Restart the editor after making config changes.
- If your Windsurf version has limitations with remote header auth, use the
  `mcp-remote` shim pattern as documented in the generic guide.
