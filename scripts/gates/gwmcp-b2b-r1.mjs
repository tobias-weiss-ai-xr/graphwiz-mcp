#!/usr/bin/env node
/**
 * gwmcp-b2b-r1.mjs: offline acceptance gate for the gwmcp-b2b-r1 campaign
 * (graphwiz-mcp docs repo task: T-DOCS).
 *
 * Pure node, zero deps, resolves paths from process.cwd() so it runs inside
 * an af worktree. No npm/bun/vitest: this repo has no package.json by design.
 *
 * Usage: node scripts/gates/gwmcp-b2b-r1.mjs T-DOCS
 */

import fs from "fs";

const task = process.argv[2];
let checks = 0, fails = 0;
const ok = (n) => { checks++; console.log("  ok  " + n); };
const bad = (n, d = "") => { checks++; fails++; console.log("  FAIL " + n + (d ? " :: " + d : "")); };
const R = (n, c, d) => (c ? ok(n) : bad(n, d));
const rd = (p) => (fs.existsSync(p) ? fs.readFileSync(p, "utf8") : null);

const EM = "\u2014"; // em dash

console.log("gwmcp-b2b-r1 gate (gwmcp) :: " + task);

if (task === "T-DOCS") {
  const faq = rd("pages/faq.html") || "";
  const pricing = rd("pages/pricing.html") || "";
  const connect = rd("pages/connect.html") || "";
  const index = rd("pages/index.html") || "";
  const serverJson = rd("registry/server.json");

  // --- faq.html: replace the "GitHub issue is the only channel" dead end ---
  R("T-DOCS faq-no-only-channel", !/only support channel/i.test(faq),
    "faq still says GitHub issues are the only support channel");
  R("T-DOCS faq-no-not-published", !/not published yet/i.test(faq),
    "faq still says payment links are not published yet");
  R("T-DOCS faq-selfserve-link", faq.includes("graphwiz.ai/mcp"),
    "faq must point to the self-serve /mcp page");
  R("T-DOCS faq-no-emdash", !faq.includes(EM), "house style: no em-dashes");

  // --- pricing.html: replace the access dead-end note with a buy path ---
  R("T-DOCS pricing-no-not-published", !/not published yet/i.test(pricing),
    "pricing still says payment links are not published yet");
  R("T-DOCS pricing-selfserve-link", pricing.includes("graphwiz.ai/mcp"),
    "pricing must link to the self-serve page");
  R("T-DOCS pricing-cuts-intact", /Builder/.test(pricing) && /Receipts/.test(pricing) && /149/.test(pricing),
    "pricing cut table must remain intact");
  R("T-DOCS pricing-no-emdash", !pricing.includes(EM), "house style: no em-dashes");

  // --- connect.html: "Get a key" must point at self-serve issuance ---
  R("T-DOCS connect-get-key", /Get a key/i.test(connect), "connect page must keep the get-a-key step");
  R("T-DOCS connect-selfserve-link", connect.includes("graphwiz.ai/mcp"),
    "connect page get-a-key step must link to the self-serve page");
  R("T-DOCS connect-no-emdash", !connect.includes(EM), "house style: no em-dashes");

  // --- index.html: add a free-key CTA next to "See the cuts" ---
  R("T-DOCS index-free-key-cta", /free key/i.test(index),
    "index must carry a 'get a free key' CTA");
  R("T-DOCS index-selfserve-link", index.includes("graphwiz.ai/mcp"),
    "index CTA must link to the self-serve page");
  R("T-DOCS index-no-emdash", !index.includes(EM), "house style: no em-dashes");

  // --- registry/server.json: diamond positioning + version bump ---
  R("T-DOCS server-json-exists", serverJson != null, "registry/server.json missing");
  if (serverJson) {
    let parsed = null;
    try { parsed = JSON.parse(serverJson); ok("T-DOCS server-json-parses"); }
    catch (e) { bad("T-DOCS server-json-parses", e.message.slice(0, 60)); }
    if (parsed) {
      const desc = String(parsed.description || "");
      R("T-DOCS server-json-description", /receipt|facet/i.test(desc) && !/OSINT research MCP/i.test(desc),
        "description must be diamond positioning (receipts/facets), not the old OSINT copy. Got: " + desc.slice(0, 80));
      R("T-DOCS server-json-version-bumped", parsed.version !== "1.0.0" && /^\d+\.\d+\.\d+$/.test(String(parsed.version)),
        "version must be bumped from 1.0.0 (semver). Got: " + parsed.version);
      R("T-DOCS server-json-no-emdash", !desc.includes(EM), "house style: no em-dashes in description");
    }
  }
}

console.log(`\ngate result: ${checks - fails}/${checks} checks passed`);
if (fails > 0) {
  console.log(`FAILED: ${fails} check(s) did not pass`);
  process.exit(1);
}
console.log("ALL CHECKS PASSED");
process.exit(0);