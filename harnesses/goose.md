# Goose - Connect to GraphWiz MCP

Connect Goose to GraphWiz MCP for Search, Knowledge, Intel Feeds,
and Receipts.

## Prerequisites

- Goose installed and running
- A GraphWiz API key: `gw_live_YOUR_KEY`

## Canonical endpoint

`https://graphwiz.ai/mcp`

## Setup

Goose reads MCP server configuration from a YAML file. The YAML format is the
native config format for Goose and supports custom request headers.

```bash
cat > gooseservers.yaml << 'EOF'
mcpServers:
  graphwiz:
    type: http
    url: https://graphwiz.ai/mcp
    headers:
      Authorization: "Bearer gw_live_YOUR_KEY"
EOF
```

## Verification

After adding the config and restarting Goose, ask it to look up a CVE entry.
You should see a tool call to `cve_lookup`.

## Troubleshooting

- **401 Unauthorized**: Ensure the header value is exactly
  `Bearer gw_live_YOUR_KEY`. The YAML format requires the Bearer token to be
  quoted to avoid YAML parsing issues.
- Restart Goose after making config changes.
- If header support on remote servers is limited in your Goose version, use
  the `mcp-remote` shim pattern documented in the generic guide.
