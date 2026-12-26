# Cline - Connect to GraphWiz MCP

Connect Cline (VS Code extension) to GraphWiz MCP for Search, Knowledge,
Intel Feeds, and Receipts.

## Prerequisites

- Cline extension installed in VS Code
- A GraphWiz API key: `gw_live_YOUR_KEY`

## Canonical endpoint

`https://graphwiz.ai/mcp`

## Setup

Cline reads MCP server configuration from VS Code settings or a dedicated
config file. The JSON-RPC format uses type "http" for remote MCP servers.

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

After adding the config, open the Cline panel and ask it to search the web.
You should see a tool call to `web_search` with a response from GraphWiz.

## Troubleshooting

- **401 Unauthorized**: Verify the Authorization header matches
  `Bearer gw_live_YOUR_KEY` exactly. Check for trailing whitespace.
- VS Code may need to reload the Cline extension for new MCP servers to appear.
- If remote header auth is not supported in your setup, use the `mcp-remote`
  shim pattern documented in the generic guide.
