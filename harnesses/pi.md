# Pi - Connect to GraphWiz MCP

Connect the Pi coding agent harness to GraphWiz MCP for Search, Knowledge,
Intel Feeds, and Receipts.

## Prerequisites

- Pi installed and working
- A GraphWiz API key: `gw_live_YOUR_KEY`

## Canonical endpoint

`https://graphwiz.ai/mcp`

## Setup

Pi reads MCP servers from its configuration file. The config supports url and
headers for streamable-HTTP servers. Tool names appear as
`mcp__websearch__style` or grouped per server.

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

After adding the config and restarting Pi, ask it to run a web search. You
should see a tool call to `web_search` with a structured receipt response.

## Troubleshooting

- **401 Unauthorized**: Double-check the Authorization header is exactly
  `Bearer gw_live_YOUR_KEY`. The Bearer prefix is required and case-sensitive.
- Restart Pi after making config changes for new MCP servers to register.
- If header support on remote servers is limited in your Pi version, use the
  `mcp-remote` shim pattern documented in the generic guide.
