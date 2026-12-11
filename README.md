# MKMSZR Project Atlas

[Open the Atlas](https://smeagol44.github.io/MKMSZR-Project-Atlas/)

An interactive reference for the Mortal Kombat Mythologies: Sub-Zero Randomizer (N64 USA Rev. 0 / NMYE). The [Randomizer Wiki](https://github.com/smeagol44/MKMSZ-Randomizer/tree/main/wiki) owns product and research status. The [Ghidra manifests](https://github.com/smeagol44/MKMSZ-Ghidra/tree/main/analysis) own the versioned metadata.

## December 10, 2026 snapshot

Reviewed [Randomizer PRs #204–241](https://github.com/smeagol44/MKMSZ-Randomizer/pulls?q=is%3Apr) and [Ghidra PRs #14–15](https://github.com/smeagol44/MKMSZ-Ghidra/pulls?q=is%3Apr). Randomizer draft #220 (enlarged sound bank) and Ghidra #14 were open at the snapshot; Atlas shows both in context.

- Randomizer source revision [`40963364ba6e`](https://github.com/smeagol44/MKMSZ-Randomizer/commit/40963364ba6ec02e03408f50f171651daf2253db)
- Ghidra source revision [`aaa499ccaf1d`](https://github.com/smeagol44/MKMSZ-Ghidra/commit/aaa499ccaf1d5d08260750571aeffdb4288508cf)

Highlights: 1.0 reached on 2026-11-30 (owner). Reptile, Rayden and Cyber Smoke joined Sektor as Fighter options, all built by the Special Move Recompile Engine. New options: Turn off randomizer (CHARSWAP'D), Minimap, Mana spark upgrades and Debug all powers. Cryo Overdrive, rope and ledge poses and the hitlag engine are tracked as proofs.

The update is targeted. Records outside the affected areas retain their prior evidence base. Each updated data file pins its upstream source revision.

## Views

Atlas uses the "Arcade Codex" layout (December 2026): a dark full-width page, a sticky header with every view and a global search (press `/`), and a side drawer for details. Body text is 15 px and nothing is smaller than 13 px. Every view has its own link, such as `#fighters/reptile`, `#ghidra/0x802EDF50` or `#rom/patch:prod-mana-recharge`. Old links (`#features`, `#compat`, `#research`) still work.

| View | What you can look up |
| --- | --- |
| Overview | 1.0 status and progress meters, the latest changes, the fighter roster, and a board of 50 feature cards in four columns (Shipping, In beta, In progress, Drawing board). Filter by track or scope; a card opens its details. Completion and effort points are editorial estimates. |
| Fighters | Sub-Zero, Sektor, Reptile, Rayden and Cyber Smoke: move list, build, evidence, progress notes, and the eight bounded proof milestones. |
| Stages | The eight main stages, 84 ordinary pickups, overlay identities, progression, safety boundaries and bounded checkpoint or materialization evidence. |
| MKT import | 28 translation capabilities with donor and host details. Filter by status or area, or search. |
| Ghidra | 627 selected navigation records from the pinned manifests, including 182 global function entries, 65 global symbols, 17 overlay functions and eight separately identified overlay images. Filter by type or scope; a row expands in place. |
| Readiness | A 15 × 40 heatmap of 600 qualitative units, with 126 decomp-ready, 144 partial, and 330 largely unknown. Click a subsystem to filter its named findings. |
| ROM | Bounded stock and generated ownership, exact guarded patch sites, a zoom of the MKMSZR high region, and the imported-fighter tail and minimap pack in 32 MiB output. The supported clean input is 16 MiB. |
| RDRAM | Physical memory ownership and the 16 KiB MKMSZR reservation, including the separate TURN, ATTACK, SPECIALS, JUMP and RUN display slices, the Mana modules, the minimap block and the conditional fighter loader. |

Ghidra’s October 9 local audit covered 623 exact checks with zero mismatches. The newer manifest entries await a fresh maintainer import and audit. The October 927/927 Wiki routing count measures a separate set of enumerated findings. The readiness heatmap has its own qualitative denominator.

ROM offsets, physical RDRAM and runtime VAs retain their own coordinates. KSEG0 and KSEG1 aliases refer to the same physical bytes. Conditional and historical proof ranges retain their scope. Unclassified bytes and empty selectors do not establish reusable capacity.

## Updating Atlas

1. Read Project Status, then the relevant Wiki owner and merged implementation or Ghidra manifests.
2. Update the affected data records and source revisions. Preserve evidence limits and stage scope.
3. Run `node validate-memory-data.mjs` from the repository root. It validates the data and runs `validate-codex-ui.mjs`, which checks the page wiring and renders every view against the data.
4. When a data or UI file changes, bump the `?v=` string on its `<script>`/`<link>` tag in `index.html` (and in `validate-codex-ui.mjs`) so GitHub Pages serves the new copy.

Code layout: `codex.css` (theme), `codex-core.js` (helpers, router, drawer, search), and one module per area: `codex-overview.js`, `codex-fighters.js` (Fighters and MKT import), `codex-stages.js`, `codex-research.js` (Ghidra and Readiness), `codex-memory.js` (ROM and RDRAM). The fighter roster is the `fighters` list in `project-data.js`.

The site is static. The Pages workflow publishes pushes to `main` with no build step or runtime dependencies.
