// MKMSZR Atlas core: helpers, hash router, detail drawer and global search.
(function () {
  "use strict";

  const W = window;
  const data = {
    project: W.MKMSZ_PROJECT_DATA,
    stages: W.MKMSZ_STAGE_DATA,
    memory: W.MKMSZ_MEMORY_DATA,
    patches: W.MKMSZ_PATCH_DATA,
    ghidra: W.MKMSZ_GHIDRA_DATA,
    readiness: W.MKMSZ_READINESS_DATA,
  };
  const repo = "https://github.com/smeagol44/MKMSZ-Randomizer";
  const wiki = repo + "/blob/main/wiki/";

  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Escapes text and turns `backticks` into <code>.
  const rich = value => esc(value).replace(/`([^`]+)`/g, "<code>$1</code>");
  const attr = esc;
  const hex = (n, width = 8) => "0x" + n.toString(16).toUpperCase().padStart(width, "0");
  const bytes = n => n >= 1048576 ? (n / 1048576).toFixed(n % 1048576 ? 2 : 0) + " MiB"
    : n >= 1024 ? (n / 1024).toFixed(n % 1024 ? 1 : 0) + " KiB" : n + " B";
  const pct = x => Math.round(x * 100) + "%";
  const wikiLink = (page, label) => '<a href="' + attr(wiki + page) + '" target="_blank" rel="noopener">' + esc(label || page.replace(/\.md(#.*)?$/, "").replace(/-/g, " ")) + " ↗</a>";
  const prLink = n => '<a href="' + repo + "/pull/" + n + '" target="_blank" rel="noopener">#' + n + " ↗</a>";
  const match = (obj, q) => !q || JSON.stringify(obj).toLowerCase().includes(q);

  const STATE = { production: "Production", beta: "Beta", partial: "Partial", proof: "Proof", future: "Future", want: "Wanted" };
  const KIND = { have: "Have", want: "Want / prove", future: "Future / post-1.0", need: "Need", unknown: "Unknown" };

  const effortShare = list => {
    const total = list.reduce((s, f) => s + f.effort, 0);
    return total ? list.reduce((s, f) => s + f.effort * f.completion, 0) / total : 0;
  };

  /* Views and routing */
  const views = {};
  const order = [];
  const legacy = { features: "overview", compat: "mkt", research: "ghidra" };
  function view(name, def) { views[name] = def; order.push(name); }

  function parseHash(hash) {
    const raw = decodeURIComponent((hash || "").replace(/^#/, ""));
    let [name, ...rest] = raw.split("/");
    name = legacy[name] || name;
    if (!views[name]) name = "overview";
    return { name, param: rest.join("/") || "" };
  }

  function route() {
    const { name, param } = parseHash(location.hash);
    for (const key of order) {
      const section = document.getElementById("view-" + key);
      const active = key === name;
      section.hidden = !active;
      const tab = document.querySelector('.nav a[data-view="' + key + '"]');
      if (tab) active ? tab.setAttribute("aria-current", "page") : tab.removeAttribute("aria-current");
    }
    const def = views[name];
    const root = document.getElementById("view-" + name);
    if (!def.mounted) { def.mount(root); def.mounted = true; }
    if (def.select) def.select(param);
    document.title = def.title + " · MKMSZR Atlas";
    closeDrawer();
  }

  function go(name, param) {
    const hash = "#" + name + (param ? "/" + encodeURIComponent(param) : "");
    if (location.hash === hash) route(); else location.hash = hash;
  }

  /* Drawer */
  let lastFocus = null;
  function openDrawer(html) {
    const drawer = document.getElementById("drawer");
    lastFocus = document.activeElement;
    drawer.querySelector(".drawer-body").innerHTML = html;
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    document.getElementById("scrim").hidden = false;
    drawer.querySelector(".drawer-close").focus();
  }
  function closeDrawer() {
    const drawer = document.getElementById("drawer");
    if (!drawer || !drawer.classList.contains("open")) return;
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    document.getElementById("scrim").hidden = true;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* Global search index */
  function searchIndex() {
    const p = data.project, items = [];
    p.featureBoard.forEach(f => items.push({ group: "Features", title: f.name, sub: STATE[f.state] + " · " + f.track, text: f.name + " " + f.technicalName + " " + f.detail, go: ["overview", f.name] }));
    (p.fighters || []).forEach(f => items.push({ group: "Fighters", title: f.name, sub: f.status, text: f.name + " " + f.moves.join(" ") + " " + f.note, go: ["fighters", f.id] }));
    data.stages.stages.forEach(s => items.push({ group: "Stages", title: s.name, sub: s.pickups + " pickups", text: s.name + " " + s.tagline + " " + s.highlights.join(" ") + " " + s.evidence.join(" "), go: ["stages", s.name] }));
    p.compatibility.forEach(c => items.push({ group: "MKT import", title: c.capability, sub: c.area + " · " + c.status, text: c.capability + " " + c.detail + " " + c.donor + " " + c.target, go: ["mkt", c.capability] }));
    data.ghidra.records.forEach(r => items.push({ group: "Ghidra", title: r.title, sub: r.address + " · " + r.category, text: r.title + " " + r.address + " " + r.detail, go: ["ghidra", r.address] }));
    data.readiness.rows.forEach(row => row.findings.forEach(f => items.push({ group: "Readiness", title: f[1], sub: row.name, text: f[1] + " " + f[2] + " " + f[3], go: ["readiness", f[1]] })));
    ["rom", "rdram"].forEach(space => data.memory[space].records.forEach(r => items.push({ group: space.toUpperCase(), title: r.owner, sub: r.range, text: r.id + " " + r.owner + " " + r.range + " " + r.notes, go: [space, r.id] })));
    data.patches.patches.forEach(pt => items.push({ group: "Patch sites", title: pt.owner, sub: pt.romSite + " · " + pt.class, text: pt.owner + " " + pt.romSite + " " + pt.context + " " + pt.expected + " " + pt.effect, go: ["rom", "patch:" + pt.id] }));
    return items;
  }

  function searchHits(index, query, perGroup = 5) {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    const terms = q.split(/\s+/);
    const groups = new Map();
    for (const item of index) {
      const hay = (item.title + " " + item.sub + " " + item.text).toLowerCase();
      if (!terms.every(t => hay.includes(t))) continue;
      const list = groups.get(item.group) || [];
      if (list.length < perGroup) list.push(item);
      groups.set(item.group, list);
    }
    return [...groups.entries()];
  }

  function mountSearch() {
    const input = document.getElementById("search");
    const box = document.getElementById("search-results");
    let index = null;
    const render = () => {
      index = index || searchIndex();
      const hits = searchHits(index, input.value);
      if (input.value.trim().length < 2) { box.hidden = true; return; }
      box.hidden = false;
      box.innerHTML = hits.length ? hits.map(([group, list]) => '<div class="search-group">' + esc(group) + "</div>" +
        list.map(h => '<button class="search-hit" type="button" data-go="' + attr(h.go[0]) + '" data-param="' + attr(h.go[1]) + '"><b>' + esc(h.title) + "</b><small>" + esc(h.sub) + "</small></button>").join("")).join("")
        : '<div class="search-empty">Nothing matches “' + esc(input.value) + "”.</div>";
    };
    input.addEventListener("input", render);
    input.addEventListener("focus", render);
    input.addEventListener("keydown", e => {
      if (e.key === "Escape") { box.hidden = true; input.blur(); }
      if (e.key === "Enter") { const first = box.querySelector(".search-hit"); if (first) first.click(); }
      if (e.key === "ArrowDown") { const first = box.querySelector(".search-hit"); if (first) { e.preventDefault(); first.focus(); } }
    });
    box.addEventListener("click", e => {
      const hit = e.target.closest(".search-hit");
      if (!hit) return;
      box.hidden = true; input.value = "";
      go(hit.dataset.go, hit.dataset.param);
    });
    box.addEventListener("keydown", e => {
      const hits = [...box.querySelectorAll(".search-hit")], i = hits.indexOf(document.activeElement);
      if (e.key === "ArrowDown" && i < hits.length - 1) { e.preventDefault(); hits[i + 1].focus(); }
      if (e.key === "ArrowUp") { e.preventDefault(); (i > 0 ? hits[i - 1] : input).focus(); }
      if (e.key === "Escape") { box.hidden = true; input.focus(); }
    });
    document.addEventListener("click", e => { if (!e.target.closest(".search")) box.hidden = true; });
    document.addEventListener("keydown", e => {
      if (e.key === "/" && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); input.focus(); }
      if (e.key === "Escape") closeDrawer();
    });
  }

  function start() {
    document.getElementById("drawer").querySelector(".drawer-close").addEventListener("click", closeDrawer);
    document.getElementById("scrim").addEventListener("click", closeDrawer);
    const p = data.project;
    document.getElementById("snapshot").innerHTML = "Snapshot " + esc(p.snapshot) + " · Randomizer <code>" + esc(p.sourceCommit.slice(0, 8)) + "</code> · Ghidra <code>" + esc(data.ghidra.sourceCommit.slice(0, 8)) + "</code>";
    mountSearch();
    W.addEventListener("hashchange", route);
    route();
  }

  W.Codex = { data, esc, rich, attr, hex, bytes, pct, wiki, repo, wikiLink, prLink, match, STATE, KIND, effortShare, view, views, go, parseHash, openDrawer, closeDrawer, searchIndex, searchHits, start };
})();
