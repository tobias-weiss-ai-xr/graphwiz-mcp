# Example prompts

Copy-paste prompts for the agent in your harness, once GraphWiz is
connected. Each one asks for the receipt envelope explicitly, so the answer
comes back checkable. Cut requirements are noted per prompt; see
[cuts.md](../cuts.md).

## Triage a vulnerability (Receipts cut or Full Brilliant)

```text
Is CVE-2024-3094 exploitable in xz-utils 5.6.0 on our systems? Check the
advisory record, the KEV catalog, and the VEX statement for that product
and version. Report each finding with the receipt envelope of the call
that produced it.
```

## Watch the feeds (Receipts cut or Full Brilliant)

```text
List all feed items newer than 2026-01-05T00:00:00Z. For each item,
look up the affected product in the knowledge graph and summarize what we
already know. Show the since-boundary and the receipt of every call.
```

## Find primary sources (Free cut)

```text
Find primary sources for the claim that vendor X ships product Y with
component Z version V. Fetch the strongest result pages, quote the exact
lines that support or contradict the claim, and attach the receipt of each
fetch.
```

## Background reading (Free cut, article is free on every cut)

```text
Get the reference article on OpenSSF Scorecard and summarize the three
checks it runs that matter most for our dependency review.
```

## Institutional knowledge (Builder cut or higher)

```text
What does the knowledge graph connect to <product name>? Include related
vendors, products, and any CVE ids, and give me the receipt for the
lookup.
```

## Audit trail for a past decision (any cut)

```text
Reconstruct what we knew about <topic> as of <date>: run the searches and
lookups you would have run then, and list the receipt envelope of each
call so a reviewer can verify every input at graphwiz.ai/receipts.
```

## See also

- [use-cases.md](../use-cases.md): the same workflows explained step by step
- [facets.md](../facets.md): tool arguments
- [receipts.md](../receipts.md): the envelope format
