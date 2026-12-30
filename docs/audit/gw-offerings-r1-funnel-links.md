# Public URL inventory and replacement map (gw-offerings-review-r1, AUD-FUNNEL-LINKS)

Audit of every public URL the funnel publishes: the docs site under `pages/`,
the registry listing in `registry/server.json`, and the repo docs (`README.md`,
`cuts.md`, `facets.md`, `faq.md`, `use-cases.md`, `receipts.md`, `harnesses/`,
`examples/`).

Probe results below are the verified live probes of 2026-12-29, baked into the
task because this worktree has no network access. They are treated as ground
truth, not re-derived here.

## Inventory

Scan method: one pass per file over the scan list, matching every `http(s)`
absolute URL and every `href`/`src`/markdown link target, counted per distinct
target and per file. Bare host labels printed as link text (for example
`graphwiz.ai/connect` without a scheme) are counted separately because they
have to be rewritten together with the `href` they sit in.

Totals: 147 absolute URL occurrences over 9 distinct URLs, 31 bare host label
occurrences over 3 distinct labels, 100 relative link occurrences over 34
distinct targets (22 table rows below, because the 13 harness guides share one
row). Zero host-relative links (`href="/..."`) exist anywhere in the scan
list: every internal link is document-relative, which is why the static
server's missing clean-URL routes do not break site navigation.

### Absolute URLs (http/https)

| URL | Occurrences | Referenced in (files) | Probe result (2026-12-29) | Live? |
| --- | --- | --- | --- | --- |
| `https://graphwiz.ai/mcp` | 76 | `README.md` (7), `cuts.md`, `facets.md`, `faq.md` (2), `use-cases.md`, `receipts.md`, `registry/server.json`, `pages/index.html` (2), `pages/connect.html` (6), `pages/faq.html` (3), `pages/pricing.html`, `pages/use-cases.html`, `harnesses/*.md` (13 files, 30 total), `examples/*.json|*.toml` (14 files), `examples/clients/` (5 files) | 405 on GET (streamable-HTTP MCP endpoint, GET is refused by protocol; POST works) | yes |
| `https://graphwiz.ai/receipts` | 24 | `README.md` (6), `cuts.md`, `facets.md`, `faq.md` (2), `use-cases.md`, `receipts.md` (2), `pages/index.html` (2), `pages/connect.html`, `pages/faq.html` (2), `pages/pricing.html`, `pages/trust.html` (3), `pages/use-cases.html` (2) | 502 | no |
| `https://graphwiz.ai/connect` | 18 | `registry/server.json` (2), `pages/connect.html` (5), `pages/faq.html` (4), `pages/index.html` (4), `pages/pricing.html` (3) | 502 | no |
| `https://mcp.graphwiz.ai` | 14 | `README.md`, `facets.md`, `faq.md`, `pages/index.html` (2), `pages/connect.html` (4), `pages/faq.html` (2), `pages/pricing.html` (2), `pages/use-cases.html` | not probed (documented alias of the same agent endpoint) | unverified |
| `https://github.com/tobias-weiss-ai-xr/graphwiz-mcp` | 7 | `registry/server.json`, `pages/index.html`, `pages/connect.html`, `pages/faq.html`, `pages/pricing.html`, `pages/trust.html`, `pages/use-cases.html` | not probed (external repo link) | unverified |
| `https://github.com/tobias-weiss-ai-xr/graphwiz-mcp/blob/main/languages.md` | 5 | `pages/connect.html`, `pages/faq.html`, `pages/pricing.html`, `pages/trust.html`, `pages/use-cases.html` | not probed (external repo link) | unverified |
| `https://docs.graphwiz.ai` | 1 | `README.md` (line 16, the docs site pointer) | 200 | yes |
| `https://glama.ai/mcp/connectors/ai.graphwiz/mcp` | 1 | `README.md` (listings section) | not probed (external directory) | unverified |
| `https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json` | 1 | `registry/server.json` (`$schema`) | not probed (schema identifier, never fetched by a browser) | n/a |

Replacement targets that exist but are not referenced by any doc yet:

| URL | Occurrences | Referenced in (files) | Probe result (2026-12-29) | Live? |
| --- | --- | --- | --- | --- |
| `https://docs.graphwiz.ai/connect.html` | 0 | none yet (target of the `/connect` replacement) | 200 | yes |
| `https://docs.graphwiz.ai/receipts.html` | 0 | none yet (new page, created by the parallel task FIX-DOCS-CTAS) | not probed, `pages/receipts.html` does not exist yet | pending |
| `https://docs.graphwiz.ai/connect` | 0 | none, and it must stay that way: the static server serves no extensionless routes | 404 | no |
| `https://graphwiz.ai/` (bare root) | 0 | none today, listed defensively because any new "visit graphwiz.ai" copy would hit it | 502 | no |

### Bare host labels used as link text (no scheme, same dead targets)

| Label | Occurrences | Referenced in (files) | Probe result | Live? |
| --- | --- | --- | --- | --- |
| `graphwiz.ai/connect` | 15 | `pages/connect.html` (5), `pages/faq.html` (4), `pages/index.html` (3), `pages/pricing.html` (3) | same target as `https://graphwiz.ai/connect`: 502 | no |
| `graphwiz.ai/receipts` | 10 | `pages/connect.html`, `pages/faq.html` (2), `pages/index.html` (2), `pages/pricing.html`, `pages/trust.html`, `pages/use-cases.html` (2), `examples/prompts.md` | same target as `https://graphwiz.ai/receipts`: 502 | no |
| `docs.graphwiz.ai` | 6 | `pages/index.html`, `pages/connect.html`, `pages/faq.html`, `pages/pricing.html`, `pages/trust.html`, `pages/use-cases.html` (one footer mention each) | 200 | yes |

### Relative links (all document-relative, all internal)

| Target | Occurrences | Referenced in (files) | Probe result | Live? |
| --- | --- | --- | --- | --- |
| `pricing.html` | 12 | `pages/index.html` (2), `pages/connect.html` (2), `pages/faq.html` (3), `pages/pricing.html`, `pages/trust.html` (2), `pages/use-cases.html` (2) | internal relative link | yes (file exists under `pages/`) |
| `cuts.md` | 9 | `README.md` (3), `facets.md`, `faq.md` (2), `use-cases.md` (2), `receipts.md` | internal relative link | yes |
| `connect.html` | 8 | `pages/index.html` (2), `pages/connect.html`, `pages/faq.html` (2), `pages/pricing.html`, `pages/trust.html`, `pages/use-cases.html` | internal relative link | yes |
| `index.html` | 8 | `pages/index.html`, `pages/connect.html`, `pages/faq.html`, `pages/pricing.html`, `pages/trust.html` (2), `pages/use-cases.html` (2) | internal relative link | yes |
| `trust.html` | 8 | `pages/index.html`, `pages/connect.html`, `pages/faq.html` (2), `pages/pricing.html`, `pages/trust.html`, `pages/use-cases.html` (2) | internal relative link | yes |
| `facets.md` | 7 | `README.md` (2), `cuts.md`, `faq.md`, `use-cases.md` (2), `receipts.md` | internal relative link | yes |
| `faq.html` | 6 | `pages/index.html`, `pages/connect.html`, `pages/faq.html`, `pages/pricing.html`, `pages/trust.html`, `pages/use-cases.html` | internal relative link | yes |
| `receipts.md` | 6 | `cuts.md`, `facets.md`, `faq.md` (2), `use-cases.md` (2) | internal relative link | yes |
| `use-cases.html` | 6 | `pages/index.html`, `pages/connect.html`, `pages/faq.html`, `pages/pricing.html`, `pages/trust.html`, `pages/use-cases.html` | internal relative link | yes |
| `use-cases.md` | 3 | `README.md`, `facets.md`, `faq.md` | internal relative link | yes |
| `examples/prompts.md` | 2 | `README.md`, `use-cases.md` | internal relative link | yes |
| `faq.md` | 2 | `README.md`, `use-cases.md` | internal relative link | yes |
| `languages.md` | 2 | `README.md` | internal relative link | yes |
| `README.md` | 1 | `faq.md` | internal relative link | yes |
| `README.md#connect-matrix` | 1 | `faq.md` | internal relative link | yes |
| `assets/hero.svg` | 1 | `README.md` | internal relative link | yes |
| `../assets/hero.svg` | 1 | `pages/index.html` | internal relative link | yes |
| `../cuts.md` | 1 | `examples/prompts.md` | internal relative link | yes |
| `../facets.md` | 1 | `examples/prompts.md` | internal relative link | yes |
| `../receipts.md` | 1 | `examples/prompts.md` | internal relative link | yes |
| `../use-cases.md` | 1 | `examples/prompts.md` | internal relative link | yes |
| `harnesses/<name>.md` (13 distinct guides) | 13 | `README.md` connect matrix, one per harness | internal relative link | yes |

Gap worth naming: no `pages/*.html` nav or footer links to a receipts page yet,
because `pages/receipts.html` does not exist. The six pages link to `trust.html`
instead. That gap closes with FIX-DOCS-CTAS.

### Adjacent files outside the strict scan list (same defect, listed for the follow-up sweep)

| URL | Occurrences | File | Probe result | Live? |
| --- | --- | --- | --- | --- |
| `https://graphwiz.ai/connect` | 8 | `docs/listings.md` | 502 | no |
| `https://graphwiz.ai/mcp` | 6 (+3 in `languages.md`) | `docs/listings.md`, `languages.md` | 405 on GET (alive) | yes |
| `https://docs.graphwiz.ai` | 2 | `docs/listings.md` | 200 | yes |
| `https://mcp.graphwiz.ai` | 3 | `docs/listings.md` (2), `languages.md` | not probed (alias) | unverified |
| `https://glama.ai/mcp/connectors/ai.graphwiz/mcp` | 1 | `docs/listings.md` | not probed | unverified |
| `https://graphwiz.ai/receipts` | 1 | `docs/listings.md` | 502 | no |
| `https://graphwiz.ai/.well-known/mcp-registry-auth` | 1 | `registry/PUBLISH.md` | not probed (registry auth proof record, not a funnel link) | unverified |

## Dead links

Every probed non-2xx target, with the fixed replacement mapping. Two of the
three dead targets are the whole funnel: the "get a key" page and the
"verify the receipt" page. `https://graphwiz.ai/mcp` is listed for contrast
because it must NOT be rewritten: a 405 on GET is the protocol-correct answer
from a streamable-HTTP MCP endpoint, and the same URL answers POST.

| URL | Occurrences | Files | Replacement target |
| --- | --- | --- | --- |
| `https://graphwiz.ai/connect` | 18 absolute + 15 bare host labels = 33 mentions | `registry/server.json` (2), `pages/connect.html` (5+5), `pages/faq.html` (4+4), `pages/index.html` (4+3), `pages/pricing.html` (3+3), plus 8 more in `docs/listings.md` | `https://docs.graphwiz.ai/connect.html` |
| `https://graphwiz.ai/receipts` | 24 absolute + 10 bare host labels = 34 mentions | `README.md` (6), `cuts.md`, `facets.md`, `faq.md` (2), `use-cases.md`, `receipts.md` (2), `pages/index.html` (2+2), `pages/connect.html` (1+1), `pages/faq.html` (2+2), `pages/pricing.html` (1+1), `pages/trust.html` (3+1), `pages/use-cases.html` (2+2), `examples/prompts.md` (1), plus 1 in `docs/listings.md` | `https://docs.graphwiz.ai/receipts.html` (new page created by the parallel task FIX-DOCS-CTAS) |
| `https://graphwiz.ai/` (bare root) | 0 today | none | `https://docs.graphwiz.ai/` |
| `https://docs.graphwiz.ai/connect` | 0 today, must never appear | none | `https://docs.graphwiz.ai/connect.html` (the extensionless form 404s on the static server) |
| `https://graphwiz.ai/mcp` | 76 | `README.md`, `cuts.md`, `facets.md`, `faq.md`, `use-cases.md`, `receipts.md`, `registry/server.json`, `pages/` (5 files), `harnesses/` (13 files), `examples/` (19 files) | stays as is, alive (405 on GET is correct) |

Rules that follow from the probes, for whoever applies the map:

- Always keep the `.html` suffix on docs targets. `https://docs.graphwiz.ai/connect`
  is a 404 today, so a naive "swap the host" rewrite would trade a 502 for a 404.
- Rewrite the printed label in the same edit as the `href`. 25 of the 67 dead
  mentions are bare host labels (`graphwiz.ai/connect`,
  `graphwiz.ai/receipts`) that would still send a reader to the 502 host.
- Markdown copy in `README.md`, `cuts.md`, `facets.md`, `faq.md`, `use-cases.md`,
  `receipts.md`, `examples/prompts.md`, and `docs/listings.md` is outside the
  FIX-DOCS-CTAS page scope (`pages/` only), so it needs its own sweep.
- `pages/receipts.html` does not exist yet, so `https://docs.graphwiz.ai/receipts.html`
  becomes live only once FIX-DOCS-CTAS lands. Sequence the markdown sweep after it.

## Registry listing

File: `registry/server.json`. Two offending fields, both pointing at the 502
"get a key" page:

| Field | Line | Current value | Required value |
| --- | --- | --- | --- |
| `websiteUrl` | 7 | `https://graphwiz.ai/connect` | `https://docs.graphwiz.ai/connect.html` |
| `remotes[0].variables.graphwiz_api_key.description` | 26 | `... Get a free key by email, no account needed, at https://graphwiz.ai/connect. Optional: ...` | same sentence with `https://docs.graphwiz.ai/connect.html` |

100-char description cap:

- Top-level `description` is 92 characters, quoted in full: `Search, security
  graph, KEV/CVE feeds, VEX receipts, supplier exposure on the company graph.`
  Cap respected with 8 characters of headroom. Do not lengthen it while fixing
  the links.
- `remotes[0].headers[0].description` is exactly 100 characters: at the cap,
  compliant, no change needed.
- `remotes[0].variables.graphwiz_api_key.description` is 192 characters, which
  becomes 202 after the `/connect` replacement. The 100-char cap in the
  official registry schema applies to the server-level `description` field, not
  to variable descriptions, so this is schema-legal, but it is the field
  carrying the dead funnel URL and it is the one to rewrite.
- Unchanged and correct: `remotes[0].url` is `https://graphwiz.ai/mcp` (alive),
  `remotes[0].type` is `streamable-http`, auth stays in the
  `Authorization: Bearer gw_live_{graphwiz_api_key}` header, never in a URL.

## Summary

- 147 absolute URL occurrences and 100 relative link occurrences across `pages/`,
  `registry/server.json`, `README.md`, `cuts.md`, `facets.md`, `faq.md`,
  `use-cases.md`, `receipts.md`, `harnesses/`, `examples/`; relative links are
  all document-relative and all resolve, so site navigation is not affected.
- The funnel is dead at both human hand-offs: `https://graphwiz.ai/connect`
  (33 mentions) and `https://graphwiz.ai/receipts` (34 mentions) both return
  502, while `https://graphwiz.ai/mcp` (76 mentions) is alive at 405 on GET and
  must stay untouched.
- Fixed map: `/connect` to `https://docs.graphwiz.ai/connect.html` (200),
  `/receipts` to `https://docs.graphwiz.ai/receipts.html` (page being created by
  FIX-DOCS-CTAS), bare root to `https://docs.graphwiz.ai/`; never the
  extensionless `https://docs.graphwiz.ai/connect`, which 404s.
- `registry/server.json` carries the dead `/connect` URL twice (`websiteUrl`
  line 7 and `variables[].description` line 26); its top-level `description` is
  92 chars, inside the 100-char cap.
- Follow-up outside this task's file scope: the same `/receipts` and `/connect`
  URLs live in markdown (`README.md`, `cuts.md`, `facets.md`, `faq.md`,
  `use-cases.md`, `receipts.md`, `examples/prompts.md`, `docs/listings.md`) that
  no page-scoped task covers; this audit edits no file but itself.
