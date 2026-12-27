# graphwiz-mcp: worker rules (READ FIRST)

This is the PUBLIC docs repo for the GraphWiz MCP product ("the diamond").
Everything here ships to GitHub; the docs site at docs.graphwiz.ai is served
from `pages/`. Plain markdown, JSON,
and minimal HTML. No build step, no package.json BY DESIGN.

## Hard constraints

- Worktrees have NO node_modules and this repo has NO package.json. Never run
  npm, bun, npx, vitest, tsc, or any install step. You write files, nothing else.
- Pure markdown for docs. Minimal static HTML in `pages/` (inline CSS ok, no
  frameworks, no external assets, no JavaScript beyond trivial inline).
- **No em-dash (—) anywhere.** Use a comma, colon, or period instead.
- Forbidden vocabulary in ALL content: autonomous, seamless, game-changer,
  revolutionary, continuously, cutting-edge, supercharge, unleash, "100%".
- English only. No competitor names. No internal hostnames, IPs, ports,
  tokens, or file paths. Support contact: GitHub issues only.

## Product facts (do not invent others)

- One product, four facets, combinable. Endpoint: `https://graphwiz.ai/mcp`
  (alias `https://mcp.graphwiz.ai`). Protocol: streamable-HTTP MCP.
- Auth: header only, `Authorization: Bearer gw_live_<key>`. Harnesses without
  header support use the `mcp-remote` shim pattern. NEVER key-in-URL.
- Facets and tools:
  - Search (free tier): `web_search`, `web_fetch`
  - Knowledge: `kg_search`, `cve_lookup`, `article` (article is FREE)
  - Intel Feeds: `kev_browse`, `feed_since`
  - Receipts: `vex_lookup` (further evidence tools: mark as planned)
- Cuts (presets): Free EUR 0 (Search + article + receipts demo mode, capped);
  Builder EUR 19/mo (Search + Knowledge); Receipts EUR 79/mo (Knowledge +
  Feeds + Receipts); Full Brilliant EUR 149/mo (all facets). A-la-carte list
  prices: Search EUR 9, Knowledge EUR 15, Feeds EUR 19, Receipts EUR 59.
- Slogan: "Every verdict has a receipt." Every tool call returns a receipt
  envelope: `{key_id, facet, tool, took_ms, ts, upstream_receipt}`.
- Trust surface: live provider receipts at `https://graphwiz.ai/receipts`.
- Docs site: `https://docs.graphwiz.ai` (served from `pages/` in this repo).

## Config snippets

- Every config example MUST sit in a fenced block with language tag
  (`json`, `toml`, or `bash`) and MUST parse (the CI checker validates them).
- The JSON-RPC/MCP config must use streamable-HTTP transport, type "http",
  url `https://graphwiz.ai/mcp`, and headers with the Authorization Bearer.
- Placeholder keys are written as `gw_live_YOUR_KEY`.
