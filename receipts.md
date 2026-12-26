# Receipts

> Every verdict has a receipt.

A tool answer is only useful if you can show where it came from. GraphWiz
treats that as part of the product rather than an add-on: every tool call,
on every facet, returns a receipt envelope next to its result. There is no
"receipts on" mode to remember and no second endpoint to call.

- Live provider receipts: `https://graphwiz.ai/receipts`
- Endpoint: `https://graphwiz.ai/mcp`
- Auth: header only, `Authorization: Bearer gw_live_YOUR_KEY`

## The philosophy

Three rules keep the receipts honest.

1. **The receipt ships with the answer.** A result and its envelope arrive
   in the same response. If the answer is in your context, the receipt is
   too, so it cannot be lost between steps.
2. **The envelope names the upstream source.** `upstream_receipt` points at
   the provider-side fetch that produced the data, so a reader can follow
   the chain past our edge and check the claim at the source.
3. **The format never varies.** One shape for search hits, graph lookups,
   advisory records, feed deltas, and exploitability statements. A pipeline
   parses one schema, not one per tool.

## What the envelope contains

```json
{
  "key_id": "gw_live_YOUR_KEY",
  "facet": "knowledge",
  "tool": "cve_lookup",
  "took_ms": 268,
  "ts": "2026-01-04T09:12:31Z",
  "upstream_receipt": "rcpt_01HZX9K2Q7"
}
```

| Field | Type | Meaning |
| --- | --- | --- |
| `key_id` | string | Which key made the call. A short, non-secret identifier, never the full key. |
| `facet` | string | The facet that served the call, for example `search` or `knowledge`. |
| `tool` | string | The tool that produced the result. |
| `took_ms` | integer | Wall-clock duration in milliseconds. |
| `ts` | string | UTC timestamp, ISO 8601. |
| `upstream_receipt` | string | Provider-side reference for the underlying data fetch. |

The envelope carries no prompt text and no API key, so it can be stored,
attached to a report, or handed to a reviewer without redaction.

## Live provider receipts

`https://graphwiz.ai/receipts` publishes the provider side of the chain.
Given an `upstream_receipt` from your own response, you can find the
corresponding entry there and confirm that the data really was fetched at
the time your call reports. That is what makes the receipt checkable by
someone who does not trust your logs or ours.

The trust surface exists for two readers: the reviewer who wants to
reproduce a single claim, and the pipeline that wants to verify a batch
before it reaches a gate.

## Why receipts matter for audit evidence

An audit asks a narrow question: for this decision, what did you know, when
did you know it, and can you show it. A prose citation answers the first
part and leaves the second and third to memory.

Receipts answer all three:

- **Attribution.** `key_id` ties the call to an identity, `facet` and `tool`
  tie it to the capability that was paid for and used.
- **Timing.** `ts` plus `took_ms` place the call on a timeline and show how
  long the fetch took, which is enough to reconstruct a sequence of
  decisions.
- **Provenance.** `upstream_receipt` reaches back to the provider entry and
  makes the data source reproducible.

Practical consequences:

| Situation | What the receipt gives you |
| --- | --- |
| A vulnerability verdict is challenged | The advisory lookup, its timestamp, and the provider receipt behind it. |
| A feed delta looks incomplete | The `since` boundary in `ts` and the provider entry for each item. |
| A cost review asks what a key did | Calls attributed to `key_id`, faceted by `facet` and `tool`. |
| A rebuild needs the same inputs | A timestamped list of the exact fetches to repeat. |

Without these fields, an agent answer is an assertion. With them, it is
evidence with a trail.

## Receipts and agent traces

Agent traces usually record what the model said. A receipt records what the
data layer did. Keeping both, side by side, is what lets a reviewer separate
model reasoning from retrieved fact. When the two disagree, the receipt is
the tiebreaker, because it was produced at fetch time and not at
generation time.

## Limits, stated plainly

- A receipt proves the call happened and names the upstream fetch. It does
  not, by itself, prove the upstream data was correct.
- Receipts are not a substitute for your own review of a verdict. They make
  a review cheap, they do not remove it.
- `upstream_receipt` identifiers are references, not signed documents.

## See also

- [facets.md](facets.md): the tool list per facet
- [cuts.md](cuts.md): which facets include which tools, and the Receipts
  demo mode on the Free cut
