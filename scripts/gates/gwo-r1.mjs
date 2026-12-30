#!/usr/bin/env node
/**
 * gwo-r1.mjs — offline acceptance gates for the gw-offerings-review-r1 campaign
 * (graphwiz-mcp repo: docs consistency audit, funnel link audit, registry
 * listing fix, cuts docs fix, facets supplier/watch fix, docs CTA fix).
 *
 * Pure node, zero deps, resolves the repo root from the worktree cwd so it
 * runs from any af worktree. Usage:
 *   node scripts/gates/gwo-r1.mjs <TASK_ID>
 */
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const task = process.argv[2];
if (!task) {
  console.error("usage: gwo-r1.mjs <TASK_ID>");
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

/** Content between a heading (##..) and the next heading of level <= it. */
function sectionOf(text, headingRe) {
  const lines = text.split("\n");
  let start = -1;
  let level = 0;
  for (let i = 0; i < lines.length; i++) {
    const m = /^(#{1,6})\s+(.*)$/.exec(lines[i]);
    if (m && headingRe.test(m[2])) {
      start = i;
      level = m[1].length;
      break;
    }
  }
  if (start < 0) return null;
  const out = [lines[start]];
  for (let i = start + 1; i < lines.length; i++) {
    const m = /^(#{1,6})\s+/.exec(lines[i]);
    if (m && m[1].length <= level) break;
    out.push(lines[i]);
  }
  return out.join("\n");
}

const count = (re, s) => (s ? (s.match(re) || []).length : 0);
const FILE_LINE = /[\w./-]+\.(?:md|json|html|mjs|mdx|ts|tsx):\d+/g;

const PAGES = [
  "pages/index.html",
  "pages/connect.html",
  "pages/faq.html",
  "pages/pricing.html",
  "pages/trust.html",
  "pages/use-cases.html",
];

switch (task) {
  case "AUD-DOCS-CONSISTENCY": {
    const f = "docs/audit/gw-offerings-r1-docs-consistency.md";
    ok(exists(f), `${f} does not exist`);
    if (exists(f)) {
      const t = read(f);
      ok(t.length >= 1200, `${f} too short (${t.length} bytes) — expected a real audit`);
      const mism = sectionOf(t, /^Mismatches/);
      ok(mism !== null, "missing section '## Mismatches'");
      ok(sectionOf(t, /^Dead or wrong URLs/) !== null, "missing section '## Dead or wrong URLs'");
      ok(sectionOf(t, /^Summary/) !== null, "missing section '## Summary'");
      ok(
        count(/\bP[012]\b/g, mism) >= 10,
        `Mismatches section needs >=10 rows with P0/P1/P2 severity tags (found ${count(/\bP[012]\b/g, mism)})`,
      );
      ok(
        count(FILE_LINE, t) >= 8,
        `needs >=8 file:line references (found ${count(FILE_LINE, t)})`,
      );
      for (const needle of ["cuts.md", "README.md", "facets.md", "registry/server.json", "pages/"]) {
        ok(t.includes(needle), `must reference ${needle}`);
      }
    }
    break;
  }

  case "AUD-FUNNEL-LINKS": {
    const f = "docs/audit/gw-offerings-r1-funnel-links.md";
    ok(exists(f), `${f} does not exist`);
    if (exists(f)) {
      const t = read(f);
      ok(t.length >= 1200, `${f} too short (${t.length} bytes)`);
      const inv = sectionOf(t, /^Inventory/);
      ok(inv !== null, "missing section '## Inventory'");
      ok(sectionOf(t, /^Dead links/) !== null, "missing section '## Dead links'");
      ok(sectionOf(t, /^Registry listing/) !== null, "missing section '## Registry listing'");
      ok(sectionOf(t, /^Summary/) !== null, "missing section '## Summary'");
      ok(
        count(/\|[^\n]*graphwiz\.ai/g, inv) >= 4,
        `Inventory needs >=4 graphwiz.ai URL table rows (found ${count(/\|[^\n]*graphwiz\.ai/g, inv)})`,
      );
      const dead = sectionOf(t, /^Dead links/);
      ok(
        dead && dead.includes("https://docs.graphwiz.ai/connect.html"),
        "Dead links section must map /connect -> https://docs.graphwiz.ai/connect.html",
      );
      ok(
        dead && dead.includes("https://docs.graphwiz.ai/receipts.html"),
        "Dead links section must map /receipts -> https://docs.graphwiz.ai/receipts.html",
      );
      ok(t.includes("registry/server.json"), "must reference registry/server.json");
      ok(t.includes("pages/"), "must reference pages/");
    }
    break;
  }

  case "FIX-REGISTRY-LISTING": {
    const f = "registry/server.json";
    ok(exists(f), `${f} does not exist`);
    if (exists(f)) {
      const raw = read(f);
      let j = null;
      try {
        j = JSON.parse(raw);
      } catch (e) {
        ok(false, `registry/server.json is not valid JSON: ${e.message}`);
      }
      if (j) {
        ok(
          j.websiteUrl === "https://docs.graphwiz.ai/connect.html",
          `websiteUrl must be https://docs.graphwiz.ai/connect.html (is ${j.websiteUrl})`,
        );
        ok(j.version === "1.2.1", `version must be 1.2.1 (is ${j.version})`);
        const kws = j?._meta?.["io.modelcontextprotocol.registry/publisher-provided"]?.keywords;
        ok(Array.isArray(kws), "keywords array missing");
        if (Array.isArray(kws)) {
          ok(kws.length >= 25, `keywords must keep the existing set (found ${kws.length})`);
          for (const k of ["watchlist", "monitoring", "alerts", "evidence-bundle", "mcp-server"]) {
            ok(kws.includes(k), `keywords must include '${k}'`);
          }
          ok(new Set(kws).size === kws.length, "keywords must not contain duplicates");
        }
        const desc = j.description ?? "";
        ok(
          desc.length > 0 && desc.length <= 100,
          `description must be 1..100 chars (is ${desc.length})`,
        );
        ok(
          j?.remotes?.[0]?.url === "https://graphwiz.ai/mcp",
          "remotes[0].url must stay https://graphwiz.ai/mcp",
        );
      }
      ok(
        !/https:\/\/graphwiz\.ai\/connect/.test(raw),
        "no https://graphwiz.ai/connect URL may remain (docs.graphwiz.ai/connect.html is fine)",
      );
    }
    break;
  }

  case "FIX-CUTS-DOCS": {
    ok(exists("cuts.md"), "cuts.md does not exist");
    ok(exists("README.md"), "README.md does not exist");
    if (exists("cuts.md")) {
      const c = read("cuts.md");
      ok(/\|\s*Dev\s*\|/.test(c), "cuts.md cut table needs a Dev row");
      ok(/#{2,4}\s*Dev\b/.test(c), "cuts.md needs a '### Dev' detail subsection");
      ok(c.includes("EUR 9"), "cuts.md must mention EUR 9 for the Dev cut");
      ok(c.includes("supplier-exposure"), "cuts.md must name the supplier-exposure facet tool");
      ok(/\b[Ss]upplier\b/.test(c), "cuts.md must mention the Supplier facet");
      ok(c.includes("EUR 19"), "cuts.md must keep Builder EUR 19");
      ok(c.includes("EUR 79"), "cuts.md must keep Receipts EUR 79");
      ok(c.includes("EUR 149") && c.includes("Full Brilliant"), "cuts.md must keep Full Brilliant EUR 149");
    }
    if (exists("README.md")) {
      const r = read("README.md");
      ok(r.includes("EUR 9"), "README.md must mention EUR 9 (Dev cut entry price)");
      ok(!r.includes("Cuts start at EUR 19"), "README.md must not say 'Cuts start at EUR 19' anymore");
      ok(/Cuts start at EUR 9/.test(r), "README.md should say cuts start at EUR 9");
    }
    break;
  }

  case "FIX-FACETS-WATCH": {
    ok(exists("facets.md"), "facets.md does not exist");
    if (exists("facets.md")) {
      const t = read("facets.md");
      for (const h of ["Search", "Knowledge", "Intel Feeds", "Receipts", "Receipt envelope"]) {
        ok(sectionOf(t, new RegExp(`^${h}$`)) !== null, `existing section '## ${h}' must stay`);
      }
      const supplier = sectionOf(t, /^Supplier/);
      ok(supplier !== null, "missing '## Supplier' section");
      if (supplier) {
        ok(supplier.includes("supplier-exposure"), "Supplier section must document supplier-exposure");
        ok(/\bReceipts\b/.test(supplier) && /\bFull\b/.test(supplier), "Supplier access line must name Receipts and Full cuts");
      }
      const which = sectionOf(t, /^Which facet answers which question/);
      ok(which !== null && which.includes("Supplier"), "'Which facet answers which question' table needs a Supplier row");
      ok(which !== null && /Watch/.test(which), "'Which facet answers which question' table needs a Watch (planned) row");
      ok(/planned/i.test(t) && t.includes("Evidence bundles"), "missing planned 'Watch and Evidence bundles' section");
      for (const tool of [
        "watch_add",
        "watch_list",
        "watch_delete",
        "alerts_since",
        "bundle_create",
        "bundle_get",
        "bundle_verify",
      ]) {
        ok(t.includes(tool), `planned section must name ${tool}`);
      }
    }
    break;
  }

  case "FIX-DOCS-CTAS": {
    const pages = [...PAGES, "pages/receipts.html"];
    for (const p of pages) ok(exists(p), `${p} does not exist`);
    const allText = {};
    for (const p of pages) if (exists(p)) allText[p] = read(p);
    for (const [p, t] of Object.entries(allText)) {
      ok(
        !/href="[^"]*https:\/\/graphwiz\.ai\/(?:connect|receipts)/.test(t),
        `${p}: href must not point at https://graphwiz.ai/connect|receipts (dead 502)`,
      );
      ok(
        !/href="\/(?:connect|receipts)\/?"/.test(t),
        `${p}: relative href to /connect or /receipts must carry .html (static server has no clean URLs yet)`,
      );
    }
    const rec = allText["pages/receipts.html"];
    if (rec) {
      for (const field of ["key_id", "facet", "tool", "took_ms", "ts", "upstream_receipt"]) {
        ok(rec.includes(field), `pages/receipts.html must show receipt field '${field}'`);
      }
    }
    // every docs.graphwiz.ai/<x>.html link target must exist under pages/
    const targets = new Set();
    for (const t of Object.values(allText)) {
      for (const m of t.matchAll(/https:\/\/docs\.graphwiz\.ai\/([\w.-]+\.html)/g)) targets.add(m[1]);
    }
    for (const tgt of targets) {
      ok(exists(path.join("pages", tgt)), `linked docs page pages/${tgt} does not exist`);
    }
    for (const p of PAGES) {
      ok(
        /href="(?:https:\/\/docs\.graphwiz\.ai)?\/receipts\.html"/.test(allText[p] ?? ""),
        `${p} needs a nav link to /receipts.html`,
      );
    }
    break;
  }

  default:
    console.error(`gwo-r1.mjs: unknown task '${task}'`);
    process.exit(2);
}

if (fails.length > 0) {
  console.error(`GATE FAIL [gwo-r1/${task}]`);
  for (const f of fails) console.error(`  - ${f}`);
  process.exit(1);
}
console.error(`GATE OK [gwo-r1/${task}]`);
