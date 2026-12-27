# Language clients

GraphWiz is a standard streamable-HTTP MCP endpoint, so any HTTP client in
any language works. No SDK is required: send JSON-RPC 2.0 POSTs to
`https://graphwiz.ai/mcp` with the header `Authorization: Bearer
GW_API_KEY`, accept both `application/json` and `text/event-stream`, and
handle SSE `data:` lines in responses.

- Endpoint: `https://graphwiz.ai/mcp` (alias `https://mcp.graphwiz.ai`)
- Auth: header only, key from the `GW_API_KEY` environment variable,
  placeholder `gw_live_YOUR_KEY`

## Ready-made minimal clients

Each file below does the same four steps: initialize, send the initialized
notification, list tools, and make one `web_search` call on the free tier.
Copy the one in your language and adapt.

| Language | File | Run |
| --- | --- | --- |
| Bash + curl + jq | [examples/clients/curl.sh](examples/clients/curl.sh) | `export GW_API_KEY=gw_live_YOUR_KEY && bash examples/clients/curl.sh` |
| Python (stdlib only) | [examples/clients/python.py](examples/clients/python.py) | `export GW_API_KEY=gw_live_YOUR_KEY && python3 examples/clients/python.py` |
| TypeScript / Node 18+ | [examples/clients/client.ts](examples/clients/client.ts) | `export GW_API_KEY=gw_live_YOUR_KEY && npx tsx examples/clients/client.ts` |
| Go (stdlib only) | [examples/clients/main.go](examples/clients/main.go) | `export GW_API_KEY=gw_live_YOUR_KEY && go run examples/clients/main.go` |
| Rust (reqwest + tokio) | [examples/clients/main.rs](examples/clients/main.rs) | `export GW_API_KEY=gw_live_YOUR_KEY && cargo run` |

If you use an official MCP SDK for your language, point it at the same URL
with the same header; the SDK handles initialize, sessions, and SSE for
you. The files above exist so you can see the wire protocol with zero
dependencies.

## The wire protocol in one minute

1. POST an `initialize` request. The response may carry an
   `Mcp-Session-Id` header; send it back on later requests if present.
2. POST a `notifications/initialized` notification.
3. POST `tools/list` to see the tools your cut unlocks.
4. POST `tools/call` with `name` and `arguments`. Every result arrives with
   the receipt envelope (`key_id`, `facet`, `tool`, `took_ms`, `ts`,
   `upstream_receipt`).

A raw `tools/list` over curl, no SDK:

```bash
export GW_API_KEY=gw_live_YOUR_KEY
curl -sS -X POST https://graphwiz.ai/mcp \
  -H "Authorization: Bearer ${GW_API_KEY}" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{},"clientInfo":{"name":"curl","version":"0.1.0"}}}' \
  | sed -n 's/^data: //p'
```

Unauthenticated requests are rejected with HTTP 401 and a Bearer challenge.

## Harnesses

If you run an agent harness instead of writing a client, use the connect
matrix in [README.md](README.md#connect-matrix): thirteen harness guides
under `harnesses/`, plus copy-paste configs in `examples/`.

## See also

- [facets.md](facets.md): the tools and their arguments
- [receipts.md](receipts.md): the envelope every call returns
- [use-cases.md](use-cases.md): workflows with prompts
