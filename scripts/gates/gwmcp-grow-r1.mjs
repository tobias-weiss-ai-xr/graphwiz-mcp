#!/usr/bin/env node
/**
 * gwmcp-grow-r1.mjs: offline acceptance gate for the gwmcp-grow-r1 campaign
 * (graphwiz-mcp docs repo task: T-DOCS-R2).
 *
 * Pure node, zero deps, resolves paths from process.cwd() so it runs inside
 * an af worktree. No npm/bun/vitest: this repo has no package.json by design.
 *
 * Usage: node scripts/gates/gwmcp-grow-r1.mjs T-DOCS-R2
 */

import fs from "fs";

const task = process.argv[2];
let checks = 0, fails = 0;
const ok = (n) => { checks++; console.log("  ok  " + n); };
const bad = (n, d = "") => { checks++; fails++; console.log("  FAIL " + n + (d ? " :: " + d : "")); };
const R = (n, c, d) => (c ? ok(n) : bad(n, d));
const rd = (p) => (fs.existsSync(p) ? fs.readFileSync(p, "utf8") : null);

const EM = "\u2014"; // em dash
const FORBIDDEN = [
  "autonomous", "seamless", "game-changer", "revolutionary", "continuously",
  "cutting-edge", "supercharge", "unleash", "100%",
];

console.log("gwmcp-grow-r1 gate (gwmcp) :: " + task);

if (task === "T-DOCS-R2") {
  const faq = rd("pages/faq.html") || "";
  const pricing = rd("pages/pricing.html") || "";
  const connect = rd("pages/connect.html") || "";
  const index = rd("pages/index.html") || "";
  const serverJson = rd("registry/server.json") || "";

  const allPages = faq + pricing + connect + index;

  // --- human links: /mcp -> /connect (the /mcp URL answers 405 to browsers) ---
  for (const [name, page] of [["faq", faq], ["pricing", pricing], ["connect", connect], ["index", index]]) {
    R(`T-DOCS-R2 ${name} no human /mcp links`, !/href="https:\/\/graphwiz\.ai\/mcp[?"']/.test(page),
      `${name}.html still links humans to graphwiz.ai/mcp (browsers get a 405 there); use /connect`);
  }
  R("T-DOCS-R2 connect-page agent endpoint kept", connect.includes("https://graphwiz.ai/mcp"),
    "the AGENT endpoint https://graphwiz.ai/mcp must stay documented in the config snippet");
  R("T-DOCS-R2 pages link /connect", allPages.includes("graphwiz.ai/connect"),
    "pages must point humans at https://graphwiz.ai/connect");

  // --- keyless teaser: no key needed, 20 calls/day ---
  R("T-DOCS-R2 keyless teaser copy", /keyless|without a key|no key required|no signup/i.test(allPages) && /20/.test(allPages),
    "pages must advertise the keyless teaser (no key, 20 requests per day)");
  R("T-DOCS-R2 claude deep link", /claude mcp add/.test(allPages),
    "pages must include the copy-paste 'claude mcp add --transport http graphwiz https://mcp.graphwiz.ai' deep link");

  // --- dev cut EUR 9 ---
  R("T-DOCS-R2 dev cut in pricing", pricing.includes("9") && /dev/i.test(pricing),
    "pricing.html must list the Dev cut at EUR 9/month");
  R("T-DOCS-R2 dev cut in faq", faq.includes("9") && /dev/i.test(faq),
    "faq.html must mention the Dev cut");

  // --- supplier facet ---
  R("T-DOCS-R2 supplier facet documented", /supplier/i.test(pricing) && /supplier/i.test(faq),
    "pricing + faq must document the supplier facet (supplier-exposure tool) on the paid cuts");

  // --- registry: keywords, websiteUrl, version ---
  let sj = null;
  try { sj = JSON.parse(serverJson); } catch { sj = null; }
  R("T-DOCS-R2 registry parses", sj != null, "registry/server.json is not valid JSON");
  if (sj) {
    const flat = JSON.stringify(sj);
    R("T-DOCS-R2 version bump", /"version"\s*:\s*"1\.2\.0"/.test(serverJson),
      'version must bump to 1.2.0');
    R("T-DOCS-R2 websiteUrl /connect", (sj.websiteUrl || "").includes("graphwiz.ai/connect"),
      "websiteUrl must point at the human page graphwiz.ai/connect");
    R("T-DOCS-R2 remote stays /mcp", /graphwiz\.ai\/mcp/.test(flat),
      "remote URL must stay the MCP endpoint https://graphwiz.ai/mcp");
    const kw = JSON.stringify(sj).toLowerCase();
    for (const k of ["cve", "kev", "vex", "vulnerability", "nis2", "ivdr", "supplier", "receipts"]) {
      R("T-DOCS-R2 keyword " + k, kw.includes(`"${k}"`),
        `registry keywords must include "${k}" (registry search only matches these)`);
    }
    R("T-DOCS-R2 receipts positioning", /receipt/i.test(sj.description || ""),
      "description must keep the receipts positioning");
    R("T-DOCS-R2 no forbidden vocab", !FORBIDDEN.some((w) => (sj.description || "").toLowerCase().includes(w)),
      "description must avoid forbidden vocab");
    R("T-DOCS-R2 registry no em-dash", !serverJson.includes(EM), "house style: no em-dashes");
  }

  // --- listings runbook ---
  const listings = rd("docs/listings.md") || rd("docs/ops/listings.md") || rd("LISTINGS.md");
  R("T-DOCS-R2 listings runbook", listings != null && listings.length > 800,
    "a listings runbook (docs/listings.md) is required: PulseMCP, Glama, mcp.so, Smithery, awesome-list PR drafts");
  if (listings) {
    for (const site of ["PulseMCP", "Glama", "mcp.so", "Smithery", "awesome"]) {
      R("T-DOCS-R2 listings covers " + site, new RegExp(site, "i").test(listings),
        `listings runbook must cover ${site}`);
    }
    R("T-DOCS-R2 listings PR draft", /vulnerability|security/i.test(listings) && /graphwiz/i.test(listings),
      "listings runbook must carry the ready-to-submit description text");
    R("T-DOCS-R2 listings no em-dash", !listings.includes(EM), "house style: no em-dashes");
  }

  // --- house style across pages ---
  R("T-DOCS-R2 pages no em-dash", !allPages.includes(EM), "house style: no em-dashes in pages");
  R("T-DOCS-R2 pages no forbidden vocab", !FORBIDDEN.some((w) => allPages.toLowerCase().includes(w)),
    "pages must avoid forbidden vocab");
}

console.log(`\ngwmcp-grow-r1 gate (gwmcp) ${task}: ${checks - fails}/${checks} passed`);
process.exit(fails > 0 ? 1 : 0);
