// Dependency-free checks for the Arcade Codex UI: page wiring plus a render smoke
// test of every view's HTML builders against the real data files.
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const CACHE = "20261211";
const DATA = ["memory-data.js", "patch-data.js", "stage-data.js", "project-data.js", "ghidra-data.js", "readiness-data.js"];
const UI = ["codex-core.js", "codex-overview.js", "codex-fighters.js", "codex-stages.js", "codex-research.js", "codex-memory.js"];
const VIEWS = ["overview", "fighters", "stages", "mkt", "ghidra", "readiness", "rom", "rdram"];

const html = fs.readFileSync("index.html", "utf8");
for (const file of [...DATA, ...UI]) {
  assert.ok(html.includes('src="' + file + "?v=" + CACHE + '"'), "index.html does not load " + file + "?v=" + CACHE);
}
assert.ok(html.includes('href="codex.css?v=' + CACHE + '"'), "index.html does not load codex.css?v=" + CACHE);
for (const view of VIEWS) {
  assert.ok(html.includes('data-view="' + view + '"'), "nav tab missing: " + view);
  assert.ok(html.includes('id="view-' + view + '"'), "view section missing: " + view);
}
for (const id of ["search", "search-results", "drawer", "scrim", "snapshot"]) {
  assert.ok(html.includes('id="' + id + '"'), "shell element missing: #" + id);
}
assert.ok(/Codex\.start\(\)/.test(html), "index.html never starts the Codex router");
for (const stale of ["atlas.css", "atlas-ui.js", "research-ui.js", "readiness-ui.js", "mkt-compat-ui.js"]) {
  assert.ok(!html.includes(stale), "index.html still references retired asset " + stale);
}

// Load data + UI modules in a sandbox. Modules only touch the DOM inside mount/start.
const ctx = vm.createContext({ window: {}, console, location: { hash: "" }, history: { replaceState() {} } });
for (const file of [...DATA, ...UI]) {
  vm.runInContext(fs.readFileSync(file, "utf8"), ctx, { filename: file });
}
const C = ctx.window.Codex;
assert.ok(C, "codex-core.js did not define window.Codex");
assert.deepEqual(Object.keys(C.views).sort(), [...VIEWS].sort(), "registered views drifted");
for (const name of VIEWS) {
  const v = C.views[name];
  assert.equal(typeof v.mount, "function", name + ".mount missing");
  assert.ok(v.title, name + ".title missing");
  assert.ok(v.html, name + ".html builders not exported");
}

// Router: legacy hashes from the old Atlas keep working.
assert.deepEqual({ ...C.parseHash("#features") }, { name: "overview", param: "" });
assert.deepEqual({ ...C.parseHash("#compat") }, { name: "mkt", param: "" });
assert.deepEqual({ ...C.parseHash("#research/0x800B0F68") }, { name: "ghidra", param: "0x800B0F68" });
assert.deepEqual({ ...C.parseHash("#rom/patch:prod-mana-recharge") }, { name: "rom", param: "patch:prod-mana-recharge" });
assert.equal(C.parseHash("#nope").name, "overview");

const P = C.data.project, G = C.data.ghidra, R = C.data.readiness, M = C.data.memory;
const tags = s => (s.match(/<(?!\/)(?!br|i |i>|input|img|hr|meta|link)[a-z][a-z0-9]*/g) || []).length;
const balanced = (name, s) => {
  assert.equal(typeof s, "string", name + " did not return a string");
  assert.ok(!/undefined|NaN|\[object Object\]/.test(s.replace(/<[^>]+>/g, " ")), name + " rendered undefined/NaN/[object Object]");
  return s;
};

// Overview
const ov = C.views.overview.html;
balanced("hero", ov.heroHtml());
balanced("updates", ov.updatesHtml());
const roster = balanced("roster", ov.rosterHtml(""));
for (const f of P.fighters) assert.ok(roster.includes('data-fighter="' + f.id + '"'), "roster misses " + f.name);
const all = { track: "all", scope: "all", q: "", selected: "" };
assert.equal(ov.visible(all).length, P.featureBoard.length);
const board = balanced("board", ov.boardHtml(all));
for (const f of P.featureBoard) assert.ok(board.includes(C.esc(f.name)), "feature board misses " + f.name);
assert.equal(ov.COLUMNS.length, 4);
for (const f of P.featureBoard) balanced("feature " + f.name, ov.featureDetailHtml(f));

// Fighters + MKT
const fi = C.views.fighters.html;
assert.equal(P.fighters.length, 5);
for (const f of P.fighters) {
  assert.ok(f.id && f.name && f.status && Array.isArray(f.moves) && f.moves.length && f.source, "fighter schema: " + f.name);
  balanced("fighter " + f.name, fi.fighterHtml(f));
}
for (const m of P.compatibilityMilestones) balanced("milestone " + m.version, fi.milestoneHtml(m));
balanced("workstreams", fi.workstreamsHtml());
const mk = C.views.mkt.html;
const mAll = { area: "all", status: "all", q: "", focus: "" };
assert.equal(mk.capsVisible(mAll).length, 28);
assert.equal(mk.capsVisible({ ...mAll, status: "runtime" }).length, 9);
assert.equal(mk.capsVisible({ ...mAll, q: "first-visible" }).length, 1);
assert.ok(balanced("mkt", mk.mktHtml(mAll)).includes("28 of 28 capabilities"));

// Stages
const stg = C.views.stages.html;
balanced("stage tiles", stg.tilesHtml("Temple"));
for (const s of C.data.stages.stages) balanced("stage " + s.name, stg.detailHtml(s));

// Ghidra
const gh = C.views.ghidra.html;
const gAll = { category: "all", scope: "all", q: "", limit: 50, open: "" };
assert.equal(gh.gVisible(gAll).length, G.records.length);
assert.equal(gh.gVisible({ ...gAll, category: "Overlay function" }).length, 17);
assert.equal(gh.gVisible({ ...gAll, q: "stock_low_kick_special_descriptor" }).length, 1);
balanced("ghidra facets", gh.facetHtml(gAll));
assert.ok(balanced("ghidra table", gh.tableHtml(gAll)).includes("Showing 50 of " + G.records.length));

// Readiness
const rd = C.views.readiness.html;
const rAll = { subsystem: "all", rating: "all", q: "", limit: 24 };
assert.deepEqual({ ...rd.totals }, { g: 126, y: 144, b: 330 });
assert.equal(rd.rVisible(rAll).length, R.rows.reduce((n, r) => n + r.findings.length, 0));
assert.equal(tags(rd.heatHtml(rAll)) > 0, true);
assert.equal((rd.heatHtml(rAll).match(/class="heat-row"/g) || []).length, 15);
balanced("findings", rd.findingsHtml(rAll));
assert.ok(rd.rVisible({ ...rAll, subsystem: R.rows[0].name }).every(x => x.row === R.rows[0]));

// ROM / RDRAM
for (const key of ["rom", "rdram"]) {
  const h = C.views[key].html;
  const st = h.stats(key);
  for (const [k, v] of Object.entries(st)) if (typeof v === "number") assert.ok(Number.isFinite(v) && v >= 0, key + " stat " + k + " invalid");
  balanced(key + " lanes", h.lanesHtml(key, ""));
  balanced(key + " breakdown", h.breakdownHtml(key, ""));
  const list = balanced(key + " records", h.recordsListHtml(key, { cls: "all", q: "", patches: true, sel: "" }));
  assert.equal((list.match(/class="rec"/g) || []).length, M[key].records.length, key + " list misses records");
  assert.equal((list.match(/class="rec patch"/g) || []).length, C.data.patches.patches.length, key + " list misses patch sites");
  for (const r of M[key].records) balanced(key + " record " + r.id, h.recordDetailHtml(key, r));
  for (const p of C.data.patches.patches) balanced(key + " patch " + p.id, h.patchDetailHtml(key, p));
}
const romSlices = C.views.rom.html.slicesFor("rom").items.map(it => it.rec.id);
const rdSlices = C.views.rdram.html.slicesFor("rdram").items.map(it => it.rec.id);
for (const id of ["rom.production.mana_counter", "rom.production.mana_upgrade", "rom.production.key_stage_table"]) {
  assert.ok(romSlices.includes(id), "ROM breakdown misses " + id);
}
for (const id of ["rdram.production.mana_counter", "rdram.production.mana_upgrade", "rdram.conditional.sektor_fixed_loader"]) {
  assert.ok(rdSlices.includes(id), "RDRAM breakdown misses " + id);
}

// Global search covers every data family and finds known items.
const index = C.searchIndex();
const groups = new Set(index.map(i => i.group));
for (const g of ["Features", "Fighters", "Stages", "MKT import", "Ghidra", "Readiness", "ROM", "RDRAM", "Patch sites"]) {
  assert.ok(groups.has(g), "search index misses " + g);
}
const hit = (q, group) => C.searchHits(index, q).find(([g]) => g === group);
assert.ok(hit("cyber smoke", "Fighters"), "search cannot find Cyber Smoke");
assert.ok(hit("0x802EDF50", "Ghidra") || hit("earth_boss", "Ghidra"), "search cannot find the Earth boss");
assert.ok(hit("mana", "ROM"), "search cannot find mana ROM records");

console.log("Codex UI validated:", VIEWS.length + " views,", index.length + " search entries,", P.fighters.length + " fighters");
