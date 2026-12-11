# Forge tool inventory (2026-12-10)

Agent: Morpheus (forge-mcp). Read from `rhobear75/forge` main at `6c09124` and `rhobear75/rhobear-builds` main at
`bc81e1bd`. Strict: a plan, an issue, a doc row or a hidden screen is **not** "in the app".

- **App:** the Forge desktop app as a person uses it today: a screen or Tools card they can reach, or Rho's agent
  tool (`web/agent-tools.js`). "Runs" means the repo's tests exercise it and they pass in CI.
- **MCP:** a `forge.*` tool on the RHOBEAR connector (`cloud/src/mcp`). The engine tools run Forge's own `web/lib`
  code on the headless engine (`deploy/forge-engine`). `forge.split`, `forge.edit` and `forge.make` are hosted
  Studio jobs (Modal).
- **Open PRs:** none add or change a tool (forge #78/#79 are sign-in; builds #285 is the sign-in return).

## What Neo asked about

| Tool | (a) In the Forge app today | (b) Forge MCP tool |
|---|---|---|
| **Split a model into parts** | **Built.** There are four splits. **Split for my printer** cuts to the bed with keyed or dowel joins (`web/tools/bed-split.js`, `web/printer-split.js`, agent `split_for_printer`). **Advanced splitter** makes one angled plane cut (`web/tools/advanced-split.js`). **Make it a puzzle** cuts an even grid (`web/tools/puzzle.js`). **Color Splitter** turns a painted 3MF into colour pieces (`web/tools/colour-split.js`, local Python `colour-python.cjs`, agent `split_by_colour`). Plus Shape-step colour bands by height. | **Yes.** `forge.fit_bed` (cut to the bed, keyed/dowel), `forge.part_bands` (colour bands by height), and `forge.split` (Studio job: a painted/textured model into glue-together pieces and plates). No angled plane cut or puzzle tool on MCP. |
| **Hanging features (hooks, keyholes, mounts)** | **Built but not reachable.** The wall hanger (nail, thumbtack, screw with countersink, hook, keyhole; a real CSG hole cut on the Studio's `/api/hole`) is in `web/index.html` ("wall hanger"). It opens only from the old `#toolbar`, which the locked desktop UI hides (`web/lock-runtime.css:27`), and no agent tool calls it. **Mounting plate** (a measured plate with four screw holes, preset "Shelf bracket") is a live Tools card (`web/tools/plate.js`). | **No hanging tool.** A mounting plate can be built as a measured recipe through `forge.part_add`; keyholes/hooks have no MCP tool. |
| **The STL Buddy tools (FORGE-20, F01–F20)** | **11 built, 3 partial, 6 not built.** See the table below. | Only through the general tools (below). |
| **Resize and reshape** | **Built.** The Shape step has Move, Rotate, **Size**, Lay flat, Center, Copy, Mirror and Delete (`web/shape-pane.js`), plus the morph sliders Puff up, Twist, Taper, Smooth and Bend. "Brush the area, say the change" sculpts one spot (`web/lib/region-edit.js`). Agent: `resize`, `reshape`, `edit_area`. **Make it life size** sizes a part to a real height before splitting (`web/tools/bed-split.js`). | **Yes.** `forge.part_transform` (resize, scale, rotate, move, mirror, lay flat, place), `forge.part_reshape` (inflate, twist, taper, smooth, bend), `forge.area_edit` (raise, lower, thicken, thin, flatten, smooth). |
| **Helmet** | **Not built.** STL Buddy's "Make It Wearable" (F13) and "MyFit" (F15) have no code. | No. |
| **Shelf** | **Not built.** STL Buddy's "Shelf Sitter Maker" (F17, flat bottom and movable limbs) has no code. The only shelf-related piece is the Mounting plate's "Shelf bracket" preset. | No. |
| **Cup cozy** | **Built.** The fitted holder makes can sleeves (12 oz regular, 12 oz skinny/sleek, 250 ml slim, 16 oz Monster) and a tapered pint sleeve (`web/tools/fitted.js`, `web/lib/fit-templates.js`, agent `make_fitted`). | **Yes.** `forge.part_add` with a fitted template (sleeve, tapered, pocket, NFC, topper). |
| **Bath and Body Works candle cozy** | **Not built as a preset.** There is no candle preset. The same sleeve template takes a typed item diameter and height, so a measured jar sleeve can be made by hand. Nothing knows the 3-wick jar's size. | Only as a sleeve with typed measurements through `forge.part_add`. |
| **An image or a link from another AI → a 3D model** | **Built.** A photo dropped or pasted into Forge (a file, a data: image, or an image link the main process fetches: `fetch-image`), the "Turn this photo into a figure" chip, or a concept picture from Design with me, all go to Make 3D (agent `make_3d`; the Studio's TRELLIS.2 `/api/generate`). A MakerWorld link comes in as a model through **Bring in a link** (`bring_in_link`, the person's own sign-in). For desktop customers the hosted make depends on the Studio gate's sign-in (forge #78 notes the gate still wants its own email cookie). | **Yes.** `forge.make`: `prompt`, `image_url` (public https PNG/JPEG/WebP) or `image_base64`, metered from credit. A model file by link is `forge.part_add` `model_url`. A MakerWorld card is `forge.makerworld`. |

## STL Buddy's 20 tools (FORGE-20) against Forge

| # | STL Buddy tool | Forge today | MCP |
|---|---|---|---|
| F01 | Model Splitter | **Built:** Split for my printer, Advanced splitter | `forge.fit_bed` |
| F02 | Hand Sanitizer Holder | **Partial:** the fitted "pocket" template (soap or bottle pocket) has no sanitizer preset and no "from an STL or photo" | `forge.part_add` fitted |
| F03 | Soap Holder | **Built:** fitted soap-bar preset | `forge.part_add` fitted |
| F04 | Hand Cream Topper | **Built:** Cap topper (`web/tools/topper.js`) | `forge.part_add` fitted (topper) |
| F05 | Clicker Factory | **Not built** | No |
| F06 | Color Splitter | **Built:** Color Splitter card, local Python splitter | `forge.split` (Studio) |
| F07 | Flexi Cutter | **Partial:** Make it poseable cuts a figure into plug-together pieces with snap or ball joints (Studio `/api/split`, `web/tools/poseable.js`). It does not make print-in-place flexi joints. | No poseable tool |
| F08 | Ice Cream Pint Maker | **Built:** tapered pint sleeve | `forge.part_add` fitted |
| F09 | Koozie Maker | **Built:** can sleeves | `forge.part_add` fitted |
| F10 | Make It a Potion | **Not built** | No |
| F11 | Make It A Puzzle | **Built:** puzzle card (an even grid of keyed pieces) | Only `forge.fit_bed`-style cuts |
| F12 | Make It Life Size | **Built:** a real height, then split for the bed | `forge.part_transform` + `forge.fit_bed` |
| F13 | Make It Wearable | **Not built** | No |
| F14 | Mold Maker | **Built:** two-part casting mold (Studio `/api/mold`, `web/tools/mold.js`) | No mold tool |
| F15 | MyFit (cosplay armour to a body) | **Not built** | No |
| F16 | NFC Tag Maker | **Built:** sealed pocket, optional printer pause | `forge.part_add` fitted (NFC) |
| F17 | Shelf Sitter Maker | **Not built** | No |
| F18 | SVG to STL | **Built:** `web/tools/svg.js`, agent `svg_to_solid` | `forge.part_add` (SVG) |
| F19 | STL Customizer (text, logos, curved) | **Partial:** text wrapped on a round part (`web/tools/curved-text.js`) and 3D text are built. A logo stamp exists in `web/index.html` (`#logoDrop`), but I found no control in the locked UI that opens it. There is no name/text customizer for an existing model's flat faces. | `forge.part_text`, `forge.part_add` (text) |
| F20 | Texture Studio | **Built:** knurl, ribs, waves, dots | `forge.part_texture` |

## Other real tools Neo didn't list

| Tool | In the app | MCP |
|---|---|---|
| Join / Cut two parts (CSG) | `combine_parts` | `forge.part_combine` |
| Paint by brush, filament per part, AMS colour match | Colour step, `paint_brush` | `forge.part_filament`, `forge.part_paint` |
| Strength and infill per part | Strength & infill card, `set_infill` | `forge.part_infill` |
| Print check and fixes (thin walls, holes; thicken or print bigger) | `print_check`, `fix_print_check` | `forge.print_check`, `forge.print_fix` |
| Plates over a printer farm, estimate time and grams | Print step, `estimate_plastic` | `forge.plates`, `forge.estimate` |
| OrcaSlicer slice and preview | `prepare_print` | No (needs Orca; desktop only) |
| Send, start, pause, resume, queue on a home printer (Bambu LAN, Klipper, OctoPrint) | Print view (the person presses Send/Start) | Read only: `forge.my_printers`, `forge.my_printer_status` (printers for agents, off by default) |
| Repair a mesh | on import | `forge.part_repair`, `forge.inspect` |
| Assembly order for cut pieces | `assembly_steps` | `forge.assembly_steps` |
| Concept pictures, design record and tasks | Design with me (`make_concepts`, `design_status`, `add_task`) | `forge.design_record`, `forge.design_note` |
| Measured functional parts (bracket, mount, enclosure, adapter) | `build_measured_part`, Mounting plate | `forge.part_add` (measured recipe) |
| Catalog of stored models | Catalog, `catalog` | No |
| Render a picture, export 3MF/STL | screenshots, Save | `forge.render`, `forge.export` |
| Natural-language edit of a model (Studio LLM edit) | Rho chat | `forge.edit` (Studio job) |

Not tools: `forge.hero` and `forge.pet` are cosmetic store items (`cloud/src/cosmetics.mjs`), not geometry tools.
