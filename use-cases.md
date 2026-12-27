# Use cases

What people actually point GraphWiz at, and the tool chain that answers
each one. Every chain ends in the same receipt envelope, so the answer can
be checked after the fact. Tool details are in [facets.md](facets.md),
cut requirements in [cuts.md](cuts.md).

- Endpoint: `https://graphwiz.ai/mcp`
- Auth: header only, `Authorization: Bearer gw_live_YOUR_KEY`

## "Is this CVE exploitable in the stack we run?"

The question that starts most security triage. The chain closes with an
exploitability statement instead of a severity score alone.

1. `cve_lookup` with the CVE id: advisory facts, severity, references.
2. `kev_browse` for the recent KEV entries, then filter the returned page for
   the affected vendor: is it in the CISA KEV catalog at all.
3. `vex_lookup` with the CVE id or your product name as `asset`: the
   exploitability statement that says whether it applies to you.

Cut: Receipts (EUR 79/mo) or Full Brilliant. Copy-paste prompt:

```text
Is CVE-2024-3094 exploitable in xz-utils 5.6.0 on our systems? Check the
advisory, the KEV catalog, and the VEX statement, and show me the receipt
envelope for each call.
```

## "What changed in the threat feeds since Monday?"

The delta pattern. You keep a local view current without re-reading whole
feeds.

1. `feed_since` with the timestamp of your last run: only the newer items.
2. For each interesting item, `kg_search` on the product or actor name to
   attach what the knowledge graph already knows.

Cut: Receipts or Full Brilliant (Feeds facet). Prompt:

```text
Show me everything newer than 2026-01-05T00:00:00Z across the feeds, and
summarize each item with what we already know about the affected product.
```

## "Find the source behind this claim"

The research pattern, and the one the Free cut covers end to end.

1. `web_search` for the claim, to get candidate sources.
2. `web_fetch` on the strongest URLs to read the actual pages.
3. `article` with a topic slug for the reference background, free on every
   cut.

Cut: Free (EUR 0). Prompt:

```text
Find primary sources for the claim that vendor X ships product Y with
component Z version V. Fetch the pages and quote the exact lines.
```

## "What do we already know about this product or actor?"

Institutional memory, without asking a person.

1. `kg_search` on the entity name: related entities, relations, summaries.
2. Follow up with `cve_lookup` on any CVE ids that surface.

Cut: Builder (EUR 19/mo) or higher. Prompt:

```text
What does the knowledge graph connect to <product name>? Include related
vendors, known CVEs, and the receipt for the lookup.
```

## "Prove to a reviewer what the agent knew and when"

The audit pattern. The receipts are the evidence, not a narrative someone
writes afterwards.

1. Run the workflow above.
2. Collect the receipt envelope from each response: `key_id`, `facet`,
   `tool`, `took_ms`, `ts`, `upstream_receipt`.
3. Verify each `upstream_receipt` at
   `https://graphwiz.ai/receipts`.

Any cut; the Free cut demo mode returns real envelope shapes for a small
number of calls. See [receipts.md](receipts.md).

## Choosing a chain by cut

| If your key has | The chains available |
| --- | --- |
| Free | Find the source (search + `article`), receipt demo mode |
| Builder | Plus: what we know about an entity, CVE advisories |
| Receipts | Plus: CVE exploitability in your stack, feed deltas, VEX statements |
| Full Brilliant | All of the above, highest caps |

## See also

- [facets.md](facets.md): tools and arguments
- [cuts.md](cuts.md): cuts, pricing, upgrading
- [receipts.md](receipts.md): the envelope and how to verify it
- [faq.md](faq.md): common questions
- [examples/prompts.md](examples/prompts.md): more copy-paste prompts
