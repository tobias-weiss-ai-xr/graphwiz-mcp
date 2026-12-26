# Cursor - Connect to GraphWiz MCP

Connect Cursor to GraphWiz MCP for Search, Knowledge, Intel Feeds,
and Receipts.

## Prerequisites

- Cursor editor installed
- A GraphWiz API key: `gw_live_YOUR_KEY`

## Canonical endpoint

`https://graphwiz.ai/mcp`

## Setup

Cursor reads MCP server configuration from its settings. The JSON-RPC format
uses type "http" with custom headers for remote MCP servers.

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

After adding the config and restarting Cursor, ask the AI to run a web search.
You should see a tool call to `web_search` in the conversation.

## Troubleshooting

- **401 Unauthorized**: Verify the Authorization header is exactly
  `Bearer gw_live_YOUR_KEY`. The word "Bearer" and the space after it are
  required.
- Cursor may need to be restarted for MCP server changes to take effect.
- If header support is limited, use the `mcp-remote` shim pattern documented
  in the generic guide.
