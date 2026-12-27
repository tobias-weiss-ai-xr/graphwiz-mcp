#!/usr/bin/env bash
# Minimal GraphWiz MCP client in pure curl. Requires curl and jq.
# Usage: export GW_API_KEY=gw_live_YOUR_KEY && ./curl.sh
set -euo pipefail
: "${GW_API_KEY:?set GW_API_KEY to your gw_live_ key}"

URL="https://graphwiz.ai/mcp"
AUTH="Authorization: Bearer ${GW_API_KEY}"
ACCEPT="Accept: application/json, text/event-stream"

post() { # post <json-payload>
  curl -sS -D /tmp/gw-headers -X POST "$URL" \
    -H "$AUTH" -H "$ACCEPT" -H "Content-Type: application/json" \
    -d "$1" | sed -n 's/^data: //p'
}

# 1. initialize (the gateway is stateless: no session id is issued or required)
post '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{},"clientInfo":{"name":"curl-example","version":"0.1.0"}}}' | jq .

# 2. initialized notification (the server answers 202 with no body)
curl -sS -o /dev/null -X POST "$URL" -H "$AUTH" -H "$ACCEPT" -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","method":"notifications/initialized"}'

# 3. list tools
post '{"jsonrpc":"2.0","id":2,"method":"tools/list","params":{}}' | jq '.result.tools[].name'

# 4. one real call: web_search on the free tier
post '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"web_search","arguments":{"query":"CISA KEV latest additions","limit":3}}}' | jq .
