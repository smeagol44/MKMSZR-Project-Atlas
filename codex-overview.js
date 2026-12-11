// Overview: 1.0 hero, recent changes, fighter roster and the feature board.
(function () {
  "use strict";
  const C = window.Codex, { esc, attr, rich, pct, wikiLink, prLink, STATE, KIND } = C;
  const P = C.data.project;
  const COLUMNS = [
    { id: "shipping", title: "Shipping", color: "var(--green)", test: f => f.state === "production" && f.kind === "have" },
    { id: "beta", title: "In beta", color: "var(--ice)", test: f => f.state === "beta" && f.kind === "have" },
    { id: "progress", title: "In progress", color: "var(--gold)", test: f => (f.state === "partial" || f.state === "proof") && f.kind === "have" },
    { id: "drawing", title: "Drawing board", color: "var(--ember)", test: f => f.kind !== "have" },
  ];
  const state = { track: "all", scope: "all", q: "", selected: "" };

  const initials = name => name.split(/[\s-]+/).map(w => w[0]).join("").slice(0, 2);

  function heroHtml() {
    const core = P.featureBoard.filter(f => f.scope === "1.0");
    const extra = P.featureBoard.filter(f => f.scope !== "1.0");
    const fighters = P.featureBoard.filter(f => f.group === "Fighters");
    const meter = (label, value, note, cls) => '<div class="meter ' + cls + '"><div class="label">' + label + "<span>" + pct(value) + '</span></div><div class="meter-track"><i style="width:' + (value * 100).toFixed(1) + '%"></i></div><small>' + note + "</small></div>";
    const reached = P.progressModel.releaseReached;
    return '<section class="hero"><div><h1>' + (reached ? "Version <em>1.0</em> reached" : "Road to <em>1.0</em>") + "</h1><p>" +
      (reached ? "Owner-confirmed full seeds · " + esc(reached) : "") + "</p></div><div class=\"meters\">" +
      meter("1.0 scope", C.effortShare(core), core.length + " features, weighted by effort", "") +
      meter("Tracked extras", C.effortShare(extra), extra.length + " optional and experimental features", "ember") +
      meter("Fighter import", C.effortShare(fighters), fighters.length + " fighter-track features", "ember") +
      "</div></section>";
  }

  function updatesHtml() {
    return '<div class="updates">' + P.recentUpdates.map(([title, detail, source, prs]) =>
      '<article class="update"><h3>' + esc(title) + "</h3><p>" + rich(detail) + '</p><div class="links">' + wikiLink(source, "Wiki") + prs.map(prLink).join("") + "</div></article>").join("") + "</div>";
  }

  function rosterHtml(selected) {
    return '<div class="roster">' + (P.fighters || []).map(f =>
      '<button class="fighter" type="button" data-fighter="' + attr(f.id) + '" aria-pressed="' + (f.id === selected) + '" style="--tone:' + attr(f.tone) + '">' +
      '<span class="initials" aria-hidden="true">' + esc(initials(f.name)) + "</span><h3>" + esc(f.name) + '</h3><div class="status">' + esc(f.status) + "</div>" +
      "<dl><dt>Moves</dt><dd>" + f.moves.length + " listed</dd><dt>Build</dt><dd>" + esc(f.shortBuild) + "</dd><dt>Evidence</dt><dd>" + esc(f.shortEvidence) + "</dd></dl></button>").join("") + "</div>";
  }

  function visible(s) {
    const q = s.q.trim().toLowerCase();
    return P.featureBoard.filter(f => (s.track === "all" || f.track === s.track || (s.track === "Fighters" && f.group === "Fighters")) &&
      (s.scope === "all" || f.scope === s.scope) && C.match(f, q));
  }

  function boardHtml(s) {
    const list = visible(s);
    return '<div class="board">' + COLUMNS.map(col => {
      const items = list.filter(col.test);
      return '<section class="col" aria-label="' + col.title + '"><h3>' + col.title + "<span>" + items.length + "</span></h3>" +
        (items.length ? items.map(f => '<button class="card" type="button" data-feature="' + attr(f.name) + '" aria-pressed="' + (f.name === s.selected) + '" style="--k:' + col.color + '"><b>' + esc(f.name) + "</b><span>" + esc(f.track) + " · " + pct(f.completion) + '</span><span class="bar"><i style="width:' + (f.completion * 100) + '%"></i></span></button>').join("")
          : '<p class="empty">None</p>') + "</section>";
    }).join("") + "</div>";
  }

  function chips(name, values, current) {
    return values.map(([value, label, count]) => '<button class="chip" type="button" data-' + name + '="' + attr(value) + '" aria-pressed="' + (value === current) + '">' + esc(label) + (count !== undefined ? "<b>" + count + "</b>" : "") + "</button>").join("");
  }

  function toolbarHtml(s) {
    const fb = P.featureBoard, n = t => fb.filter(f => f.track === t).length;
    return '<div class="toolbar"><div class="chips" role="group" aria-label="Track">' +
      chips("track", [["all", "All", fb.length], ["Core", "Core", n("Core")], ["QoL", "QoL", n("QoL")], ["4Fun", "4Fun", n("4Fun")], ["Fighters", "Fighters", fb.filter(f => f.group === "Fighters").length]], s.track) +
      '</div><div class="chips" role="group" aria-label="Scope">' +
      chips("scope", [["all", "Any scope"], ["1.0", "1.0 scope"], ["extra", "Extras"]], s.scope) +
      '</div><input class="grow" type="search" id="feature-q" placeholder="Filter features: HUD, Sektor, minimap…" aria-label="Filter features" value="' + attr(s.q) + '"></div>';
  }

  function featureDetailHtml(f) {
    const col = COLUMNS.find(c => c.test(f));
    const prs = (f.introduced || "").match(/#\d+/g) || [];
    return '<span class="pill st-' + f.state + '">' + STATE[f.state] + "</span> <span class=\"pill st-" + (f.kind === "have" ? "beta" : "future") + '">' + esc(KIND[f.kind] || f.kind) + "</span>" +
      "<h2>" + esc(f.name) + '</h2><p class="tech">' + esc(f.technicalName || "") + (f.group ? " · " + esc(f.group) : "") + "</p>" +
      '<p class="detail">' + rich(f.detail) + "</p>" +
      '<div class="facts"><div class="fact"><b>Completion</b><span>' + pct(f.completion) + '</span></div><div class="fact"><b>Effort</b><span>' + f.effort + " pt" + (f.effort === 1 ? "" : "s") +
      '</span></div><div class="fact"><b>Track</b><span>' + esc(f.track) + '</span></div><div class="fact"><b>Scope</b><span>' + (f.scope === "1.0" ? "1.0 release" : "Tracked extra") + '</span></div><div class="fact"><b>Board column</b><span>' + (col ? col.title : "—") + "</span></div>" +
      (f.introduced ? '<div class="fact"><b>Introduced</b><span>' + esc(f.introduced) + "</span></div>" : "") + "</div>" +
      '<div class="links">' + wikiLink(f.source) + prs.map(p => prLink(p.slice(1))).join("") + "</div>" +
      '<p class="source-line" style="margin-top:16px">Completion and effort are editorial estimates. ' + esc(P.progressModel.note) + "</p>";
  }

  function render(root) {
    root.querySelector("#ov-filters").innerHTML = toolbarHtml(state);
    root.querySelector("#ov-board").innerHTML = boardHtml(state);
    const input = root.querySelector("#feature-q");
    input.addEventListener("input", () => { state.q = input.value; root.querySelector("#ov-board").innerHTML = boardHtml(state); });
  }

  function openFeature(name) {
    const f = P.featureBoard.find(x => x.name === name);
    if (!f) return;
    state.selected = name;
    document.querySelectorAll("#ov-board .card").forEach(c => c.setAttribute("aria-pressed", String(c.dataset.feature === name)));
    C.openDrawer(featureDetailHtml(f));
  }

  C.view("overview", {
    title: "Overview",
    mount(root) {
      root.innerHTML = heroHtml() +
        '<h2 class="sec">Latest changes <small>since the previous snapshot</small></h2>' + updatesHtml() +
        '<h2 class="sec">Choose your fighter</h2>' + rosterHtml("") +
        '<h2 class="sec">Feature board <small>' + P.featureBoard.length + " features · open a card for evidence and sources</small></h2>" +
        '<div id="ov-filters"></div><div id="ov-board"></div>' +
        '<p class="source-line">Source: Project Status, 1.0 Roadmap and fighter owners at <code>' + esc(P.sourceCommit.slice(0, 12)) + "</code>. " + esc(P.refreshScope) + "</p>";
      render(root);
      root.addEventListener("click", e => {
        const chip = e.target.closest("[data-track],[data-scope]");
        if (chip) {
          if (chip.dataset.track) state.track = chip.dataset.track;
          if (chip.dataset.scope) state.scope = chip.dataset.scope;
          render(root);
          return;
        }
        const card = e.target.closest("[data-feature]");
        if (card) { history.replaceState(null, "", "#overview/" + encodeURIComponent(card.dataset.feature)); openFeature(card.dataset.feature); return; }
        const fighter = e.target.closest("[data-fighter]");
        if (fighter) C.go("fighters", fighter.dataset.fighter);
      });
    },
    select(param) { if (param) setTimeout(() => openFeature(param), 0); },
    html: { heroHtml, updatesHtml, rosterHtml, boardHtml, toolbarHtml, featureDetailHtml, visible, COLUMNS },
  });
})();
