// Stages: eight stage-select tiles and a full detail panel.
(function () {
  "use strict";
  const C = window.Codex, { esc, attr, rich, wikiLink } = C;
  const S = C.data.stages;

  const empties = s => s.emptySlots === "none" ? 0 : s.emptySlots.split(",").length;
  const vars = s => "--a:" + s.theme[1] + ";--b:" + s.theme[0];

  function tilesHtml(selected) {
    return '<div class="stages">' + S.stages.map(s =>
      '<button class="stage" type="button" data-stage="' + attr(s.name) + '" aria-pressed="' + (s.name === selected) + '" style="' + vars(s) + '">' +
      '<span class="kicker">Compact ' + s.compact + " · native " + s.native + " · " + (s.resourceFileId ? "file " + esc(s.resourceFileId) : "stage resource") + "</span>" +
      "<h3>" + esc(s.name) + "</h3><p>" + esc(s.tagline) + '</p><div class="nums"><span><b>' + s.pickups + "</b>pickups</span><span><b>" + s.outerSlots + "</b>slots</span><span><b>" + empties(s) + "</b>empty</span></div></button>").join("") + "</div>";
  }

  function detailHtml(s) {
    const list = items => "<ul>" + items.map(x => "<li>" + rich(x) + "</li>").join("") + "</ul>";
    return '<section class="stage-detail" style="' + vars(s) + '"><div class="stage-hero"><span class="label" style="color:rgba(255,255,255,.75)">' + s.badges.map(esc).join(" · ") + "</span><h2>" + esc(s.name) + "</h2><p>" + rich(s.identity) + "</p></div>" +
      '<div class="stage-body"><div class="wide facts">' +
      [["Ordinary pickups", s.pickups], ["Resource slots", s.outerSlots + " · " + empties(s) + " empty"], ["Resource file size", s.fileSize], ["Runtime base", s.runtimeBase], ["ROM resource", s.resourceRom], ["File-table entry", s.fileTableEntry], ["Empty selectors", s.emptySlots], ["Unknown slots", s.unknownSlots]]
        .map(([k, v]) => '<div class="fact"><b>' + k + "</b><span>" + esc(v) + "</span></div>").join("") + "</div>" +
      '<div><h3>Pickup mix</h3><div class="pickups">' + s.pickupMix.map(p => "<span><b>" + p.count + "×</b>" + esc(p.name) + "</span>").join("") + "</div></div>" +
      "<div><h3>What we know</h3>" + list(s.highlights) + "</div>" +
      "<div><h3>Safety boundaries</h3>" + list(s.constraints) + "</div>" +
      '<div class="wide two"><div><h3>Evidence</h3>' + list(s.evidence) + "</div><div><h3>Notes</h3>" + list(s.notes) + "</div></div>" +
      '<div class="wide links">' + wikiLink(s.source, "Full " + s.name + " catalog") + '<span class="source-line">Snapshot ' + esc(S.snapshot) + " · source <code>" + esc(S.sourceCommit.slice(0, 10)) + "</code></span></div></div></section>";
  }

  let root = null;
  C.view("stages", {
    title: "Stages",
    mount(r) {
      root = r;
      const total = S.stages.reduce((n, s) => n + s.pickups, 0);
      root.innerHTML = '<div class="view-head"><div><h1>Stages</h1><p>Eight main stages and ' + total + " ordinary pickup records. Pick a stage for its progression, checkpoints, resource files and evidence.</p></div>" +
        '<div class="kpis" style="min-width:min(560px,100%)">' + [[S.stages.length, "Main stages"], [total, "Ordinary pickups"], [S.stages.reduce((n, s) => n + s.outerSlots, 0), "Resource slots"], [S.stages.reduce((n, s) => n + empties(s), 0), "Empty selectors"]].map(([v, l]) => '<div class="kpi"><b>' + v + "</b><span>" + l + "</span></div>").join("") + "</div></div>" +
        '<div id="st-tiles"></div><div id="st-detail"></div>';
      root.addEventListener("click", e => { const b = e.target.closest("[data-stage]"); if (b) C.go("stages", b.dataset.stage); });
    },
    select(param) {
      const s = S.stages.find(x => x.name.toLowerCase() === param.toLowerCase()) || S.stages[0];
      root.querySelector("#st-tiles").innerHTML = tilesHtml(s.name);
      root.querySelector("#st-detail").innerHTML = detailHtml(s);
    },
    html: { tilesHtml, detailHtml },
  });
})();
