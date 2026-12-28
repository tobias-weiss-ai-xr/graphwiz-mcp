# Listings runbook: secondary distribution surfaces

The official MCP registry is the storefront. Everything below it is referral
traffic, and each surface has its own submission form, its own review step,
and its own idea of what a good description looks like. This runbook is the
single place where the copy and the steps live, so a listing never gets
written from memory and never drifts from the published product facts.

## Ground rules for every surface

- Human page: `https://graphwiz.ai/connect`. A browser that opens
  `https://graphwiz.ai/mcp` gets a JSON-RPC 405, because the gateway owns that
  path for protocol traffic. Never point a human-facing link at `/mcp`.
- Agent endpoint: `https://graphwiz.ai/mcp`, alias `https://mcp.graphwiz.ai`,
  streamable-HTTP. This URL belongs in config snippets, never in the website
  field of a directory.
- Registry namespace: `ai.graphwiz/mcp`. Keep the version in
  `registry/server.json` in sync with the version quoted in a submission.
- Auth is header only, `Authorization: Bearer gw_live_<key>`. No surface may
  publish a key-in-URL example.
- Published numbers only. The keyless teaser is 20 requests per day with no
  key. Cuts are Free EUR 0, Dev EUR 9/mo (search facet, 1000 calls a month),
  Builder EUR 19/mo, Receipts EUR 79/mo, Full Brilliant EUR 149/mo. If a form
  asks for a number that is not in that list, leave the field blank or write
  "see the pricing page" instead of guessing.
- House style everywhere, including third-party forms: no em-dashes, and none
  of the banned words (autonomous, seamless, game-changer, revolutionary,
  continuously, cutting-edge, supercharge, unleash, 100%).
- After a listing goes live, open it once in a browser and check that the
  website link resolves to `https://graphwiz.ai/connect`, not to `/mcp`.

## Ready-to-paste copy

### Short description (directories with one description field)

For the official MCP Registry only (100-character cap on server.json
`description`):

> Search, security graph, KEV/CVE feeds, VEX receipts, supplier exposure on the company graph.

> Security and compliance research over MCP: web search, a security knowledge
> graph, KEV and CVE feeds, and VEX receipts on every call, plus
> zero-integration supplier monitoring. Every verdict has a receipt.

That block is about 200 characters, so it fits the 150 to 250 character window
most directories enforce. If a form truncates, cut the middle clause ("a
security knowledge graph, KEV and CVE feeds") and keep the two ends: the
receipts sentence and the supplier sentence carry the positioning.

### One-line tagline (name fields, card subtitles)

> Security research MCP where every verdict has a receipt.

### Longer description (surfaces with a 400 plus character field)

> GraphWiz MCP is one streamable-HTTP endpoint with four combinable facets:
> web search, a curated security knowledge graph, live KEV and CVE intel
> feeds, and VEX receipts. Every tool call returns a receipt envelope
> (`key_id`, `facet`, `tool`, `took_ms`, `ts`, `upstream_receipt`), so a
> reviewer can trace an answer back to the advisory record behind it instead
> of trusting the sentence. Supplier exposure adds zero-integration supplier
> monitoring: name a company and it resolves the company, walks the graph for
> its suppliers and partners, and reports the active KEV entries, CVEs, vendor
> advisories, and BSI-WID advisories that touch them, all from public data.
> There is no key needed to try: 20 requests per day are free, and an email
> key persists usage and unlocks paid cuts.

### Keyword set (paste wherever tags or keywords are accepted)

```text
cve, kev, vex, vulnerability, vulnerability-intelligence, threat-intelligence,
security, osint, supplier, supplier-exposure, supplier-monitoring,
third-party-risk, supply-chain, receipts, evidence, audit, compliance, nis2,
ivdr, medical, knowledge-graph, advisories, bsi-wid, feeds, web-search
```

The registry search only matches tokens in the description and the publisher
keywords, so the same set ships in `registry/server.json` under
`_meta["io.modelcontextprotocol.registry/publisher-provided"].keywords`.

## Surface 1: PulseMCP

1. Open pulsemcp.com and use its submit form.
2. Name: `GraphWiz MCP`. Endpoint: `https://graphwiz.ai/mcp`, transport
   `streamable-http`.
3. Website: `https://graphwiz.ai/connect`. Never the `/mcp` URL.
4. Description: paste the short description above.
5. Tags: the keyword set above, trimmed to whatever the form accepts.
6. Submit, then reopen the live listing in a browser and confirm the website
   link resolves to `/connect` and the endpoint is shown as an agent URL.
7. If the listing shows a stale version, resubmit after the next
   `registry/server.json` bump.

## Surface 2: Glama

1. Glama reads the official registry and the public repository, so the
   registry entry is the source of truth here. Publish `ai.graphwiz/mcp` first,
   then check the existing connector listing at
   `https://glama.ai/mcp/connectors/ai.graphwiz/mcp`.
2. Compare the rendered description with the short description above. If the
   page still shows older copy, use Glama's edit or claim flow for the listing
   and paste the current text.
3. Check the keywords rendered on the page against the keyword set. Missing
   tokens mean the registry `_meta` block has not been picked up yet, not that
   the listing needs a separate keyword field.
4. Confirm the website link points at `https://graphwiz.ai/connect`.
5. Screenshot the live listing for the distribution log, with the date.

## Surface 3: mcp.so

1. Use the submission form on mcp.so.
2. Name, endpoint (`https://graphwiz.ai/mcp`), transport `streamable-http`,
   website `https://graphwiz.ai/connect`.
3. Description: the short description above, verbatim.
4. Category: security. Tags: the keyword set, in the order above.
5. Auth note if the form has one: header only,
   `Authorization: Bearer gw_live_<key>`, keyless teaser available.
6. Submit, then verify the published page once it is live.

## Surface 4: Smithery

1. Sign in at smithery.ai and start the add server flow.
2. Point the flow at the published registry entry `ai.graphwiz/mcp` rather
   than hand-writing the server definition, so the transport and the endpoint
   come from `registry/server.json`.
3. Configure the connection schema as one secret string field for the
   `Authorization` header, placeholder `gw_live_YOUR_KEY`, described as
   optional because the keyless teaser answers 20 requests per day with no
   key.
4. Set the homepage to `https://graphwiz.ai/connect`.
5. Submit for review, then open the detail page as an anonymous visitor and
   check the endpoint, the homepage link, and the config snippet.

## Surface 5: awesome-mcp-servers (GitHub PR)

Fork the list, add one row to its security section in the alphabetical
position the list uses, and open the pull request with this title and body.

PR title:

```text
Add GraphWiz MCP: security research with a receipt on every call
```

PR body:

> GraphWiz MCP is one streamable-HTTP endpoint (`https://graphwiz.ai/mcp`,
> alias `https://mcp.graphwiz.ai`) with four combinable facets: web search, a
> curated security knowledge graph, live KEV and CVE intel feeds, and VEX
> receipts. Every tool call returns a receipt envelope (`key_id`, `facet`,
> `tool`, `took_ms`, `ts`, `upstream_receipt`) that ties an answer back to the
> advisory record behind it, and the provider receipts are published at
> `https://graphwiz.ai/receipts`. Supplier exposure adds zero-integration
> supplier monitoring: name a company and it reports the active KEV entries,
> CVEs, vendor advisories, and BSI-WID advisories touching that company's
> suppliers and partners, from public data. No key is needed to try (20
> requests per day free), cuts run from Free EUR 0 through Dev EUR 9/mo,
> Builder EUR 19/mo, Receipts EUR 79/mo to Full Brilliant EUR 149/mo, and the
> registry entry is `ai.graphwiz/mcp` v1.2.0. Human page:
> `https://graphwiz.ai/connect`. Docs: `https://docs.graphwiz.ai`.

## Surface 6: awesome-mcp-security (GitHub PR)

Same mechanics, security-focused framing. Keep the title free of superlatives
so it survives a maintainer skim.

PR title:

```text
Add GraphWiz MCP: KEV, CVE, and VEX receipts plus supplier exposure
```

PR body:

> GraphWiz MCP gives an agent verifiable security evidence instead of a
> confident sentence: KEV browsing and feed deltas (`kev_browse`,
> `feed_since`), CVE and knowledge-graph lookups (`cve_lookup`, `kg_search`),
> VEX statements (`vex_lookup`), and a receipt envelope on every call
> (`key_id`, `facet`, `tool`, `took_ms`, `ts`, `upstream_receipt`) that a
> reviewer can match against the published provider receipts. Supplier
> exposure is zero-integration supplier monitoring: it resolves a company,
> finds its suppliers and partners in the graph, and reports the active KEV
> entries, CVEs, vendor advisories, and BSI-WID advisories that touch them,
> from public data, which is the shape NIS2 and IVDR supplier questions
> arrive in. Streamable-HTTP at `https://graphwiz.ai/mcp`, header-only auth,
> keyless teaser with 20 requests per day, registry entry `ai.graphwiz/mcp`
> v1.2.0. Human page: `https://graphwiz.ai/connect`. Docs:
> `https://docs.graphwiz.ai`.

## Order of work and verification

| Order | Surface | What to check after it is live |
| --- | --- | --- |
| 1 | Official registry (`ai.graphwiz/mcp`) | version, keywords, `websiteUrl` is `/connect` |
| 2 | Glama | description and keywords match the registry entry |
| 3 | PulseMCP | website link resolves to `/connect` |
| 4 | mcp.so | endpoint shown as an agent URL, tags present |
| 5 | Smithery | config snippet works, homepage is `/connect` |
| 6 | awesome-mcp-servers PR | one row, correct section, title as drafted above |
| 7 | awesome-mcp-security PR | one row, correct section, title as drafted above |

The registry comes first because the other surfaces read from it. A surface
that still shows old copy after a registry bump is usually a cache, so
recheck after its next rebuild before editing anything by hand.

## When a submission is rejected

- Read the rejection reason against the ground rules above. The two common
  ones are a website field pointing at `/mcp` and a description that leads
  with features instead of the receipts positioning.
- Fix the copy in this file first, then resubmit. The runbook is the source of
  truth, not the last form you filled in.
- Never invent a number to satisfy a required field. Write "see the pricing
  page" and move on.
