# Claude Desktop - Connect to GraphWiz MCP

Connect Claude Desktop to GraphWiz MCP for Search, Knowledge, Intel Feeds,
and Receipts.

## Prerequisites

- Claude Desktop installed
- A GraphWiz API key: `gw_live_YOUR_KEY`

## Canonical endpoint

`https://graphwiz.ai/mcp`

## Setup

Claude Desktop reads MCP server configuration from its app config file.
Remote HTTP servers with header auth are supported via the standard config
format.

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

After restarting Claude Desktop, open a conversation and ask: "Which tools
are available?" You should see tool names such as `web_search`, `kg_search`,
`cve_lookup`, and `article`.

## Troubleshooting

- **401 Unauthorized**: Ensure the header name is exactly `Authorization` and
  the value matches `Bearer gw_live_YOUR_KEY`. The Bearer token is case-sensitive.
- If you encounter header support issues, the `mcp-remote` shim pattern works
  as a fallback. See the generic-streamable-http guide.
