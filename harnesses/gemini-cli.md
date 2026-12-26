# Gemini CLI - Connect to GraphWiz MCP

Connect the Gemini CLI to GraphWiz MCP for Search, Knowledge, Intel Feeds,
and Receipts.

## Prerequisites

- Gemini CLI installed and configured
- A GraphWiz API key: `gw_live_YOUR_KEY`

## Canonical endpoint

`https://graphwiz.ai/mcp`

## Setup

Gemini CLI reads MCP server configuration from its JSON settings. Remote HTTP
servers use the streamable-HTTP transport with custom request headers.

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

After adding the config, run `gemini` and ask it to fetch a web page. You
should see a tool call to `web_fetch`.

## Troubleshooting

- **401 Unauthorized**: Ensure the header value is exactly
  `Bearer gw_live_YOUR_KEY`. Check for extra whitespace or missing "Bearer"
  prefix.
- Restart the Gemini CLI after making config changes for new MCP servers to
  register.
- If remote header auth is not available, use the `mcp-remote` shim pattern
  documented in the generic guide.
