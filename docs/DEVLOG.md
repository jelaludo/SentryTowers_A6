# Devlog

## 28 November 2026 / Dome colony — remaining z-fighting fixes

Removed the smaller stacked faces left after the previous fix. No dome or hallway file now has two same-facing faces within 3 cm of each other.

- **Sentry cradle (every dome and tier):** the dark tray plate and the steel rails shared 4 cm strips of side and end faces. The plate now ends where the rails begin (2.08 m wide); the tray's outer width stays 2.4 m.
- **Fork:** the base plate now spans between the arms (2.48 m) instead of running under them and flush with their outer faces.
- **Logistics crates (LOD0, LOD1):** each crate is now three segments that end at its two dark bands, so the bands no longer stand 2–3 cm proud of crate faces. Logistics gains 384 triangles per tier; LOD1 is 6,486 triangles / 344,644 bytes, within budget.
- **Research consoles (LOD0):** the amber knobs are 0.4 m tall instead of 0.6 m, so their ends sit 12.5 cm inside the panel's top and bottom.
- **Habitat windows (LOD0):** the mullions moved in front of the amber pane.
- **Hidden faces:** the core door now seats 10 cm into the floor, and hallway columns stand on their feet instead of sharing the feet's ground face.
- **Hallway joints (LOD0):** a scan of every dome joined to both hallway lengths found that the amber floor studs on the port axes shared a face with each hallway's end column. The 32 studs moved half a step around the ring.
- **Validation:** `validate-dome-colony.mjs` now checks every axis-aligned face in every module, hallways included, instead of only the ports, foundation and deck. It finds 536, 584 and 808 stacked faces on the original habitat, research and logistics LOD0, and 146, 194 and 418 after the previous fix. All 24 rebuilt files have none, and a scan of all face orientations agrees.
- **Unchanged:** defense results and the 0.991 m deck clearance are identical. Draw calls are unchanged; only the logistics triangle counts and bytes change.
- **Refreshed:** the downstream source records, both diorama viewer validations and previews, the composed-total README tables and the derived Blender scenes. All validators and viewer tests pass.

Left as is: in assembled scenes, hallway feet sit partly inside the dome foundation, so their undersides share the ground plane with the foundation's underside. Both face down at ground level and cannot be seen from above ground.

## 28 November 2026 / Dome colony — z-fighting fixes at ports, foundation and sentry deck

Fixed flickering surfaces in every dome. All six roles share this geometry; the clear habitat, biosphere and research shells expose the port floors.

- **Port tunnels:** each mezzanine walkway ran from 2 to 12 m out from the centre. For 5 m of that run, its steel top shared the 7.9 m plane with the dark port floor: 12 m² of exactly coplanar faces per port, 48 m² per dome at LOD0 and LOD1. The side walls also rose 1 cm into the port roof on every tier. Walkways now stop at the port floor's inner edge, 7 m out, and side walls run from the floor top to the roof underside (7.9–11.69 m). The tunnel floor now reads dark past the mouth instead of showing a flickering steel strip.
- **Foundation:** the role accent band on habitat, research, power and logistics lay 3 cm above a full dark plinth top. The plinth top is now a ring outside the band, so the band fills the opening and no upward faces stack. The look is unchanged.
- **Sentry deck:** the steel disc lay 2.5 cm above the pad, and the amber markings 1.6 cm above the disc. The deck top is now one flush layer at 32 m: dark rim, steel disc and eight radial amber strips, tiled without overlap. The strips now sit inside the disc, centred 1.8 m out and 1 cm off their bearing lines, so opposite strips share no edge line. Collinear edges had triangulated into a zero-area sliver.
- **Defense:** firing results are identical. `measure-dome-defense.mjs` now reads the deck top from the model instead of a fixed 32.041 m. With the deck flush at 32.0 m, the measured gun and tray clearance rises from 0.950 to 0.991 m.
- **Measured:** habitat LOD1 was rendered with a slow camera orbit (24 frames, 0.2 m near plane, as in the Dome City viewer). Pixels that flipped in at least a third of the frames fell from 60,556 to 0 close to a port, and from 831 to 26 through the shell at about 80 m. A telephoto still of the deck from 300 m shows streaks on the old steel disc and none on the new deck. The accent band showed no artifact in stills before or after; its fix is geometric.
- **Validation:** `validate-dome-colony.mjs` now fails when same-facing faces overlap within 3 cm at the port tunnels, the foundation top or the deck top. On the previous habitat LOD0, LOD1 and LOD2 it finds 132/132/120 port, 64/32/16 foundation and 88/56/40 deck overlaps; on the 18 rebuilt dome files it finds none. Deck and rim top areas equal their exact polygon areas on every tier, so the inlays leave no holes.
- **Counts:** triangles fall by 50–162 per dome file and plain bytes by 5–11 KB; draw calls are unchanged and every budget passes. The README table is updated.
- **Refreshed:** the defense report, plus the source records in Dome City, the elevator-city diorama, the space elevator and the STALHEART diorama; all their validators pass. The derived Blender review scenes and previews were regenerated.

The smaller overlaps the same scan found are fixed in the entry above.

## 26 November 2026 / TAKAASHI-02 — braided-actuator spider crab variant

Added TAKAASHI-02, a variant of TAKAASHI-01 built from the user's actuator notes. It keeps the same 84-joint skeleton, rest pose, sockets and nine clips, so one controller drives either crab.

- **Actuators:** 88 modelled braided actuators on the master (72 on the game tier). Each sleeve has eight strands per family at ±25°, crossing one over one on a darker core. The sleeves are taut and nearly cylindrical, with no ballooning, and end in machined steel ferrules. Each end finishes in a rod eye on a steel cross pin, or in a crimp and a steel tendon.
- **Tendons:** every tendon wraps the sheave of the joint it drives:
  - Each merus carries two pairs in series on a bulkhead: one lifts the leg over the basis sheave and one flexes the knee.
  - The propodus pair drives the dactyl through long tendons.
  - Each palm has a 46 mm closer and two openers on the hinge sheave.
  - Ten body actuators fan from a keel to the coxae, visible through the lattice.
- **Joints:** sheaves, drums, hub caps and the chela's wrist ball are round about their joints, so rigid skinning cannot open a gap. Forks wrap narrower tongues, so the 109° knee and the 124° elbow fold without the frames meeting.
- **Frames:** dark carbon box frames with open side faces sit outside the muscles, with Warren lattice across the dorsal and ventral faces.
- **Claws and mouthparts:** open-truss claws with interleaving steel teeth and a hooked dactyl point. The claws rest 17° open, the maxillipeds are parted 8° and the mandibles 6°.
- **Optics:** small recessed `#28a8ff` lenses only.

The work ran in two stages. The first was fast shape and braid tests:

- clay and EEVEE review renders, including a new Actuator view;
- a braid test that replaced mottled vertex shading with real woven strands;
- a triangle tally per primitive.

The second was the export and its checks. Two new Blender tools:

- `check_takaashi_collisions.py` tests every clip for triangle overlap with BVH trees: between limbs, against the body, and within each limb, leaving out the nesting at each shared joint.
- `check_takaashi_silhouettes.py` measures LOD silhouette IoU.

The validator now also gates the largest joint rotation per 30 fps frame at 20°, with only the claw snap exempt. It normalizes decoded quaternions before comparing them; before, 16-bit rounding of the Meshopt copies could read as a 0.01 rad seam.

The collision check found that each palm folded up to 4 cm into its own merus at the mouth during Feed_Cycle. That pose lives in the shared `takaashi_motion.py`, so the mouth pose was re-chosen by a clearance search: palm frame at least 1 cm off the merus, fingers in front of the mouthparts, grip within 9 cm of the mouth. The exit was slowed and re-routed so the palm never turns more than 15° per frame and the fingers never sweep the floor. The Feed landmark times are unchanged.

TAKAASHI-01 was rebuilt, re-packed and re-validated on the revised motion. Its game tier is now 2,816,976 bytes. Its remaining self-collisions are recorded in its README, not fixed: the chela wrist bosses, teeth passing through each other at closure, and a lighter palm graze at the mouth.

Measured TAKAASHI-02 files:

| Tier | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| Master | 255,388 | six | 19,297,872 |
| Game | 23,122 (25k unit budget) | six | 3,590,124 (Meshopt 1,073,148) |
| Static distance | 1,050 | one | 91,260 |

- **Files:** all six plain and decoded Meshopt files pass with zero glTF errors and warnings.
- **Motion:** slip ≤0.73 mm, seams ≤0.007 mm, floor ≥1.2 mm and Meshopt drift ≤0.76 mm.
- **Events:** feed pinch 3.0 cm (grip 7.3 cm from the mouth), with the snap and threat events asserted.
- **Per-frame rotation:** at most 17.6° outside the snap.
- **Self-collision:** zero overlapping frames on LOD1 at 30 Hz and LOD0 at 10 Hz.
- **LOD1 silhouette:** IoU 0.88 against the master. That is below the 0.95 target: the open frames lose half their diagonals, while coverage stays 96%. The verdict is therefore SHIP WITH NOTES.
- **Viewer:** a Chromium check of `takaashi02/` covers all clips, gaps, travel, six tier/encoding loads, capture, mobile and reduced motion.

No FPS claim.

Completed: the requested variation, editable master, viewer, motion sheet, gallery card, QA verdict and integration notes. Pending:

- visual acceptance;
- damage states;
- terrain adaptation;
- consuming-game r160/gltfpack decode, LOD thresholds and phone profiling.

Handoff: containing commit plus `assets/takaashi02/`, `takaashi02/` and the rebuilt `assets/takaashi01/`.

## 26 November 2026 / TAKAASHI-01 — mechanical spider crab with leg and claw motion

Added TAKAASHI-01 from the user's concept image, an original mechanical Japanese spider crab. Gunmetal openwork frames with rounded windows and brass rivets wrap twisted ivory cable cores, with bolted pulley hubs at every joint. A spined lattice carapace over a dark core carries blue optics on eyestalks, horn rostral spines and fanged mouthparts. The two chelae have long serrated fingers that cross when shut. Span is 2.98 m and body height 0.61 m. Eight walking legs and two chelipeds are six-segment chains on an 84-joint rigid rig. A planar IK holds the knees high (1.13 m on the first pair) and keeps each dactyl point on its target.

Nine clips. Watch_Idle has scanning eyestalks, working mouthparts and two footing resets. Scuttle left/right use an alternating tetrapod (L1 R2 L3 R4 / R1 L2 R3 L4) at 0.30 m/s: leading legs flex to pull and trailing legs extend to push. Forward_Walk is a wave gait at 0.16 m/s. Turn left/right run at ±0.22 rad/s. Feed_Cycle alternates the chelae: each picks just above the floor and passes food across the mouth while the other waits aside. Claw_Snap opens both claws to 0.95 rad, then shuts each in 70 ms. Threat_Display rises 16 cm on six legs, lifts the first pair and pulses the open claws. Gaits carry no root motion; the manifest gives velocity and yaw rate for the engine. SENSOR_YAW is left unkeyed for the engine.

Master: 146,316 triangles / six draws / 9,900,488 bytes. Game: 20,178 / six / 2,813,072 (inside the 25k unit budget). Static distance: 1,050 / one / 99,784. All six plain and decoded Meshopt files pass with zero glTF errors and warnings, identical dot-free names and matching sockets. Across 11,460 joint samples at 120 Hz with engine travel applied, planted-tip slip is ≤0.73 mm, loop seams ≤0.006 mm and rigid stretch ≤0.15 mm. The lowest geometry stays 1.4 mm above the floor and Meshopt drift is ≤0.76 mm. Scuttle pull/push, the feed pinch (2.7 cm above the floor; 7.3 cm from the mouth), the snap timing and the threat rise are asserted on the exported files. A Chromium check of the new `takaashi01/` viewer covers all clips, contact and claw-gap readouts, engine travel, six tier/encoding loads with matching downloads, PNG capture, 390 px layout and reduced motion. No FPS claim.

Completed: requested model and realistic leg/claw animation, three tiers, editable Blender master, viewer, motion sheet, gallery card and integration notes. Pending: visual acceptance, damage states, terrain adaptation/self-collision, consuming-game r160/gltfpack release decode, LOD thresholds and reference-phone profiling. The game tier's 2.8 MB is mostly nine 60 fps clips. Handoff: containing commit plus `assets/takaashi01/` and `takaashi01/`.

## 13 November 2026 / Red Witness — ten-clip action showcase

Integrated the supplied red-witness-action-showcase-v1 archive into the existing Red Witness viewer. Its default Action showcase plays T_Pose, Crouch, Walk, Jog, Run, Jump and front/left/right/back Ukemi. Added movement selection, play-all, pause/resume, restart, clip scrubbing, playback speed and optional baked travel with camera/light follow. Full-body framing retains the jump height; the helmet camera follows the moving head. Reduced-motion preference starts paused, and hidden pages stop advancing. Original head/arm inspection and all three model tiers remain available through a separate Model inspection mode and the mode=inspect URL.

The supplied adapter shares the existing Three.js 0.180.0 instance and render loop. Separate model instances prevent the original rigid pose driver from overwriting animated joints. The active GLB download follows the selected view, and a new ZIP link delivers the original offline showcase archive. Preserved every supplied payload byte and all existing model GLBs. Gallery copy, readiness notes, integration documentation and shared navigation are updated. The received collaboration contract is unchanged.

Measured animated game model: 21,032 triangles, 17 model draws, 11,795,048 bytes, two materials, 17 rigid-part skins and seven embedded images. Independent validation reports zero glTF errors/warnings, finite animation keys, exact ten-clip names/durations, unique dot-free nodes, preserved original game hash and identical embedded texture bytes. Chromium and native WebKit validate all ten movements, sampled floor clearance/framing, loop and one-shot completion, seeking after completion, pause/speed/travel/sequence, inspection tier switching, manual poses, comparison/cameras, matching GLB/ZIP downloads, PNG capture, mobile layout and reduced-motion behavior.

Completed: local animation integration and independently verified viewer controls, downloads and documentation. Pending: visual acceptance, gameplay locomotion/contact integration, deforming muscles/digits, animated master, damage states, consuming-game release decode and device performance acceptance. No compressed derivative or FPS claim. Handoff: containing commit plus assets/red-witness-action-showcase/ and red-witness/; original inspection assets remain in assets/red-witness/.

## 13 November 2026 / Published model synchronization and Senzai Pilot discovery

Checked the Workshop against GitHub and the running local model servers. All 166 checked published HTML pages and top-level asset manifests matched the local files byte for byte. Red Witness humanoid and helmet provenance hashes still match their external authoring sources; both viewers and both Senzai viewers are already on main and published. No open SentryTowers pull request, alternate branch or uncommitted model export was waiting to merge.

Found the newer Senzai-KK02 Pilot in its separate repository at afc7c1a, already published with the same current flight, natural-pursuit, capture, touch and PWA code. It was missing from the Workshop gallery. Added a distinct Pilot card with an actual gameplay preview, a link from the KK02 Observatory and direct release URLs for Red Witness and all Senzai editions in README.md. The Pilot opens its existing standalone release; its source, service worker and offline cache remain in that project. Original models and motion are unchanged, and attribution to Jelaludo remains required. Corrected the AUREL gallery card to list all four available helmet heads, including Red Witness. Advanced the gallery's module cache version.

Completed: publication audit, missing Pilot gallery entry and release links, desktop/mobile link and layout checks, shared-navigation rebuild, validated release changes. Pending: any additional unnamed local model family needs its source identified; this audit covers the discovered Red Witness and Senzai servers and the existing Workshop pages/manifests. Handoff: containing commit plus workshop/catalog.js, assets/workshop/senzai-kk02-pilot.png and senzai-kk02/index.html; Pilot source remains https://github.com/jelaludo/senzai-kk02 at afc7c1a.

## 13 November 2026 / Blender 5.3 and MCP upgrade — verified workflow

Upgraded the application and CLI from Blender 5.2.1 to 5.3.0 (build 02f0899d78e3), and the community MCP from blender-mcp 1.9.1 to mcp-for-blender 2.2.8 with its matching add-on 2.0 / protocol 16. Homebrew and PyPI report these as current on this date. Preserved the previous application, profile, server environment and private configuration backup outside Git. Loopback access and disabled telemetry are retained. The configured executable is updated; a fresh MCP client passes status, code execution and the new multi-angle/material animation capture. Restart Codex to refresh this conversation's cached tools and discover the installed workflow skill.

Added a versioned blender-workshop skill, linked into the user's Codex skills, with RNA-based 5.3 guidance, color-space interoperability IDs, slotted animation, tangent checks, runtime clip timing and Workshop handoff requirements. Its repeatable scratch build and independent GLB validator cover a two-joint skin, unkeyed engine pivot, socket, embedded color/data textures and a two-second clip. The 24-triangle / one-draw / 9,488-byte plain GLB and decoded 8,424-byte derived Meshopt probe pass with zero errors/warnings. Three.js deformation samples remain within 0.0000417 m after compression. This is a small toolchain check, not an FPS or universal compatibility claim.

Representative Red Witness humanoid and helmet game imports preserve geometry, names, transforms and source hashes. Temporary re-exports preserve material factors and texture image bytes. The helmet re-export validates cleanly. The humanoid re-export exposes two zero-length tangents in Blender 5.3 and must not replace its valid original. Production GLBs and the received collaboration contract remain unchanged. Recorded the limitation, measured checks and rollback details in tools/blender/README.md and toolchain-check-2026-11-13.json; rebuilt the website documentation.

Completed: requested software upgrades, local reusable skill and scoped 5.3 workflow verification. Pending: restart Codex for tool/skill discovery; investigate humanoid UV/tangent regeneration before any replacement export; broader production-builder migration and consuming-game release validation. Handoff: containing commit plus tools/blender/skills/blender-workshop/, tools/asset-pipeline/validate-blender-workflow.mjs and tools/blender/toolchain-check-2026-11-13.json.

## 13 November 2026 / Blender and MCP version audit

Confirmed that the application, CLI and live MCP still use Blender 5.2.1 LTS, not the current Blender 5.3.0 stable release. The installed community server is blender-mcp 1.9.1 with its matching add-on 1.6 / protocol 5; the maintained package is now named mcp-for-blender and its current release is 2.2.8. The MCP “up to date” flag compares the installed pair, not upstream releases. No Blender-specific skill was found in the active local skill folders or session catalog.

The initial connection failure was caused by Blender being closed. Opening it restored the bridge; a read-only probe confirmed the binary/version, glTF exporter and unchanged three-object default scene. Telemetry remains disabled. Reviewed current upstream guides/visual-inspection capabilities and the separate Blender Lab implementation; neither has been benchmarked here as a replacement. Recorded evidence and a migration checklist in tools/blender/README.md.

Completed: current-versus-upstream audit and live connection verification. Pending: install Blender 5.3.0 and a matching current MCP pair, add version-aware authoring guidance, then validate scratch-scene inspection, representative exports, rig/socket preservation and decoded GLBs before migrating production outputs. This audit did not upgrade software, modify global configuration or regenerate any asset. The received collaboration contract remains unchanged.

## 11 November 2026 / Red Witness — humanoid and helmet imported into the lineup

Imported the original 2.082 m Red Witness humanoid and separate optical helmet from the local authoring project. Preserved the graphite muscle bundles, ivory frame, red optics, worn PBR finish and existing AUREL-01 hands/AUREL-02 feet at their authored 1.2x scale. Original Blender files, four source LODs and PNG bakes remain unchanged in the external project; 29 input hashes record provenance. Derived Workshop exports normalize dot-free names, ground axes and shared sockets. Wrists and ankles are rebased to their actual joint origins without changing the rest surface.

Added red-witness/ with restrained head/shoulder posing, master/game/static tiers, five cameras, true-scale AUREL comparison, metre scale, wire/clay, turntable, PNG capture and GLB/ZIP downloads. Helmet Lab has a fourth Red Witness option; its single authored shell does not claim exploded modules. Added gallery cards, reuse notices and developer integration notes. All six GLBs embed the Jelaludo attribution requirement; ZIPs include model tiers, runtime, manifests, provenance, validation and attribution files. The archives contain adapted GLBs, not the external Blender source project or an offline viewer.

Humanoid: master 95,523 triangles / 17 draws / 40,618,416 bytes; game 21,032 / 17 / 10,206,588; static distance 2,850 / one / 78,212. Helmet: master 18,565 / one / 15,002,772; game 5,600 / one / 3,914,216; static distance 2,999 / one / 94,676. Master/game embed derived 4K/2K JPEG PBR maps. Texture-heavy game files exceed the 400 KB landmark reference; the unit triangle and static-distance targets are met. No FPS claim. The full figure distance tier is an explicitly derived 16 mm voxel-union silhouette; fine ribs, cables and digit gaps are omitted. Master/game retain 17 rigid parts; no muscle deformation, articulated digits, locomotion or baked clips are claimed.

AUREL's replacement-head selector now includes Red Witness at 80% scale with the shared 1.785 m crown datum. Its joined collar is trimmed below local y=0.075 m on the loaded fitted copy to clear the neck; standalone GLBs and the full figure retain it. Existing defaults and prior source GLBs are preserved. The four-family fit passes 24 head/tier combinations, 328 attachment poses and 96 sampled body/muscle collision checks. It remains a separate-source fitting study, over the complete-character budget.

All six new plain GLBs validate with zero errors/warnings, consistent names/socket frames, finite geometry and attribution; 27 rigid pose samples and source preservation pass. Chromium and native WebKit checks cover twelve model/fit configurations each, actual texture decoding, measured rendered costs, matching model downloads, controls, screenshots and 390 px layout. Texture resources are disposed when switching imported tiers/heads. Packages verify by extraction and exact hashes. Shared navigation and website documentation are rebuilt; the received collaboration contract is unchanged.

Completed: both requested imports, Workshop presentation, matching shared components, AUREL helmet adapter and downloadable credited handoff. Pending: visual acceptance, production rig/deformation and arbitrary collision, damage states, consuming-game texture/release decode, LOD thresholds and device profiling. Handoff: containing commit plus assets/red-witness/, assets/helmet-lab/red-witness/, red-witness/ and assets/robot-assembly/helmet-fit/.

## 10 November 2026 / Senzai-KK01 — LATENT upgrade, behavior controls and developer package

Upgraded LATENT into Senzai-KK01 using the current KK02 model and complete 72-second motion. The new canonical route is senzai-kk01/; the old latent-field/ address opens it. A persistent right panel launches Living cycle, Foraging, Focus Lock, Examining, Following and Dormant. Each named cue includes its lead-in and returns to the cycle; dormancy persists until another response is chosen. Static-distance behavior launches switch to the game tier. The camera frames the fifteen-tip inspection beside the panel; mobile controls scroll back to the scene when a behavior launches.

Added a lore card and an expanded developer brief: Senzai as an intelligence whose dark fibers hold unresolved possibilities and whose emerald attention turns curiosity into shared focus and close examination. Proposed memory, confidence and target-selection systems are clearly distinguished from the implemented animation. A complete 3.94 MB ZIP includes all three GLBs, runtime, behavior cues, companion effects/viewer, lore, integration notes, validation evidence and vendored Three.js 0.180.0 with its MIT license. The extracted viewer runs without external requests. Original models, animation, code, concepts and adaptations require attribution to Jelaludo; each downloadable GLB embeds that credit, and the viewer/package carry explicit reuse notices.

Geometry and all 151 engine-facing names match KK02; only GLB attribution metadata is added. Master: 204,576 triangles / two model draws / 7,011,448 bytes. Game: 23,088 / two / 791,484. Static distance: 2,904 / one / 140,796. Full presentation remains 36 render calls for master/game. Game exceeds landmark triangle/byte targets; no performance claim. KK02 sources are retained, original LATENT assets remain unchanged, and its four viewer sources are archived under source/archive/latent-field-v1/viewer/. The received collaboration contract is unchanged.

Plain/decoded validation passes with zero glTF errors/warnings, binary-geometry preservation, names, bounds, motion/loop and precision-focus checks. Chromium covers all six controls, three credited model downloads, alias routing, mobile/reduced-motion behavior, cinema/settings/capture, ZIP hashes and extracted offline rendering. Native WebKit passes 48 scene/bloom cases. KK02 regression checks also pass. Updated the gallery, readiness notes, Devlog and shared navigation.

Completed: rename/upgrade, all movements, right-panel behavior controls, lore/developer card, complete downloadable package and Jelaludo attribution requirements. Pending: visual acceptance, consuming-game shader/release decode, LOD thresholds, device profiling, target AI/collision and damage states. Handoff: containing commit plus assets/senzai-kk01/ and senzai-kk01/.

## 10 November 2026 / Senzai-KK02 — tight fifteen-strand inspection at 27 seconds

Tightened the requested second major focus: at 27 s, fifteen tendrils coalesce around one small Echo spot. They reach into the scene, form an irregular ring, direct their tips inward and make tiny scanning motions. The spot stays fixed while the field approaches at 29–30.6 s. The group holds through 31.1 s, releases over 2.4 s and resumes foraging. The readout shows EXAMINING. The first focus and sampled motion outside this event remain identical to revision 2.

Across 61 hold samples, the fifteen tips span at most 2.037 m and stay within 1.827 m of the target; scanning travel stays below 0.236 m. Minimum tip-to-target alignment is 0.9998. Validation covers fixed membership, dormancy, continuity, decoded geometry, plot bounds and controls. Chromium confirms the actual loaded eye positions form the cluster; native WebKit has finite scene/bloom buffers in 48 cases, including convergence, hold and release.

All three plain GLBs remain byte-identical to `fad5afc`; root placement, sockets, geometry budgets and static distance pose are unchanged. Runtime settings and documentation are updated. Completed: requested smaller circumference and specific-spot examination. Pending: visual acceptance and existing consuming-game/release/device work. Handoff: containing commit plus `assets/senzai-kk02/` and `senzai-kk02/`.

## 10 November 2026 / Senzai-KK02 — foraging tendrils and sudden collective attention

Reworked the living motion around the requested organic behavior. Tendrils independently probe, hold, curl, lengthen and withdraw while the whole fine-fiber canopy sways and breathes in a shared gentle breeze. Six unevenly spaced detections make a group turn and reach toward one focus, with tips leading the shafts, a brief hold and a slower release. Background probing continues between and during these events. Next focus now previews each collective detection.

Measured over the 72-second loop: 27–46 awake strands, 8.01–15.45 m per-tip radial range, 21–24 tendrils recruited within 0.7 s and 0.9746 mean locked-tip target alignment. Fixed origins, reversible time, loop continuity, plot bounds and living dormant motion pass validation. Whole-field travel is retained. These are visual/procedural attention cues, not gameplay sensing or a performance claim.

Regenerated the master, game and static distance GLBs with the new time-zero pose. Costs remain 204,576 / 23,088 / 2,904 triangles and 2 / 2 / 1 model draws; byte sizes are 7,011,300 / 791,336 / 140,648. Preserved revision 1 from `f27b371` under `assets/senzai-kk02/originals/r1/`. All 151 node names and root/mount frames persist across tiers; tip sockets follow the updated curves. LATENT v1 and the received collaboration contract remain unchanged.

All plain tiers validate with zero errors/warnings. Chromium checks cover rendered motion, controls, downloads and mobile layout; native WebKit checks retain finite scene/bloom output in 42 cases, including the new acquisitions. Shared navigation, runtime notes and preview are updated. Completed: requested animation revision. Pending: user's visual acceptance, consuming-game shader/release decode, LOD thresholds, device profiling and damage states. Handoff: containing commit plus `assets/senzai-kk02/` and companion viewer `senzai-kk02/`.

## 10 November 2026 / Senzai-KK02 — WebKit black-rectangle fix

Reproduced the reported large black rectangle in native WebKit. Fine-fiber line interpolation could undershoot zero before a fractional `pow`, producing NaN colors which spread through bloom. Clamped the along-fiber and rim-light inputs to their valid ranges; bloom and the existing appearance remain enabled. Cache-versioned the viewer and effect module so reloads use the fix. Geometry, motion, model exports and LATENT v1 are unchanged.

The regression reproduces 8,760 non-finite scene components and 1,120,452 after bloom with the prior shader. The corrected shader has zero non-finite scene/bloom components across 30 WebKit cases: display scales 1/2, all detail tiers, field/macro views, attention shifts and loop boundary. Reviewed before/after cinema captures and reran Chromium controls/download/mobile checks. Completed: rendering defect; existing visual/game/device acceptance remains pending. Evidence: `assets/senzai-kk02/webkit-report.json`.

## 10 November 2026 / Senzai-KK02 — living fibers in dimensional space

Created a separate evolution of LATENT, keeping every v1 asset/viewer file byte-identical. Curved fiber geometry and a living companion surface replace the straight radial presentation. Sparse emerald strands lean toward three attention signals, while the field makes quick, eased shifts, trails its fibers and settles. A 72-second loop combines slow drift, three 1.5–1.6 s shifts and a two-second return. Projected 4D tesseracts, gently folded spatial grids, parallax dust and 2 m reference posts establish scale; the camera follows softly.

Added living-field/macro views, next-focus preview, reversible timeline, dormant state, chamber/camera-follow toggles, atmosphere/glow, cinema, PNG capture and three source GLB downloads. Master: 204,576 triangles / two model draws / 7,011,280 bytes. Game: 23,088 / two / 791,336. Static distance: 2,904 / one / 140,628. The complete animated presentation measures 36 render calls, including fine fibers, chamber and postprocessing. Game exceeds landmark triangle/byte targets; distance meets its targets. No FPS claim.

Three plain GLBs pass validation with zero errors/warnings, 151-name parity, preserved socket conventions, no degenerate triangles and runtime/loop checks. Across 720 temporal samples: 11–18 awake fibers, 26.2301 m/s peak shift speed, 2.0186 m maximum curve departure from its chord and 9.1758 m minimum sampled attention clearance. Browser checks cover actual motion and spatial projection, controls, matching downloads, screenshots and mobile layout. The full living surface and chamber are companion shaders/scene geometry, distinct from the source model.

Completed: separate Senzai-KK02, organic curves, slow dimensional setting, purposeful swift attention shifts and measured handoff. Pending: visual acceptance, consuming-game shader/release decode, camera thresholds, device profiling and damage states. Handoff: containing commit plus `assets/senzai-kk02/`; companion viewer `senzai-kk02/`.

## 9 November 2026 / LATENT — animated optic-fiber field

Added a separate abstract study: a 32 m dark filament sphere, gently floating and swaying, with 13–14 emerald strands awake at once. Forty-eight candidate strands extend, carry light pulses to small ring-shaped tips, fade and retract in a seamless 48-second cycle. Fine companion glass lines, reflective tips, ray-marched atmospheric haze and bloom create the dense field without a hidden solid sphere.

The viewer includes orbit/macro cameras, timeline, pause/restart, speed, a fully dormant state, atmosphere/glow controls, cinema mode, PNG capture and selected-tier GLB downloads. Master: 200,640 triangles / two model draws / 8,054,628 bytes. Game: 21,072 / two / 1,047,276. Static distance: 2,976 / one / 183,324. Full master/game presentation, including effects and postprocessing, measures 21 render calls; these are distinct from source model draws. The game study exceeds landmark triangle/byte targets; distance meets its target. No FPS claim.

All three plain GLBs pass validator checks with zero errors/warnings and preserve 199 names, units and mount frames. Validation covers bounds, 480 temporal samples, loop continuity and static behavior. Browser checks cover measured draws, matching downloads, real motion, controls, capture and mobile layout. No compressed copy is shipped; release decode remains a consuming-game check. Reference pixels remain external.

Completed: requested floating, lighting and extending/retracting fiber study, three exports, viewer and integration notes. Pending: visual acceptance, game shader/release packing, camera thresholds, device profiling and damage states. Handoff: containing commit plus `assets/latent-field/`; companion viewer `latent-field/`.

## 9 November 2026 / AUREL-03 — Hex Witness carbon default

Compact Hex Witness is now the default head on the AUREL-03 route. Its shell uses the muscle sheath’s #303b3e charcoal and the same 0.59 roughness / 0.32 metalness, with lighter band/edge tones, darker face, retained copper details and red optics. The in-memory palette applies across master, game and merged distance tiers without changing triangle/draw counts, scale, mount or motion.

Original AUREL heads remain selectable through `helmet=none`, which now survives reload; the other helmet selections still work. Standalone source models and download files retain their authored finish. Updated gallery/default previews, current notes and the original-source test routes. Source/fit validation and browser checks cover the carbon finish, default entry, source restoration and tier switching. No new compressed export or performance claim.

Completed: requested default and carbon appearance. Pending: visual acceptance and the existing combined-export/game/device review. Handoff: containing commit plus `assets/robot-assembly/helmet-fit/`.

## 9 November 2026 / AUREL-03 — smaller, swappable helmet heads

Reduced RK-MG02 to 80% and added Hex Witness at 72% and Breach Warden at 76%. Each keeps uniform proportions and shares a crown 0.215 m above `HEAD_PITCH` (1.785 m above ground). They replace the original cranial surface while retaining AUREL's yaw-bearing neck and muscles. The viewer's Head selector swaps all three, retains the current pose and restores the original head on demand. Existing standalone models and download sources are unchanged.

The shared attachment helper filters original skull/collar geometry in memory, including whole components in the merged static sources. Updated costs, attachment metadata, gallery preview and notes. All 18 helmet/body-head/tier variants, 246 attachment poses and 72 sampled body/muscle collision checks pass. Browser checks cover rendered costs, swaps, downloads, layers, motion and mobile layout. Game compositions remain 51,833–60,734 triangles and 26–27 draws; this is a fitting study, with no FPS or optimized export claim.

Completed: requested reduced head and all current standalone helmets as swappable heads. Pending: visual acceptance, arbitrary-pose clearance, combined optimized export, consuming-game integration and device profiling. Handoff: containing commit plus `assets/robot-assembly/helmet-fit/`.

## 9 November 2026 / AUREL-03 × RK-MG02 — full-body fitting study

Added an optional RK-MG02 to the AUREL-03 viewer. It follows `HEAD_PITCH` at full scale, local [0, −0.085, 0] m. Full-body checks exposed collar/clavicle and rear-neck intersections absent from the isolated-head review. The fitting helper raises the helmet 20 mm and omits the standalone collar, using the original AUREL neck structure. Crown height is 1.8328 m. Both original head choices, optional muscles, assembly separation and joint inspection remain available; the default route is unchanged.

Preserved all source GLBs. The helper namespaces helmet nodes, hides the separate collar surfaces in master/game and omits 268 collar-region triangles from the static copy in memory. Source downloads remain original and separate; no combined equipped export is claimed. Added a helmet selector, neck/shoulder camera, explicit original-body versus helmet download labels, gallery entry, previews and handoff notes under `assets/robot-assembly/helmet-fit/`.

Sensor-head composition costs: master 754,836 triangles / 26 draws; game 62,194 / 26; distance 6,650 / three. These exceed unit/distance reference budgets and are documented as a fitting study. Validation checks six head/tier combinations, 82 attachment poses, and 24 full-body/muscle collision samples with zero intersections. Browser checks cover controls, layers, costs, source downloads, original-route regression and mobile layout. No FPS claim.

Completed: requested wearable preview. Pending: visual acceptance, unrestricted motion clearance, an optimized equipped-character export and consuming-game/device review. Handoff: containing commit plus `assets/robot-assembly/helmet-fit/`.

## 9 November 2026 / RK-MG02 — fitted enclosure and materials

Implemented the approved construction critique. RK-MG02 is now 272.0 × 347.8 × 322.2 mm: 26 mm narrower and 16.5 mm lower than revision 2. A tapered 4–13 mm brow, continuous 10 mm U-shaped guard, four recessed side vents, closed upper/underside returns, six-slot chin filter, flatter recessed face and compact seal replace the former thin overlays. The broad band and five-sensor formation remain; the cowl has 112 cells. Six shared finishes separate ceramic, metal, face polymer, rubber, glass and emitters; wear is restrained to bevels.

Preserved revision 2 and its source/viewer at `aa89bcf` under `assets/helmet-lab/rk-mg02/originals/r2/`, alongside r1. All original node names persist, with `SURFACE_COLLAR_SEAL` added consistently. Head/neck frames are unchanged. Optical/front/respirator frames intentionally follow the rebuilt insert and must be refreshed by consumers; the manifest lists them. All three current tiers share frames and bounds.

LOD0: 137,960 triangles / 11 draws / 3,915,716 bytes; LOD1: 21,438 triangles / 11 draws / 812,632 bytes; LOD2: 2,704 triangles / 1 draws / 125,816 bytes. Game meets the unit triangle reference; eleven draws and its byte size exceed the landmark references. Distance meets 3k/one-draw/250 KB. No FPS claim. RK-MG02's viewer gains plain-gray inspection, optional contact shading and soft studio lights; other helmets retain their lighting. Updated GLB/ZIP downloads, previews, gallery, integration notes and shared navigation.

Decoded geometry, head/nose/AUREL fit, poses, optics, grille/vent apertures, brow sections, materials and preservation are validated. Browser review covers costs, controls, gray restoration/contact shading, downloads and original-family regression. Completed: approved construction/material revision and handoff. Pending: visual acceptance, moving character fit/donning, gameplay damage, release compression decode and game/device profiling. Handoff: containing commit plus `assets/helmet-lab/rk-mg02/`.

## 9 November 2026 / RK-MG02 — compact motocross profile

Reshaped RK-MG02 to reduce the egg-like outline using the supplied F-STACK / MX reference. A short brow peak, 14.7 mm lower crown, approximately 26 mm flatter rear, forward chin guard, swept cheek rails and slim transverse brace establish a restrained dirt-bike shape. Ivory bands/guard panels contrast with the retained green honeycomb. The five sensor positions, broad crown band, module names and head/neck attachment frames remain. The respirator frame follows the new chin guard; its six openings remain clear. Side/peak vent details are visual surfaces, not simulated ducts.

Archived the complete previous model family and authoring sources byte-for-byte under `assets/helmet-lab/rk-mg02/originals/r1/`, pinned to `40bd38b`. Current tiers share a new 298.0 × 364.3 × 341.9 mm envelope; Hex Witness, Breach Warden, robot assets and the received collaboration contract are unchanged. Master/game/static counts are 117,656 / 17,310 / 2,610 triangles, 10 / 10 / one draws, and 3,427,076 / 730,116 / 121,896 plain bytes. Game remains below the unit triangle reference and above stationary-landmark triangle/byte references; distance meets 3k/one-draw/250 KB. No FPS claim.

All decoded plain exports pass glTF/geometry, rest-fit, optical aperture, chin grille, node/frame parity and 96 module-pose checks. Revision checks verify preservation and the measured profile changes. Updated viewer copy, three-tier downloads/ZIP, previews, gallery, integration notes and shared documentation. Browser review covers costs, controls, downloads, original-family switching and mobile layout.

Completed: requested restrained motocross reshaping and current handoff. Pending: visual acceptance and previously documented moving fit/donning, damage and consuming-game release/profile work. Handoff: containing commit plus `assets/helmet-lab/rk-mg02/`.


## 9 November 2026 / Helmet Lab — RK-MG02

Created the requested independent Hex Witness variant. The smooth crown band is 120.7 mm wide versus 80.6 mm on the original, approximately 50% broader. The lower sensor mounting parameters rise 31 mm and spread outward 12 mm per side, placing the pair beside the lower half of the large central optic as sketched. Surface-mounted lens sockets rise 33.49 mm. The front copper tabs move outward to remain on the side panels; the broader band leaves 144 honeycomb cells. Central/upper optics, jaw, collar, liner, head fit and overall dimensions retain the base design.

Added RK-MG02 to the shared Helmet selector and gallery at `helmet-lab/?helmet=rk-mg02`, with eight module isolates, explosion, fit references, cameras, cutaway, wireframe, capture and GLB/ZIP downloads. Base Hex Witness, Breach Warden and robot assets remain byte-identical to `8471378`. All new tiers are marked derived and retain their own stable names/sockets. Detailed/game/static measurements are 102,544 / 15,242 / 2,994 triangles, 10 / 10 / one draws and 2,977,632 / 638,440 / 134,364 plain bytes. All RK-MG02 tiers keep the original 278.6 × 379.0 × 355.3 mm envelope. Game meets the unit triangle reference but exceeds stationary-landmark triangle/byte references; a full-character budget remains necessary. Distance meets 3k/one-draw/250 KB. No FPS claim.

All three plain exports pass glTF validation without errors/warnings, geometry/fit checks, 96 module poses, optical and grille rays, and socket/name/bounds parity. Variant comparison verifies the wider band and raised lower sensors with unchanged remaining attachment frames. Browser checks cover all tiers, actual render costs, controls, downloads, mobile layout and preserved original-family switching. Updated attribution, integration notes, previews and generated documentation; the received collaboration contract is unchanged.

Completed: RK-MG02 and its downloadable three-tier handoff. Pending: visual acceptance, character-specific moving fit/donning, gameplay damage, consuming-game release packing/decoded validation and device/game-camera profiling. Handoff: containing commit plus `assets/helmet-lab/rk-mg02/`.


## 9 November 2026 / Helmet Lab — Hex Witness

Added the requested second helmet as a separate family: a rounded pale ceramic cowl with 166 curved honeycomb cells, a smooth crown band, central red optic and four smaller lenses, recessed faceplate, curved jaw armor, six-slot chin filter and connected neck collar. Eight modules separate for inspection; the shell and liner preserve a human/humanoid head cavity. Plate surfaces, bevels and borders use matching curved samples to avoid gaps in reduced geometry. Lens housings sit along the local face normals and keep their optical surfaces unobstructed.

The shared `helmet-lab/` viewer now has a Helmet selector; Breach Warden remains the default and Hex Witness has the direct route `helmet-lab/?helmet=hex-witness`. Added tier-specific downloads, a complete ZIP, part isolation/explosion, fit references, six cameras, half section, wireframe, turntable, capture and mobile inspection. The Workshop gallery, attribution, mounting notes, readiness record and generated website documentation are updated. All Breach Warden and robot assembly assets, and the received collaboration contract, remain byte-identical to `ed6d5ca`.

Detailed/game/static measurements: **104,704 / 15,602 / 2,994 triangles**, **10 / 10 / one draws**, **3,060,392 / 671,516 / 134,388 plain bytes**. All tiers share a 278.6 × 379.0 × 355.3 mm envelope, node names and socket frames. Game meets the 25k unit triangle reference but consumes part of the character budget and exceeds the stationary-landmark triangle/byte references. Distance is an authored coarse exterior merged to one material; it meets 3k/one-draw/250 KB. LOD1/2 are marked derived; no upstream compressed copies or FPS claims.

All three plain exports validate with zero glTF errors/warnings, finite nondegenerate geometry, stable names/frames/bounds, no triangle intersections with the authored head/nose envelopes, and no surface intersections with the unchanged AUREL sensor head at its mounting datum. Checks include 96 module poses, optical centre/off-centre rays and 36 rays through the six chin slots. Chromium verifies actual render costs, module isolation, controls, hashed downloads, both helmet selections, preserved Breach Warden behaviour, gallery and 390px layout, without console errors.

Completed: Hex Witness, three tiers, shared series selector, inspection and downloads. Pending: user visual acceptance, character-specific moving fit/donning, D1–D3, consuming-game gltfpack/decoded validation and device/game-camera profiling. Handoff: containing commit plus `assets/helmet-lab/hex-witness/`.


## 9 November 2026 / Breach Warden — plate-angle correction

Corrected the skewed pieces shown in the user's side view. Curved plates now use local surface normals for thickness and uniform bevel offsets. Front and side cheek/jaw pieces share curved profiles with deliberate shingle clearances, and their bolts follow the actual plate normals. The front cheeks and jaw returns tuck around the visor instead of flaring forward. Contoured crown strips meet the brow with smaller seams; the side carrier closes the visible backing gaps. The ceramic temple bar, replacement plate, wear, eleven modules and overall silhouette remain.

Preserved revision 1 byte-for-byte under `assets/helmet-lab/breach-warden/originals/r1/`, pinned to `68a7a45`. Revision 2 retains every node name, socket frame and 358.8 × 367.0 × 360.5 mm envelope across tiers. Detailed/game/static measurements are 183,448 / 11,706 / 2,922 triangles, 11 / 11 / one draws, and 5,098,892 / 446,080 / 166,412 plain bytes. Game remains below the unit triangle target while exceeding the stationary-landmark references; distance meets its 3k/one-draw/250 KB targets. No FPS claim.

All three exports pass the existing decoded geometry, head-fit, attachment, aperture and pose checks. Seventy-two additional rays through both cheek and jaw overlaps verify surface orientation and positive separation of the plate layers. Added a right three-quarter camera and same-angle before/after review images, refreshed tier previews, mobile/control/download checks, ZIP, source hashes and shared documentation. Original hands, feet, robot assets and the received collaboration contract are unchanged.

Completed: the requested angle/overlap correction and all derived exports. Pending: user visual acceptance and the previously documented character-specific moving fit, donning, damage and consuming-game integration work. Handoff: the containing commit plus `assets/helmet-lab/breach-warden/`.

## 9 November 2026 / Helmet Lab — Breach Warden

Started the requested helmet-only series with an independent human/humanoid boarding helmet. Broad flattened brow and shallow impact craters, a recessed dark visor, overlapping cheek and jaw plates, compact three-slot respirator with recessed filter, segmented crown/rear shell, hollow liner and neck collar establish the construction. An ivory ceramic bar stands clear of one temple on two small brackets; a contrasting pale jaw plate and small etched service marks record a repair. Wear is carried by geometry and vertex colours, without external image textures.

Added `helmet-lab/` with eleven module-isolation choices, assembled/exploded inspection, half section, human and unchanged AUREL-03 sensor-head fit references, wireframe, five cameras/free orbit, turntable, fullscreen, PNG capture, tier-specific GLB downloads and a reproducible 3.30 MB ZIP. Shared navigation, Workshop gallery, attribution, mounting notes and readiness records are updated. Original hands, feet and all robot exports remain untouched.

Detailed master: 170,876 triangles / 11 draws / 4,836,548 plain bytes. Game: 11,708 / 11 / 439,036. Static distance: 2,798 / one / 164,444. Bounds remain exactly 358.8 × 367.0 × 360.5 mm across tiers; the side device creates the asymmetric width. Game is below the 25k unit triangle reference, but is only one part of a complete character budget; its 11 draws and 439 KB exceed the stationary-landmark references. Distance meets 3k/one-draw/250 KB. LOD1/2 are marked derived; no upstream compressed copies or FPS claims.

Three decoded plain files validate with zero glTF errors/warnings, finite nondegenerate geometry, unique dot-free names, matching socket/rest frames and 132 module pose checks. No helmet triangle intersects the authored head/nose ellipsoids; the unchanged 1,740-triangle AUREL sensor head has no rest-pose surface intersections. The temple bar has 20.75 mm master / 21.00 mm game clearance at its centre. Rays confirm all three grille slots reach their filter bed in both inspectable tiers. Browser review covers actual tier/isolated-part render costs, all controls, desktop/mobile layouts and downloaded file hashes.

Completed: first standalone helmet, detailed and reduced exports, reusable attachment frames, fit inspection and downloads. Pending: user visual acceptance, additional helmet designs, character-specific moving fit and donning mechanics, D1–D3, consuming-game gltfpack/decoded validation and reference-device profiling. Handoff is the containing commit plus `assets/helmet-lab/breach-warden/`. The received collaboration contract remains unchanged.

## 9 November 2026 / AUREL-03 — downloadable animation handoff

Added a prominent animation-kit ZIP download and complete-robot GLB link to the anatomy viewer. The kit contains four derived, self-contained rigged GLBs: open-frame and sensor heads in articulated game and detailed tiers, with skeleton and muscle geometry together. The muscle layer remains separately identifiable/removable. All original source GLBs and runtimes are unchanged. The direct GLB follows the selected head and animated tier; selecting static distance still offers the articulated game file for animation.

Included a target joint/rest-frame map, muscle-follow adapter, all local runtime dependencies, a standalone import/joint-study preview, per-file hashes and Kimodo/MotionBricks handoff notes. The adapter updates muscle endpoints after external native-rig animation without resetting the body pose. Scene-root skins and original control frames are preserved. The package is a custom retarget target, not a SOMA/G1 model or an automatic retargeter; external tools must apply the adapter or bake its muscle transforms. No model weights or generated AI motions are bundled.

Combined frame/sensor game files: 42,320 / 42,436 triangles, 17 draws, 1,749,504 / 1,753,588 plain bytes. Master files: 628,416 / 629,692 triangles, 17 draws, 21,850,100 / 21,891,920 bytes. The existing combined game budget excess is retained and documented. Four exports validate with zero glTF errors/warnings; 125,358 posed-surface samples match the separate models, 528 endpoint checks follow an external pose/root transform, and original hashes match source commit `dffaad6`. The 16.9 MB archive is reproducible and includes checksums. A fresh extraction passes every payload hash; Chromium loads all four models using only the extracted local files, checks layer/motion controls, verifies the ZIP and GLB download bytes, and exercises six head/tier links and mobile layout with no console errors.

Completed: one-click downloadable character package, complete GLBs, import notes and target-side animation support. Pending: the user's RTX 4090 generation/retargeting experiment, motion/contact review, production composite budgets, release packing/decoded validation and device profiling. The received collaboration contract remains unchanged.

## 8 November 2026 / AUREL-03 — removable hybrid muscle layer

Added 66 charcoal muscle bodies with braided tendon ends as an optional layer over the anatomical frame. Fusiform limb volumes, broad chest fans, abdominal straps and overlapping shoulder caps follow the original adult proportions. The detailed master includes fibre grooves and modeled helical braids; game uses simpler sheaths and tendons. Heads, hands and feet keep their exposed mechanisms. All 42 original anatomy GLBs, original manifest/runtime and procedural rig sources remain byte-for-byte identical to parent commit `f2ab7a8aa9d85f461afd3ba81d25017ed62f9e57`.

The independent layer follows named original bone attachments without mutating the host. Muscle length responds to endpoint distance with limited radial bulging, while tendon radius stays fixed. Cross-module connections follow their owner during the exploded sequence. The viewer switches between skeleton, muscles and both, including isolated parts, both heads, joint/assembly motion, three tiers, wireframe and separate downloads. A URL option restores the original skeleton view. Updated gallery preview, attribution, integration notes and generated shared navigation.

Layer-only detailed/game/static measurements: 285,384 / 18,744 / 1,426 triangles; 6 / 6 / 1 draws; 10,065,424 / 815,440 / 115,008 plain bytes. With the full original open-frame skeleton, game is 42,320 triangles / 17 draws / 1,730,440 bytes and distance is 4,220 / 2 / 277,460. These combined views exceed the 25k unit and static-distance targets; retaining the full original geometry makes this a reversible design study. A production composite with hidden internals stripped and a new budget remains pending. No compressed copies or FPS claims.

All three new plain GLBs pass validation with zero errors/warnings, stable unique dot-free drivers/sockets, finite nondegenerate geometry and matching game/static envelopes. Preservation checks pin the original assets and source code. Across 442 poses, 31,812 attachment checks verify motion, contraction, unchanged host transforms, module explosion offsets and transformed common wrappers. Chromium checks 18 head/tier/layer combinations against actual render counts, isolated parts, both sequences, downloads, static lockout and mobile layout, with no console errors. Baseline skeleton reports and previews are preserved separately.

Completed: requested non-destructive combination of muscle bodies and braided tendons, independent exports and working layer controls. Pending: visual acceptance/refinements, production composite budgets, arbitrary-pose collision/tendon wrapping, gameplay locomotion/contact, D1–D3, consuming-game r160/release packing with decoded validation, and reference-device profiling. This remains a kinematic visual study; the received collaboration contract is unchanged.

## 8 November 2026 / AUREL-03 — robotic anatomy and modular assembly

Created a separate lean adult chassis around a tapered metal thoracic cage, twelve rib pairs, narrow sternum, curved spine, clavicles/scapular supports and exposed conduits. An open pelvis, compact joints and distinct upper/lower limb shafts establish an approximately 1.80 m adult silhouette before armor. Shoulder centres are 380 mm apart; upper arm/forearm lengths are 300/255 mm and thigh/shin lengths 420/385 mm. These are authored design proportions, not a population-average anatomical standard. Original AUREL-01 hands are uniformly scaled to 82%; original AUREL-02 feet retain source scale and their complete articulated digits. Two compatible heads provide an open cranial frame or sensor crown.

Added `robot-assembly/` with assembled/exploded states, eleven part-isolation choices, both heads, orthographic front/side/back cameras, proportion guides, a 20-second assembly sequence, 12-second joint study, hand opening, pause/seek/speed/reset, wireframe, three detail tiers, fullscreen, PNG capture and selected-model downloads. The kit exports both complete head variants and twelve standalone modules in detailed, articulated game and static distance tiers: 42 plain GLBs. All share a ground datum; root-level skins and named module hierarchies support reassembly without shifting their attachment frames. Socket normals oppose at every mating connection.

Open-frame master: 343,032 triangles / 11 draws / 11,765,620 bytes. Game: 23,576 / 11 / 915,000. Static distance: 2,794 / one / 162,452. Sensor-crown game: 23,692 / 11 / 919,084; distance: 2,788 / one / 162,092. Both game assemblies meet the 25k articulated-unit triangle target; both distance exports meet 3k/one-draw/250 KB. The master retains full extremity surfaces with a shared finish per component. No FPS claim or upstream compressed copies; release packing is consumer-owned.

All 42 exports pass glTF validation without errors/warnings, finite/nondegenerate geometry checks, unique dot-free names, corresponding rig/socket frames, rest-pose bounds and static lockout. The validator rebuilds the complete robot from standalone modules and compares posed surfaces at four times, then checks 642 assembly/articulation samples. Chromium verifies six head/tier combinations against actual renderer counts, isolated parts, controls/downloads, screenshots and 390px layout without console errors. Added source fingerprints, per-module manifests/notes, gallery entry, attribution and shared navigation.

Completed: the new anatomical base, separate parts and working robot assembly viewer. Pending: visual acceptance and proportion refinements, future armor/module variations, production locomotion/contact and collision, D1–D3, consuming-game r160/release packing with decoded validation, and reference-device profiling. The original hand/foot assets, existing biped families and received collaboration contract remain unchanged.

## 8 November 2026 / SHUTTLE-02 — flowing docking approach

Started the belly roll at 2 seconds instead of 10 and spread it over 12 seconds. Forward approach now continues until 18 seconds, lateral closure overlaps from 3–30 seconds, and collar extension runs during 12–20 seconds. Quintic easing keeps velocity and acceleration continuous at the arrival joins, removes the stop-and-turn pause, and reduces peak roll rate from 22.5°/s to about 14.06°/s. The shuttle settles into the same socket frame at 30 seconds; capture, hatch operation, departure timing and the 72-second duration remain intact.

Updated chapter labels, manifest revision/timing, integration notes, viewer cache versions and arrival previews. Regression checks verify rolling while travelling, no intermediate stop or reversal, continuous arrival velocity/acceleration, station clearance and exact final mating. Browser checks cover both animated tiers and both sequences. All source GLBs, names, pivots, dimensions, VTOL behaviour, SHUTTLE-01 and the received collaboration contract are unchanged. Completed: requested earlier, smoother docking rotation; visual acceptance and the previously listed game-integration work remain pending.

## 8 November 2026 / SHUTTLE-02 — industrial VTOL and shared docking

Created the second shuttle from the supplied industrial concept: a long armored spine, pointed split-channel nose, low control blister, layered sloping side shields, exposed trunnions and two independent engine pods. Each complete nacelle rotates from downward lift at 0° to aft thrust at 90°, with its exhaust socket and viewer plume following the pivot. Low rear bridges and short chassis braces leave the engine sweep and exhaust centrelines clear. Neutral bounds are 25.200 × 42.000 × 7.650 m; the sampled tilt envelope reaches 7.8203 m high.

The shared belly interface has a 1.2 m telescoping collar, 2.5 m clear passage, two sliding hatch leaves and four capture latches. It mates exactly with the existing station east port after a 90° roll, independently of thruster angle. The `shuttle-02/` viewer includes a 24-second vertical lift / transition / cruise-attitude / return cycle, the 72-second orbital docking/departure sequence, independent tilt sliders, Hover/Cruise shortcuts, manual airlock controls, per-sequence chapters and seeking, pause/reset/loop/speeds, cameras, wireframe, plumes, fullscreen, PNG capture and GLB downloads. The station's inner pressure cap remains closed; this is a kinematic external docking prototype, not a pressure, flight-force or crew-transfer simulation.

Measured detailed master: 17,852 triangles / 11 draws / 511,400 plain bytes; articulated game: 8,372 / 11 / 256,560; merged static-hover distance: 2,693 / one / 120,108. Game meets the 25k articulated-unit triangle target while exceeding the stationary-landmark 8k/10-draw references; distance meets all 3k/one-draw/250 KB targets. LOD1 retains the rig, LOD2 preserves names as static markers, and no engine pivots are baked. No upstream compressed copies or FPS claims.

All three plain GLBs validate with zero errors/warnings, finite nondegenerate geometry, stable unique dot-free names, matching frames/sockets and neutral envelopes. Checks cover 1,442 docking states, 482 VTOL states, 722 independent docked tilt combinations, a full swept-cylinder separation proof with at least 0.5081 m non-interface clearance, 2.690 m separation from the open airlock, and 9 m exhaust-centreline rays at every integer tilt angle. Chromium verifies all three tiers, actual unculled model draw/triangle counts, both sequence durations/chapters, manual controls, downloads, playback and 390 px layout without console errors. Added previews, provenance, integration notes, gallery entry, shuttle/station cross-links and generated shared navigation.

Completed: second industrial shuttle with working VTOL pivots, always-accessible docking mechanism and measured three-tier hand-off in `assets/shuttle-02/`. Pending: visual acceptance, additional shuttle designs, interiors, production navigation/collision/flight and thermal behaviour, D1–D3, consuming-game release packing/decoded validation and reference-device/game-camera profiling. Original SHUTTLE-01/Space Elevator models and the received collaboration contract are unchanged.

## 8 November 2026 / SHUTTLE-01 — underbelly orbital docking

Created the first shuttle from the supplied smooth lifting-body concept: a continuous ivory swept hull, pointed nose, narrow dark canopy, recessed paired engines, restrained amber edge and an underbelly airlock. Its stowed envelope is 23.600 m wide × 37.205 m long × approximately 3.874 m high, with a centred 24 × 38 m reservation and a common seal-plane datum. The real ventral opening contains two sliding hatch leaves, a 1.2 m telescoping collar, four capture latches and a 2.5 m clear passage. Nozzle gimbals retain separate engine-driven pivots.

The `shuttle-01/` viewer adds a 72-second reversible docking cycle at the existing orbital station's east port: approach, roll 90° belly-first, extend, close, capture, open, hold, close, release, retreat, retract, level and depart. Socket positions match exactly with opposing outward normals. The original station remains unchanged, including its closed inner pressure cap; this is external coupling and an opening outer airlock, not a walkable passenger transfer or pressure/flight simulation. Manual controls, thirteen chapter jumps, inspection cameras/free orbit, speed/pause/loop, wireframe, exhaust effects, fullscreen, PNG capture and selected GLB downloads are included.

Measured plain exports: detailed master 38,194 triangles / 11 draws / 876,244 bytes; articulated game 9,282 / 11 / 233,396; static distance 2,681 / one / 93,604. Game meets the 25k mobile-unit triangle target and exceeds the stricter stationary-landmark 8k/10-draw references. Distance meets 3k/one draw/250 KB. Two palette materials become one in the static tier. LOD1 retains all active pivots; LOD2 is explicitly frozen for cruise/map/loading and must not replace an actively docking unit. No compressed copies or FPS claims.

All three decoded plain GLBs validate with zero errors/warnings, finite nondegenerate geometry, unique dot-free names, matching local frames and socket transforms, and envelopes within 1 mm. Checks cover 1,442 sampled cycle states, hatch aperture rays, extension interlock, capture/release ordering and at least 1.440 m separation between non-coupling shuttle meshes and the station's bounding plane. Chromium verifies actual model-only triangle/draw counts, all three tiers, thirteen phases in both articulated tiers, controls, downloads and 390 px framing with no console errors. Added derived previews, provenance, integration notes, gallery entry, station cross-link and shared navigation.

Completed: first shuttle, underbelly mechanism, orbital docking demonstration and measured three-tier hand-off in `assets/shuttle-01/`. Pending: visual acceptance, additional shuttle designs, crew/cargo interiors, production flight/navigation/collision, D1–D3, consuming-game gltfpack/decode acceptance and reference-device/game-camera profiling. The received collaboration contract remains verbatim.

## 7 November 2026 / Above the city — elevator journey

Created a separate 112-second continuous diorama linking eight original-scale Dome City modules and the new surface elevator station. Eight canonical elevated halls form a connected ring around a civic plaza; an added pedestrian transfer joins logistics to the station's observation facade. Roads, utility banks, a parked MÖRK in the single bay and a slow patrol MÖRK complete the scene. Transfer supports span the vehicle approach. Canonical models, clips, node names and source GLBs remain unchanged.

The camera establishes the city, closes on the climber, follows a 2 m/s departure, ramps smoothly to 40 m/s (exactly 20×), frames KORP crossing behind the tether, then reveals the orbital station and docks the cabin beneath it. SOL-82 and SOL-88 remain behind the terminal on distinct 0.0018 and 0.0022 rad/s scenic drift arcs; their original idle clips play without firing. KORP's original gear retract clip is clamped in flight. A 6,000 m miniature world and 1,523.2 m terminal datum keep the whole continuous scene readable; these are cinematic dimensions, not real orbital engineering claims.

The two compositions pin fourteen unique plain GLB sources each: detailed 8,805,316 source bytes / 267,224 composed visible triangles / 283 primitive draws; game 3,802,996 bytes / 101,692 triangles / 249 draws. Generated site, transfer hall, tether and instanced markings contribute 4,116 triangles and four draws. Actual unculled model-only browser rendering measures 267,736 / 101,948 triangles and 291 / 257 draws because transparent bridge glass adds back/front passes. World scenery and shadows are separate; no FPS claim. Static source proxies are not substituted for animated flight poses.

Validation covers 450 sampled states, unchanged source hashes and clip durations, exact opposing hallway socket pairs, a connected dome graph, canonical model scale, 20× speed, camera continuity, final docking and reversible scrubbing. Browser checks cover both tiers, every chapter, visible KORP/SOL framing, playback/loop/endpoint controls, camera presets, fullscreen, image capture and mobile layout. Added previews, integration notes, gallery entry, cross-link from the station lab and shared navigation.

Completed: requested mini-city, directed climb, 20× ascent, gunship encounter and two SOL platforms behind the orbital terminal. Pending: visual acceptance; sealed/passable transfer interiors, production collision/navigation and orbital physics; consuming-game release gltfpack/decode checks; reference-phone/game-camera profiling. The received collaboration contract remains unchanged.

## 7 November 2026 / Space elevator — surface and orbital terminals

Created a new space-elevator family from the supplied concept: a 60 × 60 m surface station with a 54 m tapered mast, seven splayed ribs, observation level, service galleries and exactly one vehicle hangar; a 61.76 × 72.40 m orbital station with an annular deck, eight trussed spokes, central hub, two sealed docking arms, tanks, solar wings and fixed antennas; and a shared 8 m traction-cage climber. The footprint interprets “about four small domes” as four standard 30 m Dome City plots. The viewer can display those four original-scale domes beside the station.

The single bay contains an original-scale MÖRK with 2.590 m minimum lateral, 2.844 m overhead, 2.224 m rear and 2.509 m front clearance. Two sliding door leaves expose the same opening. Solar wings tilt ±35°, dishes turn, and the four climber rollers counter-rotate with local travel. A 24-second procedural shuttle demonstrates each terminal separately; their split-screen separation is not orbital altitude. Added individual inspection, camera presets/free orbit, all three tiers, reference toggles, wireframe, fullscreen, image capture and module downloads.

Nine plain GLBs preserve names, frames, sockets and envelopes across detailed, articulated game and frozen distance tiers. Master surface/orbit/climber: 12,236 / 16,628 / 1,760 triangles. Game: 6,128 / 7,100 / 992 triangles, 4 / 4 / 6 draws, 261,076 / 275,012 / 33,560 bytes. Distance: 2,700 / 2,700 / 600 triangles, one draw each, 98,008 / 98,956 / 34,360 bytes. Each module uses one vertex-colour material. Game and distance targets are met; no compressed copies or FPS claims.

Decoded validation passes with zero glTF errors/warnings, nondegenerate finite geometry, stable unique dot-free nodes, matching socket frames and bounds, unchanged reference hashes, vehicle containment, static pose preservation and 98 sampled mechanism states. Browser validation covers actual render counts, controls, nine download paths, previews and mobile layout. Added the Workshop card, integration notes, provenance and shared navigation. Existing assets and the received collaboration contract remain unchanged.

Completed: both requested station models, climber, exports, interactive viewer and documentation. Pending: visual acceptance of the 60 m footprint interpretation; production collision/interiors and cargo-transfer logic; tether/orbital engineering and simulation; D1–D3 damage; consuming Three r160/release gltfpack validation; reference-phone/game-camera measurements.

## 6 November 2026 / STALHEART diorama — left leg, right leg, then top

Revised ISAO's construction order within the existing 144-second diorama. It prints the complete left wheel base and tower at 6–13 s, flies across with its beam off at 13–15 s, prints the right base and tower at 15–22 s, and repositions above the supports at 22–24 s. It then connects the upper span, adds the roof/silos and finishes the suspended mechanism at 24–30 s. The completed wireframe holds until the original material reveal begins at 34 s. Finished sections persist; no central arm appears before its supporting top exists.

Derived line edges are split at construction boundaries and carry build-time/section attributes while remaining one line draw. ISAO follows the active section with a continuous flight path and switches its print beam off during transfers and the complete-wireframe hold. Camera framing and progress captions now show each support and top stage clearly. Canonical source GLBs, original scales, the tank/dome sequences and their completed endpoints are unchanged.

Measured total generated lines are 155,768 in the detailed composition and 26,839 in the game composition; the gantry portion is 128,462 / 15,475 segments. Source bytes and mesh counts are unchanged. The 578-frame mechanism checks pass, with 24 additional section-order samples verifying left-only construction, both supports before the top, roof before the hanging arm, active-section tool targets and beam-off transfers. Browser checks pass in both tiers with the new leg/top previews, existing playback controls and mobile layout. No FPS claim.

Completed: requested construction-order refinement, synchronized scene manifest, previews, documentation and gallery. Pending: visual acceptance and the existing production physics/collision/game-integration work. The prior diorama is preserved at `ae6fa5e`; the received collaboration contract remains unchanged.

## 6 November 2026 / STALHEART — From builder to settlement

Created a separate 144-second animation diorama at `stalheart-diorama/`. Original-size ISAO arrives, constructs the under-beam-wheel STALHEART-KIDOU from bottom to top as a wireframe, and holds the complete linework before the original gantry materials appear. STALHEART then prints a full-scale MÖRK wireframe, retracts the tool, drives 52 m to a second site and prints a half-scale Dome City habitat. Both products stay as complete wireframes. The habitat measures 14.6 m across and 17.925 m tall, with 6.8 m lateral bay clearance and 2.1 m longitudinal margin beneath the gantry.

The existing KIDOU adapter drives grounded wheels, rigid suspension, dampers and moving feed hoses. A separate two-link print solve drives its original arm pivots while holding the nozzle vertical and at least 0.8 m above the active layer. Wheel rotation follows displacement; carriage/lift/joint transitions remain continuous between chapters. ISAO retains its native rotor, working-expression and fabrication clips. Cinematic close shots preserve the drone's actual small size. The viewer adds ten chapter jumps, full reversible scrubbing, pause/restart, optional loop, four speeds, five camera presets/free orbit, two detail selections, fullscreen and image capture.

This is a derived composition, with original GLBs unchanged and pinned by hash in `assets/stalheart-diorama/layout.json`. Detailed source transfer: 12,562,744 bytes / 240,924 source triangles / 221 source primitive draws / 153,890 generated line segments. Reduced: 2,734,600 / 45,431 / 171 / 26,340. Those source counts include hidden expressions and the tank/dome meshes used only to generate lines; actual renderer measurements are recorded separately. Each build's wireframe is one merged line draw. No FPS claim. Static distance donors are not offered as an animated scene tier because their parked tool poses do not reproduce the final raised arm.

Completed geometry/motion validation covers 578 frames in both detail selections, unchanged source hashes, consistent construction endpoints, deterministic seeking, rigid links, vertical nozzle clearance, flat-ground wheel contact/rolling and hose endpoints. Browser checks and derived previews cover the story phases, full-wireframe hold, materials, transfer, persistent products, controls, cameras, fullscreen/image capture and 390 px layout. Shared navigation and the Workshop gallery are updated.

Completed: requested longer standalone animation diorama, measured source manifest and integration notes. Pending: visual acceptance and any future production navigation, extrusion physics, collision/joint-limit engineering, release packing and actual game/reference-device measurement. The received collaboration contract remains verbatim.

## 6 November 2026 / STALHEART-KIDOU — wheels directly beneath the beams

Moved all eight wheel centres from X ±20.2 m to X ±16 m, directly beneath the chassis beam and tower centre lines. Removed the long outboard cantilever mounts and replaced them with short vertical clevises. The established `WHEEL_MOUNT_BRIDGES` lookup name is retained for the revised mount geometry. Raised the chassis surfaces and gantry another 1.6 m to keep full steering and ±0.55 m suspension travel clear of the beam undersides. Extended the ram/guides and supply conduits upward 1.6 m and lowered the parked lift setting by the same amount, preserving the approximately 3.210 m fabrication tip height over the MÖRK. Material/tow sockets follow the raised chassis; wheel contact sockets remain at ground level.

Updated detailed, articulated game and static tiers, runtime steering radii, inspection camera, cache tags, previews, manifest/provenance and integration notes. Neutral bounds are 42.0860 × 24.000 × 39.8569 m (width × length × height); root origin and 48 × 28 m reservation remain. Detailed: 159,668 triangles / 45 draws / 7,635,300 plain bytes; game: 15,545 / 45 / 405,820; static: 2,756 / one / 154,136. Game remains within the articulated-unit triangle target but is above the stricter stationary landmark triangle/draw/byte targets. No FPS claim.

All three GLBs validate with zero errors/warnings and matching tier frames/sockets/bounds. The 780-sample mechanism checks pass; wheel centres align exactly under the beams, sampled tire-to-beam underside clearance is at least 0.4131 m throughout steering/travel, and terrain-contact residual stays below 0.004 mm. The source gantry and wheel donor hashes are unchanged. Browser verification covers all operation modes, wheel alignment, individual compression, moving feed endpoints, static controls, cameras and mobile layout. The old outboard revision is preserved at `2f7cbd4d224938397600408cb51d635538c13fd3`.

Completed: requested wheel-placement revision and synchronized exports/viewer/docs. Pending: visual acceptance and the existing physical load/stability, general self-collision, navigation/terrain, damage-state and production-game acceptance work. The received collaboration contract remains unchanged.


## 6 November 2026 / STALHEART-KIDOU — mobile fabrication gantry

Created a separate mobile Stalheart from the supplied concept. Reused the canonical detailed gantry, twin silos, catwalks, balconies and six-joint fabrication arm; removed the rail bed, sleepers, track fittings, flanged wheels and short bogies. Two 24 m side beams carry eight enlarged XB-12 wheels, independent 3 m trailing arms, compensated uprights, separate steering/spin pivots and endpoint-driven telescopic dampers. Wheel geometry is uniformly scaled 3.6× and shared across stations. The gantry sits 2.3 m higher; neutral bounds are 42.128 × 24.000 × 38.257 m (width × length × height), with a 48 × 28 m moving-root reservation.

The `stalheart-kidou/` viewer shows a canonical original-scale MÖRK beneath the arch and demonstrates parked inspection, straight travel, crab travel, radial-steered pivot turns, individual suspension and a fabrication sweep. Wheels solve mild uneven-ground contact within ±0.55 m travel. The tool raises during travel and lowers above the tank when parked; two procedural feed hoses follow the carriage. The legacy `GANTRY_TRAVEL_Y` name remains fixed on the mobile chassis. No rail-motion or engine-pivot clips are baked. This is kinematic operation, not force-based vehicle dynamics or finished-tank production.

Measured detailed: 159,924 triangles / 45 draws / 7,633,692 plain bytes; articulated game: 15,417 / 45 / 391,124; static: 2,759 / one / 131,912. Game fits the 25k mobile-unit triangle target and the 400 KB landmark byte reference, but exceeds the stationary landmark 8k/10-draw targets. Static fits 3k/one draw/250 KB. All three plain GLBs validate with zero errors/warnings; corresponding frames, sockets, bounds and dot-free names agree. No FPS claim.

Validation includes 780 kinematic samples, exact damper endpoints, rigid links, wheel rolling rates, safe tool heights, under-0.001 mm sampled contact error, at least 0.56265 m damper overlap and at least 0.2066 m sampled tire-to-side-beam lateral clearance throughout steering/travel. Browser checks cover all six live modes in master/game, moving feed endpoints, individual compression and terrain, frozen distance controls, measured render counts, cameras, pause, wireframe, fullscreen, downloads and 390 px layout. Source Stalheart, XB-12 and MÖRK hashes are unchanged.

Completed: three GLBs, mobile runtime, viewer, provenance/manifest, integration notes, previews, Workshop listing and generated shared navigation. Pending: visual acceptance, structural stability/load and general collision engineering, physical traction/drive power, production navigation/terrain integration, D1–D3, consuming r160/release gltfpack and reference-phone/game-camera measurements. The received collaboration contract remains verbatim.


## 6 November 2026 / SAI-93 — flat service deck and longer chassis

Created a separate SAI-93 variant from SAI-92. Removed the raised optical head, pedestal and sensor-yaw pivot in every tier. A flat service deck, longitudinal ribs and flush distributed sensor apertures replace the anthropomorphic silhouette. Authored a narrower, longer tank and moved rigid leg/thruster mounting frames; circular joints, bells, shock rods and mining tools retain their proportions. Landed bounds are 5.6600 × 5.7316 × 3.5750 m (width × length × height): 10.4% narrower, 25.2% longer and 0.4195 m lower than SAI-92. Reserve 6 × 6 m.

Preserved the complete explicit-dispatch flight, anchoring, extraction, return and service cycle. The front tools move forward 0.42 m, rear service sockets move back 0.42 m, and each unloading tube stage now travels 0.69 m to retain the original extended outlet position. Shared SAI-92 bay files and mission logic are copied byte-for-byte with provenance; source SAI-92 assets/viewer are unchanged. The new `sai93/` route opens in unit inspection, adds a side-profile camera, and retains mission, tier, fill, wireframe, fullscreen and capture controls.

Measured unit detailed: 52,420 triangles / 41 draws / 1,075,008 plain bytes; game: 18,988 / 41 / 662,832; static: 2,496 / one / 201,200. The articulated game unit meets the 25k triangle target; both unit/bay distance tiers meet the static budget. All six GLBs pass validation with zero errors/warnings. Bounds, socket frames and unique dot-free lookup names agree across tiers. A total of 1,122 kinematic samples check contacts, rigid links and shock overlap, plus conserved ore, safe recall and takeoff/drill interlocks. Chromium WebGL checks cover the complete 80-ore return, actual hose endpoints, live mechanisms, measured render counts, cameras, fullscreen and 390 px layout. No FPS claim.

Completed: new model tiers, bundled compatible bay, runtime, viewer, previews, manifest/provenance, integration notes, Workshop listing and shared navigation. Pending: visual acceptance, general collision/load engineering, force-based flight and resource balancing, production navigation/inventory/network integration, D1–D3, consuming r160/release gltfpack and reference-phone/game-camera measurements. The received collaboration contract remains verbatim.



## 5 November 2026 / SAI-92 — command, hop, anchor, drill, return

Created SAI-92 / 採掘 from the supplied gas-hopper/mining concepts, retaining the user-designated goroawase name. The 6.317 × 4.579 × 3.995 m landed unit has a strapped ore tank with a live sight window and segmented gauge, four gimballed cold-gas pods, pressure bottles, radiator/battery detail, a scanning turret, four folding two-link landing legs with telescopic shocks and three anchor spikes per foot, mirrored counter-rotating augers, three mining lasers and a visible screw-transfer throat. A two-stage open-bore unloading tube extends over a separately authored 10 × 9 m service bay with an open ore hopper, gas supply and power connection.

The `sai92/` scene waits for an explicit dispatch command. Players select or add finite mineral seams; SAI-92 flies out with folded legs, scans, lands, anchors, lowers its head, mines, retracts, releases, returns and services. Recall follows safe retraction paths. The first default trip takes about 55.78 simulated seconds, delivers 80 ore, leaves 40 at seam 01, then restores gas and battery to 100 and waits. A second command can recover the finite remainder. Offloading conserves inventory, and a full receiver holds remaining cargo. Flight/gas/energy quantities are illustrative kinematics and game-balancing inputs, not a physical propulsion certification.

Unit master/game/static: 54,152 / 18,992 / 2,500 triangles, 42 / 42 / one draws, 1,094,620 / 641,160 / 203,320 plain bytes. Bay: 5,040 / 3,928 / 2,000 triangles, five / five / one draws, 285,032 / 246,664 / 138,692 bytes. Both use one palette material with shared geometry/accessors and no textures. Game unit meets the 25k unit triangle target; game bay meets 8k / 10 draws / 400 KB; both static tiers meet 3k / one draw / 250 KB. Static models are explicit frozen landed/half-ore derivatives. All active pivots are engine-driven, with no baked clips. No compressed copies or FPS claims were added.

Six GLBs validate with zero errors/warnings, finite nondegenerate geometry and corresponding tier names, bounds, parent frames and sockets. 1,122 kinematic samples cover the full mission, folding and landing compression: foot/link errors remain at floating-point precision and shock overlap stays at least 0.61 m. Tests verify no thrust with anchors/tools deployed, drilling only while planted, conserved full/partial loads, four recall phases, all allowed field corners, pause, invalid targets and full storage. Real Chromium WebGL checks cover visible jets/lasers, exact gas/power hose attachment, custom sites, active/static modes, measured per-model draws/triangles, cameras, fullscreen, exports and 390px layout. Final review removed continuous scene work while paused and cached unchanged site geometry, route lines and connected hoses; no FPS claim is made.

Completed: SAI-92 and service-bay master/game/static models, explicit autonomous field cycle, resource/gas/charge displays, safe recall, flight/drill/landing inspections, viewer controls, previews, manifests and shared navigation/docs. Pending: visual acceptance, general self-collision/load/flight engineering, production terrain/obstacle/traffic navigation, resource/network integration, D1–D3, consuming r160/release gltfpack and reference-phone/game-camera measurements. Handoff: containing commit plus `assets/sai92/`, `sai92/` and source/build scripts. Existing models and the received collaboration contract remain unchanged.


## 5 November 2026 / YūshiRover — beacon collection and Bio-Pearl offloading

Created an original 5.43 × 10.29 × 3.53 m biomass recovery rover at comparable MÖRK vehicle scale. Cream/graphite/amber construction includes a broad root rake, 24 rigid circulating conveyor cleats, processor housing, six independent one-metre swing arms with telescoping dampers, independently steered/rolled wheels, and two strapped cylindrical tanks with cargo-driven analogue needles and side level strips. Tank mounts have small vibration isolation movement. Original MÖRK and Yūshi045 Bio-Pearl files remain unchanged.

Added an interactive finite-inventory mission at `yushi-rover/`. Players can create an empty route and place beacons on the map/3D ground or through coordinate inputs. The rover approaches each patch, gathers biomass, clears its belt, returns when full or finished, connects to the actual Bio-Pearl fill socket, transfers inventory and resumes. The default three sites supply 180 units in two visits; the 100-unit rover ends empty and the container rises from 40 to 220 units in approximately 117.26 simulated seconds. Pause, recall, speed, reset, new routes, intake/tank/suspension cameras, live gauges, six-pad suspension test and original-scale MÖRK comparison are included.

Measured master/game/static exports: 40,596 / 21,036 / 2,497 triangles, 61 / 61 / one draws, 988,636 / 677,544 / 219,648 plain bytes. One palette material, shared geometry/accessors, zero textures. Game meets the articulated-unit triangle target; static meets 3k / one draw / 250 KB. Plain GLBs are authoritative. Static LOD2 is a derived frozen 50%-fill loading/map model; no active-unit swapping or live articulation is claimed for it. All moving interfaces remain engine-driven with no baked clips. No new compressed copies or FPS claims.

Three GLBs pass validation with zero errors/warnings, finite nondegenerate geometry, consistent bounds/frames/sockets and preserved source hashes. 480 sampled terrain poses verify rigid arms, wheel-height error below 1.48 µm and damper overlap above 225 mm. Mission checks cover conservation, full storage, pause, recall and beacon bounds/separation. Real Chromium WebGL checks cover full offloading into the original Bio-Pearl gauge controller, custom routes, detail tiers, frozen distance mode, all cameras, wireframe/fullscreen, downloads and 390px layout. Derived previews and measured reports are included.

Completed: rover master/game/static family, working conveyor/suspension/gauges, player-beacon collection, hose docking, offload/resume, MÖRK comparison, viewer, documentation and shared navigation. Pending: visual acceptance, general collision/traction and load engineering, production navigation/traffic/inventory authority and biomass conversion recipe, D1–D3, consuming r160/release gltfpack and game-camera/reference-phone measurements. Handoff: containing commit plus `assets/yushi-rover/`, `yushi-rover/` and source/build scripts. The received collaboration contract is unchanged.

## 5 November 2026 / STRIDE-02 r2 — exact P-01 envelope, miniature legs

Corrected STRIDE-02 to the user’s required original pallet dimensions: 1,200 × 1,000 × 160 mm when stowed. Reused the actual P-01 body, including deck, runners, spacer blocks and lock receivers. Replaced the full-size leg assumption with baked 23% STRIDE-derived assemblies: 69/78.2 mm rigid links and 94.3 mm wheels. They fold and retract into the original underside pockets. Deployed deck height is 250 mm, with a temporary 40 mm clearance lift; the whole transformation stays within the original plan footprint. The viewer opens stowed beside the original P-01 for direct comparison.

Preserved the superseded 440 mm STRIDE-02 release in `assets/stride-02/revisions/r1/`: 29 byte-identical exports, source snapshots, runtime, previews and reports pinned to `7b539417eb3e59763de164d4f36ac50720c9f613`. Original P-01 and STRIDE-01 files remain unchanged. Master/game body geometry matches P-01; all 40 miniature leg surfaces retain source topology/normals/colours with positions baked at 0.23 scale. No geometry changes size during animation. New dimensions/rest offsets require r2 GLBs and runtime together.

Measured master/game/static: 21,316 / 8,452 / 2,200 triangles and 54 / 54 / one draws. Deployed bytes: 1,233,352 / 590,672 / 212,868; stowed: 1,233,728 / 591,052 / 211,968. Game meets the articulated-unit triangle target; static tiers meet 3k triangles / one draw / 250 KB. Plain GLBs remain authoritative; static tiers and previews are derived. No new compressed files or FPS claim.

Six GLBs pass validation with zero errors/warnings. All three packed tiers match the original P-01 bounds. Checks cover originals/archive hashes, exact body retention, miniature derivation, names/frames/sockets and 1,202 sampled fold poses. Actual leg triangles remain inside the original pocket plan boundaries and below the deck, with at least 8.59 mm plan clearance and 3.35 mm packed roof clearance; rigid links, floor/support contact and telescoping overlap pass. Browser coverage includes six combinations, 56 poses, side-by-side dimensions, partial-transform continuity and desktop/mobile controls without errors.

Completed: corrected original-size STRIDE-02, smaller legs, internal retraction, r1 preservation, six exports, P-01 comparison, previews and integration notes. Pending: user visual acceptance, actuator/load/bearing engineering, general mechanism self-collision/traction/terrain, D1–D3, consuming-game r160/release packing and phone measurements. Handoff: containing commit plus `assets/stride-02/` and `stride-02/`. The received collaboration contract remains verbatim.

## 5 November 2026 / STRIDE-02 — the pallet is the vehicle

Created STRIDE-02 with STRIDE-01’s original legs mounted directly to a powered pallet. Four parking supports take the weight, leg assemblies lift and roll, full-size wheels turn flat, knees fold into horizontal storage bays, and each hip carriage draws 400 mm inward. The pallet then settles onto its base. Deployed deck height is 830 mm; a temporary 35 mm lift clears the rigid hip housings. Packed geometry fits 1,200 × 1,000 × 440 mm, retaining the original 300/340 mm links and 410 mm wheels without scaling. Parking supports were moved inward to clear the retraction path.

Preserved all original STRIDE-01 source/runtime/GLBs byte-for-byte against `b9f027199645634a1686f6c87bdb0caa2308dadf`. All 40 master/game leg surfaces compare exactly by indices and vertex attributes. New geometry and hierarchy belong to STRIDE-02; original P-01, CUP and the loading scene remain intact. Six authoritative plain GLBs cover deployed/stowed configurations at master/game/static detail. Each tier retains corresponding root/socket frames and unique dot-free lookups. Static tiers are frozen one-draw derivatives; no engine pivots are baked and no new compressed copies were added.

Measured master/game/static: 19,592 / 7,704 / 2,200 triangles and 49 / 49 / one draws. Deployed bytes: 1,070,712 / 533,156 / 226,732; stowed: 1,071,156 / 533,600 / 224,196. The game meets the articulated-unit triangle target; static tiers meet 3k triangles / one draw / 250 KB. No FPS claim. Reserve 2.8 × 2.2 m for the transformation sweep.

The viewer includes a 28-second study, 12-second deploy/retract actions that continue from the current pose, manual packing slider, timeline/speed, four cameras including underside, transparent frame, packed-envelope guide, cargo, wireframe, fullscreen and static lockout. Six GLBs pass validation with zero errors/warnings. Checks cover source preservation, geometry/names/frames and 1,202 sampled master/game poses: rigid link lengths, floor/deck-plane clearance, grounded supports, telescoping overlap, packed bounds and phase continuity. Packed leg roof clearance is at least 5 mm; flat wheels clear parking supports by at least 31 mm. Browser checks cover six combinations, 56 articulated poses, partial-transform continuity, all controls and desktop/mobile framing with zero errors.

Completed: requested transforming STRIDE-02, pallet/support/packing geometry, animation adapter, exports, viewer, previews, gallery and integration notes. Pending: visual acceptance, general pairwise self-collision, actuator/bearing/load engineering, terrain/traction, D1–D3, consuming-game r160/release packing and reference-phone measurements. Handoff: containing commit plus `assets/stride-02/` and `stride-02/`. The original passive pallet remains 160 mm tall; this powered variant uses a deeper 440 mm storage envelope. The received collaboration contract remains verbatim.

## 5 November 2026 / Load / Go — STRIDE × CUP loading station

Created `pallet-loading/`, a 22-second one-shot: STRIDE arrives with an empty P-01 pallet, CUP loads four packages in three-second pick/seal/transfer/place cycles, then STRIDE departs with the full 2 × 2 load. A 600 mm sideways adjustment brings the second row within the original arm’s reach. Four suction contacts remain level; crate custody changes only after sealing or deck support. The conveyor advances the remaining queue once the picked crate clears it. Deterministic scrubbing works in either direction and the final pose holds until replay.

Added an elevated cantilever dock and roller feed in detailed/game/static plain GLBs, with matching roots, named sockets and metadata. Preserved all twelve existing PCS tier GLBs and runtime byte-for-byte against `b9f027199645634a1686f6c87bdb0caa2308dadf`; previous originals and Meshopt copies remain untouched. No pivots are baked and no new compressed exports are introduced. The scene includes director/overview/close/follow/plan/orbit cameras, playback speed, chapters, timeline, master/game selection, wireframe, fullscreen, previews and shared navigation.

Measured station master/game/distance: 6,044 / 2,372 / 852 triangles, one draw each, 273,704 / 114,436 / 59,056 plain bytes. Whole master/game scene: 47,052 / 19,180 triangles and 44 model draws; unique GLB downloads 2,337,096 / 1,060,940 bytes. Shadow passes are excluded from those model counts. Station game and distance meet landmark targets; existing unit draw counts are retained. No FPS claim.

Three new GLBs pass validation with zero errors/warnings. Checks cover finite nondegenerate geometry, tier/socket parity, original hashes and 5,282 master/game poses at 120 Hz: arm reach and rigid links, four suction contacts, wheel grounding/rolling/steering, pallet locks, custody/support, package AABB separation, fixture/body clearance and phase continuity. Minimum package separation is 40 mm; the empty pallet clears the dock underside by 90 mm; transferred crates clear CUP’s chassis including beacon by 107.5 mm. Browser tests cover 46 milestone poses across both tiers, measured model-pass totals, all controls, desktop/mobile framing and zero errors.

Completed: requested empty arrival → four swift suction transfers → loaded departure, station tiers, viewer/gallery, integration notes and validation. Pending: visual acceptance, arbitrary arm self-collision/terrain/force solving, suction/lock/load engineering, consuming-game r160/release packing and reference-phone measurements. Handoff: containing commit plus `pallet-loading/` and its pinned `assets/pallet-cargo/` dependency. Reduced station tiers and previews are derived; plain GLBs remain authoritative. The received collaboration contract remains verbatim.

## 5 November 2026 / STRIDE — diagonal swivel stance and CUP suction loader

Revised STRIDE-01 to match the reference's 45-degree corner stance. Four new splay mounts aim the articulated legs diagonally outward; each wheel has an independent continuous 360-degree kingpin, with a 45-degree ready pose. Common-heading, individual, crab, diagonal and tangent-turn controls demonstrate movement without forcing the chassis to face its travel direction. The compact fixed-barrel/rigid-sliding-rod suspension follows the repository's Nih-Dairia mechanism, with 70 mm travel per leg and at least 75 mm rod engagement. Wheel centres remain fixed at ground height while suspension and steering change. Pallet dimensions, deck heights and four lock interfaces are unchanged.

Created CUP-01 from the supplied pressurized-bay loader reference: four-wheel chassis, rotating arm base, 640/600 mm rigid links, a level spreader, four ribbed hollow suction cups, metal fittings and detailed vacuum hoses. Its wrist cancels both boom pitch and yaw; the bellows compress up to 18% while all four lips retain contact. A 24-second repeating study seals, lifts, transports, places and releases one crate between two pallets, then returns it. The lifted crate clears neighbouring cargo by 60 mm; it follows the head only after sealing and is supported before release. Six other crates remain stationary. Manual head direction, reach, height and seal controls accompany the sequence.

Preserved the entire first PCS release under `assets/pallet-cargo/revisions/r1/`, pinned to `610d174e57cb488bf3fbbd4a54ee43d6147d1872`, including source snapshots and per-file checksums. Pallet/crate plain and Meshopt exports remain byte-identical. STRIDE retains its existing engine node names, with explicitly documented new splay/slide parents and wheel-centred rest frames; r2 models and runtime must be deployed together. All current tiers preserve their corresponding hierarchy, sockets, metadata, dimensions and D0 identifiers. CUP is a separate module. The received collaboration contract and Nih-Dairia assets remain unchanged.

Measured STRIDE master/game/static: 18,084 / 6,988 / 2,572 triangles, 25 / 25 / one draws, 999,964 / 467,316 / 164,400 plain bytes. CUP: 16,472 / 5,944 / 2,164 triangles, 13 / 13 / one draws, 774,084 / 341,888 / 110,424 bytes. Both game units meet the 25k triangle target and both static tiers meet 3k triangles / one draw / 250 KB. No FPS improvement is claimed. Plain GLBs remain authoritative; compressed copies, static surfaces and previews are derived.

All 24 plain/decoded exports pass glTF validation with zero errors/warnings. Checks cover nondegenerate finite geometry, exact hashes, tier/node/frame parity, preserved originals, 756 independent steering/suspension poses and 5,764 CUP poses. Wheel centres, rigid link lengths, rod overlap, four seal contacts, transfer continuity and moving-crate versus stored-crate AABB clearance pass. Browser checks cover 42 configuration/tier/encoding combinations, all new manual controls and studies, downloads, static lockout, cameras and desktop/mobile framing with zero errors. STRIDE's 20-second turn is a one-shot, avoiding a forced wheel-roll reset; transport and CUP's return paths close continuously.

Completed: requested STRIDE stance/steering/suspension revision, CUP model/transfer, detailed/game/static exports, originals preservation, viewer controls, previews and measured validation. Pending: visual acceptance; engineering of seals/locks/load capacity; STRIDE pallet pickup/drop-off; arbitrary terrain, traction and arm/body collision/force checks; damage states; consuming-game release packing/r160 and reference-phone acceptance. CUP is a pressurized-bay kinematic study, with its base stationary during pallet transfer. STEP and the empty-return rack remain possible later assets. Handoff: the containing commit plus `assets/pallet-cargo/`, with the revised runtime and `revision-2.json`.

## 5 November 2026 / PCS — standardized pallet logistics series

Started a new logistics series from four user-supplied concept images: P-01 passive reusable pallet, STRIDE-01 articulated four-wheel carrier and an optional quarter-footprint cargo crate. The provisional PCS interface uses a 1.20 × 1.00 m pallet, 160 mm deck and 1.06 × 0.86 m corner-lock pitch. Five slats, three bottom runners and nine spacer blocks leave genuine four-way fork passages. Pallets stack at 160 mm pitch; four independent crates fit a 600 × 500 mm cell grid. Supplied images remain unchanged outside the repository, with provenance hashes recorded.

STRIDE uses independent hip/knee/ankle axes, wheel steering/rolling and quarter-turn lock heads. An analytic two-link suspension keeps wheel centres at ground height through 160 mm of chassis lift. Pallet and carrier sockets align through the full range. The 20-second engine-driven transport study carries the secured load 3.4 m from A to B, holds and reverses to A; it is a kinematic demonstration, with pickup/drop-off, physical locks and terrain solving pending. No engine-driven pivots are baked into clips.

Each module includes detailed, game and static-distance plain GLBs plus optional Meshopt derivatives. Game pallet: 1,012 triangles / one draw / 75,068 bytes. Game STRIDE: 6,236 / 21 / 421,668. Game crate: 716 / one / 62,232. Distance pallet/carrier/crate: 372 / 2,876 / 372 triangles, each one draw and below 250 KB. Detailed pallet/carrier/crate: 3,284 / 16,372 / 792 triangles. Game geometry meets the base-piece and articulated-unit targets; no FPS improvement is claimed. Names, hierarchy, rest frames, dimensions, sockets and D0 metadata agree across tiers; static merged surfaces retain non-articulating lookups.

All 18 plain/decoded exports pass glTF validation with zero errors/warnings, finite nondegenerate geometry, hashes, bounds and fork-clearance checks. The 324 sampled rig poses preserve link lengths, wheel height and all four mating locks. A further 1,201 transport samples verify travel and cycle continuity. Browser checks cover 30 configuration/tier/encoding combinations, downloads, manual controls, static lockout, four cameras and desktop/mobile layouts without errors. The Workshop viewer includes assembly, pallet, carrier, empty return and crate modes, module separation, sockets, wireframe, timeline and previews.

Completed: first three original modules, export tiers, shared interface, rig/transport study, gallery/viewer, integration notes and measured validation. Pending: visual acceptance and dimension confirmation, D1–D3, engineering/load rating, loading/unloading, collision/terrain/traction, consuming-game r160/release packing, LOD thresholds and phone acceptance. CUP, STEP and the return rack are possible later variants. Handoff: the containing commit plus `assets/pallet-cargo/`, with viewer/generator for review. Plain GLBs remain authoritative; compressed/static/previews are marked derived. The received collaboration contract remains verbatim.

## 4 November 2026 / Catch me v2 — planted recoveries and a wider movement test

Expanded the chase to 82.719 seconds / 29 beats. Added forward shoulder ukemi, backward ukemi, crouch entry/travel/exit under an overhead gantry, a rail-assisted 1.05 m mantle, an ascending deck and a 1.8 m drop into a held fist-and-knee superhero landing. K0 takes the same course, including jumping onto the platform and off the deck. Chapter shortcuts expose the new movements directly.

Removed the side-trip gliding tail: travel now ends at 5.15 m instead of 6.3 m, before standing recovery. Ten explicitly derived contact clips are baked at 60 Hz in `derived/chase-actions.glb`; recovery feet are anchored, climb wrists meet the fixed rail, sloped-deck steps have fitted foot targets, and the landing uses a stable pose hold plus staged recovery steps. The source ZIP, all extracted originals and the 212-entry source library remain byte-identical. The original faulty landing remains available in Clip lab; the chase uses its separate repaired cut. Court v1 exports and manifest are archived under `nisoku03-chase/revisions/v1/` from `e4a3835803a66d53f981a2dcc2959c8426becb87`.

Validation: 2,200 decoded contact-clip poses at 60 Hz retain leg lengths within 0.1 μm, keep recovery ankle drift below 0.1 μm and rail grip error below 0.1 μm. Worst sampled flat-floor intrusion is 3.72 mm; sloped-foot intrusion is below 1 mm. The crouched envelope peaks at 1.234 m beneath the 1.55 m gantry. The superhero cut stays at least 9 mm above the floor. Thirteen GLBs pass glTF validation with zero errors/warnings. Browser coverage includes 636 original-library poses, 145 chase poses across every beat, new chapter buttons, exact source-pose restoration, scrubbing/restart and desktop/mobile layouts with no runtime errors. Fixed positive-time wrapping so chapter buttons land on their exact requested boundary.

Measured contact bundle: ten clips / 1,097,944 bytes, animation only. Court: 2,512 triangles / five draws / 181,884 bytes; merged static derivative: one draw / 237,908 bytes, retaining named fixture/lookup nodes. Default scene: 42,292 triangles / 16 draws with overlays off. Completed: requested glide reduction, broader motion sequence, revised fixtures, source preservation and measured review. Pending: user motion acceptance, general terrain/force/self-collision solving, full body-versus-fixture collision validation, detailed-master retargeting, consuming-game release packing and phone acceptance. No FPS claim. Handoff: the containing commit plus `nisoku03-chase/` and `assets/nisoku03-kimodo/`; the received collaboration contract is unchanged.

## 4 November 2026 / Catch me — NISOKU-03 × K0 Kimodo motion court

Imported the user-supplied `nisoku03-sentry-a6-v1.zip`: 99 motions / 207 takes, five baked contact/traversal recordings and the exact NISOKU-03 r4 game rig. Verified all 239 source checksums; preserved the complete ZIP and 238 extracted files byte-for-byte, with the original example HTML retained inside the archive and README copied as `README.source.txt`. The pinned r4 chassis hash matches the repository. No existing models, rigs or earlier motion studies were replaced.

Added `nisoku03-chase/`, a 47.882255-second continuous pursuit across a 23 × 29 m test court. NISOKU walks, jogs, runs, sprints, jumps two low rails, balances along a narrow girder, and uses both recorded side-trip/beam recoveries. K0 reacts to closing distance and delayed pursuer speed, darts ahead, brakes while NISOKU recovers and vaults the rails. The authored route and prewarmed lure controller are repeatable when scrubbing. Pause, restart, speed, chapter shortcuts, follow/overview/close cameras, orbit, fullscreen, skeleton and wireframe controls are included. A separate Clip lab exposes all 207 takes and five recordings; a smaller nine-clip bundle loads initially.

Source pose tracks remain exact. In-place travel and the detected jump arc are supplied once by the course; baked actor motion is extracted once into a horizontally recentered path with original ground-relative height. The AUREL mounts and native skeleton hierarchy are preserved. Review-only sprint 822 and backward ukemi 303 never enter the automatic chase. The hard-landing recording is preserved but excluded: dense source samples show a 1.766 m recovery penetration. Smaller source floor errors remain visible in the left/right roll tests (109 / 76 mm); this is motion review, not a claim of collision-clean physics.

Measured: NISOKU 24,900 triangles / three draws; K0 14,878 / seven. New court 1,788 / five / 131,808 plain bytes; optional static one-draw derivative 170,964 bytes, with matching named fixture/lookup nodes. Animation-only initial/library bundles contain nine / 212 clips at 2,380,700 / 13,564,512 bytes. Twelve GLBs pass validation with zero errors/warnings; 5,733 source tracks compare exactly, root paths retain single ownership, actor travel closes within 0.1 mm and the lure within 0.03 mm. Browser checks cover 636 poses across all 212 entries, exact return from recorded to idle pose, review labels, scrubbing/restart, desktop/mobile and zero runtime errors. No new compressed exports or FPS claims.

Completed: motion import, chase diorama, full clip browser, plain court exports, measured provenance/validation and shared navigation. Pending: user motion review, source floor/self-contact correction, arbitrary collision/terrain/force solving, detailed-master retargeting, consuming-game r160/release packing and reference-phone acceptance. Handoff: the containing commit plus `assets/nisoku03-kimodo/` and `nisoku03-chase/`, with their original NISOKU-03 / K0 family dependencies. The received collaboration contract remains verbatim.

## 4 November 2026 / NISOKU-03 — longer legs and shorter neck

Added 16 mm to each thigh and shin, increasing the hip-to-ankle chain from 800 to 832 mm (+4%). Raised the pelvis and upper body by 32 mm and shortened the head mount from 75 to 43 mm. This retains the 1.903 m overall height, 230.7 mm helmet and 8.25-head proportion while bringing the helmet closer to the shoulders. Measured chin-to-collar clearance falls from 81.3 to 49.3 mm. Shortened and repitched the neck bellows; leg clamshells follow the new link lengths.

Updated the rig and IK dimensions without changing node names or hierarchy. New exports store their dimensions on the root; the current runtime reads these and uses legacy dimensions for older NISOKU-03 exports. The former revision is preserved byte-for-byte under `assets/nisoku03/revisions/r3/` from `7336271c17a3e4f851e8cc4f47aad6614c93d383`, including reports and the original runtime source for provenance. The viewer compares r3/current by default and retains older references. Foot paths, rail contact frames, arm lengths, complete hands/feet, helmet shape, shoulder width and spherical elbow geometry remain intact.

Measured detailed master: 364,196 triangles / six material draws / 17,709,204 plain bytes. Game: 24,900 / three / 1,096,960. Static: 2,400 / one / 165,096. All six plain/decoded exports pass glTF validation. The 3,168 sampled motion poses pass floor/rail clearance, revised IK, rigid links, stance anchoring and loop closure. Preservation checks verify precisely intended bind shifts, unchanged local surfaces outside neck/leg shells within 2 μm export tolerance, unchanged hand/foot topology and all original/archive hashes. The proportion report verifies the leg/neck deltas and retained height, head size and shoulder span. Browser checks cover current and legacy dimensions, all exports/motions, expected body-landmark offsets, comparison views and desktop/mobile layouts.

Completed: the requested proportion tweak, three-tier exports, measured comparison images, integration notes and updated runtime. Pending: user visual review, arbitrary self-collision/force solving, consuming-game release packing/r160 and reference-phone acceptance. Handoff: the containing commit plus `assets/nisoku03/`, using the current runtime and its shared Hand Lab / Foot Lab dependencies. No FPS claim; the received collaboration contract remains verbatim.

## 4 November 2026 / NISOKU-03 — measured head proportions and restrained shoulder shaping

Measured NISOKU-03 against the supplied ideal/heroic proportion charts. The previous master was 7.3489 heads tall: 1.903366 m from sole to crown, divided by a 259.0 mm helmet from chin to crown, excluding the neck. Revision 3 targets 8.25 heads with a 230.711 mm helmet (8.2483 heads in game geometry). A uniform 10.92% helmet reduction anchored at the crown preserves overall height, limb lengths, joint centres and articulation. The helmet silhouette and spherical elbows remain recognizable.

Expanded only the outer shoulder housings, keeping their inner seating and bearing/pivot centres. Measured neutral shoulder span grows from 594.4 to 617.2 mm, or 3.84%. Added a continuous rounded collar with a gentle trapezius-like slope: 53 mm rise over a 130 mm run, about 22.2 degrees. Curved front and rear returns connect it to the chest; the neck seal fills the revised interval. Hands, prehensile feet, five digits per foot, elbow spheres and all runtime motion paths remain intact.

Archived revision 2 exports, reports and original README byte-for-byte under `assets/nisoku03/revisions/r2/` from `2c4d4a18c7698fef22e6882bdc49438337b547f1`. The viewer now defaults to previous/current NISOKU-03, with original NISOKU-02 still selectable. Added a front-view head grid, direct `?view=front&grid=1` study, measured statistics and an annotated proportion sheet. Refreshed matching front, side, three-quarter and detail renders. The head grid uses the external helmet; this is an artistic proportion study rather than a claim that every human landmark is reproduced.

Measured detailed master: 364,708 triangles / six material draws / 17,728,476 plain bytes. Game: 24,996 / three / 1,099,848. Static: 2,408 / one / 165,240. Optional derived Meshopt exports accompany all tiers. All six plain/decoded exports pass glTF validation and 3,168 sampled poses pass existing floor/rail and articulation checks. Preservation checks confirm exact bind matrices, hand/digit signatures, both 39 mm elbow spheres, unchanged r2 geometry outside head/neck/chest/shoulders, and original/archive hashes. The separate proportion report checks the requested head-count range, unchanged total height and restrained shoulder growth. Browser checks cover the new reference selector and head grid, all tiers and motions, and desktop/mobile layouts. No FPS claim.

Completed: proportion measurements, restrained shape changes, archived originals, review controls/images and measured handoff. Pending: user visual review, arbitrary self-collision/force solving, consuming-game release packing/r160 and reference-phone acceptance. Handoff: the containing commit plus `assets/nisoku03/`; shared Hand Lab `runtime.js` / `biped.js` and Foot Lab `runtime.js` support optional motion. The received collaboration contract remains verbatim.

## 4 November 2026 / NISOKU-03 — aerodynamic helmet and spherical elbows

Reworked NISOKU-03’s head into a motorcycle/military hybrid: a swept satin-charcoal enclosure, forward chin guard, shallow brow lip and wraparound glossy visor with a narrow rim. Retained the brass side sensors, original head pivot, vision socket and crown height; front/rear helmet depth intentionally changes. Smooth profile interpolation removes the coarse crown silhouette in the detailed master.

Replaced both barrel elbow housings with 39 mm-radius metallic graphite spheres and small brass axis markers. Their centres and original local-X hinge motion remain unchanged. The new surface does not add joint axes. Reviewed resting and bent elbows, helmet profile, three-quarter head and full-body views. Added Helmet profile and Elbows viewer controls, direct view URLs and a four-panel detail sheet. Refreshed the matched NISOKU-02/03 front, side and three-quarter renders.

Preserved the previous NISOKU-03 exports byte-for-byte in `assets/nisoku03/revisions/r1/` from commit `260cc9322e26208c5b9fe4ca70d7ffcf31e63fce`. Checks compare all 176 master/game skin bones and inverse binds, original hands and five foot digits, unchanged r1 geometry outside head/elbow bones, crown height, both sphere radii and archive hashes. NISOKU-02 and shared component sources remain untouched.

Measured detailed master: 364,112 triangles / six material draws / 17,704,688 plain bytes. Game: 24,988 / three / 1,098,448. Static distance: 2,406 / one / 164,924. Optional derived Meshopt files accompany all tiers. Six plain/decoded exports pass glTF validation; 3,168 sampled motion poses pass existing floor/rail and rig checks. Browser tests cover all six exports, eight studies, comparison cameras, new detail views and desktop/mobile layouts. Game and static remain within their triangle/draw targets; no FPS claim is made.

Completed: both requested NISOKU-03 changes, preserved r1 exports, updated review images, source, runtime documentation and measured handoff. Pending: user visual review, arbitrary self-collision/force solving, consuming-game release packing/r160 and reference-phone acceptance. Handoff: the containing commit plus `assets/nisoku03/`; shared Hand Lab `runtime.js` / `biped.js` and Foot Lab `runtime.js` support optional motion. The received collaboration contract remains verbatim.

## 4 November 2026 / NISOKU-03 — curved enclosure and matched before/after review

Created a separate NISOKU-03 family from NISOKU-02, leaving the original collection, exports and runtime unchanged. Inspected source transforms and local axes first: anatomical forward is +Z, hands have rotated adapters, feet have positive 1.15× module scale, and the standing leg transforms already contain IK. New geometry is authored in local bind frames. A saved frame audit records the evidence.

Completed and visually inspected the chest, abdomen/pelvis and limb shells before adding the finishing changes. The chest now has a 34 mm crown over 306 mm width (11.1%), 66 mm side returns, recessed lower profile and sloping collar. Three curved abdominal plates overlap 10% and follow a taper into the pelvis. Front/rear elliptical limb shells wrap the original cores with narrow seams and rounded rims. Shoulder housings seat the original pivots, brass rings sit within recessed sockets, and the helmet is satin charcoal around a glossier visor. Fuller heel/midfoot fairings and dark heel pads retain the existing five-digit foot.

The original height, head size, limb lengths, joint centres, articulation, hand geometry and all foot digits are preserved. Master/game checks match all 176 skin bones, local joint transforms and inverse bind matrices exactly, plus hand and digit triangle-coordinate/normal signatures and head bounds. NISOKU-02 plain/packed export hashes remain unchanged. The review pose puts both robots in the same slightly wider IK stance (ankles ±0.155 m) with arms 0.18 rad clear of the torso; only NISOKU-03’s great toes turn farther inward in that pose. Existing action cycles and exported/static standby retain the original targets. This is a pose change, not a bind-frame edit.

Added a matched comparison viewer with Original / Refined / Side-by-side modes, identical orthographic cameras and broad area lights. Returned tightly framed front, side and three-quarter master pairs and a combined review sheet. The eight available studies include the new neutral review and all seven original motions. Detailed/game/static exports retain 247 named nodes and 65 sockets. Measured master: 359,256 triangles / six material draws / 17,529,104 plain bytes. Game: 24,604 / three / 1,089,440. Static distance: 2,402 / one / 164,788. Game and static meet the respective triangle/draw/byte targets; no FPS claim is made.

All six plain/decoded exports pass glTF validation without errors or warnings. The 3,168 sampled poses pass floor/rail clearance, rigid leg lengths, reachable IK, stance anchoring and loop closure. Preservation and comparison-pose checks pass; browser checks cover all tiers/encodings, eight studies, comparison controls, framing and desktop/mobile layouts. Plain GLBs are authoritative; compressed and simplified distance copies, intermediate inspection captures and review renders are marked derived.

Completed: the separate NISOKU-03 refinement and matching before/after views. Pending: user visual review, remaining biped rollout, arbitrary terrain/self-collision/force solving, gameplay crossfades, damage states, consuming-game release packing/r160, camera thresholds and reference-phone acceptance. Handoff: the containing commit plus `assets/nisoku03/`, with shared Hand Lab `runtime.js` / `biped.js` and Foot Lab `runtime.js` for optional motion. NISOKU-02 is needed only by the comparison viewer. The received collaboration contract remains verbatim.

## 4 November 2026 / NISOKU-02 humanoid and AUREL-02 foot designation

Renamed the public NISOKU-02 foot family to **AUREL-02**, companion to AUREL-01. Foot Lab, Workshop, integration notes and review sheets use the new designation. Original foot GLBs, paths, hashes, legacy `nisoku02foot` identifiers and pose schema remain unchanged; NISOKU-02 now identifies the separate complete humanoid.

Built an original Isao / Mechanism Atelier humanoid with ivory shells, a continuous dark visor, graphite seals, gold bearings, amber indicators and overlapping abdominal plates. It assembles the actual AUREL-01 hands and AUREL-02 feet: full component detail in the master, economical components in game. Both pairs have explicit source/reflected assignments. Default palms face inward, thumbs forward and great toes medially. The foot sources’ historical side labels are clarified in the assembly guide; measured socket directions determine mounting.

Seven named engine-driven motion studies cover standby, planted-foot walking, greeting, hand inspection, a 24 cm service crouch, independent toe agility and a 14-second metal-rail capture/release. Walking combines two-bone leg IK, anchored stance, body weight shift and arm counter-swing. The rail sequence aligns the great toe above the fixture before lowering and closing, then releases before returning to the floor. No engine-driven joints are baked into GLB clips. The viewer includes timeline/speed controls, seven cameras, travel, skeleton, wireframe, tier/encoding selection and downloads; static distance locks articulation.

Measured master: 344,760 triangles / six material draws / 17,184,488 plain bytes. Game: 20,244 / two / 1,029,696, below the 25k unit triangle target. Static distance: 2,498 / one / 172,588, below all three distance targets. All tiers preserve 247 engine-facing nodes and 65 sockets. Plain GLB is authoritative; optional Meshopt copies and the simplified static surface are marked derived. Original component files are preserved. No FPS improvement is claimed.

All six plain/decoded files pass glTF validation with zero errors and warnings. The 2,772 sampled motion poses pass finite geometry, floor and pipe clearance, rigid leg lengths, reachable IK, stance anchoring, cycle closure, inward palms, forward thumbs, medial great toes and five opposed tactile rail frames. Browser checks cover all seven studies, all six files, controls, static lockout, hero framing and desktop/mobile layouts without browser errors. Foot Lab’s existing export and browser checks also pass after the rename. Review renders and measured reports accompany the new family.

Completed: foot designation update and NISOKU-02 v1. C08’s prior inward-palm update is deployed and checked on the public viewer. Pending: the remaining biped hand rollout; arbitrary terrain/self-collision/force solving, gameplay crossfades, damage states, consuming-game release packing/r160, camera thresholds and reference-phone acceptance. Handoff: the containing commit plus `assets/nisoku02/`, with shared Hand Lab `runtime.js` / `biped.js` and Foot Lab `runtime.js` for optional motion. The received collaboration contract remains verbatim.

## 4 November 2026 / C08 — inward-facing palms at rest

Turned the resting hand adapters by opposing quarter-turns so C08's palms face its thighs and both thumbs point forward. The corrected left/right hand assignment, natural finger curl, wrist positions and original body animation data remain intact. Detailed/game exports open in this pose and the static distance surface is rebuilt to match. The optional runtime keeps inward palms during standby, walking, crouching and manual postures; carrying retains its working grip, while inspection smoothly turns the right hand outward and returns it inward.

Regenerated plain and Meshopt exports, measured manifests, review previews and integration notes. Validation now checks inward palm normals and forward thumbs in all six plain/decoded files, plus body-facing palms through standby and walking. Existing motion, hand-fit and browser checks pass. Triangle counts, draw counts, named nodes and sockets are unchanged. Completed: the C08 rest-pose adjustment. Pending: the remaining biped rollout and previously recorded integration acceptance. Handoff: the containing commit plus `assets/c08-worker/` and shared Hand Lab runtime modules. The received collaboration contract remains unchanged.

## 4 November 2026 / C08 — corrected left/right hand assignment

Swapped the AUREL hand pair between C08's wrists after visual review identified reversed thumb placement. The left C08 wrist now receives the source hand surface and the right receives the reflected surface. Finger motor signs follow the corrected assignment. Detailed, game and static distance exports, optional Meshopt copies, measured manifests and review previews are refreshed; body motion, attachment transforms, node names, triangle counts and draw counts are unchanged.

Added an independent wrist-assignment check for all six plain/decoded files, measuring the thumb base in each C08 hand frame. The earlier checks verified reflection and animation but did not catch the wrong surface-to-wrist assignment. The corrected pair passes the geometry, motion and browser checks, including natural curl, carrying and inspection. Completed: this C08 correction. Pending: review and rollout to the other bipeds. Handoff: the containing commit plus `assets/c08-worker/` and shared Hand Lab runtime modules. The received collaboration contract remains unchanged.

## 4 November 2026 / C08 — first economical AUREL hand retrofit

Fitted C08 with a mirrored left/right pair of AUREL-01 economical hands as the first test for the requested biped rollout. The original hand surfaces and wrist barrels are removed from the new assembled exports. Each replacement cuff inserts into its existing forearm through a fixed 1.3× adapter. Original C08 and Hand Lab exports and the original Blender master are preserved. The other bipeds remain pending this first-fit review.

Each articulated hand retains its exact 2,708-triangle economical surface and 23 independent motor axes. The left conversion mirrors geometry, normals, winding, local frames and inverse bind matrices, with Y/Z motor sign conversion and positive runtime scales. The new pair defaults to a natural inward curl. Existing C08 body clips and legacy sockets are unchanged; namespaced palm and fingertip sockets describe the replacement hands. The five body clips contain no new baked hand channels; the optional runtime adapter supplies a loose carry grip and opens the right hand during inspection.

Measured complete retrofit: detailed chassis with economy hands, 57,992 triangles / eight draws / 2,770,588 plain bytes; game, 16,452 / eight / 1,338,784; static distance, 2,784 / one / 235,588. Game stays below the 25k unit target. Its net change is +624 triangles and two draws relative to original C08 game. Static hand surfaces are simplified from the curled source and merged into the distance chassis. All tiers retain 180 unique named nodes and 46 sockets; the static hierarchy matches the game resting frames. Optional Meshopt files are derived; plain GLBs remain authoritative. No FPS improvement is claimed.

All six new plain/decoded files pass glTF validation with zero errors and warnings. The full motion checks pass 8,756 samples at 120 Hz with at least 4.635 mm floor clearance and less than 0.967 mm stance drift. Fit checks verify original-file hashes, byte-identical body animation data, unchanged body frames through 610 samples, source-identical hand surfaces including the reflection, wrist attachment, 194 posture/motor samples, independent left/right control and static frame parity. Browser checks cover the original/equipped selector, all tiers and encodings, existing actions, six hand modes, following close-up, static lockout and desktop/mobile layouts.

C08 now opens on the equipped game version, with a Hands close-up and hand-posture selector. Review previews, assembled manifests, runtime and integration notes are in `assets/c08-worker/aurel/`. Handoff: the containing commit plus `assets/c08-worker/` and the shared `assets/hand-lab/runtime.js` / `biped.js` for optional finger behavior. Pending: the other biped hand installations, object-specific grasp calibration, arbitrary whole-body collision/force checks, consuming-game r160/release packing, transitions and phone acceptance. The received collaboration contract remains verbatim.

## 4 November 2026 / Biped hand and foot variants — economical motion and natural static curls

Added a second articulated game version and a naturally curled distance/static version for both the AUREL-01 hand and NISOKU-02 foot. The fingers form a loose inward cup, progressively curling more toward the little finger; the foot uses a shallower inward toe curl with its heel and ankle in their neutral positions. The original detailed, game and distance exports remain byte-for-byte intact. The existing detailed models remain the family masters.

The economical meshes use short three-section/twelve-sided shells, low-sided joint barrels, simplified tactile blocks and cuff ribs, with hidden links and small bearing assemblies omitted. One shared vertex-color palette retains the Isao ivory/graphite/gold/amber colors; emissive and separate material finishes are omitted. Measured game hand: 2,708 triangles / one draw / 157,332 plain bytes, versus 14,392 / five / 579,840 previously: 81.2% fewer triangles. Game foot: 2,496 / one / 131,020, versus 12,792 / five / 522,632: 80.5% fewer triangles. The curled static hand and foot use the same economical surface meshes without skin attributes, at 97,456 and 81,696 plain bytes respectively. Optional Meshopt derivatives are included; plain GLBs remain authoritative. No FPS gain is claimed.

All 23 hand axes and 22 foot axes remain engine-driven, with rigid single-bone weights, the same attachment frames, bone lengths, 59/53 required names and 17/14 sockets. No game pivots or clips are baked. Each family's new `biped.js` exports the natural resting pose. Static lookup transforms and geometry match the articulated economy model after applying that pose; they intentionally differ from the straight neutral bind pose. The static tier cannot animate and should be swapped only after settling toward the rest pose or when motion is no longer readable.

Both viewers now offer “Original study” and “Biped / economy,” a natural-rest button, economical game/curled distance choices and deep links. Existing motion studies, independent joints, pose JSON export, wireframe and shell-bone inspection work on the new game version. Merged material-layer controls are disabled accurately. The expanded lab sidebar now grows with its controls instead of overlapping the source/design section. Integration notes cover socket-matrix mounting, frame conventions, right-side authoring, uniform scaling and pose-matched LOD changes for later biped adaptation.

Eight new plain/decoded files pass glTF validation with zero errors or warnings. Across 1,316 economical-hand and 1,554 economical-foot pose samples, every required transform matches the original rig; floor/pipe clearance, inward curl, independent control and static lockout pass. Frozen surface vertices match the articulated rest pose within 0.00003 mm. Original files and reference imports retain their validation and hashes. Browser checks cover both variants, original/master switching, all encodings, motions, pose exports and desktop/mobile layouts. Review sheets compare the original game model, economical model, curled static silhouette and active pinch/pipe-grip poses.

Handoff: the containing commit plus `assets/hand-lab/` and `assets/foot-lab/`, with shared runtimes and `biped.js`; mounting notes are in `docs/BIPED-EXTREMITIES.md`. Pending: retargeting onto specific complete robots, left-side variants, arbitrary-pose/whole-body collision and contact forces, damage states, consuming-game r160/release packing and reference-phone performance. These are prepared integration variants, not a claim that every existing biped has been converted. The received collaboration contract remains verbatim.

## 4 November 2026 / Foot Lab — NISOKU-02 tactile prehensile foot

Created AUREL-01’s companion foot from the supplied Nisoku-02 concept, with the same Isao / Mechanism Atelier ivory shells, graphite structure, gold bearings, amber indicators and dark tactile pads. A broad heel, recessed medial arch, ankle above the hindfoot and four short toes establish a distinct foot silhouette. The great toe has an inward-turning saddle, roll axis and two bending joints; on a metal rail it opposes the other four toes from behind. Geometry and code are original; no third-party hand assets are incorporated.

The 22-axis articulated foot has six static poses and six runtime studies: a continuous 36-second sequence, a 12-second metal-pipe approach/wrap/hold/release, heel-to-toe stepping, independent toe agility, great-toe opposition and ankle balance. The rail is a separate scene fixture. Instep, sole, medial-side and great-toe views support inspection, with individual toe and joint controls, shell separation, material toggles, wireframe, rig overlay, timeline, playback speed and pose JSON export. Manual joint edits lift the foot for clearance. It opens in a readable plantigrade pose; Play starts the sequence.

Measured master: 63,560 triangles / five material draws / 2,899,364 plain bytes. Articulated game: 12,792 / five / 522,632. Static distance: 2,376 / one / 85,060. All tiers retain 53 required names and 14 sockets, with a common ground root, metre scale, +Y up and +Z toes. The neutral foot is approximately 25.90 cm long and 17.57 cm wide. D0 only; distance nodes are static lookup metadata. Plain GLBs are authoritative; optional Meshopt copies and review renders are derived. No baked clips or external textures.

All six plain/decoded files pass glTF validation with zero errors or warnings. Across detailed/game plain and compressed files, 3,104 full-geometry samples cover presets, 120 intervals per cycle and individual joint limits: sampled floor clearance stays above 3.16 mm, sampled pipe clearance stays positive, toe lengths remain rigid, loops close and the five held contact frames face inward on opposing sides of the rail. Contact-frame radial gaps are approximately 1.30 mm. Browser checks cover six poses, six motion studies, individual joints, shell inspection, all tier/encoding combinations, static lockout, desktop/mobile framing, pose export and zero page errors.

Completed the standalone model, runtime adapter, pipe fixture, Foot Lab viewer, measured manifests, validation reports, integration notes, review sheets and Workshop route/navigation. Handoff: `assets/foot-lab/`, viewer `foot-lab/`. Pending: attachment to a complete leg/humanoid, arbitrary-pose collision solving, ground/grip forces and tactile electronics, manufacturing and enclosure design, damage states, consuming-game r160/release packing and reference-phone acceptance. The authored kinematic study is not a physical grip simulation; no FPS claim. The received collaboration contract remains verbatim.

## 4 November 2026 / Hand Lab — AUREL-01 and attributed mechanism references

Created a new Hand Lab around the supplied futuristic-hand concept. Its original AUREL-01 right hand combines short ivory shells, graphite links, recessed gold bearings, separate dark tactile pads, soft fingertip caps and a ribbed wrist collar. Graduated finger lengths and a shaped palm keep the silhouette human-like. There are 23 engine-driven axes: four per long finger, five in the thumb including axial rotation, and two in the wrist. Six poses and five continuous motion studies cover rest, open/spread, fist, fitted fingertip pinch, pointing, independent finger ripples, opposition and wrist motion. Shell separation exposes the mechanism; individual axes and per-finger coupling remain adjustable, and the current pose can be saved as JSON.

Reviewed and pinned the three suggested sources. LiberHand V1 carries an MIT notice; its 37.4 MB STEP assembly is preserved and converted into a reduced static inspection model. LibHand's Blender model has its own CC BY 3.0 notice, separate from the software license; the original articulated file is preserved and a static anatomical preview is included with credit, license links and modification records. Both previews can be compared beside AUREL-01 at a clearly labeled normalized display height. Robot Hand Anatomy remains an outbound reference: the reviewed revision includes a rendering-toolkit MIT notice but no explicit hand-specific license was found. None of its hand code, figures or geometry is redistributed. AUREL-01 contains original geometry and implementation; the source models remain separate.

Measured detailed master: 87,216 triangles / five material draws / 3,798,608 plain bytes. Articulated game: 14,392 / five / 579,840. Static distance: 2,604 / one / 102,720. Five shared palette materials, no textures, 59 consistent required names and 17 sockets. D0 only; LOD2 retains lookup nodes but does not animate. Plain GLBs are authoritative; compressed copies and review images are marked derived. The model is about 24.25 cm high including the wrist coupling, with its root at the wrist attachment plane.

Completed the original model, pose adapter, hand viewer, pose export, two licensed source imports, preserved originals/notices, source lock and comparison catalog, measured manifest, integration notes, review sheets and Workshop route. Ten plain/decoded GLBs pass glTF validation with zero errors or warnings. A total of 708 full-geometry hand poses cover the six presets, five loops and individual axis limits: minimum sampled floor clearance 0.50 mm, rigid finger lengths, independent controls, exact loop closure and a 1.50 mm opposed fingertip gap in Pinch. Original source SHA-256 hashes are verified. Desktop/mobile checks cover poses, playback, all tier/encoding combinations, static lockout, shell and joint inspection, source comparisons, camera framing, pose download and zero page errors.

Handoff: `assets/hand-lab/` and viewer `hand-lab/`. Pending: clarification of Robot Hand Anatomy's hand-specific licensing; collision-aware arbitrary-pose solving, contact/grip forces, functional seals and cable routing, damage states, consuming-game r160/release packing and reference-phone acceptance. This is a visual kinematic design study, not a manufacturing or pressure-seal certification. No FPS claim. The received collaboration contract remains verbatim.

## 4 November 2026 / RokuRoku-66 — 3× baseline and adaptive sensing limbs

Every animation now starts at a 3× playback rate, including walking, roaming, curvature studies, the 09-tai lure and the continuous encounter. The 200-second authored story takes about 67 wall seconds. One global speed selector offers ½×, 1× original timing, 2×, 3× default and 6×; the chapter clock and scrubber retain authored seconds, while speed readouts reflect actual playback. The runtime exports the default rate and documents the shared pose/travel clock.

The sensing pair now follows the lure around all six mounts. When its bearing changes enough, the creature slows, settles its supports, lowers the former feeler into a leg, then raises the nearer limb as a sensor. Adjacent exchanges chain for larger direction changes. Angular hysteresis and a short confirmation delay prevent flicker at sector boundaries; individual feelers continue aiming toward the lure. The old sensor plants before the incoming one lifts, with at least three planted tips during the lowering/lifting phases in validation. Whole-body coiling and the fixed-pole study retain their authored choreography, restoring pair 01/02 for the pole approach.

Completed the global clock, dynamic limb roles and blended poses, viewer role telemetry, integration metadata, documentation and story/handoff review sheets. Four seeds pass 48,004 sensor frames at 60 Hz, including 14–15 handoffs per route and all six limbs serving as feelers. Named-node continuity passes at 88–92 chapter/morph/handoff boundaries per seed. The default story passes 8,004 kinematic and 1,604 paired full-geometry samples across detailed/game plain and decoded assets: minimum RokuRoku floor clearance 2.14 mm, rolling-lure clearance 0.60 mm, pole clearance 11.27 mm, raw joint angle at most 0.68 rad and planted-tip drift below 0.001 mm. Its measured peak is 4.635 authored m/s, or 13.90 m/s at the default rate. Original curves, walks and behaviors pass regression; 178 master/game armor cases show no scale crossings. Desktop/mobile browser checks cover handoffs, default 3× timing, seeds, chapters, cameras, all encodings, static lockout and the earlier modes, with zero page errors.

All original GLB bytes, node names, sockets, damage identifiers and LOD budgets remain unchanged. Handoff: `assets/rokuroku66/`, dependency `assets/tai09/`, viewer `rokuroku66/`. Pending: general terrain/obstacle navigation, physical support/gripping forces, arbitrary-pose/all-component collision, transitions between separate studies, consuming-game release packing and reference-phone measurements. Finite route checks do not guarantee every seed; no FPS claim. The received collaboration contract remains verbatim.

## 3 November 2026 / RokuRoku-66 — The rolling visitor, a continuous 09-tai story

Added a 200-second (3:20), 22-chapter story for judging the motion back-to-back. RokuRoku opens in a sleeping spiral, gradually unfurls and rises, walks after the real 09-tai robot, hesitates, senses its position, gathers low and pursues it. It brakes, stalks, extends, curls again, approaches a fixed pole, wraps one limb, holds, unwinds and retreats before another search and chase. The story ends in quiet observation; no clip cuts or world-position resets separate the chapters.

The chapter order is authored, while pursuit steering targets the lure's current position and 09-tai adjusts its speed in response to distance. It alternates stationary, slow and fast rolling, with arc-length-driven shell rotation, a level core and an independently tracking eye. Story rush commands are 3.8–5.1 m/s, twice the existing 1.9–2.55 m/s range; the default route reaches 4.80 m/s. Step duration shortens with speed, four limbs carry the body, and two feelers search ahead. Locomotion preserves planted world-space tips; deliberate whole-body coil/unfold transitions release contacts and replant. The pole stays at [8, 0, 10] m throughout.

The viewer opens on the sleeping Story pose with Play, chapter selection, Restart story and ½×/1×/1.5×/2× playback near the top. The camera follows both characters, closes in for the pole encounter and widens for the renewed pursuit; Clearing and orbit remain available. Seed/replay, all earlier individual studies, detail/encoding controls and static lockout are preserved. Corresponding detailed/game tiers of both characters load from the existing plain or decoded exports. No geometry, named controls, sockets or GLB bytes changed. The detailed pair totals 218,312 triangles / seven material draws / 11,306,176 plain bytes; the game pair totals 37,484 / seven / 2,629,508, excluding viewer fixtures.

Completed the story controller and pose/lure adapters, viewer, chapter descriptions, integration/manifest dependencies, review sheet and gallery/Devlog updates. Validation passes 8,004 kinematic samples and 1,604 paired full-geometry frames across detailed/game plain and decoded files. Minimum sampled RokuRoku floor clearance is 2.14 mm; 09-tai rolling-shell clearance is 0.69 mm; pole clearance is 82.7 mm. RokuRoku remains at least 0.737 m outside the lure's conservative sphere. Raw joint angles stay within 0.68 rad; locked-tip numerical drift stays below 0.001 mm. Four seeds pass named-node/lure continuity checks at 32 chapter and morph boundaries. The original motion, walking and roaming regressions pass; armor checks cover 154 master/game cases with no scale crossings. Desktop/mobile tests cover both characters, all articulated file combinations, framing, timeline/replay, speed, restart, terminal hold, chapter jumps, static lockout and return to individual studies, with zero page errors.

Handoff: `assets/rokuroku66/`, dependency `assets/tai09/`, viewer `rokuroku66/`. Pending: general terrain/obstacle navigation, force-bearing grasping, physical contact orientation, arbitrary-pose/all-component self-collision, transitions between separate study buttons, consuming-game r160/release packing and reference-phone measurements. The encounter is an authored planar kinematic performance; finite route checks do not guarantee every seed or arbitrary motion. No FPS claim. The received collaboration contract remains verbatim.

## 3 November 2026 / RokuRoku-66 — seeded roaming, hesitation and sudden rushes

Added a deterministic 60 Hz behavior controller to the existing articulated rig. Roam repeats ambling, hesitation, sensing, gathering, rushing, braking and settling, with seeded destinations, state durations, cruise/burst speeds and step timing. It travels through the review clearing without resetting position at the 90-second timeline boundary. Separate 12-second Hesitate, 14-second Sense and 18-second Rush performances hold their terminal poses. New route chooses a fresh seed and starts playback; replaying a seed reproduces the movement.

Four limbs carry the creature while the front two feelers probe independently. Slow steps lift one support at a time; rushes alternate diagonal pairs. Planted tips retain world positions while the actor translates and turns. Body height changes with intent: rise to survey, crouch before accelerating, bounce through the rush, rebound during braking and breathe while resting. Acceleration-aware landings, smooth speed/posture changes and a slower-turning hub give the radial creature a sideways scuttle as it redirects. Sampled body height spans 0.876–1.593 m; peak sampled speed is 2.415 m/s.

The viewer now opens on Roam, paused, with Seed, New route, Follow creature and Clearing controls. The actual actor moves over a fixed grid with an amber destination and recent trail. The wide view uses lighter fog so movement stays visible. Existing walks, curvature studies, inspection controls and static-tier lockout remain available. All six original GLBs, their hierarchy, sockets, bytes and measured budgets remain unchanged; animation still drives the existing pivots. Detailed/game/static tiers remain 143,864 / 24,888 / 2,976 triangles and three / three / one material draws.

Completed the controller, pose adapter, viewer, integration notes, behavior review sheet and gallery/Devlog updates. Validation passes 14,188 kinematic samples and 2,860 full-geometry samples across four seeds and plain/decoded master/game files: at least 9.08 mm visible floor clearance, planted-tip numerical drift below 0.001 mm, maximum raw joint angle below 0.622 rad and sensor tips at least 0.904 m high. Original 484-pose and 776-walk-sample regressions pass; armor checks cover 108 master/game pose cases without crossings. Desktop/mobile browser checks cover seeds/replay, all four new profiles and articulated encodings, camera follow, whole-area framing, continuous roaming, one-shot holds, static lockout and return to original studies, with zero page errors.

Handoff: `assets/rokuroku66/`, viewer `rokuroku66/`. Pending: terrain adaptation, obstacle avoidance, physical toe orientation/contact forces, transitions between separate study buttons, general self-collision and cable mechanics, consuming-game r160/release packing and reference-phone acceptance. The two-tip rush is kinematic, not a static-balance or force simulation. Finite pose/seed checks do not certify arbitrary motion; no FPS claim. The received collaboration contract remains verbatim.

## 3 November 2026 / RokuRoku-66 — organic walk and forward sensor walk

Added two runtime walking animations on the existing 132-vertebra rig. Organic Walk is a 4.8-second six-limb ripple at 0.34 m/s, with 74% stance duty and four or five tips planted. Sensor Walk is a 5.6-second four-limb crawl at 0.25 m/s and 80% stance duty, keeping three or four tips planted while limbs 01 and 02 scan ahead with separate phased yaw/pitch motion. The body turns internally by −30° to place the two feelers symmetrically in front; root forward remains +Z.

Both gaits use smooth distributed curvature to solve exact tip targets, small traveling side waves, soft body heave/roll, and weight transfer before foot lift. Swing reaches 0.43 m above the tip-frame stance height. A quintic swing trajectory matches stance velocity at release and landing. An outer game parent travels continuously at the stated speed; world-space planted tip drift stays below 0.001 mm in the checks. The viewer follows the creature with matching ground-grid travel across loop boundaries, offers an in-place toggle, and distinguishes planted, lifted and sensor limbs.

All original GLB geometry, node names, sockets, tiers, hashes and measured budgets are unchanged from `aef140cf025b45026daac3e3a37ccbe30127cc10`; the pivots remain engine-driven with no baked clips. The new walking validator passes 776 full-geometry samples across both gaits and all four plain/decoded articulated files. Minimum sampled floor clearance is 3.31 mm; the projected body origin stays at least 0.157 m inside the support polygon. Sensor tips remain at least 1.338 m high. Rigid lengths, unclamped motor angles, exact targets and every required node’s loop closure pass. The original 484-sample regression also passes; armor checks now cover 80 master/game pose cases without scale crossings.

Completed both requested gaits, viewer controls, desktop/mobile checks, walking review sheet, runtime/manifest notes and gallery/Devlog updates. Viewer checks include both gaits on each articulated tier/encoding, contact indicators, frame coverage and continuous ground travel. Handoff: `assets/rokuroku66/`, viewer `rokuroku66/`. Pending: terrain adaptation, turning and gait-transition blending, mass/contact-force simulation, broader self-collision and cable mechanics, consuming-game r160/release packing and reference-phone acceptance. No FPS claim; the received collaboration contract remains verbatim.

## 3 November 2026 / RokuRoku-66 — six independent serpentine limbs

Created a separate second creature from the Nih-Dairia mechanical lineage and the supplied RokuRoku-66 reference. Six limbs each contain 22 short, tapering vertebrae, with orthogonal geared yaw/pitch motors, graphite internal links, ivory armor and flexible central service loops. Short recessed armor bases retract under curvature; separate dorsal and ventral overlap lips follow the next joint to clear vertical bends. The master carries two cable loops per joint, the game tier a simplified visual loop. Nih-Dairia files remain unchanged.

The viewer provides mixed support/upright coils, an extended pose, equal-bend circular arcs, progressive spirals, a selected limb’s two-axis helix around a separate pole, and independent manual yaw/pitch inspection. Named runtime cycles have explicit 8/10/12-second durations; no engine-driven pivots are baked. All three tiers retain 667 control names and eight sockets. LOD2 is explicitly static. The helix demonstrates curvature with clearance around the pole; it does not simulate gripping forces.

Measured master: 143,864 triangles / three draws / 7,198,676 plain bytes. Articulated game: 24,888 / three / 1,644,860. Static distance: 2,976 / one / 242,796. Six plain/decoded exports pass glTF and geometry validation, with 484 full-geometry motion samples checking floor/pole clearance, rigid link lengths, joint limits, independent selection and loop closure. Minimum sampled floor clearance is 10 mm; pole clearance is 106 mm. Separate triangle-edge checks find no crossings between different ivory scale assemblies in 32 sampled master/game cases. These are finite pose checks, not a general collision guarantee; no FPS claim.

Completed the new viewer and gallery route, detailed/game/static GLBs, optional Meshopt derivatives, procedural source, derived editable Blender studio, design/motion sheets, integration notes and generated shared navigation. Desktop/mobile WebGL checks pass for all six modes and six tier/encoding combinations, manual axes, selected limbs, armor/rig controls, downloads, scrub/play/pause and framing. Handoff folder: `assets/rokuroku66/`; viewer: `rokuroku66/`. Pending: terrain locomotion, gripping forces, transitions, general self-collision and cable mechanics, consuming-game r160/release packing, LOD-camera tuning and reference-phone measurements. The received collaboration contract remains unchanged.

## 3 November 2026 / Nih-Dairia — three-pad feet and two-leg anchor step

Removed the grey spike claws and reused the original white distal-tip geometry three times per foot, arranged at 120° with dark soles and amber hinges. The six foot ends now have eighteen ivory contact pads. Existing CLAW lookup names remain as compatibility names for the revised pad pivots; current sockets and local pad transforms are documented in the manifest and README.

Reach now lifts only the two front diagonal legs (02 and 06), extends them up to 1.15 m ahead, holds them aloft, retracts them and returns them to the ground. Anchor uses the same pair, plants them ahead, then pulls the body forward 0.55 m while all six feet and all eighteen pad tips remain fixed. The other four legs support the entire reach. Both demonstrations last 8 seconds; Anchor holds its final pose. The reach-distance slider affects this pair only, with 0.40–1.15 m travel. No engine-driven pivots are baked.

Current exports are under `assets/nih-dairia-mech/tripad/`, with optional packed derivatives in `derived/meshopt/tripad/`. Detailed: 61,952 triangles / three draws / 2,970,796 plain bytes; game: 19,104 / three / 954,016; static distance: 2,256 / one / 76,908. Original v1 exports and Blender scene remain unchanged, with its manifest/adapter archived and complete revision pinned at `b17dc9ee7bb7bd0866f8d1ea583609518fd0501b`.

Six plain/decoded exports pass geometry validation, including 1,056 full-geometry pose samples, exactly two reaching legs, four fixed supports, fixed pad orientations during the body pull, floor clearance and LOD interface parity. Minimum sampled clearance is 1 mm. Desktop/mobile viewer checks cover updated behaviors, footprint framing, reach distance, downloads, six tier/encoding combinations and inspection controls. Refreshed the derived Blender scene, studio renders, foot close-up, design/motion/anchor-sequence sheets, gallery, integration notes and shared navigation. Both requested tweaks are complete as a planar kinematic prototype. General terrain forces, continuous anchor-step transitions, collision/self-collision and consuming-game acceptance remain pending; no FPS claim. The received collaboration contract is unchanged.

## 3 November 2026 / Nih-Dairia — Isao’s mechanical study v1

Created Isao’s mechanical interpretation of the referenced Nih-Dairia: a low radial body, six multi-jointed limbs with ivory armor over carbon hydraulic sleeves, amber bearing rings, 580 mm telescopic travel and eighteen folding titanium ground claws. The diegetic story follows Isao observing the creature, reverse-engineering its movement and building this analogue. Scale is assumed: roughly 5.99 × 6.91 × 1.82 m in the observation pose, with a 9 × 9 m reserved plot.

Added four engine-driven demonstrations: observation idle (6 s), alternating-tripod walk (3 s, 0.30 m/s translation contract), reach cycle (8 s), and a one-shot anchor deployment (8 s) that widens support, deploys claws, lowers the body and holds. Forty-nine rigid controls and twenty-seven sockets retain stable names and bind transforms across all tiers; static distance preserves lookup nodes without articulated geometry. No engine pivots are baked and D0 is the only damage state.

Measured detailed master: 58,952 triangles / three draws / 2,812,128 plain bytes; game: 17,784 / three / 886,548; static distance: 1,776 / one / 64,016. All six plain/decoded exports pass glTF validation. A total of 1,056 full-geometry samples check planar clearance, foot targets, rigid lengths, full extension and reserved bounds; stance contacts stay planted when translated at the stated gait speed. Desktop/mobile WebGL checks cover the four behaviors, six cameras, six tier/encoding combinations, one-shot completion, downloads and inspection controls. No FPS claim.

Completed the procedural master, runtime adapter, detailed/game/static GLBs, optional derived Meshopt, derived editable Blender review scene, studio and browser review sheets, gallery route, integration notes and generated shared navigation. Pending: general terrain/force-based anchoring, turning/transitions, collision/self-collision, consuming-game r160 and release packing, game-camera thresholds and reference-phone acceptance. The initial support-widening is a kinematic repositioning study; claws meet the flat ground plane. Reference images remain external with hashes recorded. The received collaboration contract remains verbatim.

## 30 October 2026 / Controls companion — CLI build brief

Created [the Controls companion build brief](../docs/CONTROLS-COMPANION-BRIEF.md) for a separate application and implementing CLI. Proposed working code name: CONTROL ATLAS, with six alternatives. The brief connects a sourced history of video-game controls, a shared lexicon, playable biped/quadruped/driving/hover/fixed-wing/six-DOF/sphere experiments, first/third-person and other cameras, A/B comparisons, and reusable JSON/Markdown control specifications.

Completed: repository-aware scope, asset reuse guidance, phased delivery and acceptance criteria. Pending: final project name, independent companion implementation, full historical research, hardware checks and runtime measurements. Existing asset models and viewers are unchanged; this is a planning hand-off, not a delivered controls application. The received collaboration contract remains verbatim.

## 30 October 2026 / EVA-K8 — arms rest on the bust

Second review fix for the arm-to-torso hollow. The chest garment now reaches 0.292 m half width at the ribs (was 0.25 m), the forearm and hand joints hang at 0.400 m and 0.415 m from centre with no outward abduction in the idle and walk clips, and a 20 × 22 × 26 cm quilted underarm volume on each shoulder bone bridges the chest flank and the sleeve; the flat side-armor plates it engulfed were removed. The hero stance keeps its asymmetry (left arm straight down, right arm 3° wider). Breastplate, yoke and back plate were widened to match. The shoulder girdle was then made continuous: each pauldron is filled to its inner skin, the deltoid tube is 10 cm thick and a trapezius slope runs from the collar to the cap, with the clavicle guards and the right-shoulder hose raised onto it. Detailed: 78,412 triangles / seven draws / 4,002,756 plain bytes; game: 24,116 / seven / 1,949,660; static distance: 2,996 / one / 243,156. Validation, viewer tests and review sheets rerun; EVA-K7 untouched.

## 29 October 2026 / EVA-K8 — heavy worn hardsuit, version two

Created EVA-K8 as a separate family from the written v2 brief; EVA-K7 files are untouched and its viewer still loads unchanged. Proportions: shoulder joints 1.35× (0.81 m span), chest depth 1.3×, helmet 0.75× and narrower than the chest (0.115 m against 0.292 m half width after the 30 October fix), gloves 1.4×, boots 1.5× with 35 cm lugged support, forearms and shins thicker at wrist and ankle, less waist pinch and a thick belt ring. Geometry: six-ring bevelled plates with chamfered corners, inset panel grooves and bolt heads; wrinkled sleeves bunching toward the joints; yoke, breastplate, control block and overlapping shoulder caps; webbing belt with buckle, three pouches and a right-side holster; two-piece thigh and shin slabs with steel knee hinges; a faceted helmet with a five-face tinted visor, 9.5 mm rim, two lamps and a latched collar; tank left and secondary unit right with webbing and two ribbed hoses; EVA-K8 / K8-0088 / SN 0088 stencils and a worn warning stripe. Nothing is mirrored left to right.

Added `Hero_Stance`, a contrapposto loop (hips 3 cm over the left boot, right heel 5.5 cm up on the toe socket, 34° against 14° knee flexion, 5° forward lean, 14°/13° elbows, helmet turned 8°) to the six carried-over actions on the same 50-joint rig, 12 sockets and 65 node names. Detailed: 76,724 triangles / seven draws / 3,961,848 plain bytes; game: 23,852 / seven / 1,945,892; static distance: 2,900 / one / 234,680. The GLBs carry seven palette materials and no images, per the contract.

The worn look is viewer-side: `eva-k8/materials.js` generates tileable carbon-weave, quilting/wrinkle and grime/scratch/brush/dust textures at load, computes per-vertex height, edge and cavity masks from the geometry and patches `MeshPhysicalMaterial` with a triplanar bind-pose mapping that holds through skinning. Dark tinted gold-specular visor glass with a visible interior, GTAO, ACES at 0.85 exposure, hangar environment, soft key with shadows, cool rim, seamless dark floor with contact blobs, 40° camera at chest height. Toggles switch wear and occlusion off; `flat-palette.png` records the game-side view.

Six exports and 12,748 geometry samples pass, including the new shoulder-span, helmet-width, support-length and hero-asymmetry checks: minimum floor clearance 1.46 mm, contact drift 0.69 mm, rigid-length error 0.063 mm. Desktop/mobile WebGL checks cover seven actions, all encodings, nine views and every toggle, a true-scale EVA-K7 comparison, same-angle captures of both viewers and zero errors on either page. `comparison-sheet.png` and `detail-sheet.png` are browser captures. A matched software-rasterizer probe of both viewers (SwiftShader, best of five rounds) is recorded in `viewer-validation.json`: across four runs v1 measured 74 to 131 ms, v2 119 to 127 ms with half-resolution GTAO and 81 to 91 ms without, so v2 sits inside v1's own spread. It is a relative CPU measure of the two render paths, not a GPU frame rate, and no FPS claim is made.

Review fix: the wider shoulders had left a hollow between each arm and the torso; the forearm and hand joints now hang 3 to 5 cm further in, the upper chest is 1.5 cm wider and an underarm fabric volume sits under each pauldron. Findings and the limits of primitive assembly for organic transitions are recorded in the asset README, and the tricks used across families in `docs/WORKSHOP-PRACTICES.md`, appended to the Best Practices page below the verbatim contract. Pending: consuming-game r160/release packing, transitions, self-collision, terrain/physics, game cameras, phone acceptance, and a decision on adopting the runtime material module or agreeing on baked textures. Hardest to match: a convincingly worn surface without any texture in the asset, and a helmet that stays 0.75× yet reads as a shell rather than a bucket. The received collaboration contract remains verbatim.

## 29 October 2026 / EVA-K7 — hardsuit astronaut

Created EVA-K7, an original military-exploration hardsuit astronaut from the supplied futuristic astronaut reference: domed carbon helmet with an opaque bronze-black visor, bellows collar with brass locking rings, layered carbon chest/abdomen/pelvis plates with a central control module over a mid-grey quilted pressure garment, brass harness and belt hardware, pauldrons, gauntlets, thigh and shin guards, cupped kneecaps, heavy strapped boots and one small steel air tank on the upper back feeding the helmet through a hose. Nominal scale is an explicit 1.98 m authoring assumption; measured helmet top is 1.966 m.

Added a 50-joint rigid suit rig with articulated gloves and twelve sockets, plus six original actions on the workshop biped IK adapted to human leg lengths: suit idle, 0.75 m/s walk, 0.32 m/s cautious walk, planted survey scan, 30 cm inspection crouch and an open-glove halt signal. Heel placement, flat support and toe roll stay anchored on 27 cm boot pivots. The helmet is clip-animated within ±36° and may take an additive engine look-at. All tiers preserve 65 unique node names. Detailed: 75,711 triangles / six draws / 3,253,588 plain bytes; game: 20,331 / six / 1,462,292; static distance: 2,742 / one / 221,352. Plain GLBs, decoded optional Meshopt, Blender source and studio design/detail/gait sheets are delivered.

Six exports and 10,824 geometry samples pass. Minimum sampled floor clearance is 2.49 mm; maximum contact drift 0.69 mm; rigid arm/leg/finger length error 0.063 mm. Desktop/mobile WebGL checks cover all encodings, six actions, nine views including helmet/chest/glove/boot/tank close-ups, contact controls and a true-scale B-REK37 comparison. Gallery, shared navigation and hand-off notes include the new family. KESTREL and all earlier asset exports remain unchanged.

Requested asset is complete as a repository contract candidate. Pending: consuming-game r160/release packing, transitions, general self-collision, terrain/physics, game-camera thresholds and reference-phone acceptance. D1–D3, helmet lamp emission and accessories are future scope. No FPS claim; the received collaboration contract remains verbatim.

## 28 October 2026 / B-REK43 — mechanical claw feet

Replaced the twin hoof shells with three separated toes, exposed knuckles, tapered titanium tips and a compact rear stabilizer, following the supplied foot crop. The center claw extends slightly beyond the side toes. Existing ankle/toe carriers, contact locations, corrected hands and all six performances are preserved.

Rebuilt the Blender master, all three plain GLBs, optional Meshopt derivatives and studio/design/detail/gait previews. Detailed: 125,838 triangles / six draws / 5,241,784 plain bytes; game: 24,102 / six / 1,714,488; static: 2,926 / one / 231,260. Game and static tiers stay within their triangle targets; static also meets the one-draw / 250 KB target. Viewer close-up is now labeled Claws.

Six plain/decoded exports and 11,016 geometry samples pass with zero glTF errors/warnings, minimum 5.11 mm floor clearance and maximum 1.62 mm support drift. A comparison against `2699ab12da480c06b07dc42e927ae4ad9b1b76c6` proves all bind transforms, 900 animation tracks per tier and non-foot geometry/material assignments unchanged. Prior source and hoof exports remain pinned there. Desktop/mobile WebGL checks cover the six clips, all encodings/tiers and updated claw close-up. The foot refinement is complete; independent toe flexion, terrain compliance and previously listed consuming-game acceptance remain future work. The received collaboration contract is unchanged.

## 28 October 2026 / B-REK43 — corrected thumb and finger orientation

Corrected both grippers from forward-facing backs and reversed flexion to a neutral palms-inward pose: thumbs forward, finger hooks curling into the palm, dorsal armor outward. The right halt signal now rotates the wrist to present an upright palm and extends all three finger links. Hand/tool socket locations follow the corrected palm side across all three tiers; node names and hierarchy remain consistent.

Rebuilt source, plain exports, optional Meshopt derivatives and derived studio/gait/detail images. Triangle/draw budgets remain unchanged. Current detailed/game/static plain bytes: 4,817,368 / 1,571,988 / 220,748. Six plain/decoded files and 11,016 geometry samples pass, including new thumb direction, inward flexion and palm-forward halt checks. Desktop/mobile review covers the corrected gripper close-up and all clip/tier combinations.

Pinned comparison against `7f9598bee3ecd702908a2f3e9f4ddf2478475219` proves unchanged non-hand geometry, material assignments, 33 bind nodes and 360 animation tracks per animated tier. Earlier exports/source remain in that commit. The requested hand correction is complete. Previously documented game integration, terrain/physics, self-collision and phone acceptance remain pending; the received collaboration contract is unchanged.

## 28 October 2026 / B-REK43 — long-legged non-human recon variant

Created a separate B-REK43 following the requested more elegant, visibly non-human silhouette. Hip centers move from 1.38 to 1.70 m; the hip-knee-ankle chain is 24.2% longer than B-REK37, while support length falls from 34 to 24 cm. Long splayed legs terminate in twin mechanical hoof shells. Two small exposed spherical hips sit on a thin cross tube. Four three-link curved fingers per hand, hooked tips, a deep faceted hexagonal thorax, curved mounted shoulder armor and a compact radio receiver/whip complete the requested changes. Provisional nominal scale is 2.7 m; antenna height is 2.715 m.

Adapted all six reconnaissance actions to the 63-joint rig and compact hoof contact pivots, including a 43 cm observation crouch. The optical yaw stays engine-driven. All tiers preserve 66 unique node names and twelve sockets. Detailed: 114,942 triangles / six draws / 4,813,228 plain bytes; game: 21,238 / six / 1,568,244; static distance: 2,806 / one / 220,524. Plain GLBs, decoded optional Meshopt, Blender source, measured proportion comparison and studio design/detail/gait sheets are delivered.

Six exports and 11,016 geometry samples pass. Minimum sampled floor clearance is 5.07 mm; maximum contact drift 1.62 mm; rigid arm/leg/finger length error 0.128 mm. Desktop/mobile WebGL checks cover all encodings, six actions, eight views including hip/gripper/hoof close-ups, contact controls and a true-scale B-REK37 comparison. Gallery, shared navigation and hand-off notes include the new family. Original B-REK37 and all earlier asset exports remain unchanged.

Requested geometry and motion-viewer variant are complete as a repository contract candidate. Pending: consuming-game r160/release packing, transitions, general self-collision, terrain/physics, game-camera thresholds and reference-phone acceptance. D1–D3 and gameplay AI are future scope. No FPS claim; the received collaboration contract remains verbatim.

## 28 October 2026 / B-REK37 reconnaissance humanoid

Created a separate C-07-manufacturer biped from the supplied B-REK37 reference, preserving the compact sensor head, long exposed neck, broad shoulders, narrow waist and long legs. Navy ceramic panels, ivory service inserts, blue multi-aperture optics, exposed hydraulic rods, articulated hands and a compact antenna backpack establish its recon role. Scale is an explicit 2.4 m authoring assumption; antenna height is 2.425 m.

Added a 55-joint rigid armor rig and six original actions: recon idle, 0.70 m/s patrol, 0.28 m/s stealth, planted survey scan, 38 cm observation crouch and an open-hand halt signal. Constant-length leg IK includes heel placement, flat support and toe roll. The independent sensor yaw remains engine-driven. All three tiers retain the same 58 node names and twelve sockets; distance is explicitly static and D0 only.

Measured detailed: 119,082 triangles / six draws / 5,250,964 plain bytes; game: 19,438 / six / 1,519,136; static distance: 2,092 / one / 170,048. Editable Blender source, authoritative plain GLBs, optional derived Meshopt files, manifest hashes and derived studio/design/gait studies are included. Six plain/decoded files and 11,016 geometry samples at 120 Hz pass: minimum floor clearance 5.38 mm, maximum support drift 1.14 mm and segment-length error 0.176 mm. No FPS claim.

The responsive motion viewer includes six clips, scrub/speed controls, contact timelines, phase jumps, wireframe/skeleton, five cameras, all tier/encoding downloads and a true-scale C-07 comparison. Chromium WebGL desktop/mobile checks pass. Gallery and generated shared navigation include the new route. Earlier robot assets and the received collaboration contract remain unchanged.

Requested model and recon presentation are complete as a repository contract candidate. Pending game acceptance: r160/release packing, animation transitions, general self-collision, terrain/physics, game-camera thresholds and reference-phone measurements.

## 28 October 2026 / 09-TAI-01 — automatic rolling and airborne leg stow

Floor walking now begins folding into rolling drive at 5 m/s without losing momentum. Wall/ceiling adhesion and landing recovery retain their feet. After more than two seconds of continuous airtime, legs retract over 0.55 s when predicted contact is still over two seconds away. The timer continues across tether release. Landing preparation interrupts retraction and deploys the feet before impact; short flights and imminent arrivals keep the legs extended. The viewer shows folding/stowed flight state and automatically selects Ball during these transitions.

Validated threshold behavior across all three drive profiles, five directed flight cases, continuous release timing, near-landing exceptions and changed approach timing. 102 actual detailed/game mesh samples during moving ground folds have at least 3.24 mm floor clearance. The existing 90-approach dynamics suite, pose/export validation and desktop/mobile browser review also pass. Updated controls, manifest policy, integration notes and shared website Devlog. This revision changes the runtime and documentation; all GLBs, derived compressed files, source geometry and Blender masters retain their previous hashes. General terrain, rigid-body/flexible-rope physics and consuming-game acceptance remain pending as previously documented.

## 28 October 2026 / 09-TAI-01 — torque, tracking eye and deep impact response

Applied the requested 12% minimum shell separation in both the pose adapter and UI. Detailed/game geometry checks measure at least 20.43 mm between folded internals and the outer ceramic; the controller accounts for the resulting 0.8336 m rolling support radius. Replaced the old eye-bearing armor face with a closed panel and added `EYE_GIMBAL`, allowing the optical pod to follow actual travel smoothly while the shell rolls. All earlier node names remain; the sensor socket now belongs to the eye, consistently across 96-node tier interfaces.

Added live Control/Torque/Overdrive profiles and four sliders for drive acceleration, top speed, reel acceleration and landing response. Default rolling samples reach 9.33/20.28/32.80 m/s after 1/2/3 s; normal speed caps are 28/42/60 m/s by profile. Coasting retains more momentum, sustained input builds torque, and boundary impacts drain the run-up with a small rebound. The 180 × 218 m arena includes a long southern runway; sky anchors now throw into the open area.

Replaced the direct pull with a tension-only spring-damper reel, full flight gravity, lateral momentum, tightening/vibrating cable and final-approach assistance. Default/Overdrive preset winches reach 35.7/51 m/s. Shell and rotor motion respond to drive/reel load while feet-first registration remains timed before impact. Standing height is 1.20 m to allow up to 34 cm of planted-leg compression; response scales with squared impact speed and damps over 1.65 s. Tested low/high drops compress 12.1/33.8 cm. A pure vertical fall also turns the eye tangent to the floor before crouching.

Current authoritative exports are in `assets/tai09/torque/`, with optional Meshopt copies in `derived/meshopt/torque/`. Detailed: 74,448 triangles / four draws / 4,107,500 plain bytes; game: 12,596 / four / 984,648; static distance: 672 / one / 84,448. Earlier exports and review sources remain unchanged. Added a separate derived Blender scene and current review captures. Six plain/decoded files, 180 pose samples, 200 recoil mesh samples, 90 target approaches, eye tracking, collision/coast/brake behavior, presets/custom controls and desktop/mobile browser checks pass. Minimum sampled recoil mesh clearance is 4 mm. No FPS claim.

The requested tuning, eye tracking, clearance floor and deeper recoil are complete. General rigid-body/terrain collisions, flexible rope, self-collision, turning/corner contacts, consuming-game release integration and reference-phone acceptance remain pending. The received collaboration contract is unchanged.

## 28 October 2026 / 09-TAI-01 — momentum, gecko feet and landing recoil

Renamed the first unit **09-TAI-01**, following the 09-TAI-<number> family and 球体 (*kyuutai*) wordplay. Unified walking and adhesion into six gecko legs, mounted lower at −0.40 m below the core when deployed. Removed the separate multipod control. The folded sphere retains its 1.6 m envelope, with 32 panel controls and the same 95 engine-facing names across tiers.

Expanded the playtest to 84 × 86 m with nine selectable grapple targets: walls at 3/7/12/18 m, suspended rings at 6/11/16 m, a 24 m ceiling anchor and a ground pad. Ball movement now builds momentum, coasts on release and brakes with X. Winch pull ramps from 6 to 30 m/s² and brakes before contact. Both folded and deployed launches rotate in midair using predicted contact time; wall/ceiling arrivals align the feet before contact, while released flights right for the floor. Sky rings automatically release into free flight. Ground/wall/ceiling impacts compress the legs 7.5–18 cm with planted initial contacts and damped recovery.

Preserved the original GLBs, compressed copies, Blender scene and review images from `6c2c22cd7d1c46fd1ec83384418203f26e8a6052`. Current files use `09_tai_01_d0_lod*.glb`: master 73,602 triangles / four draws / 4,049,612 plain bytes; game 12,374 / four / 967,944; static distance 636 / one / 81,848. Rebuilt optional Meshopt derivatives and a separate current Blender review scene. No baked engine pivots or new damage states.

Six plain/decoded exports pass validation. 180 geometry-pose samples plus 114 detailed/game recoil samples check clearance and rigid contacts. Eighteen directed approaches cover all anchors from both starting modes; releases, wall/ceiling drops, jumping, acceleration/coasting/braking and traversal are checked. Feet align before contact; sampled winch speed remains at or below 18 m/s, sampled mesh clearance is 4 mm and recoil foot-plane error is below 0.001 mm. Real WebGL browser review covers controls, high-anchor righting/recoil, six tier/encoding combinations, and desktop/mobile framing. Refreshed documentation, gallery and generated shared navigation.

All eight requested prototype changes are implemented. General terrain/rigid-body collisions, dynamic rope/adhesion physics, turning-foot anchors, corner contacts, self-collision, consuming-game release packing and reference-phone acceptance remain pending integration. The assisted winch and planar fixture do not claim those capabilities or measured FPS. The received collaboration contract is unchanged.

## 28 October 2026 / 09-TAI spherical mobility prototype

Created a new spherical robot from the supplied grappling, gecko and multipod references: ivory ceramic armor, graphite mechanisms, amber seams, a stabilized core, 32 panel controls, six folding limbs with eighteen adhesive toes, and a retractable three-jaw grappling head. The shell has twenty hexagonal regions and twelve pentagonal closure regions; the forward hex region is the launcher/optical port. Assumed nominal diameter is 1.6 m, with a shared rolling envelope and 95 stable lookup nodes across all three tiers.

The playable `tai09/` arena supports WASD rolling, six-leg walking, a ballistic jump with landing compression, ground-to-wall-to-ceiling traversal, grappling to a marked target or Shift-clicked surface, reeling and release. Panel separation, wireframe, pause, follow/arena cameras, touch movement, selected-file downloads and all six tier/encoding combinations support inspection. Runtime pivots remain engine-driven with no baked clips.

Measured master: 73,602 triangles / four material draws / 4,049,568 plain bytes. Game: 12,374 / four / 967,900. Static distance: 636 / one / 81,804. Six plain/decoded files pass glTF validation and cross-tier interface checks. Sampled unfolding/gait geometry, rigid segments, support-plane height and straight-line stance are checked; desktop/mobile WebGL controls and framing are reviewed. Derived Blender studio scenes and closed/walk/grapple renders accompany the procedural source. No FPS claim.

Completed as a first playable kinematic prototype. Pending requests/integration: arbitrary terrain and multi-surface contact solving, turning-foot anchors, internal deployment/self-collision certification, force-based adhesion/tether and swing physics, damage variants or multiple tethers if requested, consuming-game r160/release gltfpack checks, final cameras and reference-phone acceptance. Source images remain external; their hashes are recorded. Added Workshop gallery/navigation and integration documentation; the received collaboration contract is unchanged.

## 28 October 2026 / C-08 industrial worker

Created a new approximately 2.3 m humanoid worker in the C-07 manufacturer family: ochre and ivory armor, blue-coated optical cassette, articulated mechanical hands, exposed waist/limb actuators, replaceable rear power packs and broad segmented feet. Original geometry follows the user-supplied industrial reference; the reference image remains outside the repository.

The 55-joint rigid rig includes standby, heavy walk (0.55 m/s; 1.8 s cycle), braced carry walk (0.36 m/s; 2.4 s), hand inspection and service crouch. Heavy movement uses heel placement, long planted support, toe roll, lateral weight shift, chest counter-rotation and delayed arms. In-place loops declare their engine translation speed. Sensor yaw remains engine-driven, with hand/tool, backpack, optical and heel/sole/toe sockets.

Measured master: 70,696 triangles / six draws / 3,380,960 plain bytes. Game: 15,828 / six / 1,387,476. Static distance: 1,896 / one / 154,448. All six plain/decoded files pass glTF validation; 8,756 full-geometry pose samples give at least 4.635 mm floor clearance, at most 0.967 mm support-anchor drift and 0.069 mm rigid-segment deviation. Desktop/mobile WebGL review passes all five actions, support phase controls, all six tier/encoding combinations, camera bounds, ground travel and actual-scale C-07 comparison. Added Blender source, review stills, design/gait sheets, manifest, integration notes and shared Workshop navigation.

Completed as a repository contract candidate. Consuming-game r160/release packing, animation transitions, general self-collision, terrain/cargo behavior, camera thresholds and reference-phone acceptance remain pending. No FPS claim. Existing quadrupeds and chase exports are unchanged.

## 27 October 2026 / K0 antenna ears

Replaced the pointed ear plates with short modem-like paddle antennas aligned with the industrial head: tapered beige frames, clipped flat tips, dark radome inserts, subtle seams, ceramic hinge shoes and exposed pivot pins. The original EAR_L/EAR_R pivots keep the idle tilts and folding performance. The industrial face, neck, body, tail and striped extremities are unchanged.

Source geometry checks isolate the change to EAR_L/EAR_R at all three tiers. All 54 rest-node transforms, sockets, clip metadata, palette and 1,032 animation channels per animated tier compare exactly with `8533fbb`; the 1.6 m pounce and roll are unchanged. The shorter tips reduce standing height to 0.414 m, about 49% of C-07.

Rebuilt counts are detailed 68,102 triangles / seven draws / 3,602,548 plain bytes; game 14,878 / seven / 1,852,732; static distance 2,980 / one / 241,540. Refreshed the head close-up framing to show both antennas and their mounts. All six plain/decoded files pass glTF validation and 11,072 motion samples. The standalone viewer passes its desktop/mobile controls, all tier/encoding combinations and size comparison. Refreshed action previews and the three-animal chase, pinned to source commit `e58633a9d7b71deda0422c3ce71888b2277159ce`. Both chase tiers pass 5,760 sampled rig poses, zero sampled rail collisions and desktop/mobile camera checks. Source totals are 37,370 triangles / 19 draws / 5,021,708 bytes game and 156,706 / 19 / 8,696,272 detailed; sampled game rendering is 39,152 triangles / 28–32 draws. Consuming-game and reference-phone acceptance remain pending.

## 27 October 2026 / K0 industrial face

Rebuilt K0-TECH-01's face as an industrial sensor assembly aligned with C-07 and RECKON K9. The head has a faceted case, sloped ceramic hood, recessed rectangular cassette with unequal blue-coated camera/range apertures, straight protective rails, vented service panels, hex fasteners and a flat hinged lower guard. Removed rounded cheek pads, whisker wires, the animal nose, brow markings and sculpted muzzle. The body, neck, ears, tail, striped extremities and beige/white palette retain their existing geometry and proportions.

Source comparisons at all three tiers confirm that only HEAD/JAW geometry changed. All 54 exported rest-node transforms, sockets, clip metadata and material finishes match the previous revision. The eight actions and 1.6 m pounce retain their timing and articulation. The existing geometry-based roll support calculation adjusts one vertical translation channel by at most 14.6 mm for the new contact surface; the other 1,031 channels match exactly per animated tier.

Rebuilt the master, three authoritative plain GLBs, optional Meshopt derivatives and review imagery. Counts are detailed 67,654 triangles / seven draws / 3,573,464 plain bytes; game 14,526 / seven / 1,824,924; static distance 2,924 / one / 237,748. All six plain/decoded exports pass glTF and 11,072 geometry-pose checks. Minimum sampled floor clearance is 0.783 mm, maximum pounce support drift 1.024 mm. The source viewer passes all action controls, six tier/encoding combinations, actual-scale comparison and desktop/mobile framing. The chase pins source commit `1be374f4a2f1a97f8737b9e21f49bca5388f4d6c` and shows the revised face with its original controller settings. Both animated tiers pass 5,760 rig-pose samples with zero sampled rail collisions and at least 0.1247 m expanded-rail clearance; shared-camera desktop/mobile checks also pass. Current chase source totals are 37,018 triangles / 19 draws / 4,993,900 bytes game and 156,258 / 19 / 8,667,188 detailed. Sampled game rendering is 38,800 triangles / 28–32 draws. Consuming-game and reference-phone acceptance remain pending.

## 27 October 2026 / C-07 and K9 — forward leaps

Applied K0's forward-leap approach to C-07 `Pounce` (3 m, previously 1.2 m) and RECKON K9 `Jump` (2.4 m, previously in place). Extra horizontal travel occurs only between the last hind release and first fore touchdown, preserving preparation and grounded landing anchors. Durations remain 3.2 / 2.0 s. Forward displacement is 6.45 / 7.44 times the measured torso rise. Explicit root-motion metadata prevents consumers from applying the trajectory twice.

Both standalone viewers now frame the full trajectory with a fixed camera and ground ruler; refreshed seven-pose Blender studies show the same takeoff-to-landing frame. Plain GLBs, optional Meshopt derivatives, editable masters and manifests are rebuilt. Geometry, skin, rest transforms, all other clip keys and static LOD2 files are unchanged against `284a65d5`. K0's source adapter explicitly retains its own original pose and 1.6 m trajectory; 2,768 source poses and its clip metadata compare exactly with the previous revision.

All twelve plain/decoded exports pass validation, covering 24,632 full-geometry poses. Independent release/landing checks measure maximum grounded anchor drift of 1.463 mm for C-07 and 0.315 mm for K9. Desktop and 390 px mobile checks pass for clip controls, all tier/encoding combinations, visible forward travel and fixed-camera containment. Source-revision comparisons preserve every other animation. Detailed/game counts remain C-07 62,720 / 12,760 triangles and K9 25,884 / 9,732, with six mesh draws each. Updated plain bytes are C-07 2,974,820 / 1,537,544 and K9 2,118,904 / 1,631,432. The chase now pins source commit `5549087a70356a10f1e373c0092bdcbecfc0bd3c`, reconstructing both new trajectories once while retaining its 3 m K9/C-07 hurdle crossings and K0 tuning. Three seeded two-minute runs and 5,760 sampled rig poses pass, with zero sampled rail collisions and 0.1247 m minimum expanded-rail clearance. Chase controls and camera containment also pass browser review. Source totals are 4,974,296 bytes game and 8,751,136 detailed; consuming-game and reference-phone acceptance remain pending.

## 27 October 2026 / K0 pounce — longer forward flight

Extended K0-TECH-01's exported `Pounce` from 0.528 m to 1.6 m of forward travel. An additional 1.072 m is applied during the existing all-air window, preserving the preparation, separate paw release/contact events and translated landing anchors. The measured torso rise remains 0.219 m: forward displacement is 7.32 times that rise. Duration remains 3.2 s. Geometry, skin, rest transforms and the other seven clips are unchanged; relative pounce articulation differs by less than 0.045 mm after removing root translation.

The standalone viewer now holds a fixed camera over the complete trajectory and displays a ground ruler. It no longer follows the pounce root and conceals forward travel. The side-on seven-pose study also uses a fixed world camera and ground marks. The source profile explicitly records the original 0.528 m push/settle component and added airborne travel, so consuming scenes can apply it once.

Rebuilt both animated plain GLBs, optional Meshopt derivatives and the editable master; the static export is unchanged. Triangles/draws remain 71,698/seven detailed, 14,906/seven game and 2,972/one static. Plain bytes are 3,657,412, 1,805,320 and 244,156 respectively. All six exports pass glTF checks and 11,072 geometry samples. Maximum pounce support-anchor drift is 1.024 mm and decoded root travel error 0.391 mm. The chase now uses a 3.2 m K0 crossing (previously 2.2 m), with the exact new source root profile reconstructed once. Three seeded two-minute runs retain at least 0.3009 m of conservative pair separation and complete 11–12 hurdles per animal. Both detail tiers pass 5,760 rig-pose samples with zero sampled rail collisions; a wider 0.20 m test slab gives minimum clearance 0.1247 m overall and 0.1738 m for K0. Browser checks verify fixed standalone pounce framing on desktop/mobile and shared-chase controls/camera containment. Source model pins, byte totals, previews and study images are refreshed. Consuming-game, arbitrary terrain/collision and phone acceptance remain pending.

## 27 October 2026 / K0 optical revision — blue-coated camera lenses

Replaced K0-TECH-01's bright irises, slit pupils and modeled white catchlights with recessed blue-coated lenses in tapered titanium barrels, carbon seals and angular mounting plates. The detailed master includes retaining-ring grooves and small fasteners; the game tier retains the functional silhouette, and the static tier uses simplified dark mounts/blue faces. The optical material is non-emissive, with clearcoat reflections driven by scene lighting. No transparent/transmission pass or additional draw call is introduced.

Rebuilt the editable master, three plain GLBs and optional Meshopt derivatives. Measured totals are 71,698 triangles / seven draws / 3,657,504 plain bytes for detailed; 14,906 / seven / 1,805,408 for game; 2,972 / one / 244,156 for static distance. Plain exports match all previous animation key arrays, node rest transforms and non-optical material parameters exactly. Standing dimensions, sockets, all eight actions and K0's chase tuning remain intact.

Added an optical assembly close-up, refreshed family review imagery and the viewer wording, and retained the Head camera for interactive inspection. Family plain/decoded validation and browser review are recorded alongside the exports. The shared chase now pins the optical revision and refreshes its derived preview, rig validation and browser report. Its source totals are 37,398 triangles / 19 draws / 4,973,456 bytes for game and 160,302 / 19 / 8,750,304 for detailed; sampled game rendering is 39,180 triangles / 28–32 draws. The chase controller and all speed/response settings are unchanged. Consuming-game r160/release gltfpack, arbitrary terrain/collisions, camera and reference-phone acceptance remain pending.

## 27 October 2026 / K0 joins the chase — faster, quicker to react

Added K0-TECH-01 to `quadruped-playground/` at its original half-height scale. It starts behind the larger robots, catches up at a 6.8 m/s target ground speed, accelerates at 6.4 m/s² and responds to lure speed with a 0.10 s time constant. K9/C-07 retain 4.43/5.6 m/s targets, 2.1/2.8 m/s² acceleration and 0.333 s perception. K0 also has faster lateral/heading response and shorter 0.10 s gait blends. Actual distance drives the shorter cat stride; source GLBs and clips remain unchanged.

Generalized the controller, loader, trails, telemetry and camera checks to three actors. Every animal considers both neighbors; stable passing sides reserve the centre for K0. Its 2.2 m hurdle crossing uses the original pounce at 1.8×, with a 0.16 m smooth added lift only while all paws are airborne. Source travel is applied once, and rigid joint correction retains its smaller sole height and limb lengths. Updated all three model viewers' chase links and the gallery preview.

Three seeded two-minute runs complete 11–12 hurdles per animal, with a minimum tested conservative capsule gap of 0.3009 m. K0 is fastest in every run. Under identical isolated acceleration conditions, K0 reaches 3.5 m/s in 0.867 s, C-07 in 1.125 s and K9 in 1.383 s. Actual GLBs in both animated tiers pass 5,760 sampled rig poses with zero sampled rail collisions; minimum expanded-rail clearance is 0.1426 m overall and 0.1550 m for K0. Minimum sampled mesh Y is +0.939 mm, maximum retained-anchor error below 1.92 mm, and limb-length error below 0.001 mm. Chromium WebGL review covers all three jumps, game/detailed tiers, controls, camera containment and mobile overflow.

Source totals are 38,070 triangles / 19 mesh draws / 4,989,652 plain bytes for game, and 163,550 triangles / 19 draws / 8,835,108 bytes for detailed. Game scene counters are 39,852 triangles / 28–32 draws including course and trails; no FPS claim. Hand-off is the implementing commit plus `quadruped-playground/` and all three original asset folders, pinned to source commit `4b247f902c9eb838aa6f9d266e0edec17e7c8359`. General terrain/collision, consuming-game integration, camera and reference-phone acceptance remain pending.

## 27 October 2026 / K0-TECH-01 — compact lynx-point Siamese robot

Created the separate `k0-tech-01/` feline family from the supplied beige/white concept. K0 has a rounder skull, larger ears, white cheek pads and whisker wires, blue iris optics, fuller chest/haunch shells, broader paws, taupe lower-leg/paw stripes and a shorter ringed tail. The shoulder marking reads K0 / TECH. Standing detailed bounds are 0.301 × 0.420 × 1.048 m: 49.6% of C-07's height, with a broader width-to-height ratio and shorter tail. The source image stays outside the repository; its hash and reference-only use are recorded.

Retained all eight C-07 action names and durations: watch, walk, stalk, gallop, sit, pounce, roll and hand. A new adapter rebuilds chains at K0's rest lengths and solves the limbs against adapted paw targets, preserving rigid plates. Gait speeds become 0.238333 / 0.089316 / 2.688889 m/s; pounce travel becomes 0.528 m. The original K9, Cheetah and compound chase exports are unchanged. Runtime collision, terrain, state blending and game acceptance remain separate.

Delivered a 74,946-triangle detailed master, 15,578-triangle articulated game tier (seven materials/draws each) and a 2,964-triangle static distance tier (one material/draw, under 250 KB). Plain GLBs remain authoritative, with an editable Blender master and optional Meshopt derivatives. Static stripes are part of existing surfaces, and small details are omitted at distance. Named hierarchy, sockets, axes and origins stay consistent across tiers.

The viewer includes all action controls, contact tracks, four gallop phases, seven pounce landmarks, plain/Meshopt downloads, camera presets and an actual-scale standing C-07 reference. The family validator covers six plain/decoded exports and 11,072 full-geometry clip samples, plus intermediate rigid-length, contact and jump-anchor checks. Blender action studies and Chromium WebGL desktop/mobile views are reviewed; the reports record exact measurements and file hashes. Updated the measured hand-off, gallery, attribution, reference workflow, readiness and shared navigation. Consuming-game r160/release compression, arbitrary environments, game cameras and reference-phone review remain pending.

Final validation reports zero glTF errors/warnings, minimum floor clearance 0.773 mm, maximum stance drift 0.679 mm, maximum rigid segment-length error 0.030 mm and maximum pounce-anchor drift 0.437 mm. A sub-millimetre over-folded roll target was corrected by clamping both ends of the limb's reachable interval, keeping the armor and bones rigid.

## 27 October 2026 / CHASE — compound K9 and Cheetah playground

Added `quadruped-playground/`, a continuous shared animation using the existing plain K9 and C-07 rigs from `ab4642d`. An orange ball alternates irregular cruise and acceleration bursts, weaves slightly and waits if the pair falls behind. Both animals respond to its speed, alternate preferred leading distance, separate laterally and give way before passing. Three low hurdles trigger braking, preparation, their distinct jump/pounce clips, landing and recovery. Original GLBs, source masters and clips remain unchanged.

Locomotion phase follows actual ground distance and source stride length, with 0.18 s clip blends and rigid-joint foot anchoring. Scene wrappers own travel; source `MOTION` displacement is neutralized and incorporated exactly once. Each crossing covers 3 m; additional range is applied only while all four paws are airborne. Hurdles are 0.14/0.18/0.20 m high. This is authored kinematic behavior on a flat course, not a general physics or terrain solver.

The viewer defaults to animated game tiers, with detailed recording tiers, manual ball bursts, deterministic replay/new seeds, slow motion, four camera modes, obstacle/trail toggles and speed/jump telemetry. Camera framing includes animated bone extents and the long feline tail; desktop and 390px mobile layouts were reviewed. Both individual viewers link to the shared scene. Source totals are 22,492 triangles / 12 draws / 3,168,048 plain bytes at game detail, and 88,604 triangles / 12 draws / 5,092,800 bytes at detailed. Browser scene counters with hurdles are 24,274 game triangles / 21–24 draws; no FPS claim.

Three two-minute seeded controller runs complete 11 hurdles per animal per run, with minimum conservative capsule separation 0.289 m. A manual-burst test confirms acceleration by both animals within 1.2 s. Actual rigs in both animated tiers pass 3,840 sampled pose checks, pinned file hashes, repeated hurdle clearance and rigid-length checks. Minimum sampled expanded-rail clearance is 0.1426 m, with zero sampled collisions. Runtime foot correction resolved floor penetration during gait blends; retained-anchor error is below 1.89 mm. Chromium WebGL checks cover both tiers, chase/jump frames, controls, camera bounds, mobile overflow and page errors. The scene manifest, README, validation reports, derived preview, gallery, reference workflow and shared navigation are updated. Arbitrary environments, consuming-game r160/release compression, camera acceptance and reference-phone measurements remain pending.

## 27 October 2026 / Faster quadruped running and Cheetah social actions

Increased running cadence in the exported clips and synchronized ground travel. K9 trot is now 0.50 s / 2.181818 m/s, canter 0.45 s / 2.24 m/s, gallop 0.40 s / 3.10 m/s and sprint 0.30 s / 4.433333 m/s. Cheetah gallop is now 0.40 s / 6.111111 m/s, twice the previous cadence and travel speed. Contact phases and stride distances remain unchanged. Walk, pace, stalk and existing one-shot durations are unchanged. Both viewers offer playback rates up to 2×. These speeds are authored motion settings, not performance or biological measurements.

Added Cheetah `Roll_Over` (5.6 s) and `Give_Paw` (4.4 s), alongside its existing `Sit_Down` (2.4 s). Roll crouches, folds paws and ears, turns 360° through flank and back support, then stands. Detailed geometry determines floor support through the turn; visual review corrected an initial floating pose. Hand sits, offers and gently shakes the left forepaw while the other three remain grounded, then returns upright. The Cheetah now has eight clips in both animated tiers, with explicit pose landmarks and a rendered `social-study.png` linked from its viewer.

All twelve plain/decoded Meshopt exports pass glTF, geometry and interface checks. The two families retain their triangle/draw budgets, node/socket names and static distance exports. Across 24,632 full-geometry pose samples at 120 Hz, minimum floor clearance is 1.59 mm, maximum gait stance drift is 1.169 mm and limb-length error remains below 0.073 mm. New checks verify inverted/upright roll poses, body-floor support, hand's three supporting paws, sit posture and recovery endpoints. Baseline comparison against `3847df11c149220c6996ae940e78371ccbe2e2d5` permits only the requested gait retiming and asserts unchanged stride distances. Jump/pounce contact and anchor checks still pass.

Blender renders and Chromium WebGL desktop/mobile views were reviewed. Browser checks cover all twenty clip controls, the faster travel distances and shorter cycles, six tier/encoding combinations per family, and the contact/jump studies. Updated manifests, source masters, measured README tables, gallery, readiness, workflow notes and shared navigation. Terrain/collision, arbitrary animation blends, consuming-game r160/release gltfpack, camera thresholds and reference-phone acceptance remain pending.

## 27 October 2026 / Reference-based quadruped contacts and jump refinement

Integrated the supplied Motion Zoo canine gait/contact diagrams and seven-pose cat-jump study into RECKON K9 and Mechanical Cheetah. The references establish paw grouping and pose/event order; numeric timing, speed and amplitude remain original choices fitted to these mechanical rigs. Abiharu / Motion Zoo source links and observations are recorded in `source/motion-patterns/quadruped-patterns.json`; no external images, animation keys or rigs are redistributed.

Corrected two K9 contact errors found during comparison: the old walk's phase sign and `Run_Cycle`'s same-side pairing, previously described as a diagonal trot. Walk now follows hind → same-side fore contacts, and the retained `Run_Cycle` name now has true diagonal support. Added separate `Pace_Cycle`, `Canter_Cycle`, `Gallop_Cycle` and `Sprint_Cycle` clips, with same-side pairs, three beats, rotary four beats and two-flight sprint respectively. K9 now has twelve clips, sampled at 120 Hz. Existing clip names/durations, fetch events and engine-owned pivots remain intact.

Reauthored K9 `Jump` and Cheetah `Pounce` around forepaw release, hind-leg push, parabolic torso flight, leg tuck/reach, forepaw-first landing and delayed hip compression. Paw targets remain fixed in world space while supporting the moving body. Head compensation and tail follow-through support the primary motion. K9 stays in place; Cheetah retains 1.2 m root travel and its 3.2 s duration. Earlier exports are preserved in Git at `a4b1e41e6a8f85fa2385f242b418edc9a2a82031`. This completes the requested jump/pounce refinement pass from the 26 October feedback; further artistic review can build on the new pose controls.

Both viewers now display four scrubbable contact tracks, current sole-height readouts and seven jump-pose buttons. K9 labels the compatibility-named `Run_Cycle` as Trot. Added original seven-pose Blender review sheets, refreshed the K9 action overview and retained Cheetah's four gallop-phase controls. Updated manifests, integration notes, source attribution, cache versions and gallery descriptions.

All twelve plain/decoded Meshopt files validate with zero glTF errors/warnings. Across 20,712 sampled skinned poses, minimum geometry clearance is 1.59 mm, maximum gait stance drift is 0.516 mm and rigid segment-length error stays below 0.073 mm. Additional exported-motion checks verify expected gait support groups, both sprint flights, fore-before-hind jump events and ground anchors (worst drift 0.606 mm). Hip compression follows the chest by 51–61 ms for K9 and 41 ms for Cheetah. Geometry budgets, node/socket interfaces and original clip durations match the saved baseline. Source reach/floor checks also pass. Blender sheets and Chromium WebGL desktop/mobile views were visually inspected; browser tests cover all eighteen clip controls, tier/encoding combinations, contact timelines and seven-pose controls. No FPS claim.

Added `docs/ANIMATION-REFERENCE-WORKFLOW.md` and a working shared pattern evaluator: reference packet → annotated events/poses → reusable motion pattern → rig adapter → exported validation → viewer review. Interpretation is currently manual. A video frame/event annotation tool, reviewed pattern library and optional pose-estimation assistance are future work. Consuming-game terrain/collision, arbitrary blends, root-motion transfer, r160/release gltfpack, camera thresholds and reference-phone acceptance remain pending.

https://motionzoo.net/dog_walk_gaits/

https://motionzoo.net/making_cat_jump/

## 26 October 2026 / Quadruped animation review and pending polish

User review: the Mechanical Cheetah and RECKON K9 are generally working well; the cheetah's `Pounce` and dog's `Jump` need further refinement. Record both as pending animation polish. This review does not change the exported clips or their validation results.

The next pass should use complete real-animal takeoff-to-landing footage to refine weight transfer, individual paw release and touchdown timing, body trajectory, leg tuck/reach, and landing recovery. Prefer a clear side view plus a front or three-quarter view, with the full animal and floor visible, known frame rate and playback speed, and several repetitions. Match the intended action: a short targeted feline pounce versus a standing canine hop or running obstacle jump. The existing cat-walk reference remains useful for gait but does not supply jump timing.

Reference lead: the authors' DogJumpingData repository supplies supplementary videos and motion data for obstacle jumps: https://github.com/Senwei-Huang/DogJumpingData . These references have not yet been incorporated into the animations.

## 26 October 2026 / C-07 Mechanical Cheetah and feline motion study

Created a separate ochre, ivory and graphite feline robot from the supplied C-07 concept. The 51-joint rigid armor rig has a flexible lumbar/chest/pelvis assembly, independent sliding scapulae, wrists and hocks, four-digit paws and an eight-section tail. Six clips cover watch, walk, stalk, rotary gallop, sit and pounce. The local cat-walk model was inspected for timing and shoulder movement; its geometry, textures, rig and keys were not copied or redistributed.

The gallop has sequential fore contacts, gathered flight, sequential hind contacts and extended flight. Four viewer phase buttons expose those poses in a side view. Measured chest–pelvis chord changes from 0.670 m gathered to 0.778 m extended, with 1.801 m fore–aft paw span in extended flight. Walk/stalk retain at least two/three stance paws. A hind-paw lateral transition was smoothed before touchdown to remove stance drift. Motion remains authored flat-floor kinematics, not a force simulation.

Detailed/game/static-distance tiers contain 62,720 / 12,760 / 2,848 triangles, six / six / one mesh draws and 2,671,008 / 1,233,736 / 232,288 plain bytes. Game and distance budget targets pass. All 54 engine-facing nodes and seven sockets persist across tiers. D0 intact only; LOD2 is static and must not replace animated gameplay. Manifest records hashes, dimensions, clip durations and runtime speeds; optional decoded Meshopt files and rendered motion sheets are marked derived.

Six plain/decoded files pass zero-error/zero-warning glTF validation. At 120 Hz, 6,456 full-geometry pose samples plus intermediate joint checks confirm floor clearance, continuous loops, flight poses, rigid segment lengths and planted stance. Worst stance drift is 0.516 mm, minimum floor clearance 1.59 mm, and worst segment-length error 0.059 mm. Blender and Chromium WebGL views were visually reviewed. Browser tests exercise all clips, gallop phase controls, all tier/encoding combinations, inspection toggles, travel and desktop/mobile framing. No FPS claim.

Added `mechanical-cheetah/` to the shared Workshop navigation/gallery. Requested model and feline clips are complete. Pending consuming-game work: terrain/contact and collision adaptation, animation blending and root-motion transfer, r160/release gltfpack verification, game-camera/LOD thresholds and reference-phone acceptance. Source, motion notes and reproducible builders are in the committed hand-off.

## 26 October 2026 / RECKON K9 articulated recon dog

Created a separate mechanical canine from the supplied K9-RECON reference: long camera muzzle, pointed folding ears, graphite/titanium armor, battery cassettes, paired radio antennas, servo legs, three-digit paws and a segmented tail. Includes a 36-joint rigid skin and eight named clips: alert, walk, run, sit, full roll, pickup-and-return fetch, give paw and jump. The Blender master keeps editable actions; source generation analytically solves paw targets and exports sampled motion. Reckon-Guard remains a separate drone.

Detailed/game/static-distance tiers contain 25,884 / 9,732 / 2,484 triangles, six / six / one mesh draws, with full measured bytes, hashes, stable nodes/sockets and LOD policy in `assets/reckon-k9/manifest.json`. D0 intact only. Plain GLBs are authoritative; optional Meshopt copies and rendered reviews are marked derived. The distance tier is a standing map/loading silhouette; retain game tier during animation.

Six plain/decoded exports pass zero-error/zero-warning glTF validation. Across 6,344 pose samples, geometry stays above the floor, loop seams remain continuous, maximum planted walk/run drift is 0.33 mm and limb-length error stays below 0.08 mm. Fetch sockets meet the separate prop at attach/release and the jump has four airborne paws. Blender renders and Chromium WebGL views were visually reviewed; browser checks exercise eight clips, six tier/encoding combinations, timeline, playback speed, skeleton/wireframe, travel and mobile layout. No FPS claim.

Added `reckon-k9/` to the shared Workshop navigation/gallery with a motion lab, camera presets, detailed/game/distance controls, downloads and rig notes. Requested modeling and animations are complete. Pending consuming-game work: terrain/contact and collision integration, animation state transitions, r160/release gltfpack verification, camera/LOD thresholds and reference-phone acceptance.


## 22 October 2026 / Unpredictable lure speed bursts

The orange lure cruises at 0.65 m/s and occasionally accelerates toward 1.8–3.0 m/s for 1.2–2.8 seconds, with randomized intervals and slight changes of escape direction. Ridgeback aggression responds to lure speed and separation with a perception delay, while retaining limited acceleration and anchored gait. It eases back after bursts without stopping pursuit. The status reports lure speed and active bursts.

Startup and 600 pursuit-frame checks pass; a seeded 120-second run includes 14 bursts, reaches 2.885 m/s lure speed and 0.830 m/s mech speed, and retains planted-claw stability. These are procedural checks, not live browser visual verification.

## 22 October 2026 / Ridgeback startup cache fix

Versioned the shared gait runtime and pursuit imports to avoid mixing cached pre-gait modules with the new viewer. Added a caught dynamic startup import so module failures appear in the status instead of leaving the loading message. A Node startup harness using the actual GLB passes initialization and 600 pursuit frames with rendering/DOM adapters; it does not verify WebGL output. Continuous pursuit regression checks also pass.

## 22 October 2026 / Continuous pursuit and visible lure

Enlarged the orange lure, used an unlit orange material and added a ground ring. Follow framing now includes both actors. Lure mode hides the four-second scrubber and displays elapsed simulation time; pursuit continues indefinitely with variable aggression instead of stopping to rescan. The ball selects destinations ahead of the mech. Original walk and clip inspection retain their four-second cycles.

A 120-second seeded run passes continuous movement, aggression changes and planted-claw checks. Live rendering could not be reviewed: no browser is available in this session.

## 22 October 2026 / Ridgeback lure detection and pursuit

Added a separate autonomous viewer mode with a moving orange lure, scanning/detection pauses, variable pursuit bursts and deliberate settling. Aggro adjusts cadence; acceleration and turn speed are limited, root travel follows gait phase, and world-space claw anchors prevent stance sliding while steering. The mech finishes recovering its feet before resting. Pause and Replay control both actors; original walk/clip/drop inspection remains available. Source GLBs and their damage/LOD exports are unchanged.

A seeded 120-second runtime check passes all four behavior states, full stops and planted-claw stability, reaching 0.763 m/s at default aggression. Browser visual review remains pending.

## 22 October 2026 / Ridgeback anchored heavy walk

Reworked MX-06 walking around 72% planted stance, overlapping tripod support, deliberate claw recovery and continuous foot velocity at touchdown. Added hull heave, pitch, roll and a forward pulling surge, with level claws solved against the moving body. Viewer defaults to walking across the ground grid with a following camera; travel can be disabled for in-place inspection. D2 retains a shorter, lower gait; D3 and distance tiers remain static.

Rebuilt detailed/game plain and derived Meshopt clips, including body motion at 60 Hz. Root translation remains game-driven: 0.27778 m/s healthy, 0.125 m/s damaged at normal playback. All 24 plain/decoded exports validate; dense stance-tip checks, continuous loop checks, hydraulics and exported clip interpolation pass (maximum sampled clip foot error 1.69 mm). Original airdrop, Heavy Rain and FEIDS deployment regression checks pass. Live browser motion review remains pending; no performance claim.

## 22 October 2026 / Upward shield heat ripples

Reversed the FEIDS-26 thermal wave phase so heat ripples travel from the bottom leading shield toward the top (local -Z in nose-down flight). Preserved the heat colours, intensity and cooldown.

## 22 October 2026 / Longer spindle and stronger blue entry heating

Stretched FEIDS-26 by 40% along its axis to 20.16 m, retaining the 7.5 m width, symmetric pointed taper, four matching quarters and existing cargo sockets. Updated plot reservation to 8 × 22 m and rebuilt D0–D3 detailed/game/distance and derived Meshopt exports. Triangle/draw budgets remain unchanged; packed cargo minimum sampled clearance is now 0.808 m.

Strengthened the lower-tip bow glow and replaced narrow cone flames with 24 bright blue ribbons following the shield exterior and streaming upward. Added optional viewer-only shield heating: outer black surfaces glow toward the tip, then cool on the detached debris; cold GLB materials remain unchanged. Regenerated shape review images. Export and rig checks pass; live browser review of the thermal shader remains pending.

## 22 October 2026 / True spindle profile and settled-trio pause

Reshaped FEIDS-26 into a symmetric fusiform spindle with a continuously tapering convex profile and pointed ends. Removed the cylindrical centre and rounded end-cap silhouette while preserving the four equal sections, grey/black finish, sockets and damage/LOD contracts. Healthy packed cargo retains 0.233 m minimum sampled shell clearance. Rebuilt and validated all exports, with unchanged triangle/draw budgets.

Extended the cinematic to 28 seconds. The camera follows the first three mechs into their landings, then holds on the fully grounded trio for 2.5 seconds after the third touchdown at 14.0 s. The ground-level camera move now runs from 16.5 to 18.0 s; the laggard lands at 19.23 s. Added a Trio landed phase jump and checked that all three landed mech bounds remain in the wide frame. Regenerated closed-spindle, exploded-shell and ground-camera proof renders. Live browser playback review remains pending.

## 22 October 2026 / Symmetric FEIDS shell and ground-level laggard finale

Replaced the asymmetric silhouette with an axially symmetric oblong shell and four identical quarters, grey above and black below in entry attitude. Removed the yellow telemetry mesh while preserving its lookup node. Added stronger seeded, three-axis debris motion: each replay varies, while `?play=1&seed=26` and timeline scrubbing remain reproducible. Plain and decoded Meshopt exports rebuilt for D0–D3; D0 game is 1,568 triangles, four draws and 126,420 bytes.

Extended deployment to 24 seconds, with shell separation at approximately 300 m, reused Heavy Rain heat trails during the longer mech descent, and touchdowns at 13.00, 13.43, 14.00 and 16.23 s. The camera lowers to 20 cm before the laggard arrives; the closest claw is 81 cm from the lens and remains in frame. Reduced last-impact smoke to preserve the silhouette. Rendered and inspected the exploded shell and ground-camera impact frame. Validation passes for 24 plain/decoded exports, 492 clip samples, 5,768 landing poses, packing, symmetry and repeatable RNG. Live browser motion review remains pending; no FPS claim.

## 22 October 2026 / FEIDS shield heating and violent separation

Simplified FEIDS-26 to smooth oblong shell quarters with plain ceramic surfaces and dark leading shields; removed tile patchwork, ribs and studs. Game shell now has 1,312 triangles in five draws (122,768 bytes), down from 4,848 triangles; distance is 736 triangles in one draw. These are geometry measurements, not an FPS claim. Rebuilt all damage/detail exports and derived Meshopt files.

Entry stays nose-down with white-blue heat on the bottom shield. A brief controlled white flash marks each sudden split, followed by shell drag separation and tumbling above the faster-falling mechs. Four distinct landing sites and release delays produce impacts at 9.85, 10.03, 10.30 and 10.48 seconds, each with leg recoil, smoke, cracks and a camera kick. Updated phase controls and regenerated the Blender review. Plain/decoded validation passes; maximum decoded detached-shell clip drift is 5.1 mm. Live browser motion review remains pending.

## 22 October 2026 / FEIDS-26 interplanetary cargo delivery

Added a separate linked FEIDS-26 entry: 14.3 m fusiform shell with four separating quarters, two 75%-scale folded Ridgebacks packed in tandem, and a 15-second scene showing two capsules releasing four mechs. Includes hot atmospheric entry, shell separation, leg unfolding, braking jets and heavy landings. Packed cutaway and split-shell inspection, D0–D3 shell damage, detailed/game selection and immersive autoplay link are available. Original Ridgeback exports remain unchanged.

Twelve plain and twelve derived Meshopt GLBs validate with zero errors/warnings after decoding; 492 clip samples and 902 cargo landing poses pass. Measured minimum healthy shell clearance is 0.247 m over 66,296 cargo vertices; conservative tandem bounds leave 0.313 m between mechs. D0 game shell: 4,848 triangles, five draws, 280,584 bytes; static distance: 880 triangles, one draw, 63,420 bytes. Generated and visually inspected a Blender review render; live browser cinematic review remains pending. This is a deployment presentation prototype, not a ballistic, thermal or interplanetary navigation simulation.

## 22 October 2026 / Direct cinematic playback link

Added `ridgeback-drop/?play=1` to open Heavy Rain directly in an unobstructed full-viewport presentation and start playback once models load. User input or completion restores controls. Native fullscreen remains available through Play/Replay because browsers require a user gesture. Added the direct link to the scene controls and documented the URL.

## 22 October 2026 / Clear cinematic landing and minimal playback HUD

Moved the Heavy Rain rock field behind the landing zone to clear the low camera approach. Replaced the bottom HUD with compact top-right Play/Replay and a slim timeline; extra scene controls and diagnostics expand on demand. Playback now starts on user action and requests fullscreen, with a full-viewport fallback. Navigation and overlays hide during playback and return at completion or user input. Input reveals controls without interrupting the timeline. Original assets and drop choreography unchanged.

## 22 October 2026 / Heavy Rain cinematic deployment

Added a separate `ridgeback-drop/` scene: one KORP, three 75%-scale Ridgebacks, staggered 180 m releases and five-second accelerating falls, stylized hot trails, short braking pulses, distinct headings, heavy hydraulic recoil, spreading cracks and smoke. A 13-second procedural one-shot provides phase jumps, slow motion, optional camera shake, free orbit and detailed/game mesh selection. Original models, damage states and baked drop clips remain unchanged. Scene manifest records source hashes/bytes and geometry budgets; rendered metrics include VFX. Tested 4,686 poses across both animated tiers with planted claw contacts and safe piston travel. No FPS claim; cinematic effects are presentation-only, not a terrain or atmospheric simulation.

Browser review limitation: Safari loaded the scene resources but displayed a blank content area for both this scene and the unchanged Ridgeback viewer; final camera/VFX visual review remains pending.

## 22 October 2026 / Ridgeback outboard pods and heavy airdrop

Moved the missile pods outward and aft, raised their supports and added outward cant plus steeper elevation. Added bracing and a small underbody braking nozzle. Healthy pod/gun bounds and forward missile paths pass 650 sampled aiming checks. All damage/LOD exports rebuilt with stable existing node names plus new deployment, outboard-pod and braking-jet nodes.

Added the seven-second one-shot `Airdrop_Land` to D0–D2 detailed/game GLBs: sling release at 0.6 s, braking burn at 1.6 s, touchdown at 2.6 s with residual 2 m/s vertical speed, 0.64 m suspension compression, small rebound and damped settling. D3 and distance tiers remain static. The viewer reuses the full-scale KORP as a separate carrier, with sling cables, a short ventral jet, bounded dust and brief camera shake. Added Release/Brake/Impact/Settled review buttons and optional cinematic framing. Safari review confirmed the sling release framing, ventral braking plume and compressed touchdown pose. Carrier and particles are not merged into mech exports.

All 24 plain/decoded Meshopt files pass base validation. Added 5,052 procedural deployment poses and 1,692 decoded landing-clip checks: no below-ground claw samples, minimum piston overlap 0.1377 m, maximum clip foot error 1.95 mm, and a clean parked endpoint. Existing walk checks pass. Export sizes, hashes, new sockets, one-shot metadata and root-motion ownership are updated in the manifest/README. Physics/contact integration and game acceptance remain pending; no FPS claim. Original KORP and rover assets are unchanged.

## 21 October 2026 / MX-06 Ridgeback mech prototype

Created the separate [MX-06 Ridgeback viewer](../ridgeback-mech/) from the supplied concept: exactly six hydraulic legs, three per side, three spike claws per foot, one rotary minigun, one laser and two six-tube missile pods. Includes layered sand/graphite armor, protected hoses, reconnaissance sensors, joint guards and amber identification details. D0 intact, D1 dented/scuffed, D2 breached hull and buckled shin with reduced gait, D3 lowered/stripped disabled wreck. Original asset families remain unchanged.

Exported 12 authoritative plain GLBs plus 12 derived Meshopt copies. D0 detailed/game/distance: 19,748 / 7,888 / 2,920 triangles, 38 / 38 / one draw and 1,159,236 / 663,856 / 199,480 bytes. One material throughout. Game meets the 25k articulated-unit triangle target; distance meets 3k/one draw/250 KB. No FPS claim.

D0/D1 detailed and game tiers include a four-second `Walk_Cycle`; D2 includes `Damaged_Walk_Cycle`. Alternating tripod support, 60% stance duty, ankle heading compensation and endpoint-driven pistons are available as procedural controls too. Weapon/sensor aiming is excluded from baked gait. Distance and D3 have no walking clips. All 24 exports pass decoded glTF, geometry/hash and stable-name/socket checks. 1,296 procedural poses and 384 decoded clip samples retain three or more planted feet and 0.1545 m minimum piston overlap; maximum clip foot error is 1.30 mm. Planted spike tips pass root-motion stance checks; D3 ignores movement commands.

Added measured manifest, integration notes, attribution, rendered geometry previews and derived editable Blender review assembly. Viewer includes clip/procedural comparison, damage/LOD/encoding switches, aim controls, contact markers and download links. Safari verified procedural and exported-clip playback, and D0–D3 Blender renders were visually reviewed. Pending: game terrain/contact physics, articulated collision, firing integration/clearance and mobile acceptance. This is a game-oriented geometric prototype, not a photoreal textured asset.

## 20 October 2026 / R-47X-S open wheel clearance

Removed the white front mudguards and rear tandem canopies from all R-47X-S damage states and LODs to eliminate their interference at extreme suspension bias. Removed matching fender debris and collider, retaining their node/socket names as compatibility lookups; five debris fragments remain. Rebuilt all 24 plain/derived exports, measured manifest/README and Blender preview. All validation and 960 damper poses pass. Original R-47X and XB-12 remain unchanged. Physical terrain/collision integration and game acceptance remain pending.

## 20 October 2026 / R-47X-S swing-arm suspension derivative

Pushed completed XB-12 history through `75d1b82`, then created the separate [R-47X-S viewer](../recon-rover-s/). The six-wheel R-47X body, thrusters, displays and damage system are retained, with boxed swing arms and six XB-12-style endpoint-driven telescopic dampers. Chassis-fixed upper anchors and arm-fixed lower anchors keep barrels and rods attached through suspension, steering and chassis motion. Added suspension isolation in the viewer. Original R-47X and XB-12 assets remain untouched.

Includes D0–D3 at all three tiers, 12 plain GLBs and 12 decoded/validated Meshopt derivatives. D0 detailed/game/distance: 10,332 / 5,084 / 2,748 triangles, 49 / 49 / one draw and 759,324 / 419,656 / 218,860 plain bytes. All exports pass glTF/geometry/name/socket checks; 960 sampled decoded poses retain damper endpoints with at least 0.0507 m piston overlap. Existing localized damage, gas leak and debris tests pass. Game tier meets the 25k articulated-unit triangle target; no FPS claim. Distance is static and one material.

Added generated preview, editable Blender review assembly, manifest/integration notes and catalogue route. Pending: physical terrain/contact/collision integration and game/mobile acceptance. Suspension is an engine-driven visual rig, not a physics solver.

## 20 October 2026 / XB-12 D0–D3 damage series

Added four whole-rover states to the [XB-12 viewer](../xb12/): D0 intact, D1 battered, D2 component damage and D3 disabled wreck. Damage includes folded/scuffed armor, buckled arms and rods, crushed tire profiles with missing treads, stripped wreck trim and a deformed/drooped rear sensor. D2 reduces FL/RR wheel drive and travel to 40%, front-left steering to 50%, and sensor yaw to ±60°. D3 ignores drive/steering commands, locks suspension and parks the sensor; selected sentries remain separate attachments, visibly dimmed and marked offline. The front mount and payload sockets remain fixed across states.

Generated 12 plain GLBs and 12 derived Meshopt exports. All 24 pass glTF validation with zero errors/warnings, geometry/hash/name checks, socket parity per damage state and 240 sampled poses, plus wreck command-invariance checks. D0 and D1 game tiers are 5,948 triangles / 19 draws; D2 is 5,756 / 19; D3 is 4,556 / 19. Distance tiers remain one draw at 2,204–2,348 triangles. Per-file bytes and hashes are in the manifest and README. All 33 sentry-fit checks still pass. D0 exports remain byte-identical to the preceding revision. Original R-47X and sentry assets remain unchanged.

Added state selection with preserved equipment choice, damaged capability controls, D1–D3 rendered previews and integration notes. Safari verified D0→D3→D2 switching, locked wreck controls, an offline Rotor T2 and restored attachment materials on leaving D3. Earlier intact revision preserved at `02eed85`. Pending: localized damage, continuous collision/terrain physics, weapon firing/elevation clearance and game/mobile acceptance. This completes the requested damage series, not those separate integrations. No FPS claim.

## 20 October 2026 / Rover-proportioned sentry sizes

Replaced the overly restrictive 0.34 m whole-weapon radius fit with rover-relative width, height and barrel-reach limits. Railgun T3 is now 56.5% of original scale instead of 10.6% (approximately 5.3× larger); all 33 sentry choices use the new sizing rule. Widened the mounting plate to 1.12 × 1.40 m, allowing barrels to overhang. The size slider still adjusts 60–100% of each fitted size.

All six rover exports and sampled suspension poses pass validation, and all 33 loaded game sentries pass width/height/reach/seating checks at both slider limits. Rover geometry counts remain 10,684 / 5,948 / 2,348 triangles and 19 / 19 / one draw; updated plain sizes are 604,004 / 369,196 / 134,096 bytes. Original sentry assets are unchanged. Full bearing/elevation/firing clearance is now explicitly pending for the larger overhanging weapons; the earlier circular footprint claim no longer applies. Updated preview, Blender review assembly, manifest and runtime notes.

## 20 October 2026 / Longer XB-12, crowned underside and selectable front sentries

Lengthened the XB-12 body and wheelbase 25% along Z. The upper ridge now carries through the underside, with a raised central belly and sloped ends instead of a flat bottom. Moved the hexagonal telemetry head to the rear and added a level `SOCKET_SENTRY` at the front. The viewer offers Empty mount and all 33 existing sentry variants (11 families × T1–T3), fitted uniformly at reduced scale, with size and bearing controls. Selection follows LOD and encoding; equipment remains separate from the plain rover exports. Original R-47X and sentry files are unchanged.

Rebuilt detailed/game/static exports and derived Meshopt copies: LOD0 10,684 triangles / 19 draws / 603,964 bytes; LOD1 5,948 / 19 / 369,152; LOD2 2,348 / one draw / 134,056. All six exports and 60 rig poses pass validation. Actual geometry from all 33 game-tier sentries passes mount seating, circular footprint and height checks at both size limits. Safari verified front-mount Railgun T3 selection. Updated Blender assembly, preview, manifest and integration notes; earlier shape preserved at `13fafb4`.

Pending: continuous vehicle collision, physical terrain contact, weapon elevation/recoil/firing clearance, damage states and game/mobile profiling. No FPS claim.

## 20 October 2026 / XB-12 shallow peaked hull

Changed the [XB-12](../xb12/) from a flat central deck to the reference-inspired shallow longitudinal peak: the centre rises to 1.48 m, with front and rear roof slopes of approximately 16.7°. The wheel shoulders now slope toward the ends at approximately 12.4°; deck hatches, ventilation panels, fasteners and protective rails follow the slopes. Raised the hexagonal sensor assembly 0.24 m and updated its manifest sockets; the payload socket now sits on the rear deck at Y 1.31 m. Wheel and suspension pivots are unchanged.

Rebuilt detailed/game/static tiers and derived Meshopt files: LOD0 10,604 triangles / 19 draws / 600,076 bytes; LOD1 5,868 / 19 / 365,252; LOD2 2,268 / one draw / 130,168. All six exports pass validation and the 60 sampled rig poses. Updated Blender assembly, preview and runtime notes. Prior version preserved at `55823e0`; the R-47X remains untouched. Full continuous collision, terrain physics, damage states and game review remain pending.

## 20 October 2026 / XB-12 rugged armor and hex-only sensors

Revised the separate [XB-12](../xb12/) from the supplied military rover references: connected armored wheel shoulders replace the light guards, with layered flank plates, maintenance panels, guarded lamps, recovery fittings, wider split-tread tires, reinforced swing arms and ribbed damper housings. The palette is muted olive-gray with dark hardware. Removed the round camera eyes and top lidar cap; camera, radar and lidar apertures now use the sensor sphere’s hexagonal faces. Existing sensor socket names are retained but their face positions are revised in the manifest; suspension pivots and mounts are unchanged.

Rebuilt D0 LOD0 (10,528 triangles / 19 draws / 596,808 bytes), LOD1 (5,872 / 19 / 365,500) and static LOD2 (2,272 / one draw / 130,404), plus optional derived Meshopt copies. All six pass glTF validation with zero errors/warnings, geometry/hash/name/socket checks and 60 sampled suspension poses. Updated the derived Blender assembly, preview and integration notes. The earlier XB-12 remains available in commit `64f1612eaa1d444dab0638c8d287c112f66d6f1d`; R-47X assets remain untouched.

Pending: continuous collision clearance, physical terrain contact, D1–D3, sensor coverage and game/mobile profiling. No FPS claim.

## 20 October 2026 / XB-12 four-wheel suspension prototype

Created the separate [XB-12 Terrain Scout](../xb12/) with four independently animated swing arms, chassis-fixed damper tops and sliding rods, a shorter wedge hull, supported wheel guards and a raised hex-faceted sensor sphere carrying four radar panels, stereo cameras and top lidar. The existing R-47X models, exports, generator and runtime are unchanged. The previous suspension study was exploratory; implementation now belongs to XB-12.

Added a four-second articulation/landing viewer with manual per-wheel travel, steering, sensor yaw, mount markers, camera controls and plain/Meshopt tier selection. D0 exports include detailed LOD0 (7,080 triangles / 19 draws / 396,316 bytes), articulated LOD1 (3,856 / 19 / 231,164) and static LOD2 (2,688 / one draw / 150,636). Optional compressed copies are marked derived. All six exports pass glTF validation with zero errors/warnings, geometry/hash/name/socket checks and 60 sampled kinematic poses; damper overlap remains at least 0.118 m. Added procedural source, derived editable Blender assembly, rendered preview, manifest and integration notes. No production clips are baked and no FPS claim is made.

Pending: continuous collision clearance, game terrain/contact/physics and independent wheel speeds, sensor coverage, D1–D3 and localized damage, mobile and game-camera review. The preview is art-directed suspension motion; the lowered test floor does not represent solved wheel contact. Hand-off folder: `assets/xb12/` at this commit.

## 20 October 2026 / Rover animated suspension options

Inspected the R-47X wheel generator and runtime and recorded an [animated suspension study](../research/recon-rover/suspension-options.md). Existing wheels have independent rotating pivots, but arms and dampers are rigid combined meshes driven by procedural waves. Compared a telescopic-damper retrofit, double wishbones, trailing arms and rocker-bogie. Recommend prototyping one front swing-arm station with chassis-fixed upper damper mounts, sliding rods and independently driven steering/spin.

Documented the current travel sign convention, proposed animation and terrain/physics interfaces, damage-swap changes, recording/game/static-tier requirements and review controls. This is exploration only; no GLBs or runtime behavior changed. Pending: one-station animation and clearance review, selection of the final mechanism, six-wheel damage/LOD implementation, measured exports and game integration.

## 18 October 2026 / R-47X 6x6 unmanned reconnaissance rover — graduated D0–D3 and 19-zone localized damage, D2 cold-gas leak and convex collision proxies

Expanded the [R-47X Reconnaissance Rover viewer](../recon-rover/) (`assets/recon-rover/`) to implement the [R-47X damage asset brief](../research/recon-rover/rover-damage-asset-brief.md): graduated physical damage states (`D0` Intact, `D1` Battered, `D2` Component Damage, `D3` Disabled Wreck) across `LOD0`–`LOD2` AND zero-reload, leak-free in-place localized part/zone damage (`applyLocalizedDamage`) across **19 separately selectable zones** (`FRONT_BUMPER`, `REAR_PANEL`, `FLANK_NEG_X`, `FLANK_POS_X`, `SENSOR_MAST`, six `WHEEL_FL..RR` + suspension stations, and eight `NOZZLE_V_FL..L_RR` gimbals). Documented the signed-X vs. rear chase-camera convention (`+Z` forward, `+Y` up; `-X` left flank appears on **screen-right** from the `-Z` rear chase camera; `+X` right flank appears on **screen-left**). Added six bounded `D2`/`D3` detachable debris fragments (`DEBRIS_FRONT_BEAK`, `DEBRIS_FLANK_NEG_X`, `DEBRIS_FENDER_POS_X`, `DEBRIS_WHEEL_RIM_FL`, `DEBRIS_SENSOR_VISOR`, `DEBRIS_NOZZLE_BELL` with `SOCKET_DEBRIS_*` attachments), three `D2` COPV manifold cold-gas leak sockets (`SOCKET_GAS_LEAK_NEG_X`, `SOCKET_GAS_LEAK_POS_X`, `SOCKET_GAS_LEAK_REAR`), a separate `DISPLAY_CRACK_OVERLAY` mesh so the four live UV-mapped onboard telemetry displays survive across `D0`–`D3`, and 26 named convex collision proxies (`convex_box` / `convex_cylinder`).

Authored 12 plain source-of-truth GLBs (`lod{0,1,2}/r47x_recon_rover_d{0,1,2,3}_lod{0,1,2}.glb`) plus 12 optional derived Meshopt copies (24 exports total) with zero baked clips (`clips: []`). Measurements: `D0` (`LOD0` 8,652 tris / 37 draws / 637,592 B; `LOD1` 4,796 tris / 37 draws / 383,848 B; `LOD2` 2,772 tris / 1 draw / 215,964 B), `D1` (`LOD0` 8,616 tris / 37 draws / 635,616 B; `LOD1` 4,760 tris / 37 draws / 382,184 B; `LOD2` 2,736 tris / 1 draw / 213,920 B), `D2` (`LOD0` 7,960 tris / 37 draws / 590,376 B; `LOD1` 4,640 tris / 37 draws / 373,444 B; `LOD2` 2,616 tris / 1 draw / 204,204 B), and `D3` (`LOD0` 6,992 tris / 37 draws / 521,292 B; `LOD1` 4,616 tris / 37 draws / 372,012 B; `LOD2` 2,664 tris / 1 draw / 208,536 B). All 24 plain and decoded Meshopt files pass glTF validation with zero errors, warnings or degenerate triangles, and all 107 engine and socket lookup names (`ENGINE_NODES`) retain exact cross-tier and cross-state parity. No FPS claim is made.

Updated the viewer with whole-rover `D0`–`D3` presets, localized impact presets (`Front-Left Impact`, `Left Flank COPV Breach`, `Rear Bulkhead & Thruster Shunt`), a 19-zone localized damage selector that swaps zone geometries in-place without network reloads or GPU leaks, a `D2` cold-gas leak toggle and intensity slider (`0–1`), a detachable debris toggle, and a live 26-collider wireframe overlay. Game-owned driving/physics integration, release gltfpack and reference-phone profiling remain pending. Hand-off: this commit plus `assets/recon-rover/`.

## 18 October 2026 / R-47X 6x6 unmanned reconnaissance rover — articulated steering, 8-nozzle gimbals, mist helper and NASM FDAI displays

Updated the [R-47X Reconnaissance Rover viewer](../recon-rover/) (`assets/recon-rover/`) and [6x6 industrial concept sheet](../research/recon-rover/concept-01.png) (`research/recon-rover/concept-01.json`) in response to [Stalheart rover lab feedback](../research/recon-rover/rover-3d-team-feedback.md). Separated all six chevron-treaded wheels onto independent axle-spin pivots (`WHEEL_SPIN_FL..RR`, `+X`), nested beneath hub-centered steering pivots (`WHEEL_STEER_FL..RR`, `+Y`, front steering clearance `±34°`) and per-wheel wishbone suspension pivots (`SUSP_PIVOT_FL..RR` + `SUSP_ARM_FL..RR`) so suspension travel (`-0.12 m` to `+0.14 m`) remains independent of steering and spin with zero gaps or clipping. Separated all eight cold-gas nozzles into individually articulated 2-axis gimbals (`GIMBAL_V_FL..RR`, `GIMBAL_L_FL..RR` -> `THRUSTER_*` -> child exit sockets `SOCKET_THRUSTER_*` with local `-Y` exhaust axis and documented mechanical limits). Preserved `SENSOR_MAST_YAW` (continuous 360° `+Y`) and `OPTICS_HEAD_PITCH` (`-38°..+28°` `+X`). Added four UV-mapped, separately addressable emissive onboard display surfaces: orange speed on the left rear wheel cover (`DISPLAY_SPEED_LEFT`), cyan vertical thrust on the right rear wheel cover (`DISPLAY_THRUST_RIGHT`), N2 COPV gas reserve on the rear panel (`DISPLAY_GAS_RESERVE_REAR`), and an Apollo [NASM FDAI-inspired](../research/recon-rover/nasm-fdai-reference.jpg) codified attitude/rate/height panel on the rear black deck (`DISPLAY_FDAI_TELEMETRY_PANEL`).

Authored three plain intact D0 GLBs (`lod0/r47x_recon_rover_d0_lod0.glb`, `lod1/r47x_recon_rover_d0_lod1.glb`, `lod2/r47x_recon_rover_d0_lod2.glb`) plus optional derived Meshopt copies with zero baked vehicle movement (`clips: []`). Measurements: LOD0 9,176 triangles / 26 draws / 650,216 plain bytes (172,484 Meshopt); LOD1 5,120 triangles / 26 draws / 384,984 plain bytes (117,416 Meshopt); static LOD2 2,712 triangles / 1 draw / 203,012 plain bytes (70,064 Meshopt). All 82 engine and socket lookup names (`ENGINE_NODES`) remain dot-free and identical across LOD0, LOD1 and LOD2; plain and decoded Meshopt exports pass glTF validation with zero errors, warnings or degenerate triangles. No FPS claim is made.

Delivered the reusable Three.js cold-gas mist particle and live telemetry display helper (`assets/recon-rover/thruster-fx.js` + `assets/recon-rover/cold-gas-puff.png`) with bounded particle pools (`320` mist + `96` optional ground dust particles), immediate ignition, short-lived pale dissipation tails (`0.16–0.34 s`), per-nozzle intensity (`0–1`), an effects-off toggle, and live procedural canvas rendering for all four onboard displays. D1–D3 damage states, game-owned driving/physics integration, release gltfpack and reference-phone profiling remain pending. Hand-off: this commit plus `assets/recon-rover/`.

## 18 October 2026 / DSC-01 celebration disco ball and Stålheart gantry diorama

Added the standalone [DSC-01 Celebration Disco Ball viewer](../disco-ball/) (`assets/disco-ball/`) and the [Stålheart Celebration Disco Gantry Diorama](../stalheart-disco/) (`assets/stalheart-disco/`) for an in-game diegetic congratulation scene. The standalone `8 × 8 m` rig pairs a `2.7 m` faceted mirror sphere with an octagonal four-spotlight halo, a counter-rotating four-projector laser turret ring, optional translucent laser beam cones, a top pendulum pivot (`DISCO_PENDULUM_PIVOT` at `SOCKET_GANTRY_HOOK`) and an independently hideable four-leg floor cradle (`STANDALONE_CRADLE`).

Authored three plain intact D0 GLBs (`lod0/disco_ball_d0_lod0.glb`, `lod1/disco_ball_d0_lod1.glb`, `lod2/disco_ball_d0_lod2.glb`) plus optional derived Meshopt copies. Standalone measurements: LOD0 5,876 triangles / 8 draws / 645,800 plain bytes (207,052 Meshopt); LOD1 3,244 triangles / 8 draws / 361,576 plain bytes (122,152 Meshopt); static LOD2 2,244 triangles / 1 draw / 246,976 plain bytes (76,872 Meshopt). Both game and distance tiers meet the landmark budget targets. All 27 engine and socket lookup names remain dot-free and identical across LOD0, LOD1 and LOD2; plain and decoded Meshopt exports pass glTF validation with zero errors, warnings or degenerate triangles.

The Stålheart congratulation diorama reuses the canonical intact D0 Stålheart (`assets/terraformer/terraformer_3000_d0.glb`, `terraformer_3000_d0_lod1.glb`, `terraformer_3000_d0_lod2.glb`) and canonical DSC-01 Disco Ball by SHA-256 reference without duplicating or mutating source binaries. In LOD0 and LOD1, Stålheart raises its vertical tool lift and centers its carriage inside the 36 m portal arch, hides `STANDALONE_CRADLE`, locks `SOCKET_GANTRY_HOOK` directly to `EXTRUSION_TIP` (`0.000 m` coupling drift across 64 sampled frames of the 16-second `Stalheart_Celebration_Cycle`), and swings the suspended balance disco ball above celebrating MÖRK and ISAO units with at least `6.540 m` ground clearance (`3.214 m` minimum overhead clearance above the guests). Core diorama active counts (Stålheart + suspended DSC-01): LOD0 170,788 triangles / 789 draws; LOD1 10,222 triangles / 17 draws; static LOD2 4,417 triangles / 2 draws. No FPS claim is made.

Included procedural source, runtime controllers, validation reports, derived editable Blender review assemblies (`source/blender/disco-ball.blend`, `source/blender/stalheart-disco.blend`) and rendered previews. Game-camera integration, D1–D3 damage states, release gltfpack and reference-phone profiling remain pending. Hand-off: this commit plus `assets/disco-ball/`, `assets/stalheart-disco/` and `assets/terraformer/`.

## 12 October 2026 / Nine-dome city and four working squares

Expanded the family with habitat, research, power and logistics domes plus a 52 m hallway. The [Dome City viewer](../dome-city/) places nine domes on an 80 m grid, joined by twelve elevated hallways. Every group of four adjacent domes frames a working square: launch, fabrication, solar services and cargo. Reused 28 existing machinery/cargo placements including ARC-01, collector, missile factory, robotic assembly line, MÖRK garage, solar complex, drills, heliostats, crucible, hauler, containers and ore cassettes. Two MÖRK references establish scale. All nine domes retain elevated build-ready mounts; four corner mounts demonstrate Railgun T3 and five are empty.

Authored 15 additional plain D0 GLBs across detailed LOD0, game LOD1 and static one-material LOD2. All 24 family exports pass glTF, geometry, hash, naming, socket and budget checks. New dome game tiers are 5,880–6,248 triangles, eight draws and 298,756–321,004 bytes; each new dome distance tier is 2,304 triangles, one draw and at most 116,820 bytes. Long bridge game/distance tiers are 1,060 / 1,044 triangles and two / one draws. Existing biosphere, fabrication, short bridge and all referenced machinery binaries are preserved.

City validation passes all three tiers: four-corner court topology, twelve exact/opposed socket connections, rest-pose ground placement and conservative machinery overlap checks. Fixed skeletal assembly-line cloning with SkeletonUtils and adjusted assembly/solar placement to clear neighboring domes. The level-gun MÖRK sweep has 3.934 m overhead clearance and 2.090 m side margin within its 10 m route. Whole-city LOD1 counts 129,442 triangles, 350 exported primitive draws and 4,981,084 unique GLB bytes, excluding terrain/labels/guides. These are measurements, not FPS claims. Repeated references share geometry; no GPU instancing is claimed.

Safari review covered the rendered city, detailed habitat cutaway, all three tier loads, distance control disabling and patrol start. Added court/dome navigation, plan and route cameras, material inspection and per-pose defense traces. Included SHA-pinned layout references, integration notes, validation report and derived editable Blender review scene/preview. Updated shared navigation and Workshop catalog. The prior two-dome defense measurements remain specific to that earlier layout. Terrain/planet placement, complete defense coverage, active launch/production sweeps, D1–D3, construction animation and game/mobile profiling remain pending. Hand-off: this commit plus `assets/dome-city/`, `assets/dome-colony/` and the library folders pinned by the layout. No new compressed derivatives.

## 12 October 2026 / Elevated sentry platforms and measured downward fire

Replaced both dome roof pads with 32 m-high, 4.4 m-diameter platforms only 0.18 m thick, carried by slim central masts. A yawing fork and tilting cradle place the canonical Railgun T3 root at 35.6 m and provide 0–70 degrees of downward aiming without changing or baking the original sentry asset. The biosphere keeps an empty matching mount. `MOUNT_YAW`, `CRADLE_PITCH` and the sentry socket retain their rest transforms across all three tiers; LOD2 remains a parked static proxy. The previous geometry is preserved in commit `e52f1ffcb646683a5ab2fdc5150137fcc7eef8e9`.

Measured actual detailed building triangles, including transparent shells, entrance sleeves, both domes, the bridge and mounting hardware. The [defense report](../assets/dome-colony/defense-report.json) samples 72 bearings and 0.25-degree depression steps with nine rays representing a 0.10 m projectile radius. Open diagonal directions reach a nearest clear sample at 68 degrees downward, 0.894 m outside the foundation. An entrance direction permits 61 degrees, reaching 6.311 m outside it. A 16 m target ring (1.4 m outside the foundation) needs 67.311 degrees and clears 52/72 bearings; a 22 m ring needs 59.695 degrees and clears 69/72. Directly toward the bridge/neighbour, all tested shots from 35–70 degrees are obstructed. The complete tilting gun/tray maintains at least 0.950 m vertical deck clearance across sampled 0–70 degree poses.

Added bearing/depression controls, a green/red shot path, collision marker and sampled nearest-clear ground boundary to [the viewer](../dome-colony/). Blocked paths explicitly inhibit the displayed fire eligibility. Cutaway shells remain physical obstructions; the engine must use fresh per-pose collision results rather than a blanket maximum-angle rule. Regression checks cover clear/blocked targets, target-radius math, cutaway solidity, bridge shadow, level aim and all-tier mount transforms. Desktop Safari showed the thin deck and articulated cradle, a clear 60-degree shot and a blocked 70-degree shot. The updated Blender render was visually inspected.

All nine exports still pass glTF/geometry/hash/socket validation and game/distance budget targets. LOD1 biosphere is 6,344 triangles / 8 draws / 362,524 bytes; fabrication is 5,704 / 8 / 289,352; both LOD2 domes are 2,192 / one draw / 110,316. Bridge geometry is unchanged. Updated the editable derived Blender assembly, preview, manifest, runtime instructions and shared navigation. No compressed copies or FPS claim.

The higher mounts improve near-base defense but cannot see through elevated entrances or under the bridge. Complementary perimeter/crossfire positions for these measured blind zones remain pending, along with terrain/planet integration, ballistics, recoil under steep cradle tilt, other sentry compatibility, structural strength, mobile and in-game review. This is sampled flat-ground geometry clearance, not a claim of complete base protection.

## 12 October 2026 / First planetary dome blockout

Built [the interactive two-dome study](../dome-colony/) with a clear biosphere, opaque fabrication dome, separate elevated bridge, canonical articulated MÖRK and Railgun T3. Both domes have a foundation-supported empty-ready roof socket; fabrication displays the example sentry. Nine plain D0 GLBs provide detailed blockout LOD0, game-candidate LOD1 and static one-material LOD2. Procedural source, a derived editable Blender review assembly, a rendered preview, manifest, integration notes and validation report are included under `assets/dome-colony/`, `tools/asset-pipeline/` and `source/blender/dome-colony-blockout.blend`.

The initial 6 m underside / 15 m support opening failed the sampled raised/sideways gun envelope. Revised geometry provides a 7.5 m underside and 19 m between columns (18 m at the low feet). At nominal 0.55 m hover, sampled MÖRK yaw/pitch leaves at least 0.905 m overhead and 0.809 m to the columns on flat ground. Railgun T3's sampled level-gun yaw sweep leaves 1.380 m to the 4.5 m roof-pad edge. These are conservative mesh-bound samples, not continuous physics or terrain certification.

Game-tier measurements: biosphere 5,992 triangles / 6 draws / 337,108 bytes; fabrication 5,352 / 6 / 263,932; bridge 756 / 2 / 39,240. Distance domes are each 1,936 triangles / one draw / 93,812 bytes; distance bridge is 740 / one draw / 36,800. All nine files pass glTF validation with zero errors, warnings or degenerate triangles; hashes, budgets, names, sockets and cross-tier bounds agree. Plain exports only; no compressed derivative or FPS claim. Shared navigation and the Workshop catalog are updated. Desktop Safari rendering, crossing play/pause, gun aiming, LOD switching with distance shell-control disabling, and cutaway inspection were checked; the Blender render was inspected.

Pending: production art and role-specific machinery, final airtight sleeve transitions, articulated links, D1–D3, construction animation, suspension/terrain envelopes, wider sentry compatibility and sightlines, spherical Stalheart plot integration, mobile/game-camera review and release compression validation. This completes the first flat-ground scale blockout proposed in the exploration; the whole-planet settlement system remains future work.

## 12 October 2026 / Planetary dome colony exploration

Created the first [six-module concept sheet](../research/dome-colony/concept-01.png) from the supplied lunar colony reference: habitat, biosphere, research, fabrication, power and logistics. Shared circular foundations accept clear or opaque shells; each dome reserves an empty apex sentry platform supported by a central service core. Elevated hallways connect mezzanine ports while preserving ground routes for MÖRK. The [concept specification](../research/dome-colony/concept-01.json) records proposed roles, interfaces, spherical placement and future export requirements; the generation prompt is retained alongside it.

Proposed 28–36 m dome diameters, 6 m minimum bridge underside clearance and 12 m clear support openings are design targets, not verified geometry. The existing static MÖRK reference measures 5.82 m wide by 13.27 m long, with 2.82 m static height before nominal hover lift. Planet placement would align each module with local radial up and connect neighboring socket transforms using adjustable spans. The concept image does not certify bridge clearance or planet-scale integration.

Pending: a clear/opaque two-dome blockout, canonical moving MÖRK clearance checks including gun and terrain envelopes, representative sentry platform sizing and sightlines, and verification against Stalheart plot scale. Production LOD0/game LOD1/static LOD2, damage variants, measured budgets, manifests and integration remain future work. No GLBs changed and no performance claim is made.

## 5 October 2026 / Guide look 03: galactic holiday brochure

Added `settlement-brochure/`, the third separate guide candidate: a cream postcard with a pastel alien landscape, SH02/Stålheart/MÖRK/KORP/ARC-01/SOL wireframe panorama, four short relocation steps, a friendly alien greeting and a towel-packing souvenir button. Gunship and MÖRK retain their different camera angles and separate flight/ground positions. All three candidates now link to each other and appear in the Workshop; game selection remains open. Reuses the existing derived SVG wireframes; the new landscape and alien are presentation-only vector art, not new 3D exports. Script syntax, greeting/towel state checks, all three candidates’ local links/resources and HTTP serving, shared navigation and whitespace checks pass. The panorama artwork was rasterized and inspected. Full desktop/mobile browser review remains pending because Safari had no accessible window during this pass.

## 5 October 2026 / Guide look 02: friendly mission control

Separated the field card’s step 03 Gunship and MÖRK into non-overlapping flight/ground lanes and regenerated their SVG wireframes with different camera angles. Added `settlement-terminal/` as the second independent guide candidate: navy console, mint wireframes, amber confirmations, a four-step readiness meter, status responses and an independent towel packing switch. Both looks remain linked for comparison; no game selection or integration has been made. The galactic holiday brochure is the next requested candidate, to be created in a separate pass after this view. No source GLBs changed. Both candidates were visually reviewed in desktop Safari; terminal confirmation, undo, readiness meter, towel toggle and reset checks passed. Local links/resources, HTTP serving, script syntax and shared navigation validation pass. Phone layout review remains pending.

## 5 October 2026 / Your new planet pocket guide

Added `settlement-guide/`: a compact ivory, orange and teal instruction card distilling the terraforming story into landing, building, optional alien defence and a future Dyson connection. Static wireframe illustrations are derived from the existing SH02, Stålheart, MÖRK, KORP Gunship, ARC-01 and SOL-88 GLBs; source paths and a reproducible SVG builder are included. Four reversible completion stamps, a reset control, asset viewer links and a towel reminder complete the guide. Desktop uses one four-panel screen; tablet and phone reflow without shrinking the instructions. SOL remains an orbital defence reference; the star-collector/planet-receiver connection is a story concept. No model exports or gameplay systems changed. Navigation, local links, HTTP serving, script syntax and stamp/reset state checks pass; wireframe raster previews were inspected. Live desktop/mobile layout review remains pending because no browser surface was available.

## 3 October 2026 / Asset-only Workshop scope

Removed the standalone strategy prototype from the Workshop catalog, story handoff, legacy redirect and library documentation. The Workshop now presents the asset collection and its asset-focused story and viewers; the standalone project remains in its own repository.

## 3 October 2026 / MÖRK open-roof customization garage

Added a separate 12 × 18 m crew paint bay for the MÖRK: open sky above the vehicle, a side robotic spray arm, workbench, small colored paint containers and two tripod lights. The viewer composes the existing canonical MÖRK as a scale reference and turns the tripod lights on with a night-cycle switch. The unbaked 12-second paint demonstration drives named arm pivots; the optional coral spray preview follows the wrist; actual paint particles and livery application remain game-owned.

LOD0 measures 2,688 triangles / 7 draws / 226,760 plain bytes; LOD1 measures 1,704 / 7 / 150,416; static LOD2 measures 1,536 / one draw / 129,916. D0 only. All six plain and decoded Meshopt exports pass hashes, node and socket checks, geometry parity, zero degenerate triangles, lamp-emission behavior and the landmark budget targets. No FPS claim. The integration README includes optional crew swatches, livery votes, photos, jokes and other small lived-in touches for the new settlement. Game-camera, live browser/mobile, release packing and reference-phone review remain pending. Hand-off: this commit plus `assets/mork-garage/`.

## 2 October 2026 / From Landing to Starlight progression

Added an eleven-chapter interactive story page that composes existing Workshop assets into a causal sequence: SH02 touchdown; ISAO and AFR-01 salvage; the first solar grid; construction of Stålheart; extraction and transport; manufacturing; greenhouse life support; proposed planetary atmosphere/water works; ARC-01 planetary-orbit prototypes; a proposed star-orbit collector swarm; and proposed planet-side receivers. Each chapter links to the relevant asset viewers and distinguishes authored library models from unbuilt story proposals. The orbit diagram separates First Light’s planetary constellation from a Dyson swarm around the star. No existing GLB or asset runtime was changed.

The page was checked for chapter navigation, asset links, responsive layout and the Sun/planet scale distinction. The final three infrastructure steps are narrative direction, not exported receivers, orbital transfer vehicles, star-side station-keeping hardware or a completed Dyson sphere.

## 2 October 2026 / PLAYER vs ISAO rivalry boards

Added three extra scoreboard families from Part 3 of `A6-ASSET-FEEDBACK_DigitalBoards.md`: Beacon, Flip-Dot and Split-Flap rivalry boards. Each has an owner name field and KILLS, GATHERED and USED rows with six-digit scores from 0 to 999,999. Leading zeros are blank by default. The PLAYER and ISAO pair, rank/display colors, 0.25-second routine updates, two-second dramatic updates, first-kill demo and celebration controls are in the new rivalry viewer. `SOCKET_FX` is the hook for game-side confetti. LOD2 is a blank static face. The original nine single-score GLBs and their viewer remain available and match prior hashes.

Nine new plain GLBs and optional Meshopt derivatives are in `assets/planet-scoreboards/`. LOD1 measures Beacon 204 triangles/1 draw/18,712 bytes, Flip-Dot 3,948/1/220,040 and Split-Flap 432/1/36,500. LOD2 has one draw in each family. Validation covers source preservation, names, anchors, sockets, bounds, score clamping, labels, transitions, celebration, budgets, glTF warnings and decoded compression. The local Safari viewer rendered both boards with their runtime owner names and scores. Game-camera, release gltfpack and reference-phone reviews remain pending; no FPS claim.

## 2 October 2026 / Planet Scoreboards

Added three grounded, literal scoreboards inspired by the display technologies in https://kai-denrei.github.io/dexipurei-galore/: a seven-segment Beacon, a reflective Flip-Dot wall and a mechanical Split-Flap stand. Geometry and runtime code are original. Each board has an eight-digit default score of 12,345,678 and an engine-driven runtime range of 0–99,999,999. The live digits use one instanced draw; the distance tier is a fixed snapshot.

Nine plain GLBs and optional Meshopt derivatives are in `assets/planet-scoreboards/`, with a manifest, runtime adapter, viewer, builder and validator. Game-tier measurements are Beacon 1,572 triangles/2 GLB draws/125,800 bytes, Flip-Dot 3,558/2/220,992 and Split-Flap 2,880/2/227,828. Distance tiers are one draw each and all three meet the landmark distance targets. Validation covers the full score range, anchors, socket transforms, decoded compression and budgets. Game and distance three-board renders were visually reviewed. Live browser, game-camera, release gltfpack and reference-phone reviews remain pending; no FPS claim.

## 2 October 2026 / Missile Factory gantry and storage redesign

Replaced the assembly-line-like long conveyor and robotic arms with a compact dual gantry that lowers explosive tips onto empty shells. A finished round sits on an output cradle. Eight open crates are arranged in four clearly marked family columns, two crates each for DART, NEEDLE, TALON and CRUISE. The detailed master reuses the exact missile kit and ammunition meshes; CRUISE is displayed at 0.27 scale. The source assets are unchanged.

Rebuilt all three plain GLBs and optional Meshopt derivatives. LOD0 measures 16,904 triangles/117 draws/421,688 bytes; animated LOD1 measures 5,092 triangles/5 draws/385,852 bytes; static LOD2 measures 2,988 triangles/one draw/233,224 bytes. The game and distance tiers meet the landmark budget targets. Validation covers the gantry clip, crate families, stable sockets and decoded compressed exports; game-tier and detailed-master renders were visually reviewed. The Workshop viewer and catalog now describe the revised layout. Only D0 is authored; live WebGL, game-camera, release compression and reference-phone reviews remain pending. No FPS claim.

## 1 October 2026 / A6 Missile Factory candidate

Added a compact four-stage missile line showing shell, motor/fins, guidance and final inspection, with three open four-slot cases and an inventory preview from zero to twelve. The detailed master reuses original assembly-arm and NEEDLE missile geometry. The game tier retains two articulated arm chains and an eight-second `Missile_Assembly_Cycle`; the distance tier is static. Plain GLBs, optional decoded Meshopt derivatives, manifest, source hashes, sockets, viewer, render and validation are in `assets/missile-factory/` and `missile-factory/` at the delivery commit.

Measured exports: LOD0 13,800 triangles/123 draws/399,616 bytes; LOD1 4,368 triangles/30 draws/344,328 bytes; LOD2 2,936 triangles/one draw/216,408 bytes. LOD1 exceeds the ten-draw target due to movable arms and individually addressable case contents. Only D0 is authored. Game-camera, inventory/production integration, release compression and reference-phone review remain pending; no FPS claim.

Authored asset changes, game integration feedback, and work still to do. Completed entries describe exports in this repository; open requests are not completed features.

## Open requests from the game developer

1. **Terraformer 3000 and HUGIN launch pad — candidate delivered; game review pending.** Sixteen LOD1/LOD2 files meet the numeric budgets and preserve the primary clip bindings. Stålheart now uses the same canonical tier IDs in its standalone, landmark-comparison and MÖRK-fabrication appearances. Confirm appearance, swap distance and FPS in the game camera on the reference phone before assigning Reviewed runtime status. The existing approximately 40k-triangle files remain labeled legacy comparisons.
2. **Robotic assembly line — candidate delivered; game review pending.** Eight LOD1/LOD2 exports meet the landmark budgets and preserve the useful eight-arm motion in D0/D1. Reduced tiers now omit the rover workpieces and carry a single continuous conveyor silhouette. Confirm the revised composition, swap distance and FPS in the game camera on the reference phone.
3. **SH02 rocket — candidate delivered; game review pending.** A static intact landing-island tier now meets the landmark distance budget. Confirm map silhouette, the approach swap and FPS on the reference phone. D1–D3 remain unauthored rather than inferred from legacy HUGIN wreck art.
4. **AFR-01 Seed Foundry / arrival recycling sequence — candidate delivered; game review pending.** The first panel-to-barrel cycle and a separate four-piece SH02 salvage family now provide detailed/game/distance tiers, sockets and event timings. Confirm the site composition and causal read in the game camera before animating successive section removal. See the [arrival recycler concept brief](../docs/CONCEPT-ARRIVAL-RECYCLER.md).
5. **SOL-82 orbital laser — original satellite restored; laser-lab review pending.** Original detailed/game/distance tiers and four clips remain active. Confirm game-camera framing, thresholds and reference-phone performance.
6. **SOL-88 Syzygy — independent model delivered; integration/review pending.** Three articulated cages, a mechanical lens engine and six clips have separate exports and a viewer. Integrate its bounded alignment controller explicitly; review cameras, thresholds and phone performance.

7. **Yūshi045 Bio-Pearl — first intact candidate delivered; integration/review pending.** Wire its live capacity and valve controller to ISAO inventory; check docking clearance, game release compression, LOD thresholds and reference-phone performance.

8. **Yūshi037 Bio-Dome — second design delivered; integration/review pending.** Compare the low half-sphere/skid alternative; complete live-browser rendering review, ISAO docking/inventory, release compression, game-camera and phone checks.

9. **Frontier industry — first five-module candidate delivered; review pending.** Review the ISAO/MÖRK/KORP family resemblance, drilling and cassette pickup, seven-mirror solar receiver, live browser/mobile behavior and game integration. D1–D3, refinery unloading and orbital/stellar extensions remain future work.

10. **ARC-01 orbital launcher / SEED-01 collector — first intact candidate delivered; review pending.** Integrate the curved rail, sled recovery and collector deployment with planetary satellite production. Confirm sustained browser/mobile playback, game cameras, release compression, inventory, thresholds and phone performance. The local sequence is visual choreography, not real orbital mechanics.

11. **LIT-01 chip manufacturing — intact candidate delivered; review pending.** Review the four-mirror optical bench, wafer writing and cassette interfaces in the game camera. Live browser/mobile, inventory hooks, release compression and phone performance remain pending. D1–D3 are future work.

12. **VER-01 greenhouse — intact candidate delivered; review pending.** Review crop visibility through the envelope, irrigation, harvest access and resource interfaces. Live browser/mobile transparency, game release compression, inventory/growth integration, thresholds and phone performance remain pending. D1–D3 are future work.

13. **HEX-06 Heptapod resource walker — intact candidate delivered; review pending.** Integrate traffic exclusion, ground ablation/resource collection and locomotion/terrain IK. Live browser/mobile, game skinning/release compression, turret/terrain clearance, LOD thresholds and reference-phone review remain pending.

14. **MÖRK customization — workshop candidate delivered; game integration pending.** Integrate appearance recipes, persistence/network state and texture reuse; verify r160, release gltfpack paint-role retention, game cameras, mobile and reference-phone performance.

15. **All 33 sentries — three-tier candidate delivered; game review pending.** Review r160/release compression, game cameras/mobile, Heptapod rigid-assembly draw cost and phone performance. Static LOD2 is optional for loading/map previews, not active aiming.

The game may continue using its own derived far tiers until the new candidates pass game-side review. Those game-side files are separate derivatives, not the authored exports in this library. The game developer's original notes are retained in [ASSET-COLLABORATION.md](../docs/ASSET-COLLABORATION.md).


## 25 September 2026 / HEL-01 cinematic panel shimmer reduction

Replaced the cinematic HEL-01 head with a derived 36-triangle distance representation. A single optical face inside an open hexagonal rim removes the closely stacked front surfaces; small rear braces are omitted and optical highlights softened. Launch and orbital instances share the same head, two draws for 48 satellites (1,728 triangles, 3,888 shared geometry-attribute bytes). Canonical GLBs, pivots, dimensions and deployment timing are preserved.

Validated single front-surface intersections, geometry counts, source hashes, timeline and viewer controls. Updated the review poster. The geometry change addresses likely depth/specular shimmer; live-browser motion and device performance review remain pending, with no FPS claim.

## 25 September 2026 / Continuous SOL-88 launch tracking

Replaced the first launch's hidden transfer/reappearance with a continuously visible SOL-88. The camera follows the packed laser throughout the pullback, then approaches the orbital reveal. Straight, constant-speed ascent continues through clearance at 9.8 seconds; a tangent-matched staged acquisition meets the existing orbit at 23 seconds. Presentation scale grows continuously, and the reveal camera leaves room for the full assembly. HEL-01 deployment, laser timing and original GLBs are unchanged.

Added real-model projection checks at 20 Hz through launch and reveal for landscape and portrait: full animated bounds stay inside the frame, remain at least eight pixels tall at 720px viewport height, and are not occluded by the planet. Timeline/source validation and viewer-control regression checks pass. These are geometric framing checks, not a mobile performance claim.

## 25 September 2026 / First Light scale and launch revision

Enlarged the cinematic planet from radius 140 to 195 and adjusted wide framing. Removed eased, curved launch-to-orbit travel: SOL-88 and every HEL-01 now leave in straight vertical, constant-speed shots without slowing at release. Orbital arrivals follow off-screen transfer rather than bending the visible launch. The planet and polar launch site rotate beneath the released payloads; a fixed, original procedural spiral galaxy adds a distant perspective reference.

Added regression checks for launch speed/straightness, planet/site rotation, fixed galaxy placement and visibility in wide shots, while retaining beam, deployment, reset and clearance checks. Updated the review poster and cache versions. Original GLBs are unchanged; dimensions/timing remain cinematic presentation choices. Mobile/device performance review remains pending.

## 25 September 2026 / First Light orbital cinematic

Added a separate 100-second cinematic tab linked from ARC-01, SOL-88 and the Workshop catalog. Starts with the curved launcher, follows SOL-88 into a small-planet reveal, animates the original Syzygy cages/optics and performs a gated ten-second laser test. Repeated launches then deploy 48 HEL-01 reflector heads into three orbital rings before a final wide camera orbit.

Reuses detailed ARC-01/SOL-88 and the HEL-01 game reflector geometry; originals and their canonical dimensions remain unchanged. Planet, atmosphere, stars, laser and launch trails are procedural presentation elements. Payload scaling, repeated launch timing and orbital paths are staged. The 48 mirror heads use two instanced draws; no FPS claim. The orbital adaptation excludes HEL-01's ground pedestal.

Play/pause, scrub, restart, six chapters, speed, free camera and fullscreen are available. The scene starts paused and pauses when its tab is hidden. Timeline/scene tests cover all transforms, camera continuity, planet clearance, 48 deployments, bounded firing and reset; viewer tests cover chapters, scrub, end/replay and controls. Desktop Safari review checked launch, laser, constellation and final playback. Original source hashes are recorded; mobile/game and sustained device performance remain pending. Hand-off: this commit plus `orbital-cinematic/` and its referenced source folders.

## 25 September 2026 / MÖRK live marking controls and wear

Fixed customization sliders that only committed on release and exposed a narrow size range. Marking size, full rotation and new horizontal/vertical placement now update during dragging, with numeric readouts, a live panel preview and a close-up camera. Turret numbers have separate sizing. Panel-specific selectors no longer imply that changing an emblem changes number/message artwork; unsupported damage/static panels explain why markings are unavailable.

Added deterministic scratches, grime, roughness and faded/chipped decal ink through a cosmetic wear slider. Placement and oversized art are clipped to their atlas cell, preventing leakage onto another marking. Old v1 recipes still load with clean wear and centered placement; the new values save/export/import normally. Raster tests prove visible size/placement/wear changes, and viewer regression checks cover live input, final slider values, one-step gesture undo and persistence. Existing geometry, functional indicators and source GLBs are unchanged. Game/phone integration remains pending.

## 25 September 2026 / All 33 sentry variants — LOD refresh

Revisited all eleven sentry families and three equipment tiers. Added 99 authoritative plain GLBs: beveled detailed masters, articulated game exports and static one-draw distance/loading tiers. Preserved original GLBs and generators. Equipment tiers remain separate from LOD and damage; only D0 is authored. Surface node labels now have unique dot-free names with migration mappings, while original control nodes, muzzle sockets, root datum, dimensions and Heptapod clips remain consistent.

Game tiers measure 424–4,556 triangles, 2–50 draws and 36,536–471,992 bytes. Static tiers measure 412–2,000 triangles, one draw and 33,944–227,376 bytes. Heptapods retain 50 rigid-assembly draws; no phone/FPS improvement is claimed. Plasma distance nozzles replace fine perforations with hollow tapered sleeves. Detailed tiers add armor bevels for close views without changing equipment identity.

All 99 plain and 99 decoded Meshopt copies pass glTF validation with zero errors/warnings, original hash checks, geometry/budget checks, zero degenerate triangles, required names, bounds, sockets and detailed/game animation parity. The viewer now exposes LOD/encoding, measured costs, wireframe and pose reset; real-model/mocked-renderer tests cover all 99 selections and races/errors. Reviewed rendered sheets across all three tiers and representative desktop Safari rendering, including Heptapod Walk.

Hand-off: this commit plus `assets/sentries/`. Updated integration notes, attribution, catalog, readiness, roadmap and shared navigation. Consuming-game r160/release compression, mobile/game-camera review, optional swap policy, phone measurements and game feedback remain pending. Active units should retain LOD1 under the current contract; LOD2 is explicitly static. D1–D3, collision and terrain IK remain future work.

## 25 September 2026 / MÖRK livery workshop

Implemented the requested Bunny Overdrive (pink cyberpunk rabbit), Night Circuit (dark cyan circuitry) and Field Notes (military camouflage and hand-painted messages), plus Factory. The workshop provides three paint roles, patterns/finishes, three bounded marking zones, vehicle name/number/message, local saved designs, Apply/Cancel/Undo, JSON import/export, image export and factory comparison. Gameplay lights and ammunition remain protected.

Detailed and game tiers retain D0–D3, original animation pivots and clips. A new static D0 distance derivative preserves explicit paint roles in one draw; it omits decals and aiming. Plain originals are preserved. The optional livery textures implement the user's requested patterns/markings; the collaboration contract remains unchanged.

- Game D0: 6,742 triangles / 69 rendered draws / 459,436 plain bytes. Each example adds 32 triangles and two draws: 6,774 / 71, with embedded examples at 593,980–676,888 bytes. The earlier 43-primitive count describes shared primitive definitions, not rendered mesh instances.
- Static distance: 2,072 triangles / one draw / 81,340 bytes. Detailed D0: 23,980 triangles / 69 draws / 1,008,028 bytes. Full state metrics, hashes and clip durations are in the manifest. Texture memory is approximately 8 MiB per patterned appearance with mipmaps; game-side caching remains future work.
- Plain/decoded validation covers all nine supported models, four recipes, protected materials, isolation, factory restoration, distance colors and asynchronous races. Three self-contained baked examples validate. Real-model/mocked-renderer tests cover editor persistence and controls. All three looks were reviewed in desktop Safari and rendered previews.
- Hand-off: this commit plus `assets/hover-tank/customization/`; workshop at `hover-tank/customize/`. Game r160 integration, release gltfpack preservation of paint roles, save/network binding, mobile/game-camera review and measured phone performance remain pending. No FPS claim.

## 25 September 2026 / MÖRK personalization plan

Planned a cosmetic expansion covering paint roles, finishes, curated decals, vehicle identity, portable presets and an in-game garage. The proposal distinguishes the repo's authoring/runtime contract from game persistence, network and combat state. At planning time, existing exports were unchanged and customization was not implemented. The workshop candidate is delivered in the entry above.

Inspection found separate hull/edge materials, 43 primitives in game D0 (44 in D1), partial UV coverage and a one-material vertex-colored intact distance tier. The plan therefore includes explicit paint roles, authored decal zones, independent per-tank materials, damage/LOD behavior and compression checks. Initial scope: three paint roles, three decal zones, number/name and four saved presets; broader patterns, wear and uploads follow later. See [MÖRK customization plan](../docs/PLAN-MORK-CUSTOMIZATION.md).

## 24 September 2026 / HEX-06 tall resource walker

Added a Heptapod A6-inspired six-legged mining robot with a suspended hexagonal hull, tall armored shins, grounded shoes, underside laser, mineral recovery effects and upper process reservoirs. It stands 12.7 m high and reserves an 8 m-wide × 6.5 m-high straight tank corridor. The actual MÖRK low D0 reference measures 5.819 × 3.011 × 13.267 m (width/height/length); a triangle-level check certifies the corridor in parked traffic mode across all plain/decoded tiers. Laser/recovery effects are inhibited while the tank passes.

- Detailed: 14,760 triangles / 6 draws / 790,236 plain bytes. Game: 7,256 / 6 / 390,116. Static distance: 2,860 / 1 / 132,004. D0 only. Game preserves the bone hierarchy in one leg-skin draw and meets both the unit triangle target and tighter landmark budgets.
- Unbaked 16-second mining demonstration, in-place alternating tripod gait, and traffic mode. Stable named pivots/sockets; no terrain deformation, inventory transfer, terrain IK or navigation claimed. Static distance omits laser/recovery effects.
- Six plain/decoded exports pass validation, budgets, geometry, names/hierarchy, bounds, socket, foot placement and corridor checks. Real-model/mocked-renderer viewer tests cover tank/laser interlock, walking, reset, load races, static controls, encoding, wireframe and playback.
- Added procedural source, derived Blender review with actual tank for scale, visually reviewed full/mining renders, manifest, validation report, integration README and viewer. Catalog, readiness, roadmap, Devlog and shared navigation updated. Live WebGL/mobile, game collision/resource/locomotion integration, release gltfpack and reference-phone acceptance remain pending; no FPS claim.
- Hand-off: this commit plus `assets/heptapod-extractor/`. Existing Heptapod and MÖRK assets remain unchanged.

## 24 September 2026 / VER-01 greenhouse operation

Added a futuristic greenhouse to the terraforming kit: a faceted glazed envelope and roof collectors above two hydroponic beds with 24 leafy crop clusters. Rear recovery tanks and a climate fan support the operation. A traveling irrigation bridge services the beds, returns, then sliding front doors open for harvest access in a continuous 20-second unbaked demonstration.

- LOD0: 8,494 triangles / 9 mesh draws / 326,728 plain bytes.
- LOD1: 5,014 triangles / 9 mesh draws / 202,000 plain bytes.
- LOD2: 1,250 triangles / 1 mesh draw / 62,968 plain bytes. Opaque static envelope; hidden internal geometry omitted. D0 only at all tiers.
- All six plain/decoded exports pass glTF, geometry, hashes, budgets, stable node/socket, bounds and controller checks. Viewer tests with real models and a mocked renderer cover initial painting, canopy visibility, harvest doors, reset, loading races, tier controls, encoding, wireframe and playback.
- Added procedural source, derived Blender review scene, full/interior previews (both visually reviewed), manifest, integration notes and viewer with irrigation/glazing controls. Workshop catalog and shared navigation updated. Live WebGL/mobile and game review, transparency sorting, inventory/growth hooks, release gltfpack and reference-phone acceptance remain pending; no FPS claim.
- Hand-off: this commit plus `assets/greenhouse/`. Plain GLBs remain authoritative; Meshopt and Blender review copies are derived.

## 24 September 2026 / LIT-01 chip manufacturing unit

Added a compact chip writer to the terraforming kit: four correctly angled folding mirrors, open focusing collar, patterned wafer, articulated XY stage, power cabinet and twin wafer/chip cassette ports. The detailed master includes fine die traces, fasteners and cooling fins; game and distance tiers reduce the geometry while preserving roots, sockets and meaningful lookup names. D0 only; damage states remain separate from LODs.

- LOD0: 8,144 triangles / 8 mesh draws / 346,540 plain bytes.
- LOD1: 3,712 triangles / 8 mesh draws / 163,124 plain bytes.
- LOD2: 2,152 triangles / 1 mesh draw / 81,776 plain bytes; explicitly static.
- Six plain/decoded exports pass validation, hashes, budgets, geometry, node/socket consistency and optical-reflection checks. A 12-second unbaked `Wafer_Write_Cycle` aligns, writes six rows with indexing blanking and returns to datum; sampled focus checks keep the beam on the wafer.
- Added procedural source, derived editable Blender review scene, full/optical previews, integration README, manifest, validation report and a viewer with tier/encoding selection, timeline, beam visibility, wireframe, cameras and downloads. Blender render review completed. No browser was available for live viewer review; browser/mobile, game release compression, inventory integration and reference-phone acceptance remain pending. No FPS claim.
- Workshop catalog, readiness, roadmap and generated Devlog/navigation updated. Hand-off is this commit plus `assets/chip-manufacturing/`.

## 24 September 2026 / Faster launch after slow loading

- The loading approach now continues slowly until the first rung lights at 8 seconds. Rail acceleration takes 0.4 seconds instead of 4 seconds: ten times faster.
- Synchronized rung activation, clamp release, payload departure and sled braking to the faster launch. Lit rungs remain cyan until the returning platform passes; the later recovery/deployment schedule remains intact.
- Updated runtime timing, manifest, viewer cache versions and integration notes. Regression checks cover the shortened rail traversal, release continuity, light timing and loading approach. Geometry and export budgets are unchanged.

## 24 September 2026 / Hold rail lights until platform return

- Rail stations now stay cyan after outward payload passage, through release and recovery. Each switches back to white as the platform descends past it during 18–26 seconds.
- Updated runtime, manifest and integration notes; export geometry and budgets are unchanged. Plain/decoded runtime checks cover the held lights, descending clearance and reset.

## 23 September 2026 / Payload collar cleanup and sequential rail lights

- Shortened SEED-01's inner hexagonal body behind the pale collar, removing the coplanar cap responsible for the reported moiré across all three tiers.
- ARC-01's sixteen accelerator crosspieces and paired rectangular side housings pulse cyan one by one as the payload passes, then fade to white over 0.48 seconds. Timeline scrubbing/reset reproduce the sequence; returning sleds do not retrigger it.
- Crosspieces share one additional draw: launcher LOD1 remains 5,768 triangles, now seven draws and 342,756 plain bytes. The full assembly is 6,896 triangles / fifteen draws. LOD2 remains one draw per module.
- Regenerated plain/derived exports, hashes, Blender source and previews. Plain and decoded checks cover the single collar face, all sixteen station UVs, pulse timing, decay and reset. Viewer regression checks pass. Safari scrub inspection shows the cyan passage lights and a clean collector collar. Game/mobile acceptance remains pending.

## 23 September 2026 / ARC-01 curved orbital launcher

**Owner-requested orbital industry family delivered as a contract candidate.** ARC-01 launches small SEED-01 collector satellites manufactured on the planet as the first modular contributions to the future Dyson structure. The original design follows ISAO/MÖRK/KORP's slate armor, pale caps, cyan status lighting and amber service marks. Names are provisional development identifiers.

A continuous twin rail sweeps upward on seven braced supports, with a loading apron, paired four-unit capacitor banks, sixteen acceleration cassettes and a straight sled-recovery extension. The packed satellite has six independently hinged hexagonal reflective petals, a service bus and an optional insertion-stage preview plume. Separate plain GLBs cover both modules at detailed/game/static-distance tiers, plus six explicitly derived Meshopt exports. The editable Blender assembly and full/close/deployed renders accompany the procedural source.

| Module / tier | Triangles | Mesh draws | Plain bytes |
| --- | ---: | ---: | ---: |
| Launcher / detailed | 11,784 | 6 | 678,100 |
| Launcher / game | 5,768 | 6 | 326,140 |
| Launcher / distance | 2,952 | 1 | 165,380 |
| Satellite / detailed | 1,824 | 8 | 82,368 |
| Satellite / game | 1,128 | 8 | 55,676 |
| Satellite / distance | 840 | 1 | 39,548 |

The 30-second unbaked engine demonstration loads and charges, accelerates along the curve, separates the payload, brakes/returns the sled, unfolds six petals and shows an insertion-stage effect. It finishes with a deployed collector and recovered launcher. The display flight slows to a held inspection position; the art-directed rail and timing are not claims of real orbit capability. D0 only. LOD2 is docked/packed and explicitly static.

All twelve plain/decoded exports pass glTF validation, hashes/counts, budgets, nondegenerate geometry and node/socket checks. Sampled controls verify payload docking, packed rail/clamp clearance, continuous position at transitions, deployment after exit, recovery/reset and static tiers. Automated viewer tests cover loading/races, follow camera, collector shortcut, control/tier restoration, wireframe, retries and deferred-frame playback fallback. Shared primitive exports do not change the existing settlement geometry.

Safari live review confirmed the assembled launcher, six deployed petals, plain/decoded loading and reset/inspection controls. Its deferred animation callbacks exposed a blank first-frame issue; direct painting on load/resize/control changes fixes that case, with a watchdog for intentional playback when animation frames are deferred. Sustained live playback review was interrupted when the Safari window became unavailable. Mobile, consuming-game Three.js r160/release gltfpack, gameplay inventory, physics, final LOD thresholds and reference-phone FPS remain pending. No FPS improvement is claimed.

Hand-off: this commit plus assets/orbital-launcher/, including manifest.json and runtime.js. Source: tools/asset-pipeline/orbital-launcher-shape.mjs and source/blender/orbital-launcher.blend. Workshop catalog, readiness, roadmap, Devlog and generated navigation are current.

## 23 September 2026 / Ore cassette side-panel z-fighting

**Fixed the corner-strip shimmer reported in the Workshop screenshots.** The CAS-01 corner strips ended at the same x = ±0.74 m planes as the side wall in LOD1/LOD2. Moved the strips outward by 20 mm in all three authored tiers; their outer faces now stand clear of the wall, within the original base footprint. Names, sockets, bounds, capacity behavior, triangles and draws are unchanged.

Rebuilt the three plain cassette GLBs and optional Meshopt derivatives, refreshed hashes/measurements, the editable Blender assembly and preview renders. A ray-intersection regression verifies more than 15 mm of face separation at all four strips in every plain and decoded compressed tier. The complete export validator and viewer-control regressions pass. Live browser confirmation of the reported artifact remains pending; reload the viewer to fetch the corrected assets.

Hand-off: this fix commit plus assets/settlement-industry/. The screenshot report adds browser evidence of the original defect, not final game-camera or reference-phone acceptance.

## 23 September 2026 / Frontier industry: extraction to stellar construction

**Owner-requested first industrial vertical slice delivered as a contract candidate.** New automated drilling, rugged six-wheel transport and minimalist hexagonal mirrors share the corporation's existing ISAO, MÖRK and KORP design language: petrol/slate chamfered shells, pale inset panels, black recesses, cyan functional readouts and amber service marks. BOR-01/TRK-01/HEL-01/CRU-01/CAS-01 are provisional development designations, not a new corporation name.

Five original modules supply fifteen intact plain GLBs across detailed, game and static distance tiers, with fifteen optional derivatives under derived/meshopt/. The drill has bracing feet, a helical auger, spare rod magazine and swinging output chute. The hauler has treaded wheels, protected sensor head, telescoping forks and a slotted cargo bed. A common cassette physically fits the output/loading arrangement. Seven shared-geometry heliostats aim toward the crucible's elevated field-facing receiver; their clean reflective faces anticipate a later orbital collector family.

| Game module | Triangles | Draws | Plain bytes |
| --- | ---: | ---: | ---: |
| BOR-01 | 2,380 | 8 | 95,064 |
| TRK-01 | 4,284 | 10 | 204,012 |
| HEL-01 | 296 | 3 | 18,036 |
| CRU-01 | 800 | 2 | 42,100 |
| CAS-01 | 204 | 2 | 14,756 |

All module game budgets pass; each distance tier is one static mesh/material/draw. The complete game scene is 9,740 model triangles / 43 model draws, excluding ground, grid, shadow passes and optional alignment guides. No FPS measurement or improvement claim.

The unbaked engine controller provides a deterministic 32-second one-shot: extraction/fill, chute clearance, lift, slide into bed, secure, eight-metre transport and delivery stop. Runtime inventory, physics, terrain adaptation and refinery unloading are not implemented by this visual demonstration. Distance controls are lookup-only; the viewer disables playback at LOD2. Master/game pivots and sockets retain stable names and transforms. D0 only: damage and LOD remain separate.

The Workshop viewer offers the complete site and individual modules, tier/encoding selection, playback/pause/reset/scrub, wireframe, optical guides, perspective/map cameras, fullscreen and per-module downloads. A detailed editable Blender assembly, full-scene poster and close/stowed-cargo review renders accompany the procedural sources.

Validation covers every plain and decoded Meshopt file with zero glTF errors/warnings, hashes, measured geometry, nondegenerate triangles, grounding/bounds, hierarchy/socket parity and budgets. Sampled runtime checks verify cargo continuity and bed docking, lift-before-slide, optical reflection and static proxy behavior. Viewer tests use real model graphs with mocked DOM/WebGL and cover controls, stale loading, tier/time preservation and failure/retry. Blender visual review is complete. Live-browser review could not run because no browser provider was available and Safari reported an unavailable window; GPU/mobile verification remains explicit follow-up work.

Remaining: game-camera/Three.js r160 integration, release gltfpack, inventory/physics, refinery unloading, final thresholds and reference-phone performance. D1–D3, orbital deployment/station-keeping hardware, assembly tugs and Dyson construction modules are future work. Existing assets and the received collaboration contract are preserved.

Hand-off: this delivery commit plus assets/settlement-industry/ (manifest.json, runtime.js and plain tier folders); optional Meshopt derivatives are clearly marked. Editable source: source/blender/settlement-industry.blend and tools/asset-pipeline/settlement-industry-shape.mjs. Catalog, readiness, roadmap and website Devlog/navigation updated.

## 17 September 2026 / Yūshi037 Bio-Dome and long-vowel naming

**Independent second biomass-container candidate delivered; integration/review pending.** The owner specified the long-vowel spelling Yūshi045 and named the next design Yūshi037. Display names and export metadata now use ū; existing ASCII paths, URLs, node names and family IDs remain stable. Yūshi045 retains its geometry, socket coordinates and tripod design.

Yūshi037 explores the low half-sphere direction: a 3.30 m wide dome on a grounded octagonal skid, broad protective straps, low service hatch and pumped forward extraction cassette. It holds the same dense organic binder concentrate ISAO mixes with planetary regolith and mineral aggregate. Its compact base is intended for prepared yards, distinct from the rough-terrain tripod of Yūshi045. The model number does not imply a gameplay upgrade or replacement.

| Yūshi037 tier | Triangles | Opaque draws | Optional glass draw | Plain bytes | Meshopt bytes |
| --- | ---: | ---: | ---: | ---: | ---: |
| Detailed / LOD0 | 6,506 | 2 | 1 | 238,664 | 73,480 |
| Game / LOD1 | 1,134 | 2 | 1 | 53,484 | 22,696 |
| Static distance / LOD2 | 386 | 1 | 0 | 23,720 | 10,636 |

All three tiers share 3.66 × 1.9425 × 3.9025 m overall bounds, ground-centred origin, dot-free lookup nodes and sockets within a 4.4 × 4.4 m plot (approach marker intentionally external). Engine-driven valve articulation is retained in the detailed/game tiers; the distance tier is one static opaque mesh. D0 only. Detailed Blender source and a rendered Workshop poster are included.

The segmented shoulder gauge and recessed inspection well share a live capacity value. Its own runtime adapter inverts the half-ellipsoid volume relationship f = 1.5t − 0.5t³; 50% capacity lies at about 34.73% of internal height. Optional small glass and pumping shader motion require no refraction, textures or fluid simulation. Do not use the full-sphere Yūshi045 height mapping for this asset. The instanced yard shares fill; independent per-instance inventory still needs a game-side attribute.

All plain and decoded Meshopt exports pass hashes, bytes, budgets, nondegenerate geometry, socket/name parity, bounds and volume/valve tests. The Blender master/poster is visually reviewed. Automated viewer regression tests use real scene graphs and controllers with mocked DOM/WebGL, covering delayed startup, full/empty, flow/pause, tier-switch fill preservation, stale downloads, failed-load recovery and batching structure for both families. They are not GPU or FPS measurements. The Safari live-render/control check was interrupted when its window became unavailable; live-browser review remains pending.

The game still needs inventory wiring, ISAO docking/clearance, release gltfpack attribute preservation, Three.js r160 integration, final LOD thresholds and reference-phone measurements. No FPS improvement is claimed. Yūshi045 byte counts/hashes reflect the Unicode metadata spelling change; current values are in its manifest/README, while the earlier entry below records initial delivery sizes.

Hand-off: this commit plus assets/yushi037/ (including runtime.js and manifest.json), or assets/yushi045/ for the renamed Bio-Pearl. Editable source: source/blender/yushi037-bio-dome.blend. Shared navigation, catalog and website documentation regenerated.

## 17 September 2026 / Yūshi045 Bio-Pearl

**First intact candidate delivered; ISAO/game integration and reference-phone review pending.** Authored Yūshi045 (有機性資源コンテナ 第045型) as a squat spherical binder reservoir on three broad-footed legs. ISAO uses its concentrated organic feedstock with local regolith and mineral aggregate to construct buildings on remote planets. The pale upper shell, armored bowl, equatorial support belt, low extraction coupling and service cap explain its storage function.

Eight shoulder segments and a recessed sight chamber share an engine-driven capacity value. A small optional glass cover provides the close-up inspection effect. Pumping adds subtle shader movement; there is no fluid simulation, refraction, texture or particle system. The actual volume fraction maps nonlinearly to the vessel's liquid height. Capacity remains independent of detail and damage.

| Yūshi045 tier | Triangles | Opaque draws | Optional glass draw | Plain bytes | Meshopt bytes |
| --- | ---: | ---: | ---: | ---: | ---: |
| Detailed / LOD0 | 7,560 | 2 | 1 | 284,176 | 84,324 |
| Game / LOD1 | 1,208 | 2 | 1 | 62,920 | 25,288 |
| Static distance / LOD2 | 400 | 1 | 0 | 27,196 | 11,440 |

All tiers share identical approximately 3.737 × 3.1525 × 3.485 m bounds, a 4 × 4 m reservation, ground-centred origin, meaningful dot-free nodes and inlet/outlet/service/approach sockets. The game and master keep DISPENSE_VALVE articulated; LOD2 retains a static lookup. There are no baked clips because inventory and flow belong to the game. Plain GLBs show a 50% reference state; assets/yushi045/runtime.js supplies live capacity from the preserved _YUSHI attribute.

Validation covers all plain and decoded Meshopt files, hashes, geometry, nondegenerate triangles, names, socket normals/positions, budgets, valve state and capacity/height mapping. Blender provides the editable master and poster. Safari review covers full and empty indicators and a 25-container game-tier yard reporting two model draws, excluding its grid. That yard shares capacity across instances; independent inventories need a game-side instancing extension. Reference-phone FPS is not measured and no speed claim is made.

The viewer provides capacity presets/slider, filling/dispensing demonstration, pause, optional glass, wireframe, detail/encoding selection, camera presets and the instanced yard. The consuming game still needs inventory wiring, actual ISAO docking/clearance review, final LOD thresholds and release gltfpack validation that preserves the capacity attribute. No earlier model is replaced.

Hand-off: this commit plus assets/yushi045/. Source: tools/asset-pipeline/build-yushi045.mjs. Editable detailed scene: source/blender/yushi045-bio-pearl.blend. [Runtime and lore](../assets/yushi045/README.md).

## 17 September 2026 / ISAO viewer loading-race fix

Fixed the website error “null is not an object (evaluating wrapper.position)”. The render loop could enter production animation before the initial GLB download created its wrapper, then permanently stop after the exception. Loading now keeps the render loop alive without accessing incomplete model state. Model selection publishes state only after its download finishes; stale responses are discarded and their resources released. Failed downloads keep a readable error and allow a subsequent selection to retry. Hover/tool controls are guarded during loading, and prior clip handles are reset when switching models.

Regression coverage exercises delayed startup, controls before download completion, rapid out-of-order model changes, stale failures, failed downloads and retries across production, static-distance and preserved-concept modes. Safari verification confirms the detailed model renders and responds to emotion controls. A versioned script URL refreshes the fix on the website; shared navigation and this website Devlog are regenerated. Model exports are unchanged; existing game-side asset reviews remain pending.

## 17 September 2026 / SOL-88 separated from SOL-82

**Independent model delivered; game integration/review pending.** At the owner's request, Syzygy is now SOL-88, a separate model family under assets/sol88/ with its own sol88/ viewer, SOL88-prefixed engine nodes, manifest IDs, generators, validator, Blender scene and Workshop poster. All three plain exports and decoded Meshopt previews retain the approved cage-and-lens design and six clips.

The original SOL-82 satellite has been restored to assets/sol82/ and sol82/, including its original four clips, generator, validator, manifest, Blender source and poster. Restored files are checked against the original b3fe793 revision. Both models have independent Workshop entries; the historical satellite archive remains available.

SOL-88 LOD0 is 65,664 triangles / 7 draws / 2,303,400 plain bytes; LOD1 is 7,928 / 7 / 386,400; LOD2 is 2,650 / 1 / 81,924. Both families pass their own plain/decoded validators. SOL-88 retains the sampled 3,321-ray firing-clearance check per encoding. These are asset candidates; the consuming game must explicitly choose SOL-88 and implement its alignment controller. SOL-82 requires no Syzygy controller migration.

Hand-off: this commit plus assets/sol88/ for Syzygy, or assets/sol82/ for the original satellite. [SOL-88 design and integration](../docs/SOL-88-SYZYGY.md). Game-camera, final LOD thresholds, release gltfpack output and reference-phone review remain pending.

## 17 September 2026 / Syzygy initial redesign (subsequently designated SOL-88)

This historical entry records the initial SOL-82 redesign. The later separation above restores SOL-82 and moves Syzygy to SOL-88.

**Authored candidate delivered; game-controller migration and laser-lab review pending.** Replaced the conventional satellite appearance with three independently rotating armillary cages around a suspended mechanical lens engine. The owner approved the supplied interwoven-ring reference and sustained firing-window concept before implementation. Original satellite assets and sources remain preserved under source/archive/sol82-satellite-v1/.

The master adds armor clamps, fasteners, cooling ribs and optical collars. The game tier keeps three cages, eight retracting iris blades, lens-carriage translation, focus motion and unbaked engine-driven optical steering. A broad capture collar houses the open iris. Full materials are the Workshop default; cyan wireframe remains available.

| Syzygy tier | Triangles | Draws | Plain bytes | Meshopt bytes |
| --- | ---: | ---: | ---: | ---: |
| Detailed / LOD0 | 65,664 | 7 | 2,303,400 | 459,796 |
| Game / LOD1 | 7,928 | 7 | 386,400 | 106,468 |
| Static distance / LOD2 | 2,650 | 1 | 81,924 | 27,636 |

Six clips provide Idle_Cycle (24 s), Convergence (4 s), Firing_Cycle (10 s), Recovery (5 s), Aperture_Open and Aperture_Close (0.6 s each). The lore requires field coherence and a physical escape corridor; rings maintain alignment for the continuous burn, then separate to restore field stability and reject heat. The 120 MW fictional output and 1.2 GJ optical-energy budget remain.

ROOT/APERTURE retain the beam-origin contract. A 40.2 m spherical motion envelope replaces the old array span. All tiers share named pivots and sockets. ARRAY_L/ARRAY_R and the old radiator hinges are deprecated lookup-only nodes; Arrays_Deploy is replaced by Convergence. The consuming game must implement the documented alignment/energy gate, moved auxiliary sockets and animation migration before adopting these files.

All six exports pass family validation, including decoded Meshopt, animation parity, loop seams, sockets, names, materials, hashes and budgets. The firing corridor passes 3,321 rays per encoding over 41 phases and nine aiming combinations at a 0.75 m clearance radius. The detailed scene/poster were rendered in Blender; plain detailed and decoded game previews were inspected in Safari. Game release gltfpack output, laser-lab cameras, final thresholds and reference-phone performance remain pending. No FPS improvement is claimed.

The viewer adds a complete convergence → firing → recovery demonstration, timeline scrubbing, a lens-engine camera, tracking and emissive controls, and an optional viewer-only clearance guide. Shared navigation and website documentation are regenerated.

Hand-off: this commit plus assets/sol82/. Geometry/choreography: tools/asset-pipeline/sol82-syzygy.mjs; exporter: tools/asset-pipeline/build-sol82.mjs. Detailed Blender scene: source/blender/sol82-orbital-laser.blend. Design and migration: [current SOL-88 design](../docs/SOL-88-SYZYGY.md).

## 15 September 2026 / SOL-82 orbital laser platform

**Contract candidate delivered; laser-lab ground-camera, close-orbit and reference-phone review pending.** Authored SOL-82 as a 52.55 m combat satellite with a shielded octagonal bus, guarded sensor prow, triple capacitor/reactor spine, separated thruster pods, broad tracking wings, paired deployable thermal radiators and a two-axis ventral optical assembly. The primary Workshop presentation is cyan wireframe telemetry; the same topology also carries the complete carbon, gunmetal, cyan, amber and engine-driven emissive treatment for rare cut-ins.

| SOL-82 tier | Triangles | Draw calls | Plain bytes | Meshopt bytes | Motion |
| --- | ---: | ---: | ---: | ---: | --- |
| Detailed / LOD0 | 9,436 | 7 | 447,372 | 100,504 | Four clips; close cinematic/recording master |
| Game / LOD1 | 4,940 | 7 | 264,808 | 69,912 | Four clips; arrival, departure and close orbit |
| Distance / LOD2 | 2,700 | 1 | 78,936 | 24,272 | Static deployed sky silhouette and glint |

`ROOT` and `APERTURE` coincide at the beam exit; local and default world `-Y` is the fire direction, while +Z remains direction of flight. `OPTICS_YAW` and `OPTICS_PITCH` are deliberately absent from all clip tracks so the game can steer them continuously. `Arrays_Deploy` lasts 2.5 seconds, `Aperture_Open` and `Aperture_Close` last 0.6 seconds each, and `Idle_Cycle` lasts 8 seconds. LOD1 is 4,940 triangles / 7 draws / 264,808 plain bytes; LOD2 is 2,700 triangles / 1 draw / 78,936 bytes, so both meet the landmark targets.

The energy lore treats 120 MW as stored optical output: a shielded continuous-power core charges a 1.2 GJ pulse store between passes, while the arrays operate the bus, cryocoolers and optical control. Phase-change sinks accept the ten-second burn and radiator vanes reject the heat afterward. The game still owns the beam, footprint, aim marker, scorch, smoke and HUD. Plain GLB and decoded Meshopt files pass glTF validity, self-containment, names, material, animation, aperture, bounds, hash and budget checks. D1–D3 remain intentionally absent because the platform cannot currently be damaged.

Hand-off folder: `assets/sol82/` at the commit containing this entry. Production source: `tools/asset-pipeline/build-sol82.mjs`. Editable review scene: `source/blender/sol82-orbital-laser.blend`.

## 13 September 2026 / SH02 four-piece salvage staging

**Contract candidate delivered; game-camera/reference-phone review pending.** The AFR-01 viewer no longer composes an intact rocket beside a recycler that is supposedly dismantling it. A separate `sh02_salvage_layout` family stages four addressable D0 assemblies around the service arm: the deployed legs and engines remain joined to the lower two-band booster, the upper tank lies separately, the complete top cargo capsule lies on its side, and a newly authored hatch-open module identifies where ISAO emerges.

| SH02 salvage tier | Triangles | Draw calls | Plain bytes | Meshopt bytes | Behavior |
| --- | ---: | ---: | ---: | ---: | --- |
| Detailed / LOD0 | 20,418 | 4 | 1,721,028 | 565,172 | Four static movable section roots; source landing gear and cargo-capsule detail retained |
| Game / LOD1 | 4,796 | 4 | 157,432 | 50,864 | Four static movable section roots and five sockets |
| Distance / LOD2 | 2,398 | 1 | 69,996 | 22,560 | One merged draw with lookup-only section roots and sockets |

The intact animated `assets/sh-rocket/sh_rocket.glb` remains preserved. `salvage_stage: 1` is explicitly independent of D0 damage and LOD selection. The game and distance tiers meet the small-landmark numeric targets; decoded Meshopt, GLB validity, hashes, names, bounds, socket parity and source preservation validate. The AFR-01 metrics continue to exclude SH02 context cost. Successive section-removal states, game-camera thresholds, reference-phone performance and sound remain pending.

Hand-off folder: `assets/sh02-salvage/` at the commit containing this entry.

## 13 September 2026 / AFR-01 Seed Foundry vertical slice and Assembly conveyor

**Contract candidates delivered; game-camera/reference-phone review pending.** AFR-01 now demonstrates ISAO's first build as a sixteen-second diegetic chain: the reused service arm aims at `SALVAGE_PANEL_00`, blue cutter sparks mark contact, the panel transfers into the processor, the induction signal and separator activate, and a relabeled construction-feed barrel fills for Stålheart. A separate four-second `Foundry_Process_Cycle` supports continuing operation.

| AFR-01 tier | Triangles | Draw calls | Plain bytes | Meshopt bytes | Motion |
| --- | ---: | ---: | ---: | ---: | --- |
| Detailed / LOD0 | 6,788 | 41 | 439,772 | 176,428 | Two clips; reused detailed arm and barrel structure |
| Game / LOD1 | 1,660 | 8 | 92,728 | 42,504 | Two clips; rigid articulated arm proxy |
| Distance / LOD2 | 1,228 | 1 | 52,224 | 19,336 | Static lookup-only tier |

The SH02 remains a separate preserved asset; the newer entry above records its derived four-piece salvage context. Its cost is excluded from the AFR metrics. `rocket_salvage_stage` remains independent of D0–D3 and LOD selection. The detailed barrel reuses the source structure while omitting the misleading fuel placard and adding an AFR cyan collar. Runtime sparks should come from `SOCKET_CUTTER_TIP`, using the authored `CUTTER_ARC_ON` and `CUTTER_ARC_OFF` cues instead of shipping the preview mesh as a particle system. Resource-inventory wiring, audio and D1–D3 remain future work.

The Assembly Line LOD generator now omits all four detailed rover workpieces and replaces six reduced conveyor modules with a single dark 2.05 × 0.22 × 23.9 m oblong. D0 LOD1 measures 5,186 triangles / 3 draws / 392,648 bytes; its eight-arm 36-track cycle remains intact. D0–D3 LOD1/LOD2, decoded Meshopt copies, names, sockets, damage distinction and the continuous belt bounds validate. A fresh Blender render confirms the conveyor reads clearly beneath the arms.

Hand-off folders: `assets/arrival-foundry/` and `assets/assembly-line/` at the commit containing this entry. Editable AFR review scene: `source/blender/afr-01-seed-foundry.blend`.

## 13 September 2026 / Assembly viewer repair and arrival recycler concept

**Viewer repair completed; concept captured at this checkpoint.** The Robotic Assembly Line viewer previously called `toLocaleString()` on absent `draw_calls` metadata for detailed reusable modules, so selecting the Articulated service arm could stop at `LOAD FAILED`. The viewer now measures loaded render primitives as a fallback and safely displays missing numeric or plot metadata. The module cache key was refreshed. The documentation builder now preserves the Roadmap's global item numbers across section breaks.

Captured the game designer's first-build sequence in the [arrival recycler concept brief](../docs/CONCEPT-ARRIVAL-RECYCLER.md). At this checkpoint no recycler GLB existed; the later entry above records the delivered first vertical slice. Salvage stages remain distinct from damage states and LOD tiers, and blue cutter sparks remain specified as socket-driven runtime VFX.

## 13 September 2026 / Canonical Stålheart and wireframe-only MÖRK fabrication

**Composite rebuilt; game-camera/reference-phone review pending.** Removed the separate legacy Stålheart reduction from the fabrication pipeline. LOD0, LOD1 and LOD2 now import the exact intact D0 members `terraformer_3000_d0`, `terraformer_3000_d0_lod1` and `terraformer_3000_d0_lod2`. The standalone Stålheart viewer now exposes those same tier IDs across D0–D3, matching the HUGIN/Stålheart comparison. The fabrication manifest records each canonical source ID, hash and measured triangle/draw count; validation requires exact parity and stable animated pivots.

The MÖRK sequence no longer exports or reveals solid tank geometry. `MORK_Fabrication_Sequence` resolves twelve cyan line bands from bottom to top over 16 seconds and stops on a complete, recognizable MÖRK wireframe. The full cannon, turret, hover chassis and surface topology remain legible at the endpoint. `MORK_BUILD_WIREFRAME` is the primary node. `MORK_BUILD_LATTICE` and the former two solid-stage names remain empty deprecated lookup aliases so existing integration can migrate without accidentally rendering armor. The static LOD2 is now the 100% wireframe endpoint rather than a 50% build.

| Tier | Solid triangles | Draw calls | Plain bytes | Meshopt bytes | MÖRK state |
| --- | ---: | ---: | ---: | ---: | --- |
| Detailed / LOD0 | 165,404 | 795 | 12,399,036 | 1,867,220 | 12-band animated wireframe |
| Game / LOD1 | 7,342 | 23 | 595,400 | 260,920 | 12-band animated wireframe |
| Distance / LOD2 | 2,173 | 2 | 161,024 | 86,448 | Complete static wireframe |

The reported triangles belong to the solid Stålheart geometry; MÖRK uses line primitives. LOD1’s canonical Stålheart remains 7,342 triangles / 10 draws; the additional draws are twelve independently keyed print bands and the moving boundary. The plain game file remains above the 400 KB landmark transfer target. Visual review in Safari covered the decoded Meshopt endpoint and 50% bottom-up print state. Validation also covers plain glTF errors, decoded Meshopt, hashes, finite full-tank bounds, zero MÖRK mesh primitives, discrete band keys, complete Stålheart visibility and exact canonical tier parity. No FPS improvement is claimed.

Hand-off folder: `assets/fabrication-lab/` at the commit containing this entry.

## 13 September 2026 / Readiness and naming audit

**Library-wide evidence pass completed; legacy migrations remain ordered follow-up work.** Replaced Workshop capability badges and unsupported “game-ready” labels with four evidence states: Original, Legacy derivative, Contract candidate and Reviewed runtime. No collection claims Reviewed runtime because no checked-in hand-off yet contains representative game-camera captures, tuned selection thresholds and reference-phone measurements together.

The reproducible audit reads every GLB JSON chunk and all asset manifests. It records SHA-256, bytes, triangles, draw calls, materials, textures, skins, clips and node-name findings per file. Across 453 GLBs and 34 manifests, all 159 files in current candidate scope pass; 283 original/legacy files retain reported naming debt and zero manifest references are missing. Current candidates fail the audit on noncanonical filenames, unnamed/duplicate/dotted nodes, invalid declared engine names, missing lookups or inconsistent declared name sets across a family. Preserved originals and legacy derivatives are still inventoried, but their findings are a migration backlog rather than a false compliance claim.

Solar’s coordinated migration replaces 8,361 Blender-leaked or noncanonical identifiers across 48 plain GLBs, regenerates 48 Meshopt derivatives, and publishes the complete old-to-new map. Thirty-nine static `TRACKER_TILT` lookups were restored to D3 across LOD0/1/2 under the same rack parents and rest transforms as D0. The manifest now declares one engine-name set per Solar family, and validation checks name, parent and local-transform parity for every damage/LOD pair. Assembly’s signed finger controls are now `FINGER_P1` and `FINGER_N1` consistently in all eight plain and compressed candidates; its four-name migration is also published.

Evidence: `docs/ASSET-AUDIT.md`, `docs/generated/asset-contract-audit.json`, `docs/ASSET-NAMING.md`, `assets/solar-power/name-migration-v1.json` and `assets/assembly-line/name-migration-v1.json`.

## 13 September 2026 / SH02 landing-island distance candidate

**Library candidate completed; map-camera/reference-phone review pending.** Added a static D0 map, orbit, loading and far-view composite of the deployed SH02 and the documented 16 × 16 m landing-site slab. The animated `sh_rocket.glb` and editable Blender source remain preserved as the approach/authoring assets.

| Asset | Triangles | Draw calls | Plain bytes | Meshopt bytes | Clips |
| --- | ---: | ---: | ---: | ---: | ---: |
| Animated approach source | 23,502 | 107 | 1,587,456 | — | 5 |
| Static landing-island LOD2 | 2,154 | 1 | 52,424 | 22,512 | 0 |

The distance export preserves the 21.4 m deployed silhouette, three-leg stance, island top at Y=0, 1.2 m skirt and cargo-capture socket. Existing rocket, booster, capsule, door, marking and landing-chain names remain as non-articulating lookup nodes; move the complete root only. Markings and five clips are deliberately omitted because they cannot read or operate in the merged static tier. Swap to the approach asset before leg, suspension, cargo-door or marking behavior becomes visible.

SH02 presently authors only intact D0. The older HUGIN wreck is a separate legacy family, so D1–D3 were not fabricated or mislabeled. Validation checks the original source plus exact hashes, bytes, triangle/draw/material/texture/skin/animation counts, finite non-degenerate geometry, unique dot-free names, hierarchy and socket parity, island corners/skirt, rocket-only elevated bounds, budgets and decoded Meshopt output. Perspective and map renders compare source composition with LOD2. No FPS improvement is claimed.

The HUGIN/SH02 Workshop viewer now switches between the animated detailed rocket and the static landing-island tier, disables irrelevant animation/marking controls for LOD2, reports measured geometry and provides plain plus Meshopt downloads. Hand-off folder: `assets/sh-rocket/` at the commit containing this entry.

## 13 September 2026 / Robotic assembly-line contract LOD candidates

**Library candidate completed; game-camera/reference-phone review pending.** Added LOD1 and static LOD2 exports for the complete robotic assembly line across D0–D3. The detailed plain GLBs and editable Blender scene remain preserved as authoring sources.

| Tier | Triangle range | Draw calls | Plain-byte range | Motion |
| --- | ---: | ---: | ---: | --- |
| LOD1 | 4,196–5,188 | 1–3 | 125,800–393,336 | D0/D1: `Assembly_Cycle`, 8.0 s, 36 tracks |
| LOD2 | 2,074–2,932 | 1 | 60,264–81,196 | Static |

D0/D1 LOD1 converts the eight articulated robot assemblies to one rigid-weighted skinned mesh with a 45-joint skeleton. It retains all 36 useful arm-control tracks and matches sampled source transforms. The original 180 tread and 12 roller targets are omitted because hundreds of individually animated objects are not an appropriate runtime belt implementation; use a shader/material offset or one engine control if belt travel must read.

LOD2 uses authored per-robot and structural proxies so the factory skyline survives reduction. D1 marks one warning arm, D2 removes destroyed gantry crossbeams while retaining columns, and D3 preserves broken conveyor rails and the tallest wreck remnant. Stable roots, all arm-control lookup nodes, four sockets, collider metadata, plot, coordinate system and damage identifiers remain consistent.

Validation reports zero glTF errors/warnings and checks hashes, exact bytes/triangles/draws, one material, zero textures, finite non-degenerate geometry, unique dot-free names, required nodes, socket parity, rigid weights, exact clip duration/targets, sampled animation parity, source bounds, damage distinction, budgets and decoded Meshopt copies. A separate Blender render pass reviewed all eight silhouettes. No FPS improvement is claimed.

The Workshop assembly-line viewer now defaults the complete line to LOD1, exposes LOD2 and the detailed source, reports draws and bytes, and offers plain plus optional Meshopt downloads. Reusable modules remain honestly labeled detailed originals. Hand-off folder: `assets/assembly-line/` at the commit containing this entry.

## 13 September 2026 / HUGIN and Stålheart contract LOD candidates

**Library candidate completed; game-camera/reference-phone review pending.** Added standalone LOD1 and static LOD2 exports for HUGIN and Stålheart across D0–D3. The preserved detailed plain GLBs remain the authoring source; the older approximately 40k derivatives remain available only for regression comparison.

| Family | Tier | Triangle range | Draw range | Plain-byte range |
| --- | --- | ---: | ---: | ---: |
| HUGIN | LOD1 | 7,138–7,192 | 1–7 | 203,420–287,836 |
| HUGIN | LOD2 | 2,186–2,193 | 1 | 69,300–72,452 |
| Stålheart | LOD1 | 7,146–7,342 | 1–10 | 210,524–329,980 |
| Stålheart | LOD2 | 2,167–2,196 | 1 | 73,052–76,780 |

D0/D1 LOD1 retain `Cargo_Recovery_Cycle` at 20 seconds and `Terraforming_Cycle` at 16 seconds. HUGIN keeps six animated recovery controls; Stålheart keeps the gantry, carriage, tool lift and J1–J6 motion. The forty individually animated flexible-feed segments are omitted from Stålheart LOD1 because they do not read at its intended distance; primary feeds and machine silhouette remain. LOD2 files contain one static vertex-colour mesh and one material, while stable lookup controls remain as non-articulating nodes.

Validation reports zero glTF errors/warnings and checks exact hashes, bytes, triangles, draws, material/texture counts, finite non-degenerate geometry, silhouette bounds, unique dot-free node names, required nodes, local transform parity, clip names/durations, sampled primary-control motion and decoded Meshopt copies. A separate rendered visual pass confirms recognizable intact silhouettes and meaningful reduction between tiers. No FPS improvement is claimed.

The Landmark LOD Workshop now opens on the current LOD1 candidates and exposes LOD2, legacy and detailed comparison with truthful review labels and direct downloads. Hand-off folders: `assets/launchpad/` and `assets/terraformer/` at the commit containing this entry.

## 13 September 2026 / MÖRK and ISAO static distance tiers

**Completed for recurring background use; game-camera thresholds remain to be measured.** MÖRK and ISAO are units, but their actual staging creates repeated far-view roles: intact MÖRK 2 and MÖRK 3 appear diegetically inside containers, while ISAO is usually too distant for facial pixels or limb acting to read. That evidence justifies static LOD2 exceptions to the usual one-tier unit policy.

| Asset | Intended use | Triangles | Draw calls | Plain bytes | Clips |
| --- | --- | ---: | ---: | ---: | ---: |
| MÖRK D0 LOD2 | Intact container, background, map and loading displays | 1,706 | 1 | 222,796 | 0 |
| ISAO LOD2 | Distant flight, background, map and loading views | 1,800 | 1 | 177,028 | 0 |

Both tiers use one merged vertex-colour mesh, one material, zero textures and no clips. Stable roots and control/socket empties remain for lookup, but their child controls do not articulate the merged geometry. MÖRK’s long cannon assembly is protected from simplification because it defines the silhouette; the same D0 proxy can be instanced for repeated intact container displays. ISAO omits unreadable emotion dots and substitutes one non-emotive cyan functional panel signal. The engine may translate or rotate each complete root.

Swap MÖRK to its low-poly game tier before combat, turret motion, ammunition changes or damage. Swap ISAO to LOD1 before facial or limb performance becomes readable. ISAO’s threshold must be based on projected screen size and measured on the actual game camera/reference hardware, not copied from the 150 m landmark rule. D1–D3 MÖRK distance tiers are intentionally absent until a damaged-background use is established. No FPS improvement is claimed.

Validation reports zero glTF errors/warnings and checks hashes, exact geometry/byte metrics, one-draw construction, zero textures/skins/animations/degenerate triangles, ground placement, silhouette dimensions, stable dot-free names and required engine nodes. Hand-off folders: `assets/hover-tank/` and `assets/isao-birudoron/` at the commit containing this entry.

The MÖRK workshop module cache key was refreshed with the distance-tier delivery so an already-open browser cannot keep the older two-tier viewer and incorrectly report the 6,742-triangle game model after selecting Static.

## 13 September 2026 / ISAO-Birudorōn production alpha

**Production-alpha character family delivered; art and gameplay review pending.** The supplied draft remains byte-for-byte intact as the initial concept. Beside it, a new detailed master and reduced game tier rebuild ISAO as the Japanese ビルドローン (“build drone”) that puts Stålheart together before the Terraformer fabricates MÖRK vehicles.

The new silhouette retains the inset LED face, four construction limbs and central nozzle while adopting the MÖRK/KORP vocabulary: graphite armor, recessed cyan lift/tool hardware, protected rotor rings, amber service marks, sturdy chamfers and exposed mechanical joints. All tiers use metres, +Y up, +Z forward and a ground-level `ISAO_ROOT`. Stable dot-free pivots articulate four rotors, four hip/knee/claw chains, body pitch and a yaw/pitch/extend fabrication nozzle in LOD0/1; the same named controls and twelve lift, claw, cargo, tool and Terraformer-interaction sockets remain available for lookup in static LOD2.

Seventeen embedded clips are delivered with explicit durations: `Rotor_Cycle` (1.0 s), `Hover_Idle` (4.0 s), fourteen `Emotion_*` clips (1.2–4.0 s) and `Tool_Fabricate` (2.0 s). The emotion system combines four channels: LED dot pattern, facial pattern animation, limb/body acting and semantic color. Curious uses an amber left–center–right pupil scan while its mouth and eye framing stay fixed. Determined adds an amber four-limb brace; Sad adds a slow purple droop; Skeptical adds an animated amber brow, side lean and wrist tap; rare Love adds a pulsing pink heart and self-hug. This revision adds green Glee, purple Worried, red Angry, amber Surprised and purple Sleepy performances. Neutral is now a deliberately flat two-eye/four-dot expression. The preserved concept’s runtime face orientation remains corrected without altering its GLB.

LED visibility channels now use glTF `STEP` interpolation while body and limb motion remains smooth. Hidden faces rest at exact zero scale, and validation samples every expression frame to require exactly one full-size face. This removes the jarring miniature glyph that previously appeared while Blender linearly interpolated one facial state down and the next state up.

| Tier | Triangles | Draw calls | Plain bytes | Clips |
| --- | ---: | ---: | ---: | ---: |
| Detailed / LOD0 | 45,780 | 99 | 3,362,660 | 17 |
| Game / LOD1 | 17,264 | 49 | 1,570,944 | 17 |
| Distance / LOD2 | 1,800 | 1 | 177,028 | 0 |

All three production exports have zero textures. The reduced game tier remains below the 25,000-triangle unit guideline; the richer LOD0 is reserved for recordings rather than runtime. The 99/49 draw counts remain explicit alpha optimization targets, so those articulated tiers are not marked Reviewed runtime and no FPS claim is made. The static one-draw LOD2 is now delivered for distant staging, with its actual swap threshold pending game-camera measurement. D1–D3 damage states, colliders, animation blending and final Stålheart assembly timing remain pending.

The validation suite reports zero glTF errors/warnings and checks hashes, exact byte/triangle/draw counts, zero degenerate triangles, neutral/rest bounds, ground placement, hierarchy and socket parity, unique dot-free node names, clip durations, expression/limb/tool/rotor bindings, `STEP` facial switching, exact hidden scales and one full-size face per sampled emotion frame.

[Open ISAO-Birudorōn](../isao-birudoron/) · [Production-alpha hand-off and concept audit](../assets/isao-birudoron/README.md). Hand-off folder: `assets/isao-birudoron/` at the commit containing this entry.

## 12 September 2026 / Stålheart printing a MÖRK tank

**Historical implementation, superseded by the 13 September wireframe-only rebuild above.** This first pass reused the existing Terraformer 3000 / Stålheart and MÖRK tank in a dedicated fabrication scene. Its 16-second one-shot formed opaque chassis and weapon stages; those solid stages and its separate Terraformer reduction are no longer present in the current exports.

The historical metrics and behavior are intentionally not repeated as current guidance. Use the 13 September entry, current `assets/fabrication-lab/manifest.json` and integration README for the active wireframe-only hand-off.

## 12 September 2026 / MÖRK turret cleanup and wireframe

**Completed.** Removed the intersecting turret cheek overlays from standard and low-poly tanks, including the copies in loaded containers and deployment dioramas. Added a wireframe toggle alongside neutral shading in the tank viewer. Rebuilt source files and container package; checks cover weapon clearance, animations, ammunition display, container fit and rollout.

## 12 September 2026 / KORP roof fit correction

**Completed.** Front and rear armor panels now conform to the sloping roof, and rear access hatches sit on their supporting surfaces. The shallow dorsal spine had folded side faces; its chamfers now scale to the available section height. Updated all three exports, source and package. Current budgets: detailed 5,228 triangles, game 2,472, distance 1,218; draw calls remain 50 / 16 / 1.

## 12 September 2026 / KORP heavy gunship

**Completed.** Authored through Blender MCP as a MÖRK-manufacturer aircraft. Twin forward rotary cannons pitch down 70° and the centerline heavy cannon 60°. Four tilting engine pods, retractable landing supports and a rear service ramp use stable engine-facing nodes.

Detailed tier: 6,428 triangles / 50 draws. Game tier: 2,424 triangles / 16 draws with one shared vertex-color material. Optional static distance tier: 1,194 triangles / one draw. Seven mechanical clips in detailed/game tiers; aiming and engine tilt remain engine-driven. Only D0 is authored. The distance tier is a parked proxy, not a moving aircraft LOD replacement.

Validated GLB structure, unique stable names, sockets, triangle hygiene, clip durations and muzzle clearance against the hull. [Open KORP](../korp/) · [Runtime contract](../assets/korp/README.md). Hand-off folder: `assets/korp/` at the commit containing this entry.

## 12 September 2026 / Collaboration contract and navigation

**Completed.** Adopted the game developer's export contract as project guidance. Plain GLB is the source of truth; upstream Meshopt copies are optional. Stable named nodes, complete damage/LOD matrices, manifests and measured budgets are part of the hand-off. The game loads distance geometry first and approaches the game tier at 150 m with hysteresis; this differs from the Solar viewer's illustrative screen-size switching.

Added shared Workshop, Devlog and Best Practices navigation to every asset viewer. The detailed contract and budget table are available in [Best Practices](../best-practices/).

## 12 September 2026 / Solar Power LOD exports

**Completed.** Four modules × four damage states × three detail levels. Original detailed files preserved. Plain and Meshopt files are supplied for each of the 48 variants.

| Intact complex | Triangles | Draw calls | Plain bytes | Meshopt bytes |
| --- | ---: | ---: | ---: | ---: |
| Detailed / LOD0 | 131,236 | 1,150 | 9,203,540 | 466,996 |
| Game / LOD1 | 3,856 | 7 | 339,812 | 51,132 |
| Distance / LOD2 | 2,752 | 1 | 237,088 | 49,296 |

All 96 files passed plain/decoded loading, geometry, socket and metadata checks, including 48 damage/power combinations. Game tracking pivots remain; the distance mesh is static. These measurements are export budgets, not a phone FPS benchmark.

[Open Solar Power](../solar-power/) · [Runtime notes](../assets/solar-power/README-LODS.md). Hand-off: commit `b9dc51ad8294aa4ebe2e74d9eceeced71d401ac8`, folder `assets/solar-power/`.

## 12 September 2026 / Ammunition library

**Completed.** 18 authored ammunition families and three reused motion-lab missiles. Complete rounds, separate flight projectiles and empty cases where applicable, with game and display meshes. MÖRK Arrowhead revised to a slender rod and flared collar after reference feedback.

[Open Ammunition](../ammunition/). Hand-off: commit `b7edeb390e93f8e7999dc44a96ba53ae4f5fda46`, folder `assets/ammunition/`. Legacy references also require `assets/missile-kit/` from that commit.

## Feedback for the next hand-off

Send the module and pinned revision, the game camera used (map, third person or optic), triangles/draws/bytes as loaded, and a screenshot from that camera. Include FPS measured on the reference phone when reporting performance. Keep each request focused on one module and identify the budget it should meet.
