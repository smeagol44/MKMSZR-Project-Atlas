// December 10 refresh (Randomizer PRs #204–241, Ghidra #14–15). Unchanged records retain the previous Atlas evidence base.
window.MKMSZ_PROJECT_DATA = {
  "snapshot": "2026-12-10",
  "sourceCommit": "40963364ba6ec02e03408f50f171651daf2253db",
  "featureBoard": [
    {
      "group": "Core",
      "name": "Safe ROM Patching",
      "state": "production",
      "kind": "have",
      "detail": "Supported-ROM validation, separate output, guarded writes, and N64 checksum update are production behavior. The target accepts standard .z64, .v64, and .n64 byte orders, normalizes them to canonical big-endian .z64, and still validates the exact supported USA Rev. 0 content before patching.",
      "source": "Project-Status.md",
      "technicalName": "Guarded clean-ROM patching",
      "track": "Core",
      "scope": "1.0",
      "effort": 3,
      "completion": 1
    },
    {
      "group": "Core",
      "name": "Native Runtime",
      "state": "production",
      "kind": "have",
      "detail": "The production arena floor now reserves 16 KiB for MKMSZR. Runtime V2 owns the first 1 KiB and a bounded build-time expansion pool owns the remaining 15 KiB; the reservation is runtime-confirmed across all eight safe stages.",
      "source": "Project-Status.md",
      "technicalName": "Native Runtime V2",
      "track": "Core",
      "scope": "1.0",
      "effort": 6,
      "completion": 1,
      "introduced": "Runtime V2"
    },
    {
      "group": "Flow",
      "name": "Stage Select",
      "state": "production",
      "kind": "have",
      "detail": "Compact eight-stage selector and title-blue cursor are Runtime-confirmed; accepted v03a MOVE-sound presentation passed its initial bounded test. Later Fortress audio Traces 7–11 isolate a timing-sensitive helper-associated effect: disabling the whole helper removes sustained failures in one control, but muting its sound or preserving s0 does not. Audio root cause Pending; do not call v03a exhaustively safe.",
      "source": "Project-Status.md",
      "technicalName": "Safe Stage Select",
      "track": "Core",
      "scope": "1.0",
      "effort": 3,
      "completion": 1,
      "introduced": "v03a"
    },
    {
      "group": "Items",
      "name": "Persistent Pickups",
      "state": "beta",
      "kind": "have",
      "detail": "Representative collect/restore coverage exists in all eight main stages; all 84 ordinary records are cataloged.",
      "source": "Project-Status.md",
      "technicalName": "Ordinary pickup persistence",
      "track": "Core",
      "scope": "1.0",
      "effort": 6,
      "completion": 1
    },
    {
      "group": "Items",
      "name": "Seeded Item Shuffle",
      "state": "beta",
      "kind": "have",
      "detail": "The shared browser/CLI path builds a deterministic 85-check global layout: 84 ordinary pickups plus the Temple scripted special check. Destination-safe materialization preserves location-owned checkpoint/activation semantics while reward identity moves globally. The shared 85-check generator/materializer is integrated and implementation-complete; representative cross-stage/full-seed acceptance remains bounded, and the 1.0 release is still blocked by Inventory/audio.",
      "source": "Project-Status.md",
      "technicalName": "85-check global seeded item shuffle",
      "track": "Core",
      "scope": "1.0",
      "effort": 5,
      "completion": 1
    },
    {
      "group": "Inventory",
      "name": "Four Inventory Boxes",
      "state": "beta",
      "kind": "have",
      "detail": "Left/Right switches across all four boxes in Items, including wraparound and empty boxes. The key-to-stage map now lives in shared file 0x1A, clear of the stock password handler’s writes. The optional Start with all stage keys debug setting seeds 21 credentials across the four boxes on a fresh run.",
      "source": "Project-Status.md",
      "technicalName": "Four inventory boxes",
      "track": "Core",
      "scope": "1.0",
      "effort": 5,
      "completion": 1
    },
    {
      "group": "Progression",
      "name": "Powers as Pickups",
      "state": "beta",
      "kind": "have",
      "detail": "ON uses Power Upgrade items and native new-power feedback. OFF retains earned combat XP and persists it through MKSV +0x44. Both use the common 20,000-XP maximum. OFF has no stage-specific XP caps. Required powers still configures the independent Fortress gate.",
      "source": "XP-and-Progression.md",
      "technicalName": "POWERS AS PICKUPS: ON / OFF",
      "track": "Core",
      "scope": "1.0",
      "effort": 5,
      "completion": 1,
      "introduced": "v23 nonblocking Power feedback"
    },
    {
      "group": "Progression",
      "name": "Required Power Upgrades",
      "state": "beta",
      "kind": "have",
      "detail": "Build-time Fortress-gate setting. VANILLA preserves the stock 5100-XP requirement; CUSTOM accepts 0..9; SEED deterministically selects 0..9 from its own namespace and is the browser default. The solver enforces the selected shuffled-upgrade requirement when pickup mode is ON, and the native Inventory HUD shows current/required Power status.",
      "source": "XP-and-Progression.md",
      "technicalName": "REQUIRED POWER UPGRADES: VANILLA / CUSTOM / SEED",
      "track": "Core",
      "scope": "1.0",
      "effort": 4,
      "completion": 1
    },
    {
      "group": "Progression",
      "name": "Shuffled Power Order",
      "state": "beta",
      "kind": "have",
      "detail": "The shared browser/CLI product exposes deterministic nine-slot Power order shuffling and the browser defaults it ON. Gameplay gates and native Power Ups icon/help presentation stay synchronized, with only the Ice Shatter freezing prerequisite; Slide and Super Slide may appear in either order. The generalized nine-slot mechanism and product integration are complete and Runtime-confirmed on the accepted bounded route.",
      "source": "XP-and-Progression.md",
      "technicalName": "SHUFFLE POWER PROGRESSION: OFF / ON",
      "track": "Core",
      "scope": "1.0",
      "effort": 3,
      "completion": 1,
      "introduced": "power-order v04 + shared product integration"
    },
    {
      "group": "UI",
      "name": "In-Game Settings",
      "state": "beta",
      "kind": "have",
      "detail": "The shared browser/CLI builder includes the Runtime-confirmed v02 GAME SETTINGS composition: TURN, ATTACK, SPECIALS, JUMP, RUN, EXIT. ATTACK and SPECIALS offer CLASSIC / MODERN; JUMP offers DPAD / BUTTON when both are MODERN; RUN offers HOLD / AUTO. The menu/frontend feature is complete; the separate Earth-boss TURN edge belongs to Turn Lock.",
      "source": "Project-Status.md",
      "technicalName": "Native GAME SETTINGS menu",
      "track": "QoL",
      "scope": "extra",
      "effort": 2,
      "completion": 1,
      "introduced": "controls/CI4 v02 composition"
    },
    {
      "group": "Controls",
      "name": "Turn Lock",
      "state": "beta",
      "kind": "have",
      "detail": "Every generated ROM now includes TURN controls. TOGGLE is the vanilla default; LOCK uses the accepted v10 world-direction/facing-lock model, preserves held-Turn backpedal, and temporarily defers to stock forced-facing policy without changing the saved preference. Earth boss type 0x19 remains outside the runtime claim.",
      "source": "Project-Status.md",
      "technicalName": "TURN: TOGGLE / LOCK",
      "track": "QoL",
      "scope": "extra",
      "effort": 2,
      "completion": 0.8,
      "introduced": "TURN v10"
    },
    {
      "group": "UI",
      "name": "Inventory Box Indicator",
      "state": "production",
      "kind": "have",
      "detail": "BOX 1 2 3 4 with the active box in Ice Blue (style B, the owner's pick from rendered mock-ups, 2026-11-30). The routine runs from the Runtime V2 tail through a trampoline at 0x800AEE24. Implementation/CI-confirmed; accepted by the owner.",
      "source": "Project-Status.md",
      "technicalName": "Native box indicator",
      "track": "QoL",
      "scope": "extra",
      "effort": 1,
      "completion": 1,
      "introduced": "Style B · PR #231"
    },
    {
      "group": "Presentation",
      "name": "Boot Branding",
      "state": "production",
      "kind": "have",
      "detail": "Custom legal-screen presentation and deterministic phrase namespace are runtime-confirmed.",
      "source": "Project-Status.md",
      "technicalName": "Boot branding + seeded phrase",
      "track": "4Fun",
      "scope": "extra",
      "effort": 1,
      "completion": 1
    },
    {
      "group": "Presentation",
      "name": "Randomizer Title Screen",
      "state": "beta",
      "kind": "have",
      "detail": "The selected fighter supplies the title art; supported outfit colors tint the title. The browser/CLI integrate the fighter-aware title. Runtime evidence for the newer title and pose follow-ups is pending.",
      "source": "Presentation-and-Branding.md",
      "technicalName": "Randomizer title branding",
      "track": "4Fun",
      "scope": "extra",
      "effort": 2,
      "completion": 1,
      "introduced": "2026-09-29 accepted design"
    },
    {
      "group": "Presentation",
      "name": "Outfit Colors",
      "state": "production",
      "kind": "have",
      "detail": "Static color modes remain available, including imported-fighter recoloring. Rainbow was retired on November 9 because its loader and the imported fighter share the file-0x87 hooks.",
      "source": "Project-Status.md",
      "technicalName": "Outfit recoloring",
      "track": "4Fun",
      "scope": "extra",
      "effort": 2,
      "completion": 1,
      "introduced": "compact-tail v01"
    },
    {
      "group": "Product",
      "name": "Shared Web / CLI Builder",
      "state": "beta",
      "kind": "have",
      "detail": "Both surfaces use the guarded patch core and agree byte for byte on the tested Sektor build. PR #182 sped up a measured Python build by about 11× through faster change reporting and cached resource decompression.",
      "source": "Web-Patcher-and-Product.md",
      "technicalName": "Browser / CLI shared patch core",
      "track": "Core",
      "scope": "1.0",
      "effort": 5,
      "completion": 1,
      "introduced": "PRs #142, #144, #145"
    },
    {
      "group": "Product",
      "name": "Browser Patcher Experience",
      "state": "production",
      "kind": "have",
      "detail": "Three-column desktop layout: Game files, Fighter & title, Seed & modes, Randomizer Features, Run Settings, Default Game Settings and Debug options, all visible by default and stacked on narrow screens. Compact rows with visible on/off labels; animated ice shards in the header (static with reduced motion). The Swap character window shows MKT's select screen decoded from the user's donor.",
      "source": "Web-Patcher-and-Product.md",
      "technicalName": "Responsive browser patcher UX / preflight validation",
      "track": "QoL",
      "scope": "extra",
      "effort": 2,
      "completion": 1,
      "introduced": "PR #233, #237"
    },
    {
      "group": "1.0",
      "name": "Cross-Stage Item Placement",
      "state": "beta",
      "kind": "have",
      "detail": "Global materialization is integrated into the shared browser/CLI pipeline. The destination-aware dispatcher, immediate re-mask path, Temple special-check award wrapper, and Prison credential reconstruction live at 0x801B2310..0x801B28EF / ROM 0xF6AAF0..0xF6B0CF, after progression flash and before Toasty audio. Wrapper semantics are Runtime-confirmed bounded and the corrected relocated composition is integrated; final whole-product validation is tracked separately.",
      "source": "1.0-Requirements-and-Roadmap.md",
      "technicalName": "Global cross-stage item materialization",
      "track": "Core",
      "scope": "1.0",
      "effort": 10,
      "completion": 1,
      "introduced": "materializer v03 integration proof"
    },
    {
      "group": "1.0",
      "name": "Global Item Shuffle",
      "state": "beta",
      "kind": "have",
      "detail": "Implemented global-v2 generator permutes all 85 checks in one deterministic logical run. Clean input remains 16 MiB; generated output expands to 32 MiB and owns eight 1 MiB destination-resource slots at 0x01000000..0x017FFFFF.",
      "source": "1.0-Requirements-and-Roadmap.md",
      "technicalName": "Deterministic global shuffle",
      "track": "Core",
      "scope": "1.0",
      "effort": 8,
      "completion": 1
    },
    {
      "group": "1.0",
      "name": "Deterministic Retry Logic",
      "state": "beta",
      "kind": "have",
      "detail": "Implemented deterministic retry model advances through an explicit attempt namespace with a 10,000-attempt product ceiling. Accepted output records the successful attempt index.",
      "source": "1.0-Requirements-and-Roadmap.md",
      "technicalName": "Deterministic retry attempts",
      "track": "Core",
      "scope": "1.0",
      "effort": 4,
      "completion": 1
    },
    {
      "group": "1.0",
      "name": "Seed Solvability",
      "state": "beta",
      "kind": "have",
      "detail": "Global-v2 fixed-point validation checks the selected completion policy before emission. ALL-85 requires every check reachable; GAME-BEATABLE requires all 21 credentials plus the configured shuffled Power Upgrade count when pickup mode is ON. The solver feature is complete; final end-to-end release validation is tracked separately.",
      "source": "1.0-Requirements-and-Roadmap.md",
      "technicalName": "Whole-run solvability solver",
      "track": "Core",
      "scope": "1.0",
      "effort": 10,
      "completion": 1
    },
    {
      "group": "1.0",
      "name": "Randomizer HUD",
      "state": "beta",
      "kind": "have",
      "detail": "The Inventory HUD shows colored STG# credential labels, item titles, streamed portraits, the eight-stage STG CHECKS KEYS table, REQUIRED POWERS X/Y and XX/85 (v21), with nonblocking Power feedback (v23). Since 2026-11-30 Wind key labels follow progression order (WIND2 = Triangle, WIND3 = Three Bars), and the HUD reloads its lazily loaded data block when the allocator has freed it, which fixed the Inventory hang after Bridge's dinosaur (Runtime-confirmed bounded, v24).",
      "source": "1.0-Requirements-and-Roadmap.md",
      "technicalName": "Full native randomizer HUD",
      "track": "Core",
      "scope": "1.0",
      "effort": 8,
      "completion": 1,
      "introduced": "Inventory HUD v21 + Power feedback v23; PR #227, #230"
    },
    {
      "group": "Lifecycle",
      "name": "Run Health & Resources",
      "state": "beta",
      "kind": "have",
      "detail": "The v06 policy preserves configured health and resources across the supported lifecycle routes. Transport v07 keeps the same policy and module bounds while using t9/t8 and a stack spill to avoid k0/k1 clobber across interrupts. The maintainer validated the v07 proof on a bounded route.",
      "source": "Persistence-Inventory-and-Lifecycle.md",
      "technicalName": "HP / LIVES / CONTINUES + Persistent HP",
      "track": "Core",
      "scope": "1.0",
      "effort": 7,
      "completion": 1,
      "introduced": "lifecycle v06"
    },
    {
      "group": "Lifecycle",
      "name": "New Run Reset",
      "state": "beta",
      "kind": "have",
      "detail": "Runtime-confirmed in lifecycle v06 on the accepted route. True final no-continues Game Over clears MKMSZR run state, inventory/progression authority, and Temple special-check persistence while preserving all five GAME SETTINGS preferences. The next run restores configured difficulty/lives/continues, full HP, and starter inventory.",
      "source": "Persistence-Inventory-and-Lifecycle.md",
      "technicalName": "Game Over / new-run reset",
      "track": "Core",
      "scope": "1.0",
      "effort": 4,
      "completion": 1,
      "introduced": "lifecycle v06"
    },
    {
      "group": "Lifecycle",
      "name": "Difficulty Setting",
      "state": "beta",
      "kind": "have",
      "detail": "Difficulty is a build-time run setting from Very Easy through Very Hard, defaulting to Very Hard. The lifecycle-owned difficulty path is validated in the current product; the recent apparent difficulty issue was traced to a different selected difficulty rather than a lifecycle defect.",
      "source": "1.0-Requirements-and-Roadmap.md",
      "technicalName": "DIFFICULTY: VERY EASY → VERY HARD",
      "track": "Core",
      "scope": "1.0",
      "effort": 3,
      "completion": 1,
      "introduced": "lifecycle v06"
    },
    {
      "group": "Items",
      "name": "Temple Special Check",
      "state": "beta",
      "kind": "have",
      "detail": "The 1.0 policy is resolved: logical Map item 0x0D is excluded from the reward pool, while the scripted Temple location remains the 85th global check. Runtime-confirmed v02 preserves elevator/rope progression and persistence; global-v2 now assigns arbitrary logical rewards through the established Temple award wrapper without moving the location-owned progression path. The Temple-specific acceptance criterion is satisfied; final global-run integration is tracked separately.",
      "source": "1.0-Requirements-and-Roadmap.md",
      "technicalName": "Temple scripted special check",
      "track": "Core",
      "scope": "1.0",
      "effort": 4,
      "completion": 1,
      "introduced": "Temple v02"
    },
    {
      "group": "Research",
      "name": "Cross-Stage Item Research",
      "state": "proof",
      "kind": "want",
      "detail": "Bounded proofs established external-to-embedded conversion, multi-import visuals, destination-owned checkpoint/state semantics, foreign-key masking, and boss-trigger reward separation. Those mechanics now feed the merged global materializer and 85-check generator; the current helper allocation is 0x801B2310..0x801B28EF after the Toasty-collision correction.",
      "source": "Project-Status.md",
      "technicalName": "Cross-stage item materialization / masking",
      "track": "Core",
      "scope": "extra",
      "effort": 4,
      "completion": 1,
      "introduced": "bounded materializer proof line"
    },
    {
      "group": "Enemies",
      "name": "Enemy Randomization",
      "state": "partial",
      "kind": "want",
      "detail": "Experimental implementation with bounded stage-specific evidence. The web setting defaults off. Project Status defers this workstream for reimplementation.",
      "source": "Enemy-Randomization.md",
      "technicalName": "ENEMY RANDOMIZATION: OFF / ON",
      "track": "4Fun",
      "scope": "extra",
      "effort": 5,
      "completion": 0.76,
      "introduced": "ENEMYPLAN05 representative proof"
    },
    {
      "group": "Fighters",
      "name": "Sektor Fighter Swap",
      "state": "beta",
      "kind": "have",
      "detail": "Swap character on the web or --fighter sektor in the CLI (MKT N64 USA Rev. 2 donor). Since 2026-11-27 (SMRE step 3) Sektor is built from his description fighters/sektor.json: body, MKT throw and combos, and teleport uppercut, straight, double and homing missiles written by SMRE (Sektor SMRE proofs v01–v15, Runtime-confirmed bounded). Slots, costs, the Super Slide tier, help, icons and outfit are the product's. Every imported fighter also gets Cryo Overdrive. The product ROM's own runtime check is Pending; the legacy build stays frozen as sektor-legacy.",
      "source": "Fighter-Recompiler-Status.md",
      "technicalName": "FighterSwapPatch / fighters/sektor.json",
      "track": "4Fun",
      "scope": "extra",
      "effort": 6,
      "completion": 0.9,
      "introduced": "PR #219"
    },
    {
      "group": "Presentation",
      "name": "Toasty Voice",
      "state": "production",
      "kind": "have",
      "detail": "The genuine donor voice uses a dedicated MKMSZ audio route while stock pickup audio remains unchanged. The accepted v02 controls/CI4 Toasty composition is runtime-confirmed on the tested route.",
      "source": "Project-Status.md",
      "technicalName": "Donor-backed Toasty audio",
      "track": "4Fun",
      "scope": "extra",
      "effort": 1,
      "completion": 1,
      "introduced": "v46 / v47 composition"
    },
    {
      "group": "Presentation",
      "name": "Toasty Pop-In",
      "state": "production",
      "kind": "have",
      "detail": "The 78x85 lower-right presentation still uses nine CI4 (16-color) slices and a 16-entry palette, but production now stores the exact padded source through compact RLE plus a tiny native decoder. The Runtime-confirmed module is 0x1132 (4,402 bytes) at 0x801B1000..0x801B2131, reclaiming 3,262 bytes inside the existing 16 KiB reservation; production probability remains 8%.",
      "source": "Project-Status.md",
      "technicalName": "Donor-backed Toasty visual",
      "track": "4Fun",
      "scope": "extra",
      "effort": 2,
      "completion": 1,
      "introduced": "v47 + compact-source v01"
    },
    {
      "group": "Presentation",
      "name": "Seeded Scorpion Intro Clips",
      "state": "beta",
      "kind": "have",
      "detail": "Merged optional MKT-backed Temple intro randomization leaves stock descriptors 0x41/0x42/0x43 unchanged and replaces only Temple-owned SSEQ events 123/124 or 125 through isolated host 486→329→319. Audio-1/Friendship and Audio-2/shao-laugh provide Runtime-confirmed representative routes with unrelated Bridge/Prison audio preserved. Exhaustive clip-by-clip testing is not required for feature completion.",
      "source": "Sounds-and-Music.md",
      "technicalName": "Seeded Temple intro audio",
      "track": "4Fun",
      "scope": "extra",
      "effort": 2,
      "completion": 1,
      "introduced": "isolated Temple audio PR #138"
    },
    {
      "group": "Fighters",
      "name": "Special Move Recompile Engine",
      "state": "beta",
      "kind": "have",
      "detail": "SMRE writes each special from its MKT command record: the command block, conditions read from the condition routine, the action's steps and movement. Sektor, Reptile and Rayden are built entirely by it (step 1, byte-identical to the accepted builds) and it has a grab rule for moves like Rayden's Shocker (Runtime-confirmed bounded, Rayden v31 and Reptile v24). Combo graphs, projectile rules and impact defaults are generic. Machine-code recognition for the rest of the roster is still open.",
      "source": "Fighter-Recompiler-Status.md",
      "technicalName": "SMRE (generate.Generator)",
      "track": "4Fun",
      "scope": "extra",
      "effort": 5,
      "completion": 0.8,
      "introduced": "PR #218"
    },
    {
      "group": "Controls",
      "name": "Modern Attacks",
      "state": "beta",
      "kind": "have",
      "detail": "CLASSIC preserves stock attacks. MODERN translates Attack into context-appropriate stock punches, kicks, and combo events; Block + Attack cancels Block startup into the native LP path. Integrated in the shared builder and runtime-confirmed on the accepted v02 route.",
      "source": "Player-Actions-and-Special-Moves.md",
      "technicalName": "ATTACK: CLASSIC / MODERN",
      "track": "QoL",
      "scope": "extra",
      "effort": 2,
      "completion": 1,
      "introduced": "controls/CI4 v02 composition"
    },
    {
      "group": "Controls",
      "name": "Modern Specials",
      "state": "beta",
      "kind": "have",
      "detail": "CLASSIC leaves vanilla special recognition intact. MODERN maps facing-relative Special-button chords to native moves while retaining their stock eligibility, costs, and progression checks; Slide and Super Slide use their native recognizers with real XP. Integrated and runtime-confirmed on the accepted v02 route without proof-only XP forcing.",
      "source": "Player-Actions-and-Special-Moves.md",
      "technicalName": "SPECIALS: CLASSIC / MODERN",
      "track": "QoL",
      "scope": "extra",
      "effort": 2,
      "completion": 1,
      "introduced": "controls/CI4 v02 composition"
    },
    {
      "group": "Controls",
      "name": "Ice Blast Pickup Cancel",
      "state": "proof",
      "kind": "future",
      "detail": "Runtime-confirmed bounded 4Fun proof: while Sub-Zero is standing on a valid ordinary pickup, Pickup can interrupt normal ground Ice Blast and immediately enter the stock pickup transition. Stock input/proximity/facing and award behavior remain authoritative; the proof only broadens pickup eligibility for normal Ice and clears the native special lock after those gates pass. Directional/Air Ice and generalized action cancelling are outside the proof.",
      "source": "Pickup-Placement-and-Action-Cancel-Proofs.md",
      "technicalName": "Normal ground Ice Blast -> Pickup action cancel",
      "track": "4Fun",
      "scope": "extra",
      "effort": 1,
      "completion": 1,
      "introduced": "Ice Blast pickup-cancel v01 · 2026-10-02"
    },
    {
      "group": "Controls",
      "name": "Jump Button",
      "state": "beta",
      "kind": "have",
      "detail": "DPAD keeps stock locomotion jumps. BUTTON uses either LK or HK to jump while standing, moving, running, or hanging from a ledge; it becomes editable only when both ATTACK and SPECIALS are MODERN. Integrated and runtime-confirmed on the accepted v02 route.",
      "source": "Native-HUD-and-UI.md",
      "technicalName": "JUMP: DPAD / BUTTON",
      "track": "QoL",
      "scope": "extra",
      "effort": 1,
      "completion": 1,
      "introduced": "controls/CI4 v02 composition"
    },
    {
      "group": "Controls",
      "name": "Auto Run",
      "state": "beta",
      "kind": "have",
      "detail": "HOLD and AUTO are available in GAME SETTINGS. The RUN state word now uses uncached alias 0xA01B0800 so the raw file-0x1A reload cannot be overwritten by a stale cached line. The maintainer verified the cache-contract follow-up on a bounded route.",
      "source": "Project-Status.md",
      "technicalName": "RUN: HOLD / AUTO",
      "track": "QoL",
      "scope": "extra",
      "effort": 1,
      "completion": 1,
      "introduced": "controls/CI4 v02 composition"
    },
    {
      "group": "Core",
      "name": "Vanilla Audio FIFO Fix",
      "state": "production",
      "kind": "have",
      "detail": "The stock speed-up/crunch was reproduced in clean USA Rev. 0. The guarded fix lowers the reserve from 320 to 272 samples and is enabled by default. A bounded maintainer test passed the speed-up scenario. Brief pops were still heard and their source is pending.",
      "source": "Sounds-and-Music.md",
      "technicalName": "AudioFifoReservePatch",
      "track": "Core",
      "scope": "1.0",
      "effort": 2,
      "completion": 1,
      "introduced": "PR #183"
    },
    {
      "group": "Fighters",
      "name": "Reptile Fighter",
      "state": "beta",
      "kind": "have",
      "detail": "Fighter option --fighter reptile / web Swap character (2026-11-13). Body, combos, throw, slide and all five MKT specials: forceballs, Acid Spit, Reverse Elbow and Invisibility (recast cancels, no Ice recharge while invisible). The CLI output equals his composition v03, Runtime-confirmed bounded after the Temple MONK3 forceball crash was fixed. The outfit option recolours his greens.",
      "source": "Fighter-Recompiler-Status.md",
      "technicalName": "fighters/reptile.json",
      "track": "4Fun",
      "scope": "extra",
      "effort": 5,
      "completion": 0.95,
      "introduced": "PR #209, #210"
    },
    {
      "group": "Fighters",
      "name": "Rayden Fighter",
      "state": "beta",
      "kind": "have",
      "detail": "Fighter option --fighter rayden (2026-11-26). Lightning, reversed Lightning, Teleport, Torpedo (MKT's version) and the Shocker, an unblockable grab costing twice Ice Blast that holds the victim at his hands with its grab sound. Generic Slide and Super Slide, icons, help and a blue outfit. He fits the stock fighter-file size with a gentle pattern merge (distance 25). Full-seed build v02 accepted by the owner (2026-11-27).",
      "source": "Fighter-Recompiler-Status.md",
      "technicalName": "fighters/rayden.json",
      "track": "4Fun",
      "scope": "extra",
      "effort": 6,
      "completion": 0.95,
      "introduced": "PR #212–#217"
    },
    {
      "group": "Fighters",
      "name": "Cyber Smoke Fighter",
      "state": "beta",
      "kind": "have",
      "detail": "Fighter option for Cyber Smoke (2026-11-29). Air Grab is a power (fifth slot), Invisibility the fourth, with redone Power Ups icons; his full MKT throw plays. His file is held at the stock size with a pattern merge (distance 65 since Cryo Overdrive). Fixes: ambient puffs exhausting texture storage, Block freezing the game once Air Grab's tier was reached (Runtime-confirmed bounded), and an outfit on his plating (2026-12-02).",
      "source": "Fighter-Recompiler-Status.md",
      "technicalName": "Cyber Smoke described build",
      "track": "4Fun",
      "scope": "extra",
      "effort": 7,
      "completion": 0.95,
      "introduced": "PR #223–#228, #236, #239"
    },
    {
      "group": "Fighters",
      "name": "Turn Off Randomizer",
      "state": "beta",
      "kind": "have",
      "detail": "Web toggle (enabled with a swapped fighter) and CLI --no-randomizer: a vanilla game with the imported fighter and outfit, the audio fix, the logo bypass and the title branding. Builds are branded CHARSWAP'D (owner-supplied title art and legal-screen text). Every randomizer setting is locked; the eight main-stage XP caps take the 20,000 ceiling. Cyber Smoke randomizer-off v04 is Runtime-confirmed bounded.",
      "source": "Web-Patcher-and-Product.md",
      "technicalName": "patches/fighter_only.py",
      "track": "4Fun",
      "scope": "extra",
      "effort": 3,
      "completion": 1,
      "introduced": "PR #224, #226"
    },
    {
      "group": "UI",
      "name": "Minimap",
      "state": "beta",
      "kind": "have",
      "detail": "Off-by-default option (web Minimap, CLI --minimap): a 48x48 side-view stage map under the health bars, with the randomizer on or off. Maps are rendered at build time from each stage's geometry file in the clean ROM; keys show green and collected pickups are hidden. Production Runtime-confirmed bounded on two test builds (owner, 2026-12-01). Other fighters and seeds, peak texture use and per-frame cost remain untested.",
      "source": "Data-Structures-and-Encodings.md",
      "technicalName": "patches/minimap.py",
      "track": "QoL",
      "scope": "extra",
      "effort": 4,
      "completion": 1,
      "introduced": "PR #232"
    },
    {
      "group": "Items",
      "name": "Mana Spark Upgrades",
      "state": "beta",
      "kind": "have",
      "detail": "Mana sparks become permanent Ice-recharge upgrades: each still refills Ice, and 0/1/2/3 collected sparks give a point every 10/8/6/4 ticks. Light-blue \"+\" marks by the Ice bar show the count. Recharge proofs v01 and v02 Runtime-confirmed bounded; marks Implementation/CI-confirmed and accepted by the owner. Randomizer builds only.",
      "source": "Pickups-and-Item-Randomization.md",
      "technicalName": "mana_upgrade.py",
      "track": "4Fun",
      "scope": "extra",
      "effort": 2,
      "completion": 1,
      "introduced": "PR #230, #231"
    },
    {
      "group": "Product",
      "name": "Debug: All Powers Unlocked",
      "state": "beta",
      "kind": "have",
      "detail": "Debug option (web) and --debug-all-powers (CLI): every stage entry sets XP to the 20,000 ceiling, so every power is available. Randomizer builds only. Runtime-confirmed bounded in both progression modes (owner, 2026-12-01).",
      "source": "XP-and-Progression.md",
      "technicalName": "--debug-all-powers",
      "track": "QoL",
      "scope": "extra",
      "effort": 1,
      "completion": 1,
      "introduced": "PR #235"
    },
    {
      "group": "Fighters",
      "name": "Cryo Overdrive",
      "state": "partial",
      "kind": "have",
      "detail": "A passive power for every imported fighter, never a pickup: hold Block, then F, F + Run with a full Ice meter, and for 7 seconds every hit does 0 damage and freezes, so imported fighters can take Shinnok's amulet. Proofs v01–v04 (Reptile, Smoke, Rayden, randomizer off) are Runtime-confirmed bounded; production on the 0x8002DF10 hit seam is Implementation/CI-confirmed, runtime Pending. Monk proof v02 (any hit counts in the vanilla appear/disappear window, 8 s, free specials) is untested; v01's in-flight kills were rejected.",
      "source": "Player-Actions-and-Special-Moves.md",
      "technicalName": "cryo_overdrive",
      "track": "4Fun",
      "scope": "extra",
      "effort": 3,
      "completion": 0.7,
      "introduced": "PR #240, #241"
    },
    {
      "group": "Fighters",
      "name": "Rope & Ledge Poses",
      "state": "partial",
      "kind": "want",
      "detail": "Imported fighters show stance frame 0 on ropes and ledges. Approved design v20: a 6-frame two-arm climb from each fighter's MKT run frames, refilled legs, head up 15°, RotSprite rotation and a dithered seam; ledge hang wobbles about the hands. Mock-ups for all 30 MKT fighters (v24) await review. ROM proof v01 was Rejected (third arm), v02 is untested, and ROM builds are paused by the owner.",
      "source": "Fighter-Recompiler-Status.md",
      "technicalName": "body_build.Extras rope/ledge frames",
      "track": "4Fun",
      "scope": "extra",
      "effort": 4,
      "completion": 0.4,
      "introduced": "PR #241"
    },
    {
      "group": "Research",
      "name": "Hitlag & Cancel Engine",
      "state": "proof",
      "kind": "future",
      "detail": "The hitlag and cancel engine from the owner's Ryu v40 proof ROM, ported to vanilla Sub-Zero as proof v01 (randomizer off, max EXP); runtime Pending. Open on Ryu: normal-to-special cancels, air attacks clipping into the ground and dropped held-direction motions.",
      "source": "Player-Actions-and-Special-Moves.md",
      "technicalName": "Hitlag/cancel stub-cave gates",
      "track": "4Fun",
      "scope": "extra",
      "effort": 4,
      "completion": 0.2,
      "introduced": "PR #241"
    },
    {
      "group": "Research",
      "name": "Enlarged Sound Bank",
      "state": "proof",
      "kind": "future",
      "detail": "Sixteen isolated chains limit fighter sounds; Rayden uses them all. The audio heap has about 2 KB free after boot, about five extra chains per build. A prototype moved both audio modules above the fighter tail and appended Rayden's grab voice; the owner stopped it for one sound and the work is parked in draft PR #220. Not runtime-tested.",
      "source": "Sounds-and-Music.md",
      "technicalName": "Audio bank relocation prototype",
      "track": "4Fun",
      "scope": "extra",
      "effort": 3,
      "completion": 0.3,
      "introduced": "Draft PR #220"
    }
  ],
  "compatibility": [
    {
      "area": "Architecture",
      "capability": "Source-level adapter strategy",
      "donor": "MKT semantics and assets",
      "target": "MKMSZ-native helpers/assets",
      "status": "established",
      "detail": "Accepted architecture: translate meaning and representation; do not relocate donor code.",
      "source": "MKT-to-MKMSZ-Compatibility-Layer.md"
    },
    {
      "area": "Lifecycle",
      "capability": "Process sleep / bounded yield",
      "donor": "process_sleep",
      "target": "Native process sleep",
      "status": "covered",
      "detail": "Target primitive established.",
      "source": "MKT-Adapter-Primitives.md"
    },
    {
      "area": "Lifecycle",
      "capability": "Action lock",
      "donor": "Donor action ownership",
      "target": "Native special-action lock",
      "status": "covered",
      "detail": "Target primitive established.",
      "source": "MKT-Adapter-Primitives.md"
    },
    {
      "area": "Lifecycle",
      "capability": "Action/context transfer",
      "donor": "body-propell action + context_jump",
      "target": "Installer + scheduler selector bridge",
      "status": "partial",
      "detail": "Host lifecycle is proven in bounded paths, but no generic donor action runner exists.",
      "source": "MKT-Adapter-Primitives.md"
    },
    {
      "area": "Movement",
      "capability": "Move toward opponent",
      "donor": "towards_x_vel",
      "target": "Native player horizontal velocity",
      "status": "partial",
      "detail": "Primitive exists; donor-to-target unit calibration is still needed generically.",
      "source": "MKT-Adapter-Primitives.md"
    },
    {
      "area": "Movement",
      "capability": "Stop movement",
      "donor": "stop_me",
      "target": "Native stop / clear motion",
      "status": "covered",
      "detail": "Target primitive established.",
      "source": "MKT-Adapter-Primitives.md"
    },
    {
      "area": "Movement",
      "capability": "Face opponent",
      "donor": "face_opponent",
      "target": "Find + face opponent helpers",
      "status": "covered",
      "detail": "Target primitive established.",
      "source": "MKT-Adapter-Primitives.md"
    },
    {
      "area": "Animation",
      "capability": "Select animation",
      "donor": "get_char_ani",
      "target": "Native animation selection",
      "status": "covered",
      "detail": "Target primitive established.",
      "source": "MKT-Adapter-Primitives.md"
    },
    {
      "area": "Animation",
      "capability": "Advance animation",
      "donor": "do_next_a9_frame / playback",
      "target": "Native animation advance",
      "status": "covered",
      "detail": "Target primitive established.",
      "source": "MKT-Adapter-Primitives.md"
    },
    {
      "area": "Animation",
      "capability": "Generic control-token translation",
      "donor": "Donor script callbacks/tokens",
      "target": "Shared script grammar and token/callback map",
      "status": "partial",
      "detail": "MKT and MKMSZ share the animation-script grammar. The decoder maps operand counts and game-local tokens. Per-move semantics and full backend coverage still require translation.",
      "source": "MKT-Adapter-Primitives.md"
    },
    {
      "area": "Assets",
      "capability": "Frame / texture translation",
      "donor": "Heap-relative descriptors + codecs 22/24/15",
      "target": "Native Type-5 frame packing from fighter descriptions",
      "status": "runtime",
      "detail": "The generic builder reproduces Sektor byte for byte and produced the owner-accepted Reptile body v03. Some other roster codec-16 palette semantics remain open.",
      "source": "MKT-Fighter-Asset-Translation.md"
    },
    {
      "area": "Assets",
      "capability": "Palette translation / binding",
      "donor": "MKT palette semantics",
      "target": "Ramp-aware reduction and native TLUT binding",
      "status": "runtime",
      "detail": "Reptile v03 uses the per-fighter table at 0x800A3660 and preserves colour ramps. The owner accepted the corrected colours. Sektor’s explicit palette and layout are pinned.",
      "source": "MKT-Fighter-Asset-Translation.md"
    },
    {
      "area": "Assets",
      "capability": "Direct donor codec consumption",
      "donor": "Raw MKT codec streams",
      "target": "MKMSZ renderer",
      "status": "rejected",
      "detail": "Rejected direct path: donor streams must be decoded and converted offline.",
      "source": "MKT-Fighter-Asset-Translation.md"
    },
    {
      "area": "Combat",
      "capability": "Strike check",
      "donor": "Strike index + record",
      "target": "Native strike dispatch + translated meaning",
      "status": "partial",
      "detail": "Host route exists; generic semantic mapping remains incomplete.",
      "source": "MKT-Adapter-Primitives.md"
    },
    {
      "area": "Combat",
      "capability": "Victim reactions",
      "donor": "Donor selector/function",
      "target": "Semantically equivalent MKMSZ reaction",
      "status": "partial",
      "detail": "Reactions now come from a small allocated pool (0x2B, 0x23, 0x4C, 0x4E). The grab rule gives Rayden's Shocker its held-victim reaction (Runtime-confirmed bounded). A universal donor-to-host reaction map is still missing.",
      "source": "Memory-and-Allocation-Map.md"
    },
    {
      "area": "Combat",
      "capability": "Three-tick no-repel",
      "donor": "sans_repell_3",
      "target": "Narrow target separation bypass",
      "status": "missing",
      "detail": "Donor meaning is known; generic MKMSZ shim is not implemented.",
      "source": "MKT-Adapter-Primitives.md"
    },
    {
      "area": "Combos",
      "capability": "Normal combo graph",
      "donor": "MKT combo records",
      "target": "Native combo graph with relocated donor records",
      "status": "runtime",
      "detail": "Sektor's v62 records remain the regression fixture. The generic translator (fighter_import.combos) builds Reptile, Rayden, Sektor and Cyber Smoke combos and throws; graphs larger than the host's six records overflow into the payload. Runtime-confirmed per fighter on bounded routes.",
      "source": "MKT-Adapter-Primitives.md"
    },
    {
      "area": "Combos",
      "capability": "Reaction-selector translation",
      "donor": "Game-local selector byte",
      "target": "MKMSZ selector chosen by meaning",
      "status": "partial",
      "detail": "Specific Sektor v62 translations work; no universal map yet.",
      "source": "MKT-Adapter-Primitives.md"
    },
    {
      "area": "Fighter",
      "capability": "Common fighter animations",
      "donor": "Sektor / robot animation families",
      "target": "Reusable common-action body builder",
      "status": "runtime",
      "detail": "Generic common animations cover every described fighter: Slide and Super Slide use the low kick's extended frame (2026-12-01), and the five knockdown entry offsets point at each fighter's own lying and fall-back frames (Static-confirmed; runtime Pending).",
      "source": "MKT-Adapter-Primitives.md"
    },
    {
      "area": "Projectiles",
      "capability": "Projectile actor creation / ownership",
      "donor": "setup_proj_obj + create_proj_proc",
      "target": "Native enemy-projectile path and type-4 player projectile",
      "status": "runtime",
      "detail": "Proof v06 demonstrated Reptile’s MKT forceball from Sub-Zero. The move-program backend reproduces it in v07 without modifying the Ice Blast root. This is bounded evidence for one route.",
      "source": "Fighter-Recompiler-Components.md"
    },
    {
      "area": "Projectiles",
      "capability": "Facing-aware launch placement",
      "donor": "retail (+5,+38)",
      "target": "Native local placement",
      "status": "runtime",
      "detail": "v72 runtime-confirms the retail N64 launch offset near the owner and correct facing mirroring.",
      "source": "MKT-Adapter-Primitives.md"
    },
    {
      "area": "Projectiles",
      "capability": "60 Hz donor → 30 Hz host flight cadence",
      "donor": "rocket1_flight_call velocity state",
      "target": "Two donor substeps folded into one target interval",
      "status": "runtime",
      "detail": "v74 runtime-confirms the folded cadence is stable; v75 provides a bounded 2x magnitude calibration that feels correct on the tested route, not a universal scale.",
      "source": "MKT-Adapter-Primitives.md"
    },
    {
      "area": "Projectiles",
      "capability": "First-visible projectile publication",
      "donor": "rocket frame becomes visible after setup",
      "target": "Frame bind + active-list insertion ordering",
      "status": "runtime",
      "detail": "v89 Runtime-confirms native synchronous texture-slot preparation before stock actor-list insertion. The first rocket frame uses the correct v87 dynamic asset/palette and retains v75 flight; storage and lifecycle remain proof-only.",
      "source": "MKT-Adapter-Primitives.md"
    },
    {
      "area": "Projectiles",
      "capability": "Projectile palette / effects / impact lifecycle",
      "donor": "rocket palette, smoke, sound, explosion, strike semantics",
      "target": "Sektor-specific effects plus a reusable projectile backend",
      "status": "partial",
      "detail": "impact_at_hit, impact_mirror and impact_keep_y are the defaults for every at-opponent impact, accepted for Rayden's lightning and Reptile's Acid Spit. Drawn frames are selected per projectile part. Other donors' impacts are untested.",
      "source": "Fighter-Recompiler-Status.md"
    },
    {
      "area": "Fighter",
      "capability": "Rare / special presentation",
      "donor": "Victory, projectile, dizzy, later reactions",
      "target": "Mythologies-specific slot families",
      "status": "partial",
      "detail": "The rope companion draws a transparent 8x8 frame (fixed a texture overflow into the minimap). Rope climb and ledge hang design v20 is approved; ROM proof v01 was Rejected and v02 is untested. Many other rare families remain open.",
      "source": "Fighter-Recompiler-Status.md"
    },
    {
      "area": "Integration",
      "capability": "Arbitrary special-move integration",
      "donor": "MKT command/action behavior",
      "target": "Special commands, move programs and host components",
      "status": "partial",
      "detail": "SMRE writes every special of Sektor, Reptile and Rayden from MKT command records, with a grab rule; Cyber Smoke uses the same engine. Each fighter is Runtime-confirmed bounded. Moves outside these four fighters, and machine-code recognition for the rest of the roster, are not yet covered.",
      "source": "Fighter-Recompiler-Status.md"
    },
    {
      "area": "Integration",
      "capability": "Production-safe fighter/move allocation",
      "donor": "Translated fighter/move payload",
      "target": "Relocatable payload inside file 0x87, conditional 32 MiB carrier",
      "status": "runtime",
      "detail": "Every imported fighter ships in a stock-size file 0x87 (0x459E0) with its code as a relocatable blob, loaded by a fixed loader at 0x801B30F0. The fighter tail [0x01820000, 0x01880000) holds the file and samples in the 32 MiB output. The arena is unchecked, so product files are capped at the stock size.",
      "source": "Memory-and-Allocation-Map.md"
    },
    {
      "area": "Architecture",
      "capability": "Direct binary/code compatibility",
      "donor": "MKT executable / PROCESS / OBJECT ABI",
      "target": "MKMSZ executable",
      "status": "rejected",
      "detail": "Not implied and explicitly not the accepted strategy.",
      "source": "MKT-to-MKMSZ-Compatibility-Layer.md"
    }
  ],
  "progressModel": {
    "note": "1.0 reached on 2026-11-30: the owner played representative full global seeds end to end several times, and the defect they exposed (the Bridge dinosaur Inventory hang) was fixed. Feature-card completion measures the feature itself: implementation plus feature-specific validation. Optional and experimental tracked work remains beyond the 1.0 marker.",
    "releaseLabel": "1.0",
    "extraLabel": "Tracked extras",
    "releaseReached": "2026-11-30"
  },
  "recordAuditBaseCommit": "52139f021212c94bb483cc6ec1a6cecda5c94fa1",
  "refreshScope": "Refresh on 2026-12-10 from Randomizer PRs #204–241 and Ghidra PRs #14–15. Feature, fighter and MKT records were re-read against the Wiki at the pinned commit; unchanged older records retain their original audit base.",
  "compatibilityMilestones": [
    {
      "version": "v62",
      "title": "Common combo graph",
      "evidence": "Runtime-confirmed bounded",
      "detail": "Sektor's MKT combo strings work on the tested host route after translating game-local reaction selectors to MKMSZ-native meanings.",
      "source": "MKT-Adapter-Primitives.md",
      "fighter": "Sektor"
    },
    {
      "version": "v75",
      "title": "Stable missile flight",
      "evidence": "Runtime-confirmed bounded",
      "detail": "Facing-aware launch, two-substep cadence folding and tuned velocity retain a stable straight-missile baseline on the tested route.",
      "source": "Sektor-Takeover-Proof-History.md",
      "fighter": "Sektor"
    },
    {
      "version": "v87",
      "title": "Faithful rocket visuals",
      "evidence": "Runtime-confirmed bounded",
      "detail": "Native-compatible rocket image and dynamic palette work as a donor-faithful visual proof; this is not a generic resource pipeline.",
      "source": "Sektor-Takeover-Proof-History.md",
      "fighter": "Sektor"
    },
    {
      "version": "v89",
      "title": "Correct first visible frame",
      "evidence": "Runtime-confirmed bounded",
      "detail": "Synchronous texture-slot preparation before actor-list insertion fixes the stale Ice-derived first frame in the bounded straight-missile proof.",
      "source": "MKT-Adapter-Primitives.md",
      "fighter": "Sektor"
    },
    {
      "version": "v03",
      "fighter": "Reptile",
      "title": "Reptile composition",
      "evidence": "Runtime-confirmed bounded",
      "detail": "Reptile through the product Fighter option, after v02's forceball crash on a Temple MONK3 was fixed with the stock victim morphs. The CLI output equals it byte for byte.",
      "source": "Status-Update-Log.md"
    },
    {
      "version": "v15",
      "fighter": "Sektor",
      "title": "Sektor by SMRE",
      "evidence": "Runtime-confirmed bounded",
      "detail": "Sektor's body, MKT throw, combos and four specials written by SMRE from MKT; replaces the legacy Sektor build in the Fighter option.",
      "source": "Fighter-Recompiler-Status.md"
    },
    {
      "version": "v31",
      "fighter": "Rayden",
      "title": "SMRE grab rule",
      "evidence": "Runtime-confirmed bounded",
      "detail": "The Shocker written by the generator's grab rule: one unblockable strike in front of him, the held-victim reaction and MKT's timing (Reptile v24 checked alongside).",
      "source": "Fighter-Recompiler-Status.md"
    },
    {
      "version": "v22",
      "fighter": "Cyber Smoke",
      "title": "Smoke at stock size",
      "evidence": "Runtime-confirmed bounded",
      "detail": "Cyber Smoke's composition at the stock fighter-file size with his full MKT throw; randomizer-off v04 runs the same fighter without the randomizer.",
      "source": "Fighter-Recompiler-Status.md"
    }
  ],
  "previousSnapshotCommit": "7e86e4009cfac206a3c736e29bf4c7b5de6b4a6f",
  "recentUpdates": [
    [
      "1.0 reached",
      "The owner played representative full global seeds end to end several times. The Bridge dinosaur Inventory hang they exposed was fixed.",
      "Project-Status.md",
      [
        227,
        230
      ]
    ],
    [
      "Three more fighters",
      "Reptile, Rayden and Cyber Smoke are Fighter options next to Sektor, all built by the Special Move Recompile Engine from MKT.",
      "Fighter-Recompiler-Status.md",
      [
        209,
        210,
        216,
        217,
        218,
        219,
        225,
        228
      ]
    ],
    [
      "Turn off randomizer",
      "A vanilla game with an imported fighter, branded CHARSWAP'D, from the web or --no-randomizer.",
      "Web-Patcher-and-Product.md",
      [
        224,
        226
      ]
    ],
    [
      "Minimap",
      "An optional stage map under the health bars, drawn from each stage's geometry file.",
      "Data-Structures-and-Encodings.md",
      [
        232,
        234
      ]
    ],
    [
      "Mana and HUD",
      "Mana sparks become Ice-recharge upgrades with + marks; the box indicator reads BOX 1 2 3 4.",
      "Native-HUD-and-UI.md",
      [
        230,
        231
      ]
    ],
    [
      "Cryo Overdrive",
      "A passive freeze power for every imported fighter. Proofs are Runtime-confirmed bounded; production runtime and the monk proof are Pending.",
      "Player-Actions-and-Special-Moves.md",
      [
        240,
        241
      ]
    ]
  ],
  "fighterUpdates": [
    [
      "Sektor",
      "Product beta",
      "Rebuilt by SMRE from his description (proofs v01–v15 Runtime-confirmed bounded). The product ROM's runtime check is Pending.",
      "Fighter-Recompiler-Status.md",
      [
        219
      ]
    ],
    [
      "Reptile",
      "Product beta",
      "Five specials and his body ship as a Fighter option; composition v03 Runtime-confirmed bounded.",
      "Fighter-Recompiler-Status.md",
      [
        204,
        205,
        206,
        207,
        208,
        209,
        210
      ]
    ],
    [
      "Rayden",
      "Product beta",
      "Five specials including the Shocker grab; full-seed build v02 accepted by the owner.",
      "Fighter-Recompiler-Status.md",
      [
        211,
        212,
        213,
        214,
        215,
        216,
        217
      ]
    ],
    [
      "Cyber Smoke",
      "Product beta",
      "Air Grab as a power, Invisibility, full throw and an outfit; composition v22 and randomizer-off v04 Runtime-confirmed bounded.",
      "Fighter-Recompiler-Status.md",
      [
        223,
        225,
        226,
        228,
        236,
        239
      ]
    ],
    [
      "Rope and ledge poses",
      "Design approved",
      "v20 design approved; ROM proof v01 Rejected, v02 untested, builds paused.",
      "Fighter-Recompiler-Status.md",
      [
        241
      ]
    ]
  ],
  "reviewedPulls": {
    "randomizer": {
      "first": 204,
      "last": 241,
      "open": [
        220
      ]
    },
    "ghidra": {
      "first": 14,
      "last": 15,
      "open": [
        14
      ]
    }
  },
  "fighters": [
    {
      "id": "sub-zero",
      "name": "Sub-Zero",
      "status": "Stock fighter",
      "tone": "#1b5f8c",
      "feature": null,
      "moves": [
        "Ice Blast",
        "Directional Ice",
        "Air Ice Blast",
        "Ice Shatter",
        "Slide",
        "Super Slide",
        "Ice Clone",
        "Freeze on Contact",
        "Polar Blast"
      ],
      "build": "Stock fighter file 0x87",
      "evidence": "Default fighter",
      "note": "The stock hero. Powers unlock by XP tier, or arrive as shuffled Power Upgrade pickups.",
      "source": "XP-and-Progression.md",
      "prs": [],
      "shortBuild": "Stock file 0x87",
      "shortEvidence": "Default"
    },
    {
      "id": "sektor",
      "name": "Sektor",
      "status": "Product beta",
      "tone": "#8c1f1f",
      "feature": "Sektor Fighter Swap",
      "moves": [
        "Teleport Uppercut (F,F+LK)",
        "Straight Missile (F,F+LP)",
        "Double Missile (B,B,F+LP)",
        "Homing Missile (F,D,B+HP)",
        "Slide / Super Slide",
        "Cryo Overdrive"
      ],
      "build": "Described build fighters/sektor.json, written by SMRE",
      "evidence": "SMRE proofs v01–v15 Runtime-confirmed bounded; product ROM Pending",
      "note": "The first imported fighter, rebuilt by SMRE on 2026-11-27. The legacy build stays frozen.",
      "source": "Fighter-Recompiler-Status.md",
      "prs": [
        219
      ],
      "shortBuild": "SMRE build",
      "shortEvidence": "Product run Pending"
    },
    {
      "id": "reptile",
      "name": "Reptile",
      "status": "Product beta",
      "tone": "#2f7a2a",
      "feature": "Reptile Fighter",
      "moves": [
        "Slow / Fast Forceball",
        "Acid Spit",
        "Reverse Elbow",
        "Invisibility",
        "Slide (his own)",
        "Cryo Overdrive"
      ],
      "build": "Described build fighters/reptile.json",
      "evidence": "Composition v03 Runtime-confirmed bounded",
      "note": "Milestone 4. The outfit option recolours his greens.",
      "source": "Fighter-Recompiler-Status.md",
      "prs": [
        209,
        210
      ],
      "shortBuild": "SMRE build",
      "shortEvidence": "Runtime bounded (v03)"
    },
    {
      "id": "rayden",
      "name": "Rayden",
      "status": "Product beta",
      "tone": "#3a3fa8",
      "feature": "Rayden Fighter",
      "moves": [
        "Lightning",
        "Reversed Lightning",
        "Teleport",
        "Torpedo",
        "Shocker (grab)",
        "Slide / Super Slide",
        "Cryo Overdrive"
      ],
      "build": "Described build fighters/rayden.json, pattern merge 25",
      "evidence": "Full-seed build v02 accepted by the owner",
      "note": "Milestone 6. Unblockable grabs cost twice Ice Blast. Uses all 16 isolated sound chains.",
      "source": "Fighter-Recompiler-Status.md",
      "prs": [
        216,
        217
      ],
      "shortBuild": "SMRE build",
      "shortEvidence": "Full seed accepted"
    },
    {
      "id": "cyber-smoke",
      "name": "Cyber Smoke",
      "status": "Product beta",
      "tone": "#5b6675",
      "feature": "Cyber Smoke Fighter",
      "moves": [
        "Spear",
        "Teleport Uppercut",
        "Invisibility (4th power)",
        "Air Grab (5th power)",
        "Slide / Super Slide",
        "Cryo Overdrive"
      ],
      "build": "Described build, stock-size file with pattern merge 65",
      "evidence": "Composition v22 and randomizer-off v04 Runtime-confirmed bounded",
      "note": "Ambient puffs, Air Grab gate and rope fixes are Runtime-confirmed bounded. Outfit on his plating since 2026-12-02.",
      "source": "Fighter-Recompiler-Status.md",
      "prs": [
        225,
        228,
        236,
        239
      ],
      "shortBuild": "SMRE build",
      "shortEvidence": "Runtime bounded (v22)"
    }
  ]
};
