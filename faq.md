# FAQ

Short answers to the questions that come up before and after connecting.

- Endpoint: `https://graphwiz.ai/mcp` (alias `https://mcp.graphwiz.ai`)
- Auth: header only, `Authorization: Bearer gw_live_YOUR_KEY`

## Setup

**Which harnesses work?**
All thirteen connect-matrix entries work: eight harnesses natively with
custom headers (Claude Code, Cursor, Windsurf, Cline, VS Code Copilot, Zed,
Pi, OpenCode); the rest (Claude Desktop, Goose, Gemini CLI, Codex, and any
other client without header support) go through the `mcp-remote` shim, which
injects the header for you. The full matrix with links is in the
[README connect matrix](README.md#connect-matrix), and per-harness guides
live in `harnesses/`.

**Can I put the key in the URL?**
No. GraphWiz accepts the key only in the `Authorization` header and
rejects key-in-URL requests by design. If your harness cannot send custom
headers, use the `mcp-remote` shim, which injects the header for you:

```bash
export GW_API_KEY=gw_live_YOUR_KEY
npx mcp-remote https://graphwiz.ai/mcp --header "Authorization: Bearer ${GW_API_KEY}"
```

**Where does the config live for my harness?**
Copy one of the ready-made files in `examples/`, for example
`examples/pi-config.json` or `examples/mcp.toml`, or follow the step-by-step
guide in `harnesses/` for your harness.

**Do I need to reconfigure anything when I change cuts?**
No. Change the facets on the key, restart your harness session, and the
tool list updates. The endpoint, the auth header, and the config all stay
the same. See [cuts.md](cuts.md).

## Facets and cuts

**What can I try for free?**
The Free cut (EUR 0) includes `web_search`, `web_fetch`, the `article`
tool, and Receipts in demo mode with daily caps. That is enough to connect,
send real calls, and inspect the receipt envelope format.

**What happens if I call a tool my cut does not include?**
The tool is not listed for your key, and a call to it returns an error
that names the missing facet.

**Can I mix facets a-la-carte?**
Yes. List prices per facet per month: Search EUR 9, Knowledge EUR 15,
Feeds EUR 19, Receipts EUR 59. If one of the four preset cuts matches your
mix, the cut is the simpler choice because it also carries the combined
caps.

## Receipts and trust

**What exactly comes back with every answer?**
A receipt envelope: `key_id`, `facet`, `tool`, `took_ms`, `ts`,
`upstream_receipt`. Same shape on every tool. Details in
[receipts.md](receipts.md).

**How do I verify a receipt?**
Take the `upstream_receipt` from your response and find the matching entry
at [https://graphwiz.ai/receipts](https://graphwiz.ai/receipts). The entry
confirms the underlying fetch and its time, independently of your logs.

**Does a receipt prove the upstream data was correct?**
No, and we say so plainly: a receipt proves the call happened and names
the upstream fetch. It makes review cheap; it does not replace review.

**Is the receipt safe to store or forward?**
Yes. The envelope carries no prompt text and no API key. `key_id` is a
short, non-secret identifier, never the full key.

## Billing and support

**How do I pay or get a trial?**
Payment links are not published yet. Open an issue on GitHub for access,
pricing questions, or a trial of a paid cut. GitHub issues are the only
support channel.

## See also

- [README.md](README.md): quickstart and connect matrix
- [use-cases.md](use-cases.md): workflows with copy-paste prompts
- [facets.md](facets.md), [cuts.md](cuts.md), [receipts.md](receipts.md)
