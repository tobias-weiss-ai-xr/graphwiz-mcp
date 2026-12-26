# Generic Streamable-HTTP - GraphWiz MCP Reference

This spec-level document describes how any MCP client connects to GraphWiz
MCP over streamable-HTTP. It covers the protocol, the required headers, and
the mcp-remote shim pattern for harnesses that do not support custom request
headers on remote servers.

## Prerequisites

- An MCP-compatible client
- A GraphWiz API key: `gw_live_YOUR_KEY`

## Canonical endpoint

`https://graphwiz.ai/mcp`

## Protocol overview

GraphWiz MCP uses streamable-HTTP transport. A client establishes a session
by POSTing JSON-RPC 2.0 requests to the endpoint. The server may respond
with JSON or with `text/event-stream` for SSE-style responses.

### Required headers

| Header | Value |
| --- | --- |
| Accept | `application/json, text/event-stream` |
| Content-Type | `application/json` |
| Authorization | `Bearer gw_live_YOUR_KEY` |

### Initialize handshake

After connecting, the client sends an `initialize` JSON-RPC call:

```bash
curl -sS https://graphwiz.ai/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -H "Authorization: Bearer gw_live_YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2024-11-05","capabilities":{},"clientInfo":{"name":"generic","version":"1.0"}}}'
```

### List available tools

Once the session is initialized, call `tools/list`:

```bash
curl -sS https://graphwiz.ai/mcp \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer gw_live_YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/list","params":{}}'
```

Expected tool names include `web_search`, `web_fetch`, `kg_search`,
`cve_lookup`, `article`, `vex_lookup`, `kev_browse`, and `feed_since`.

## The mcp-remote shim

Harnesses that cannot send custom request headers on remote HTTP servers can
use the `mcp-remote` shim pattern. This tool wraps the remote MCP server and
injects the Authorization header on behalf of the harness.

```bash
npx mcp-remote https://graphwiz.ai/mcp --header 'Authorization: Bearer gw_live_YOUR_KEY'
```

The key should be injected from an environment variable in the harness
configuration. Never place a key in the URL query string.

```bash
npx mcp-remote https://graphwiz.ai/mcp \
  --header "Authorization: Bearer $GRAPHWIZ_API_KEY"
```

## Verification

Call `tools/call` with `web_search` to verify the connection. The response
must include a receipt envelope: `key_id`, `facet`, `tool`, `took_ms`, `ts`,
and `upstream_receipt`.

## Troubleshooting

- **401 Unauthorized**: Verify the Authorization header is exactly
  `Bearer gw_live_YOUR_KEY`. The Bearer prefix is required and the key is
  case-sensitive.
- Ensure the `Accept` header includes both `application/json` and
  `text/event-stream`. Missing either may cause negotiation failures.
- If the mcp-remote shim is unavailable, consider upgrading your harness or
  switching to one with native header support.
