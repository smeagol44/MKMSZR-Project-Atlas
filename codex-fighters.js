// Fighters (roster and per-fighter detail) and MKT import (translation capabilities).
(function () {
  "use strict";
  const C = window.Codex, { esc, attr, rich, pct, wikiLink, prLink, STATE } = C;
  const P = C.data.project;

  /* Fighters */
  function fighterHtml(f) {
    const feature = f.feature && P.featureBoard.find(x => x.name === f.feature);
    const update = P.fighterUpdates.find(u => u[0] === f.name);
    const milestones = P.compatibilityMilestones.filter(m => m.fighter === f.name);
    return '<div class="fighter-detail"><section class="panel" style="border-top:4px solid ' + attr(f.tone) + '">' +
      '<span class="pill ' + (feature ? "st-" + feature.state : "st-production") + '">' + esc(f.status) + "</span>" +
      "<h2>" + esc(f.name) + '</h2><p class="muted" style="margin:0 0 10px">' + rich(f.note) + "</p>" +
      '<div class="label">Move list</div><div class="movelist">' + f.moves.map(m => '<div class="move">' + esc(m) + "</div>").join("") + "</div>" +
      '<div class="facts"><div class="fact"><b>Build</b><span>' + esc(f.build) + '</span></div><div class="fact"><b>Evidence</b><span>' + esc(f.evidence) + "</span></div>" +
      (feature ? '<div class="fact"><b>Completion</b><span>' + pct(feature.completion) + "</span></div>" : "") + "</div>" +
      '<div class="links">' + wikiLink(f.source) + f.prs.map(prLink).join("") + (feature ? ' <a href="#overview/' + attr(encodeURIComponent(feature.name)) + '">Feature card →</a>' : "") + "</div></section>" +
      '<section class="panel"><div class="label" style="margin-bottom:8px">Progress</div>' +
      (update ? '<div class="note" style="margin-bottom:12px"><b>' + esc(update[1]) + ".</b> " + rich(update[2]) + "</div>" : '<div class="note">The stock fighter. Every imported fighter is measured against him.</div>') +
      (feature ? '<p style="color:#d6dee8;line-height:1.6;margin:12px 0 0">' + rich(feature.detail) + "</p>" : "") +
      '<div class="label" style="margin:14px 0 8px">Bounded proof milestones</div>' +
      (milestones.length ? '<div class="timeline">' + milestones.map(milestoneHtml).join("") + "</div>" : '<p class="muted">No separate milestone recorded.</p>') +
      "</section></div>";
  }

  function milestoneHtml(m) {
    return '<div class="milestone"><span class="v">' + esc(m.version) + "</span><div><h4>" + esc(m.title) + (m.fighter ? ' <small>· ' + esc(m.fighter) + "</small>" : "") + "</h4><p>" + rich(m.detail) + "</p><small>" + esc(m.evidence) + " · " + wikiLink(m.source) + "</small></div></div>";
  }

  function workstreamsHtml() {
    const extra = P.fighterUpdates.filter(u => !(P.fighters || []).some(f => f.name === u[0]));
    const feats = P.featureBoard.filter(f => f.group === "Fighters" && !(P.fighters || []).some(x => x.feature === f.name));
    return '<div class="findings">' +
      feats.map(f => '<article class="finding" style="--k:' + (f.kind === "have" ? "var(--ice)" : "var(--ember)") + '"><h4>' + esc(f.name) + ' <span class="pill st-' + f.state + '">' + STATE[f.state] + "</span></h4><p>" + rich(f.detail) + '</p><small><a href="#overview/' + attr(encodeURIComponent(f.name)) + '">Feature card →</a></small></article>').join("") +
      extra.map(u => '<article class="finding" style="--k:var(--gold)"><h4>' + esc(u[0]) + ' <span class="pill st-partial">' + esc(u[1]) + "</span></h4><p>" + rich(u[2]) + "</p><small>" + wikiLink(u[3]) + " " + u[4].map(prLink).join(" ") + "</small></article>").join("") + "</div>";
  }

  let fighterRoot = null;
  C.view("fighters", {
    title: "Fighters",
    mount(root) {
      fighterRoot = root;
      root.innerHTML = '<div class="view-head"><div><h1>Fighters</h1><p>Sub-Zero plus the MKT fighters the importer ships. Each is built from MKT Trilogy (N64 USA Rev. 2) by the Special Move Recompile Engine.</p></div>' +
        '<div class="links">' + wikiLink("Fighter-Recompiler-Status.md", "Recompiler status") + wikiLink("Fighter-Recompiler-Plan.md", "Recompiler plan") + "</div></div>" +
        '<div id="fi-roster"></div><div id="fi-detail"></div>' +
        '<h2 class="sec">Shared fighter work</h2>' + workstreamsHtml() +
        '<h2 class="sec">All bounded milestones</h2><div class="timeline two">' + P.compatibilityMilestones.map(milestoneHtml).join("") + "</div>";
      root.addEventListener("click", e => {
        const b = e.target.closest("[data-fighter]");
        if (b) C.go("fighters", b.dataset.fighter);
      });
    },
    select(param) {
      const list = P.fighters || [];
      const f = list.find(x => x.id === param) || list.find(x => x.id === "cyber-smoke") || list[0];
      fighterRoot.querySelector("#fi-roster").innerHTML = C.views.overview.html.rosterHtml(f.id);
      fighterRoot.querySelector("#fi-detail").innerHTML = fighterHtml(f);
    },
    html: { fighterHtml, milestoneHtml, workstreamsHtml },
  });

  /* MKT import */
  const STATUS = [
    ["established", "Established", "var(--green)"], ["covered", "Covered", "#2bb37a"], ["runtime", "Runtime-confirmed", "var(--ice)"],
    ["partial", "Partial", "var(--gold)"], ["pending", "Pending", "#5f8fbf"], ["missing", "Missing", "var(--ember)"], ["rejected", "Rejected", "var(--red)"],
  ];
  const label = Object.fromEntries(STATUS.map(s => [s[0], s[1]]));
  const mstate = { area: "all", status: "all", q: "", focus: "" };

  function capsVisible(s) {
    const q = s.q.trim().toLowerCase();
    return P.compatibility.filter(c => (s.area === "all" || c.area === s.area) && (s.status === "all" || c.status === s.status) && C.match(c, q));
  }

  function capHtml(c, focus) {
    return '<article class="cap" id="cap-' + attr(c.capability.replace(/\W+/g, "-")) + '"' + (c.capability === focus ? ' style="border-color:var(--gold);box-shadow:0 0 0 1px var(--gold)"' : "") + '><header><div><h4>' + esc(c.capability) + '</h4><span class="area">' + esc(c.area) + '</span></div><span class="pill st-' + c.status + '">' + label[c.status] + "</span></header>" +
      '<div class="flow"><span>' + esc(c.donor) + "</span>→<span>" + esc(c.target) + "</span></div><p>" + rich(c.detail) + "</p><small>" + wikiLink(c.source) + "</small></article>";
  }

  function mktHtml(s) {
    const list = capsVisible(s);
    return '<p class="muted" style="margin:0 0 8px">' + list.length + " of " + P.compatibility.length + " capabilities</p>" +
      (list.length ? '<div class="caps">' + list.map(c => capHtml(c, s.focus)).join("") + "</div>" : '<p class="empty">No capability matches.</p>');
  }

  function mktFilters(s) {
    const areas = [...new Set(P.compatibility.map(c => c.area))];
    const count = st => P.compatibility.filter(c => c.status === st).length;
    return '<div class="toolbar"><div class="chips">' + [["all", "All statuses", P.compatibility.length], ...STATUS.filter(x => count(x[0])).map(x => [x[0], x[1], count(x[0])])].map(([v, l, n]) => '<button class="chip" type="button" data-status="' + v + '" aria-pressed="' + (v === s.status) + '">' + esc(l) + "<b>" + n + "</b></button>").join("") +
      '</div></div><div class="toolbar"><div class="chips">' + ["all", ...areas].map(a => '<button class="chip" type="button" data-area="' + attr(a) + '" aria-pressed="' + (a === s.area) + '">' + (a === "all" ? "All areas" : esc(a)) + "</button>").join("") +
      '</div><input class="grow" type="search" id="mkt-q" placeholder="Filter: projectile, palette, combo…" aria-label="Filter capabilities" value="' + attr(s.q) + '"></div>';
  }

  function distHtml() {
    return '<div class="dist" role="img" aria-label="Capabilities by status">' + STATUS.map(([k, , color]) => {
      const n = P.compatibility.filter(c => c.status === k).length;
      return n ? '<i style="flex:' + n + ";background:" + color + '" title="' + label[k] + ": " + n + '"></i>' : "";
    }).join("") + '</div><div class="legend">' + STATUS.map(([k, l, color]) => { const n = P.compatibility.filter(c => c.status === k).length; return n ? '<span><i style="background:' + color + '"></i>' + l + " " + n + "</span>" : ""; }).join("") + "</div>";
  }

  let mktRoot = null;
  function mktRender() {
    mktRoot.querySelector("#mkt-filters").innerHTML = mktFilters(mstate);
    mktRoot.querySelector("#mkt-list").innerHTML = mktHtml(mstate);
    const input = mktRoot.querySelector("#mkt-q");
    input.addEventListener("input", () => { mstate.q = input.value; mktRoot.querySelector("#mkt-list").innerHTML = mktHtml(mstate); });
  }
  C.view("mkt", {
    title: "MKT import",
    mount(root) {
      mktRoot = root;
      root.innerHTML = '<div class="view-head"><div><h1>MKT import</h1><p>How MKT semantics and assets translate to native MKMSZ helpers. Runtime-confirmed rows describe the routes tested, not every fighter or move.</p></div><div class="links">' +
        wikiLink("MKT-to-MKMSZ-Compatibility-Layer.md", "Compatibility layer") + wikiLink("MKT-Adapter-Primitives.md", "Adapter primitives") + "</div></div>" +
        '<div class="panel" style="margin-bottom:12px">' + distHtml() + "</div><div id=\"mkt-filters\"></div><div id=\"mkt-list\"></div>";
      mktRender();
      root.addEventListener("click", e => {
        const b = e.target.closest("[data-status],[data-area]");
        if (!b) return;
        if (b.dataset.status) mstate.status = b.dataset.status;
        if (b.dataset.area) mstate.area = b.dataset.area;
        mktRender();
      });
    },
    select(param) {
      if (!param) return;
      Object.assign(mstate, { area: "all", status: "all", q: "", focus: param });
      mktRender();
      const el = mktRoot.querySelector("#cap-" + param.replace(/\W+/g, "-"));
      if (el) el.scrollIntoView({ block: "center" });
    },
    html: { mktHtml, capsVisible, capHtml, STATUS },
  });
})();
