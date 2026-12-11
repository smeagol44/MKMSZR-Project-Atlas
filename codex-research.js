// Ghidra metadata explorer and Decomp Readiness heatmap.
(function () {
  "use strict";
  const C = window.Codex, { esc, attr, rich, wikiLink } = C;
  const G = C.data.ghidra, R = C.data.readiness;
  const ghRepo = "https://github.com/" + G.sourceRepo;
  const pinned = ghRepo + "/blob/" + G.sourceCommit + "/";

  /* Ghidra */
  const gstate = { category: "all", scope: "all", q: "", limit: 50, open: "" };
  const scopes = [...new Map(G.records.map(r => [r.scope || "global", r.location || "Global"]))].sort((a, b) => a[0] === "global" ? -1 : b[0] === "global" ? 1 : a[1].localeCompare(b[1]));

  function gVisible(s) {
    const q = s.q.trim().toLowerCase();
    return G.records.filter(r => (s.category === "all" || r.category === s.category) && (s.scope === "all" || (r.scope || "global") === s.scope) && C.match(r, q));
  }

  function facetHtml(s) {
    const base = gVisible({ ...s, category: "all" }), byScope = gVisible({ ...s, scope: "all" });
    const btn = (attrName, value, label, n, cur) => '<button type="button" data-' + attrName + '="' + attr(value) + '" aria-pressed="' + (value === cur) + '"><span>' + esc(label) + "</span><i>" + n + "</i></button>";
    return '<div class="facet"><div class="label">Type</div>' + btn("category", "all", "All types", base.length, s.category) +
      Object.keys(G.navigationCounts).map(c => btn("category", c, c, base.filter(r => r.category === c).length, s.category)).join("") + "</div>" +
      '<div class="facet"><div class="label">Scope</div>' + btn("scope", "all", "All scopes", byScope.length, s.scope) +
      scopes.map(([k, l]) => btn("scope", k, l, byScope.filter(r => (r.scope || "global") === k).length, s.scope)).join("") + "</div>";
  }

  function tableHtml(s) {
    const list = gVisible(s), shown = list.slice(0, s.limit);
    if (!list.length) return '<p class="empty">No matching metadata.</p>';
    return '<p class="muted" style="margin:0 0 6px">Showing ' + shown.length + " of " + list.length + " matching records (" + G.records.length + " total)</p>" +
      '<table class="data"><thead><tr><th>Name</th><th>Address</th><th>Scope</th><th>Type</th><th>Evidence</th></tr></thead><tbody>' +
      shown.map(r => {
        const key = r.category + "|" + r.address + "|" + r.title, open = key === s.open;
        return '<tr class="rowbtn' + (open ? " open" : "") + '" data-row="' + attr(key) + '" tabindex="0" aria-expanded="' + open + '"><td><b>' + esc(r.title) + '</b></td><td class="addr">' + esc(r.address) + "</td><td>" + esc(r.location || "Global") + "</td><td>" + esc(r.category) + '</td><td class="muted">' + esc(r.evidence) + "</td></tr>" +
          (open ? '<tr class="expand"><td colspan="5"><div class="expand"><p>' + rich(r.detail) + '</p><div class="links"><a href="' + attr(pinned + r.source) + '" target="_blank" rel="noopener">' + esc(r.source) + " ↗</a></div></div></td></tr>" : "");
      }).join("") + "</tbody></table>" +
      (list.length > shown.length ? '<button class="btn more" type="button" data-more>Show 50 more</button>' : "");
  }

  function ghidraHead() {
    const a = G.maintainerImport, k = G.knowledgeScope;
    return '<div class="view-head"><div><h1>Ghidra</h1><p>Selected navigation records from the pinned MKMSZ-Ghidra manifests. Scope, stage and file ID keep overlapping overlay addresses apart.</p></div><div class="links">' +
      '<a href="' + attr(ghRepo + "/tree/" + G.sourceCommit + "/analysis") + '" target="_blank" rel="noopener">Manifests at ' + esc(G.sourceCommit.slice(0, 8)) + " ↗</a>" + wikiLink("Function-Registry.md", "Function Registry") + "</div></div>" +
      '<div class="kpis">' + [[G.records.length, "Navigation records"], [G.navigationCounts.Function, "Global functions"], [G.navigationCounts["Overlay function"], "Overlay functions"], [G.navigationCounts["Overlay image"], "Overlay images"], [a.exact + "/" + a.checked, "Local import audit, " + a.date], [k.routedFindings + "/" + k.enumeratedFindings, "Wiki findings routed, " + k.date]]
        .map(([v, l]) => '<div class="kpi"><b>' + v + "</b><span>" + esc(l) + "</span></div>").join("") + "</div>" +
      '<p class="source-line">The local audit and the Wiki routing count measure different sets; neither is a percentage of the game understood. Entries added after the audit await a fresh maintainer import.</p>' +
      '<h2 class="sec">Recent manifest changes</h2><div class="findings">' + G.findings.map(f =>
        '<article class="finding" style="--k:' + (f.evidence === "Open PR" ? "var(--gold)" : "var(--ice)") + '"><h4>' + esc(f.title) + '</h4><small>' + esc(f.evidence) + "</small><p>" + rich(f.detail) + '</p><small><a href="' + ghRepo + "/pull/" + f.pr + '" target="_blank" rel="noopener">PR #' + f.pr + " ↗</a></small></article>").join("") + "</div>" +
      '<h2 class="sec">Explorer</h2><div class="toolbar"><input class="grow" type="search" id="gh-q" placeholder="Search names, addresses, details: 0x802ED7A4, monk, floor…" aria-label="Search Ghidra records"><button class="btn" type="button" data-reset>Reset</button></div>' +
      '<div class="split"><aside class="facets" id="gh-facets"></aside><div id="gh-table"></div></div>';
  }

  let groot = null;
  function gRender() {
    groot.querySelector("#gh-facets").innerHTML = facetHtml(gstate);
    groot.querySelector("#gh-table").innerHTML = tableHtml(gstate);
  }
  C.view("ghidra", {
    title: "Ghidra",
    mount(root) {
      groot = root;
      root.innerHTML = ghidraHead();
      const input = root.querySelector("#gh-q");
      input.addEventListener("input", () => { gstate.q = input.value; gstate.limit = 50; gRender(); });
      root.addEventListener("click", e => {
        const f = e.target.closest("[data-category],[data-scope]");
        if (f) { if (f.dataset.category) gstate.category = f.dataset.category; if (f.dataset.scope) gstate.scope = f.dataset.scope; gstate.limit = 50; gRender(); return; }
        if (e.target.closest("[data-more]")) { gstate.limit += 50; gRender(); return; }
        if (e.target.closest("[data-reset]")) { Object.assign(gstate, { category: "all", scope: "all", q: "", limit: 50, open: "" }); input.value = ""; gRender(); return; }
        const row = e.target.closest("[data-row]");
        if (row && !e.target.closest("a")) { gstate.open = gstate.open === row.dataset.row ? "" : row.dataset.row; gRender(); }
      });
      root.addEventListener("keydown", e => { const row = e.target.closest("[data-row]"); if (row && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); row.click(); } });
      gRender();
    },
    select(param) {
      if (!param) return;
      const r = G.records.find(x => x.address === param);
      Object.assign(gstate, { category: "all", scope: "all", q: param, limit: 50, open: r ? r.category + "|" + r.address + "|" + r.title : "" });
      groot.querySelector("#gh-q").value = param;
      gRender();
    },
    html: { gVisible, facetHtml, tableHtml },
  });

  /* Readiness */
  const RATING = { g: ["Decomp-ready", "var(--green)"], y: ["Partial", "var(--gold)"], b: ["Largely unknown", "#4a5a6e"] };
  const rstate = { subsystem: "all", rating: "all", q: "", limit: 24 };
  const totals = R.rows.reduce((t, r) => { t.g += r.counts.g; t.y += r.counts.y; t.b += r.counts.b; return t; }, { g: 0, y: 0, b: 0 });

  function heatHtml(s) {
    return '<div class="heat">' + R.rows.map(row => {
      const cells = [...Array(row.counts.g).fill("g"), ...Array(row.counts.y).fill("y"), ...Array(row.counts.b).fill("b")];
      return '<button class="heat-row" type="button" data-sub="' + attr(row.name) + '" aria-pressed="' + (row.name === s.subsystem) + '"><span class="name">' + esc(row.name) + '</span><span class="cells" aria-hidden="true">' + cells.map(c => '<i class="r-' + c + '"></i>').join("") + '</span><span class="counts">' + row.counts.g + " · " + row.counts.y + " · " + row.counts.b + "</span></button>";
    }).join("") + "</div>";
  }

  function rVisible(s) {
    const q = s.q.trim().toLowerCase();
    return R.rows.flatMap(row => row.findings.map(f => ({ row, f }))).filter(({ row, f }) =>
      (s.subsystem === "all" || row.name === s.subsystem) && (s.rating === "all" || f[0] === s.rating) && (!q || f.slice(1, 6).join(" ").toLowerCase().includes(q) || row.name.toLowerCase().includes(q)));
  }

  function findingsHtml(s) {
    const list = rVisible(s), shown = list.slice(0, s.limit);
    if (!list.length) return '<p class="empty">No matching findings.</p>';
    return '<p class="muted" style="margin:0 0 8px">' + list.length + " named findings" + (s.subsystem !== "all" ? " in " + esc(s.subsystem) : "") + "</p>" +
      '<div class="findings">' + shown.map(({ row, f }) => {
        const [rating, title, address, detail, source, evidence, reviewed, previous] = f;
        const page = source || row.owner;
        return '<article class="finding" style="--k:' + RATING[rating][1] + '"><h4>' + esc(title) + '</h4><div class="addr">' + esc(address) + "</div><p>" + rich(detail) + "</p><small>" + RATING[rating][0] + " · " + esc(row.name) +
          (evidence ? " · " + esc(evidence) : "") + (previous && previous !== rating ? " · regraded from " + RATING[previous][0].toLowerCase() + " on " + esc(reviewed) : "") + "<br>" + wikiLink(page, page.replace(/\.md.*$/, "").replace(/-/g, " ")) + "</small></article>";
      }).join("") + "</div>" + (list.length > shown.length ? '<button class="btn more" type="button" data-rmore>Show more</button>' : "");
  }

  let rroot = null;
  function rRender() {
    rroot.querySelector("#rd-heat").innerHTML = heatHtml(rstate);
    rroot.querySelector("#rd-chips").innerHTML = [["all", "All ratings"], ["g", "Decomp-ready"], ["y", "Partial"], ["b", "Largely unknown"]].map(([v, l]) => '<button class="chip" type="button" data-rating="' + v + '" aria-pressed="' + (v === rstate.rating) + '">' + l + "</button>").join("") +
      (rstate.subsystem !== "all" ? '<button class="chip" type="button" data-sub="all" aria-pressed="false">Clear subsystem ×</button>' : "");
    rroot.querySelector("#rd-findings").innerHTML = findingsHtml(rstate);
  }
  C.view("readiness", {
    title: "Readiness",
    mount(root) {
      rroot = root;
      const regraded = R.rows.flatMap(r => r.findings).filter(f => f[6] === R.snapshot && f[0] === "g" && f[7] === "y").length;
      root.innerHTML = '<div class="view-head"><div><h1>Decomp readiness</h1><p>A qualitative map of 15 subsystems × 40 units. It shows how well code is understood, not how many bytes are owned or free.</p></div></div>' +
        '<div class="kpis">' + [[totals.g, "Decomp-ready units", "good"], [totals.y, "Partial units", "warn"], [totals.b, "Largely unknown units", ""], [R.rows.reduce((n, r) => n + r.findings.length, 0), "Named findings", ""]].map(([v, l, c]) => '<div class="kpi ' + c + '"><b>' + v + "</b><span>" + l + "</span></div>").join("") + "</div>" +
        '<p class="source-line">Ratings last reviewed ' + esc(R.snapshot) + ": " + regraded + " units moved from partial to decomp-ready (" + R.previousTotals.g + " → " + totals.g + "). Findings refreshed " + esc(R.findingsRefreshed || R.snapshot) + " · Wiki <code>" + esc(R.wikiCommit.slice(0, 8)) + "</code> · Ghidra <code>" + esc(R.ghidraCommit.slice(0, 8)) + "</code>.</p>" +
        '<h2 class="sec">Heatmap <small>select a subsystem to filter its findings</small></h2><div class="panel"><div class="legend" style="margin-bottom:8px">' + Object.values(RATING).map(([l, c]) => '<span><i style="background:' + c + '"></i>' + l + "</span>").join("") + '<span style="margin-left:auto">counts: ready · partial · unknown</span></div><div id="rd-heat"></div></div>' +
        '<h2 class="sec">Findings</h2><div class="toolbar"><div class="chips" id="rd-chips"></div><input class="grow" type="search" id="rd-q" placeholder="Search findings: 0x8007D4A8, FIFO, inventory…" aria-label="Search findings"></div><div id="rd-findings"></div>';
      const input = root.querySelector("#rd-q");
      input.addEventListener("input", () => { rstate.q = input.value; rstate.limit = 24; rRender(); });
      root.addEventListener("click", e => {
        const sub = e.target.closest("[data-sub]");
        if (sub) { rstate.subsystem = rstate.subsystem === sub.dataset.sub ? "all" : sub.dataset.sub; rstate.limit = 24; rRender(); return; }
        const rate = e.target.closest("[data-rating]");
        if (rate) { rstate.rating = rate.dataset.rating; rstate.limit = 24; rRender(); return; }
        if (e.target.closest("[data-rmore]")) { rstate.limit += 24; rRender(); }
      });
      rRender();
    },
    select(param) {
      if (!param) return;
      Object.assign(rstate, { subsystem: "all", rating: "all", q: param, limit: 24 });
      rroot.querySelector("#rd-q").value = param;
      rRender();
    },
    html: { heatHtml, findingsHtml, rVisible, totals },
  });
})();
