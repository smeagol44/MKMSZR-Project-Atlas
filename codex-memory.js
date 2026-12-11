// ROM and RDRAM ownership maps with guarded patch sites.
(function () {
  "use strict";
  const C = window.Codex, { esc, attr, rich, hex, bytes, wikiLink } = C;
  const M = C.data.memory, PT = C.data.patches.patches;

  const CLASS = {
    production: "Production / MKMSZR-owned", "fighter-conditional": "Imported-fighter builds only", retired: "Retired",
    unassigned: "Baseline unassigned capacity", "stock-known": "Stock known / protected", "stock-unknown": "Stock unknown / protected",
    "confirmed-free": "Confirmed reusable free", "candidate-free": "Candidate free", dynamic: "Dynamic / allocator-owned",
    "proof-only": "Proof-only footprint", "rejected/conflict": "Rejected / conflict", "alias/view": "Alias / view",
  };
  const CURRENT = new Set(["production", "stock-known", "stock-unknown", "confirmed-free", "candidate-free", "dynamic"]);
  const css = cls => "c-" + String(cls).replace("/", "-");
  const PALETTE = ["#2fb8e0", "#3f7cff", "#3ddc97", "#ffc94d", "#ff7a3d", "#b98cff", "#ff5fa2", "#67e0d0", "#9bd14b", "#e07ac9", "#f4e07a", "#7aa7ff"];
  const TAG = { optional: "optional", fighter: "fighter only" };

  function union(records) {
    const iv = records.map(r => [r.start, r.end]).sort((a, b) => a[0] - b[0]);
    let total = 0, s = null, e = null;
    for (const [x, y] of iv) { if (s === null) { s = x; e = y; } else if (x <= e) e = Math.max(e, y); else { total += e - s; s = x; e = y; } }
    return s === null ? total : total + e - s;
  }

  function stats(key) {
    const space = M[key], total = space.end - space.start;
    const covered = union(space.records.filter(r => CURRENT.has(r.class)));
    return {
      total, covered, unknown: Math.max(0, total - covered),
      production: union(space.records.filter(r => r.class === "production")),
      free: union(space.records.filter(r => r.class === "confirmed-free")),
      proof: union(space.records.filter(r => r.class === "proof-only")),
    };
  }

  function patchRange(key, p) {
    if (key === "rom" && Number.isFinite(p.romStart)) return [p.romStart, p.romEnd];
    if (key === "rdram" && Number.isFinite(p.physicalStart)) return [p.physicalStart, p.physicalEnd];
    return null;
  }

  function laneHtml(key, title, note, start, end, records, sel) {
    const span = end - start;
    return '<div class="lane"><div class="label">' + esc(title) + "<small>" + esc(note) + '</small></div><div><div class="strip' + (sel ? " has-sel" : "") + '">' +
      records.filter(r => r.end > start && r.start < end).map(r => {
        const a = Math.max(start, r.start), z = Math.min(end, r.end);
        return '<button type="button" class="' + css(r.class) + '" data-rec="' + attr(r.id) + '" aria-pressed="' + (r.id === sel) + '" title="' + attr(r.owner + " · " + r.range) + '" style="left:' + ((a - start) / span * 100).toFixed(4) + "%;width:" + ((z - a) / span * 100).toFixed(4) + '%"></button>';
      }).join("") + '</div><div class="axis"><span>' + hex(start) + "</span><span>" + hex(end) + "</span></div></div></div>";
  }

  /* Breakdown of a focus range into named slices and gaps */
  function slicesFor(key) {
    const space = M[key];
    if (key === "rom") {
      const start = 0xF00000, end = 0x1000000;
      const recs = space.records.filter(r => r.class === "production" && r.start >= start && r.end <= end).sort((a, b) => a.start - b.start);
      return { start, end, zoom: [0xF68000, 0xF6E000, "Module cluster · 0xF68000..0xF6E000"], title: "High ROM · 0xF00000..0x1000000", gapLabel: "Unclassified gap", gapNote: "Not established as reusable space", items: recs.map(r => ({ rec: r, title: r.owner, tone: "production" })) };
    }
    const start = 0x1AF420, end = 0x1B3420;
    const optional = new Set(["rdram.production.toasty_module", "rdram.production.progression_flash"]);
    let recs = space.records.filter(r => (r.class === "production" || r.class === "fighter-conditional") && r.start >= start && r.end <= end && r.id !== "rdram.production.expansion_pool");
    recs = recs.filter(r => !recs.some(o => o !== r && o.start <= r.start && o.end >= r.end && (o.end - o.start) > (r.end - r.start)));
    const items = [];
    for (const r of recs.sort((a, b) => a.start - b.start)) {
      if (r.id === "rdram.production.controls_extension" && space.controlsSlices) {
        space.controlsSlices.forEach(sl => items.push({ rec: { ...r, id: r.id + "#" + sl.id, start: sl.start, end: sl.end, range: "[" + hex(sl.start, 6) + ", " + hex(sl.end, 6) + ")", owner: sl.title + " controls", notes: sl.description + ". " + sl.notes + " Canonical owner: " + r.id + "." }, title: sl.title + " controls", tone: "mandatory", view: true }));
        continue;
      }
      items.push({ rec: r, title: r.owner, tone: r.class === "fighter-conditional" ? "fighter" : optional.has(r.id) ? "optional" : "mandatory" });
    }
    return { start, end, title: "Reservation · 0x1AF420..0x1B3420", gapLabel: "Reserved, unassigned", gapNote: "Held for MKMSZR; not generic free memory", items };
  }

  function breakdownHtml(key, sel) {
    const b = slicesFor(key), parts = [];
    let cursor = b.start;
    b.items.forEach((it, i) => { it.color = PALETTE[i % PALETTE.length]; });
    for (const it of b.items) {
      if (it.rec.start > cursor) parts.push({ gap: [cursor, it.rec.start] });
      parts.push(it);
      cursor = Math.max(cursor, it.rec.end);
    }
    if (cursor < b.end) parts.push({ gap: [cursor, b.end] });
    const gapCss = key === "rom" ? "c-unknown" : "c-reserved";
    const strip = (lo, hi) => {
      const span = hi - lo;
      return '<div class="strip' + (sel ? " has-sel" : "") + '" style="height:40px">' + parts.map(p => {
        let [a, z] = p.gap || [p.rec.start, p.rec.end];
        if (z <= lo || a >= hi) return "";
        a = Math.max(a, lo); z = Math.min(z, hi);
        const pos = 'left:' + ((a - lo) / span * 100).toFixed(4) + "%;width:" + ((z - a) / span * 100).toFixed(4) + "%";
        return p.gap ? '<button type="button" class="' + gapCss + '" tabindex="-1" title="' + attr(b.gapLabel + " · " + bytes(z - a)) + '" style="' + pos + '"></button>'
          : '<button type="button" data-rec="' + attr(p.rec.id) + '" aria-pressed="' + (p.rec.id === sel) + '" title="' + attr(p.title + " · " + bytes(p.rec.end - p.rec.start)) + '" style="' + pos + ";background:" + p.color + '"></button>';
      }).join("") + '</div><div class="axis"><span>' + hex(lo) + "</span><span>" + hex(hi) + "</span></div>";
    };
    const gapTotal = parts.filter(p => p.gap).reduce((n, p) => n + p.gap[1] - p.gap[0], 0);
    const used = it => it.rec.end - it.rec.start;
    const mandatory = b.items.filter(i => i.tone === "mandatory" || i.tone === "production").reduce((n, i) => n + used(i), 0);
    const optional = b.items.filter(i => i.tone === "optional" || i.tone === "fighter").reduce((n, i) => n + used(i), 0);
    const summary = key === "rdram"
      ? '<div class="kpis" style="margin-top:10px"><div class="kpi"><b>16 KiB</b><span>Reserved below the stock arena floor</span></div><div class="kpi"><b>' + bytes(mandatory) + "</b><span>Always allocated</span></div><div class=\"kpi\"><b>" + bytes(optional) + '</b><span>Optional: Toasty, Power Upgrade flash, fighter loader</span></div><div class="kpi warn"><b>' + bytes(gapTotal) + "</b><span>Reserved, unassigned</span></div></div>"
      : '<div class="kpis" style="margin-top:10px"><div class="kpi"><b>' + bytes(mandatory) + "</b><span>Production use in high ROM</span></div><div class=\"kpi warn\"><b>" + bytes(gapTotal) + "</b><span>Unclassified gaps (not free)</span></div></div>";
    return '<div class="lanes"><div class="lane"><div class="label">' + esc(b.title) + "<small>" + (key === "rom" ? "whole range" : "every byte of the reservation") + "</small></div><div>" + strip(b.start, b.end) + "</div></div>" +
      (b.zoom ? '<div class="lane"><div class="label">' + esc(b.zoom[2]) + "<small>zoomed: where the modules sit</small></div><div>" + strip(b.zoom[0], b.zoom[1]) + "</div></div>" : "") + "</div>" + summary +
      '<div class="breakdown">' + b.items.map(it => '<button type="button" class="slice" data-rec="' + attr(it.rec.id) + '" aria-pressed="' + (it.rec.id === sel) + '"><i style="background:' + it.color + '"></i><span><b>' + esc(it.title) + "</b><small>" + esc(it.rec.range) + (TAG[it.tone] ? " · " + TAG[it.tone] : "") + '</small></span><span class="size">' + bytes(used(it)) + "</span></button>").join("") + "</div>";
  }

  function recordsListHtml(key, s) {
    const q = s.q.trim().toLowerCase(), space = M[key];
    const recs = space.records.filter(r => (s.cls === "all" || r.class === s.cls) && C.match(r, q));
    const patches = s.patches ? PT.filter(p => (s.cls === "all" || p.class === s.cls) && C.match(p, q)) : [];
    if (!recs.length && !patches.length) return '<p class="empty">No records match.</p>';
    return recs.map(r => '<button type="button" class="rec" data-rec="' + attr(r.id) + '" aria-pressed="' + (r.id === s.sel) + '"><i class="' + css(r.class) + '"></i><code>' + esc(r.range) + "</code><span>" + esc(r.owner) + '</span><span class="sz">' + bytes(r.end - r.start) + "</span></button>").join("") +
      (patches.length ? '<div class="search-group" style="padding:10px 12px 4px">Guarded patch sites · ' + patches.length + "</div>" : "") +
      patches.map(p => { const pr = patchRange(key, p); return '<button type="button" class="rec patch" data-patch="' + attr(p.id) + '" aria-pressed="' + ("patch:" + p.id === s.sel) + '"><i class="' + css(p.class) + '"></i><code>' + esc(key === "rdram" && pr ? hex(pr[0], 6) : p.romSite) + "</code><span>" + esc(p.owner) + '</span><span class="sz">' + (pr ? bytes(pr[1] - pr[0]) : "—") + "</span></button>"; }).join("");
  }

  function recordDetailHtml(key, r) {
    if (!r) return '<span class="pill st-future">Nothing selected</span><h2>Select a record</h2><p class="muted">Pick a bar, a slice or a row. Unknown space is never treated as free.</p>';
    return '<span class="pill" style="background:rgba(255,255,255,.06)"><i class="' + css(r.class) + '" style="width:10px;height:10px;border-radius:3px;display:inline-block"></i>' + esc(CLASS[r.class] || r.class) + "</span><h2>" + esc(r.owner) + '</h2><p class="mono" style="color:#cfe7ff">' + esc(r.range) + " · " + bytes(r.end - r.start) + "</p>" +
      '<p>' + rich(r.notes) + '</p><div class="facts">' + [["Scope", r.scope], ["Lifecycle", r.lifecycle], ["Evidence", r.evidence], ["Production safe", r.production_safe], ["Guard / reference", r.reference], ["Record id", r.id]].concat(r.aliases ? [["Aliases", r.aliases]] : [])
        .map(([k, v]) => '<div class="fact"><b>' + k + "</b><span>" + esc(v) + "</span></div>").join("") + '</div><div class="links">' + wikiLink("Memory-and-Allocation-Map.md", "Memory and Allocation Map") + "</div>";
  }

  function patchDetailHtml(key, p) {
    const pr = patchRange(key, p);
    return '<span class="pill ' + (p.class === "production" ? "st-production" : p.class === "retired" ? "st-future" : "st-proof") + '">' + esc(p.class) + " patch site</span><h2>" + esc(p.owner) + '</h2><p class="mono" style="color:#ffd9a8">' + esc(p.romSite) + (p.romExact === false ? " (first of several sites)" : "") + "</p>" +
      '<div class="facts">' + [["Context / VA", p.context], ["Expected / guard", p.expected], ["Replacement / effect", p.effect], ["Span", pr ? bytes(pr[1] - pr[0]) : "—"], ["Source", p.source]]
        .map(([k, v]) => '<div class="fact"><b>' + k + "</b><span>" + rich(v) + "</span></div>").join("") + '</div><div class="links">' + wikiLink("Address-and-Patch-Site-Registry.md", "Patch-site registry") + "</div>";
  }

  function headHtml(key) {
    const s = stats(key), rom = key === "rom";
    const k = (v, l, c) => '<div class="kpi ' + (c || "") + '"><b>' + v + "</b><span>" + l + "</span></div>";
    return '<div class="view-head"><div><h1>' + (rom ? "ROM map" : "RDRAM map") + "</h1><p>" +
      (rom ? "The supported clean image is 16 MiB; generated output is up to 32 MiB. Bounded ownership, exact patch sites and the imported-fighter tail."
        : "Physical RDRAM, 4 MiB. KSEG0 and KSEG1 are aliases of the same bytes. The MKMSZR reservation is exactly 16 KiB at physical 0x1AF420..0x1B3420.") +
      '</p></div><div class="source-line">Memory map <code>' + esc(M.sourceCommit.slice(0, 12)) + "</code> · " + wikiLink("Memory-and-Allocation-Map.md", "canonical map") + "</div></div>" +
      '<div class="kpis">' + k(bytes(s.covered), "Classified ownership · " + (s.covered / s.total * 100).toFixed(1) + "%") + k(bytes(s.unknown), "Unclassified, not assumed free", "warn") + k(bytes(s.production), "MKMSZR production-owned") +
      k(bytes(s.free), "Proven reusable free", s.free ? "good" : "") + k(bytes(s.proof), "Proof-only footprints") + k(M[key].records.length + " / " + PT.length, "Records / patch sites") + "</div>" +
      '<p class="note ember" style="margin-top:10px"><b>Knowledge ≠ allocation.</b> Unknown bytes are not free, proof footprints are not production allocations, and empty selectors do not establish reusable capacity.</p>';
  }

  function lanesHtml(key, sel) {
    const space = M[key], current = space.records.filter(r => CURRENT.has(r.class));
    if (key === "rom") {
      const generated = space.records.filter(r => r.start >= 0x1000000 && r.class !== "proof-only");
      return laneHtml(key, "Whole image · 32 MiB", "current ownership", space.start, space.end, current, sel) +
        laneHtml(key, "Generated · 16–32 MiB", "stage slots, HUD, fighter, minimap", 0x1000000, 0x2000000, generated, sel) +
        laneHtml(key, "Proof footprints", "not ownership", space.start, space.end, space.records.filter(r => r.class === "proof-only" || r.class === "retired"), sel);
    }
    return laneHtml(key, "Whole 4 MiB", "current ownership", space.start, space.end, current, sel) +
      laneHtml(key, "Low RDRAM · 0..1 MiB", "stock tables and in-place edits", 0, 0x100000, current, sel);
  }

  function mountSpace(key) {
    const st = { cls: "all", q: "", patches: true, sel: "" };
    let root = null;
    const classes = () => [...new Set(M[key].records.map(r => r.class))];
    function renderMaps() {
      root.querySelector(".mm-lanes").innerHTML = lanesHtml(key, st.sel);
      root.querySelector(".mm-break").innerHTML = breakdownHtml(key, st.sel);
    }
    function renderList() { root.querySelector(".mm-list").innerHTML = recordsListHtml(key, st); }
    function renderDetail() {
      const d = root.querySelector(".mm-detail");
      if (st.sel.startsWith("patch:")) d.innerHTML = patchDetailHtml(key, PT.find(p => p.id === st.sel.slice(6)));
      else {
        let r = M[key].records.find(x => x.id === st.sel);
        if (!r && st.sel.includes("#")) r = slicesFor(key).items.map(i => i.rec).find(x => x.id === st.sel);
        d.innerHTML = recordDetailHtml(key, r);
      }
    }
    function select(id) { st.sel = id; renderMaps(); renderList(); renderDetail(); }
    function chipsHtml() {
      return '<button class="chip" type="button" data-cls="all" aria-pressed="' + (st.cls === "all") + '">All<b>' + M[key].records.length + "</b></button>" +
        classes().map(c => '<button class="chip" type="button" data-cls="' + attr(c) + '" aria-pressed="' + (st.cls === c) + '"><i class="' + css(c) + '" style="display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px"></i>' + esc(CLASS[c] || c) + "<b>" + M[key].records.filter(r => r.class === c).length + "</b></button>").join("");
    }
    return {
      title: key === "rom" ? "ROM map" : "RDRAM map",
      mount(r) {
        root = r;
        root.innerHTML = headHtml(key) + '<h2 class="sec">Map <small>select any segment</small></h2><div class="panel"><div class="lanes mm-lanes"></div></div>' +
          '<h2 class="sec">' + (key === "rom" ? "Where MKMSZR uses cartridge expansion space" : "What the reservation holds") + '</h2><div class="panel mm-break"></div>' +
          '<h2 class="sec">Exact records</h2><div class="toolbar"><div class="chips mm-chips">' + chipsHtml() + '</div></div><div class="toolbar"><input class="grow mm-q" type="search" placeholder="Search records and patch sites: minimap, 0x8005CBC4, Toasty…" aria-label="Search records"><label class="check"><input type="checkbox" class="mm-patches" checked> Include ' + PT.length + ' patch sites</label></div>' +
          '<div class="records"><div class="list mm-list"></div><aside class="panel detail mm-detail"></aside></div>';
        renderMaps(); renderList(); renderDetail();
        root.querySelector(".mm-q").addEventListener("input", e => { st.q = e.target.value; renderList(); });
        root.querySelector(".mm-patches").addEventListener("change", e => { st.patches = e.target.checked; renderList(); });
        root.addEventListener("click", e => {
          const chip = e.target.closest("[data-cls]");
          if (chip) { st.cls = chip.dataset.cls; root.querySelector(".mm-chips").innerHTML = chipsHtml(); renderList(); return; }
          const rec = e.target.closest("[data-rec]");
          if (rec) { history.replaceState(null, "", "#" + key + "/" + encodeURIComponent(rec.dataset.rec)); select(rec.dataset.rec); return; }
          const p = e.target.closest("[data-patch]");
          if (p) { history.replaceState(null, "", "#" + key + "/" + encodeURIComponent("patch:" + p.dataset.patch)); select("patch:" + p.dataset.patch); }
        });
      },
      select(param) {
        if (!param) return;
        select(param);
        const el = root.querySelector('.mm-list [aria-pressed="true"]');
        if (el) { el.scrollIntoView({ block: "nearest" }); root.querySelector(".mm-detail").scrollIntoView({ block: "nearest" }); }
      },
      html: { stats, slicesFor, breakdownHtml, recordsListHtml, recordDetailHtml, patchDetailHtml, lanesHtml },
    };
  }

  C.view("rom", mountSpace("rom"));
  C.view("rdram", mountSpace("rdram"));
})();
