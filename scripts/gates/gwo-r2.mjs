#!/usr/bin/env node
/**
 * gwo-r2.mjs — offline acceptance gates for af campaign gw-offerings-improve-r1
 * (graphwiz-mcp repo: pivot-drift docs fix, funnel copy fix).
 *
 * Baked gateway truth (contextual-intelligence/services/gw-gateway, canonical):
 *   cuts: free=[search] keyless=[search] dev=[search,knowledge,feeds]
 *         builder=[search,knowledge] receipts=[search,knowledge,feeds,receipts,supplier]
 *         full=[search,knowledge,feeds,receipts,supplier]
 *   prices: Free 0 / Dev 9 / Builder 19 / Receipts 79 / Full 149 (EUR/mo)
 *   keyless: 20/day hashed-IP, 5/min burst 3; NEVER_FREE = kg_search, supplier-exposure
 *   watch/bundles: NOT entitled on any cut (planned; gateway wiring deferred)
 *
 * Usage: node scripts/gates/gwo-r2.mjs <TASK_ID>
 */
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const task = process.argv[2];
if (!task) {
  console.error("usage: gwo-r2.mjs <TASK_ID>");
  process.exit(2);
}

let root = process.cwd();
try {
  root = execSync("git rev-parse --show-toplevel", { encoding: "utf8" }).trim();
} catch {
  /* fall back to cwd */
}

const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const exists = (p) => fs.existsSync(path.join(root, p));
const fails = [];
const ok = (cond, msg) => {
  if (!cond) fails.push(msg);
};

switch (task) {
  case "M5-PIVOT-DRIFT": {
    const f = "docs/audit/gw-offerings-r1-cut-mapping.md";
    ok(exists(f), `${f} (cut-mapping audit) missing`);
    if (exists(f)) {
      const t = read(f);
      ok(t.length >= 800, `${f} too short (${t.length} bytes)`);
      for (const n of ["kev_browse", "cve_lookup", "EUR 9", "EUR 19", "EUR 79", "EUR 149"]) {
        ok(t.includes(n), `cut-mapping audit must mention '${n}'`);
      }
      ok(/watch|bundle/i.test(t), "audit must note the watch/bundles planned status");
    }
    ok(exists("cuts.md"), "cuts.md missing");
    if (exists("cuts.md")) {
      const c = read("cuts.md");
      // dev row: search + knowledge + feeds, named tools
      const devRow = c.split("\n").filter((l) => /^\|\s*Dev\s*\|/.test(l)).join("\n");
      ok(devRow.length > 0, "cuts.md needs a Dev table row");
      ok(/Knowledge/i.test(devRow) && /Feeds|Intel/i.test(devRow), `Dev row must list Knowledge + Intel Feeds (is: ${devRow.trim()})`);
      ok(/kev_browse|cve_lookup|CVE|KEV/i.test(devRow), "Dev row must name the dev-cut tools (kev_browse/cve_lookup)");
      // free stays search-only
      const freeRow = c.split("\n").filter((l) => /^\|\s*Free\s*\|/.test(l)).join("\n");
      ok(freeRow.length > 0, "cuts.md needs a Free table row");
      ok(!/Knowledge|Feeds|Receipts|Supplier/i.test(freeRow), `Free row must stay Search-only (is: ${freeRow.trim()})`);
      // supplier stays Receipts/Full
      const supRow = c.split("\n").filter((l) => /[Ss]upplier/.test(l) && /^\|/.test(l) && !/^\|\s*Cut/.test(l));
      ok(supRow.length >= 1, "cuts.md keeps a supplier mention in the table");
      // prices intact
      for (const p of ["EUR 0", "EUR 9", "EUR 19", "EUR 79", "EUR 149"]) {
        ok(c.includes(p), `cuts.md must keep price ${p}`);
      }
      // no watch/bundle entitlement claims
      const planned = /planned/i.test(c);
      for (const tool of ["watch_add", "bundle_create"]) {
        if (c.includes(tool) && !planned) {
          ok(false, `cuts.md mentions '${tool}' — must be marked planned (no entitlement yet)`);
        }
      }
    }
    ok(exists("README.md"), "README.md missing");
    if (exists("README.md")) {
      const r = read("README.md");
      ok(/Cuts start at EUR 9/.test(r), "README must keep 'Cuts start at EUR 9' (dev entry)");
      ok(r.includes("kev_browse") || r.includes("cve_lookup") || r.includes("CVE"), "README should mention the expanded dev cut (kev/cve lookups)");
    }
    break;
  }

  case "M6-FUNNEL-COPY": {
    const pages = ["pages/index.html", "pages/connect.html", "pages/pricing.html", "pages/receipts.html", "pages/faq.html", "pages/use-cases.html", "pages/trust.html"];
    for (const p of pages) ok(exists(p), `${p} missing`);
    const all = {};
    for (const p of pages) if (exists(p)) all[p] = read(p);
    // r1 regressions: no dead apex links, receipts nav intact
    for (const [p, t] of Object.entries(all)) {
      ok(!/href="[^"]*https:\/\/graphwiz\.ai\/(?:connect|receipts)/.test(t), `${p}: dead apex link regression`);
      ok(/href="(?:https:\/\/docs\.graphwiz\.ai)?\/receipts\.html"/.test(t), `${p}: /receipts.html nav link regression`);
    }
    // pricing: dev cut content matches gateway truth
    const pr = all["pages/pricing.html"] ?? "";
    for (const p of ["EUR 9", "EUR 19", "EUR 79", "EUR 149"]) {
      ok(pr.includes(p), `pricing.html must show ${p}`);
    }
    ok(/kev_browse|cve_lookup|KEV|CVE/i.test(pr), "pricing.html must describe the dev cut's kev/cve lookups");
    // keyless teaser documented as 20/day
    const idx = (all["pages/index.html"] ?? "") + " " + (all["pages/connect.html"] ?? "");
    ok(/20\s*(?:\/|per\s*)\s*day|20 calls|twenty/i.test(idx), "index/connect must document the keyless 20/day teaser");
    // watch/bundles: only as planned, never purchasable now (same-line check —
    // a sentence like "watch_add is planned, not included yet" must pass)
    for (const [p, t] of Object.entries(all)) {
      const lines = t.split("\n").filter((l) => /watch_add|watch_list|bundle_create|bundle_get|bundle_verify/.test(l));
      for (const l of lines) {
        ok(/planned|coming soon|roadmap|not yet|not included/i.test(l),
          `${p} mentions watch/bundle tools — the line must mark them planned/not-yet (got: ${l.trim().slice(0, 70)})`);
        ok(!/available now|buy now/i.test(l), `${p} must not market watch/bundles as purchasable now`);
      }
    }
    // facets.md supplier section intact (r1)
    if (exists("facets.md")) {
      const fm = read("facets.md");
      ok(fm.includes("supplier-exposure"), "facets.md supplier section regression");
      ok(/planned/i.test(fm), "facets.md keeps watch/bundles as planned");
    }
    break;
  }

  default:
    console.error(`gwo-r2.mjs: unknown task '${task}'`);
    process.exit(2);
}

if (fails.length > 0) {
  console.error(`GATE FAIL [gwo-r2/${task}]`);
  for (const f of fails) console.error(`  - ${f}`);
  process.exit(1);
}
console.error(`GATE OK [gwo-r2/${task}]`);
