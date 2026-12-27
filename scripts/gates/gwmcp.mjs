#!/usr/bin/env node
/**
 * gwmcp.mjs: offline acceptance gates for the gwmcp-r1 agentflow campaign
 * (public graphwiz-mcp docs repo: connect matrix, facets, cuts, trust).
 *
 * Pure node, zero deps, resolves every path from process.cwd() so it runs
 * inside an af worktree. No npm/bun/vitest: this repo has no package.json
 * by design.
 *
 * Usage: node scripts/gates/gwmcp.mjs <TASK-ID>
 *   T-G01  README connect matrix + auth compatibility matrix
 *   T-G02  per-harness setup docs (harnesses/*.md)
 *   T-G03  facets.md + cuts.md + receipts.md + pages/
 *   T-G04  docs-tested CI workflow + snippet checker + examples/
 */

import fs from "fs";
import path from "path";

const task = process.argv[2];
let checks = 0;
let fails = 0;

const ok = (n) => { checks++; console.log("  ok  " + n); };
const bad = (n, d = "") => { checks++; fails++; console.log("  FAIL " + n + (d ? " :: " + d : "")); };
const R = (n, c, d) => (c ? ok(n) : bad(n, d));

const rd = (p) => (fs.existsSync(p) ? fs.readFileSync(p, "utf8") : null);
const exists = (p) => fs.existsSync(p);

const EM = "\u2014"; // em dash
const FORBIDDEN = [
  /autonomous/i, /seamless/i, /game-?changer/i, /revolutionary/i,
  /continuously/i, /cutting-edge/i, /supercharge/i, /unleash/i, /100%/,
];

function mdGuard(name, text) {
  if (text == null) { bad(name, "missing"); return; }
  const hits = FORBIDDEN.filter((r) => r.test(text)).map((r) => r.source);
  if (text.includes(EM)) hits.push("em-dash");
  R(name + " vocab-clean", hits.length === 0, hits.join(","));
}

function jsonFences(name, text) {
  if (text == null) { bad(name, "missing"); return; }
  const re = /```json\n([\s\S]*?)```/g;
  let m, n = 0, errs = 0;
  while ((m = re.exec(text))) {
    n++;
    try { JSON.parse(m[1]); } catch (e) { errs++; bad(name + " jsonFence#" + n, e.message.slice(0, 60)); }
  }
  if (errs === 0) ok(name + " jsonFences valid (" + n + ")");
}

function noConflictMarkers(name, files) {
  const dirty = files.filter((f) => {
    const t = rd(f);
    return t != null && /^<{7} |^>{7} |^={7}$/m.test(t);
  });
  R(name + " no-conflict-markers", dirty.length === 0, dirty.join(","));
}

const HARNESS_FILES = [
  "harnesses/claude-desktop.md", "harnesses/claude-code.md", "harnesses/cursor.md",
  "harnesses/windsurf.md", "harnesses/cline.md", "harnesses/vscode-copilot.md",
  "harnesses/zed.md", "harnesses/goose.md", "harnesses/gemini-cli.md",
  "harnesses/codex.md", "harnesses/pi.md", "harnesses/opencode.md",
  "harnesses/generic-streamable-http.md",
];

const TOOL_NAMES = ["web_search", "web_fetch", "kg_search", "cve_lookup", "article", "vex_lookup", "kev_browse", "feed_since"];
const PRICES = ["EUR 19", "EUR 79", "EUR 149", "EUR 9", "EUR 15", "EUR 59"];

if (task === "T-G05") {
  // every documented harness has a copy-paste config in examples/
  const EXPECTED = [
    "claude-desktop.json", "claude-code.json", "cursor.json", "windsurf.json",
    "cline.json", "vscode-copilot.json", "zed.json", "goose.toml",
    "gemini-cli.json", "codex.toml", "pi-config.json", "opencode.json",
    "generic.json", "mcp.toml",
  ];
  for (const f of EXPECTED) {
    const p = path.join("examples", f);
    const t = rd(p);
    R("T-G05 examples/" + f, t != null && (t.includes("graphwiz.ai/mcp") || t.includes("mcp.graphwiz.ai")) && /Bearer/.test(t), t == null ? "missing" : "no endpoint or Bearer");
    if (t != null && f.endsWith(".json")) {
      try { JSON.parse(t); ok("T-G05 " + f + " parses"); } catch (e) { bad("T-G05 " + f + " parses", e.message.slice(0, 60)); }
    }
  }
}

if (task === "T-G07") {
  const idx = rd("pages/index.html") || "";
  R("T-G07 index-hero", idx.includes("assets/hero.svg"));
  noConflictMarkers("T-G07", ["pages/index.html"]);
}

if (task === "T-G08") {
  for (const p of ["pages/connect.html", "pages/faq.html", "pages/pricing.html", "pages/trust.html", "pages/use-cases.html"]) {
    const t = rd(p) || "";
    R("T-G08 " + p + "-languages-link", t.includes("languages.md"), "len=" + t.length);
  }
}

if (task === "T-G09") {
  const readme = rd("README.md") || "";
  const hasBash = /```bash\n[\s\S]*?```/.test(readme);
  R("T-G09 readme-smoke-bash", hasBash && readme.includes("curl") && readme.includes("401"));
  R("T-G09 readme-smoke-heading", /verify your setup/i.test(readme));
  noConflictMarkers("T-G09", ["README.md"]);
}

if (task === "T-G06") {
  const readme = rd("README.md") || "";
  const smoke = /```bash\n[\s\S]*?curl[\s\S]*?401[\s\S]*?```/.test(readme) || (/```bash\n[\s\S]*?```/.test(readme) && readme.includes("401"));
  R("T-G06 readme-smoke-test", smoke && /verify/i.test(readme));
  const idx = rd("pages/index.html") || "";
  R("T-G06 index-hero", idx.includes("assets/hero.svg"));
  for (const p of ["pages/connect.html", "pages/faq.html", "pages/pricing.html", "pages/trust.html", "pages/use-cases.html"]) {
    const t = rd(p) || "";
    R("T-G06 " + p + "-languages-link", t.includes("languages.md"), "len=" + t.length);
  }
  noConflictMarkers("T-G06", ["README.md", "pages/index.html"]);
}

console.log("gwmcp gate :: " + task);

if (task === "T-G00") {
  // self-test: every gate id must RUN and print its summary line, even when it
  // fails checks. A SyntaxError or crash (no summary line) is a hard failure.
  const { execSync } = await import("node:child_process");
  const ids = ["T-G01", "T-G02", "T-G03", "T-G04", "T-G05", "T-G06", "T-G07", "T-G08", "T-G09"];
  for (const id of ids) {
    let out = "";
    try { out = execSync("node scripts/gates/gwmcp.mjs " + id, { stdio: "pipe" }).toString(); }
    catch (e) { out = ((e.stdout || "") + (e.stderr || "")).toString(); }
    R("T-G00 " + id + " runs-and-summarizes", out.includes("gwmcp gate :: " + id + " ::"), out.slice(-120));
  }
}

if (task === "T-G01") {
  const readme = rd("README.md");
  R("T-G01 readme-exists", readme != null && readme.length > 2500, "len=" + (readme || "").length);
  if (readme) {
    mdGuard("T-G01 readme", readme);
    jsonFences("T-G01 readme", readme);
    const linked = HARNESS_FILES.filter((f) => readme.includes(f.replace("harnesses/", "").replace(".md", "").replace("generic-streamable-http", "generic")));
    R("T-G01 matrix-links >= 12 harness sections", linked.length >= 12, "found=" + linked.length);
    R("T-G01 endpoint-canonical", readme.includes("graphwiz.ai/mcp"));
    R("T-G01 auth-header", /Authorization:\s*Bearer/i.test(readme));
    R("T-G01 auth-matrix-table", /mcp-remote/.test(readme) && /auth/i.test(readme) && /\|/.test(readme));
    R("T-G01 facet-names", ["Search", "Knowledge", "Feeds", "Receipts"].every((f) => readme.includes(f)));
  }
  noConflictMarkers("T-G01", ["README.md"]);
}

if (task === "T-G02") {
  let good = 0;
  for (const f of HARNESS_FILES) {
    const t = rd(f);
    if (t == null) { bad(f, "missing"); continue; }
    const hasConfig = /```(json|toml|bash|sh)\n/.test(t);
    const hasEndpoint = t.includes("graphwiz.ai/mcp") || t.includes("mcp.graphwiz.ai");
    const longEnough = t.length > 400;
    if (hasConfig && hasEndpoint && longEnough) good++; else bad(f, "config=" + hasConfig + " endpoint=" + hasEndpoint + " len=" + t.length);
  }
  R("T-G02 all-13-harness-docs", good === HARNESS_FILES.length, good + "/" + HARNESS_FILES.length);
  mdGuard("T-G02 generic-shim-doc", rd("harnesses/generic-streamable-http.md"));
  R("T-G02 shim-documented", (rd("harnesses/generic-streamable-http.md") || "").includes("mcp-remote"));
}

if (task === "T-G03") {
  const facets = rd("facets.md");
  R("T-G03 facets-exists", facets != null && facets.length > 2000, "len=" + (facets || "").length);
  if (facets) {
    mdGuard("T-G03 facets", facets);
    R("T-G03 facets-tools", TOOL_NAMES.every((t) => facets.includes(t)), TOOL_NAMES.filter((t) => !facets.includes(t)).join(","));
    R("T-G03 facets-free-article", /article[^.]*free|free[^.]*article/i.test(facets));
  }
  const cuts = rd("cuts.md");
  R("T-G03 cuts-exists", cuts != null && cuts.length > 1500, "len=" + (cuts || "").length);
  if (cuts) {
    mdGuard("T-G03 cuts", cuts);
    R("T-G03 cuts-tiers", ["Free", "Builder", "Receipts", "Full Brilliant"].every((c) => cuts.includes(c)));
    R("T-G03 cuts-prices", PRICES.every((p) => cuts.includes(p)), PRICES.filter((p) => !cuts.includes(p)).join(","));
  }
  const receipts = rd("receipts.md");
  R("T-G03 receipts-exists", receipts != null && receipts.length > 1500, "len=" + (receipts || "").length);
  if (receipts) mdGuard("T-G03 receipts", receipts);
  for (const p of ["pages/index.html", "pages/connect.html", "pages/pricing.html", "pages/trust.html"]) {
    const t = rd(p);
    R("T-G03 " + p, t != null && t.includes("<title>"), "len=" + (t || "").length);
  }
  const idx = rd("pages/index.html") || "";
  R("T-G03 index-slogan", idx.includes("receipt"));
}

if (task === "T-G04") {
  const wf = rd(".github/workflows/docs-tested.yml");
  R("T-G04 docs-tested-workflow", wf != null && wf.includes("curl") && wf.includes("401"), "len=" + (wf || "").length);
  const pages = rd(".github/workflows/deploy-docs.yml");
  R("T-G04 docs-deploy-workflow", pages != null && /rsync|deploy/i.test(pages) && pages.includes("pages/"), "len=" + (pages || "").length);
  const checker = rd("scripts/check-snippets.mjs");
  R("T-G04 snippet-checker-exists", checker != null && checker.length > 500, "len=" + (checker || "").length);
  const examples = fs.existsSync("examples") ? fs.readdirSync("examples").filter((f) => f.endsWith(".json") || f.endsWith(".toml")) : [];
  R("T-G04 examples >= 5", examples.length >= 5, "found=" + examples.length);
  let allValid = true;
  for (const f of examples) {
    const t = rd(path.join("examples", f)) || "";
    if (f.endsWith(".json")) { try { JSON.parse(t); } catch (e) { allValid = false; bad("T-G04 " + f, e.message.slice(0, 60)); } }
  }
  if (allValid) ok("T-G04 examples valid");
  // the checker itself must run clean (offline, pure node)
  const { execSync } = await import("node:child_process");
  try { execSync("node scripts/check-snippets.mjs", { stdio: "pipe" }); ok("T-G04 checker-runs-clean"); }
  catch (e) { bad("T-G04 checker-runs-clean", String(e.message).slice(0, 120)); }
}

console.log("gwmcp gate :: " + task + " :: " + (fails === 0 ? "PASS" : "FAIL") + " (" + checks + " checks, " + fails + " failures)");
process.exit(fails === 0 ? 0 : 1);
