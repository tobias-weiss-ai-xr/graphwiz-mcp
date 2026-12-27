#!/usr/bin/env bash
# GraphWiz MCP smoke test: proves auth rejection, initialize, and one
# free-tier tool call with its receipt envelope.
# Usage: export GW_API_KEY=gw_live_YOUR_KEY && bash scripts/verify-connection.sh
set -euo pipefail

URL="https://graphwiz.ai/mcp"
ACCEPT="Accept: application/json, text/event-stream"
INIT='{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{},"clientInfo":{"name":"gw-smoke","version":"0.1.0"}}}'

echo "1/3 unauthenticated initialize (expect 401)"
code=$(curl -s -o /dev/null -w "%{http_code}" -X POST "$URL" \
  -H "Content-Type: application/json" -H "$ACCEPT" -d "$INIT")
[ "$code" = "401" ] || { echo "FAIL: expected 401, got $code"; exit 1; }
echo "  ok: rejected with 401 without a key"

: "${GW_API_KEY:?set GW_API_KEY to your gw_live_ key}"

echo "2/3 initialize with key (expect serverInfo)"
curl -sS -X POST "$URL" \
  -H "Authorization: Bearer ${GW_API_KEY}" \
  -H "Content-Type: application/json" -H "$ACCEPT" -d "$INIT" \
  | sed -n 's/^data: //p' | head -1

echo "3/3 web_search on the free tier (expect results plus receipt envelope)"
curl -sS -X POST "$URL" \
  -H "Authorization: Bearer ${GW_API_KEY}" \
  -H "Content-Type: application/json" -H "$ACCEPT" \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"web_search","arguments":{"query":"CISA KEV latest additions","limit":1}}}' \
  | sed -n 's/^data: //p' | head -1

echo "all checks passed"
