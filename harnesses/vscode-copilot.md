# VS Code (Copilot) - Connect to GraphWiz MCP

Connect VS Code with GitHub Copilot to GraphWiz MCP for Search, Knowledge,
Intel Feeds, and Receipts.

## Prerequisites

- VS Code installed with GitHub Copilot extension
- A GraphWiz API key: `gw_live_YOUR_KEY`

## Canonical endpoint

`https://graphwiz.ai/mcp`

## Setup

VS Code with Copilot supports MCP server configuration through its settings.
Remote HTTP servers use the streamable-HTTP transport with custom headers.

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

After adding the config, restart VS Code. Ask Copilot to look up a CVE
identifier. You should see a tool call to `cve_lookup`.

## Troubleshooting

- **401 Unauthorized**: Ensure the header value is exactly
  `Bearer gw_live_YOUR_KEY`. Check that "Bearer" is spelled correctly and
  preceded by a single space.
- Restart VS Code completely after editing settings for MCP changes to take
  effect.
- If header support is limited on your Copilot version, use the `mcp-remote`
  shim pattern documented in the generic guide.
