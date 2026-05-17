# Kachchimaduwa PKW Web Viewer — Build Spec

> A spec for a Three.js + React web app that presents the detail design of
> the Kachchimaduwa Piano Key Weir (PKW) spillway. This file is intended to
> be dropped into a fresh Claude Code session in an empty directory; that
> session should be able to build the app end-to-end from this spec alone.

---

## 1. What we are building

A single-page web app that lets an engineer or stakeholder **explore the
Kachchimaduwa PKW design in 3D**, switch between plan / section / isometric
views, hover over elements to read RLs and dimensions, and **scrub the
upstream water level** to watch the water rise from FSL up through the
design flood and visualise the flow over the keys.

The app is **read-only / informational** — there is no backend, no
persistence, no auth. All design data is baked into the source as a
TypeScript object.

### Primary users
1. Irrigation engineer / reviewer who wants a faster grasp than reading the
   design memo.
2. Client / non-engineer stakeholder who needs to see what the structure
   looks like in context.

### Success criteria (must-haves)
- The PKW (all 13 units, Type C with downstream overhang) is rendered to
  scale in 3D.
- The tank bund and the upstream / downstream apron context are present
  enough to read the structure in its setting.
- User can pan/orbit/zoom freely with the mouse, and snap to **Plan**,
  **Upstream elevation**, **Downstream elevation**, **Section through
  inlet key**, and **Section through outlet key** views via buttons.
- A water-level slider drives a translucent water plane and a simple
  procedural water-surface that overtops the crest at H > 0.
- Clicking any element (slab, side wall, inlet floor, outlet floor, apex
  wall, cutoff, end sill, baffle, chute block) highlights it and shows a
  side-panel with: name, top/bottom RLs, dimensions, concrete grade,
  reinforcement note.
- Key RLs are shown as labels in 3D (toggleable).

### Non-goals (do NOT build)
- No FEA, no CFD, no real fluid simulation — water is decorative.
- No editing of the design. The user does not change geometry; only the
  viewing parameters (camera, water level, label toggles, exploded view).
- No PDF / report export. The design memo already exists.
- No multi-language / i18n.
- No mobile-first layout. Desktop is the target; mobile must not crash but
  may degrade.

---

## 2. Tech stack

| Concern | Choice | Reason |
|---|---|---|
| Build | **Vite** | Fast dev, simple |
| Language | **TypeScript** | Geometry data benefits from types |
| UI framework | **React 18** | |
| 3D | **three** (latest) + **@react-three/fiber** + **@react-three/drei** | Declarative Three.js with React; drei gives `OrbitControls`, `Html`, `Text`, `Bounds`, `Edges`, `GizmoHelper` |
| State | **Zustand** | One global store for camera preset, water level, selection, label toggles |
| UI controls | Plain React + Tailwind, *or* shadcn/ui if comfortable | Slider, buttons, toggles, side-panel |
| Styling | **Tailwind CSS** | |
| Tests | **Vitest** for the geometry module only (pure functions) | UI/3D tests are not worth the effort here |

Do **not** add: React Router (single page), Redux, Next.js, any backend,
any database, any auth library.

---

## 3. Coordinate system and units

- All distances and elevations are in **metres** in the world. Use
  real-world dimensions — do not scale down. Three.js handles it fine.
- **+X** points downstream (direction of flow).
- **+Y** points up (vertical — Three.js default).
- **+Z** points across the spillway (to the right when looking downstream).
  > Note: this is **NOT** the engineering convention I used in the design
  > memo (where Z was elevation). I'm flipping Y↔Z here because Three.js's
  > default camera and `OrbitControls` assume Y-up, and the cost of
  > fighting that convention is higher than the cost of swapping axes.
  > When reading the design memo, "RL" / "Z (MSL)" maps to the app's **Y**.
- **World origin**: at the **upstream face of the base slab**, **centred
  across the spillway width**, **at base slab top RL (34.02 m MSL)**.
  i.e. RL 34.02 in the design = Y = 0 in the app.
  - To convert any RL to world-Y: `worldY = RL - 34.02`.
  - To convert any world-Y back to RL: `RL = worldY + 34.02`.
- **Across-spillway origin** (Z=0) is the centreline. The 13 units span
  Z ∈ [−25.225, +25.225] m.

Use a single helper `rlToY(rl)` and `yToRl(y)` exported from the geometry
module — every label and tooltip goes through it.

---

## 4. Design data (single source of truth)

Create `src/design/kachchimaduwa.ts`. **All numbers come from the design
memo `Kachchimaduwa_PKW_Design_Memo.md` in this project folder.** If a
number is missing from this spec, the memo is authoritative.

```ts
// src/design/kachchimaduwa.ts
export const DESIGN = {
  project: 'Kachchimaduwa Tank PKW Spillway',
  units: 'metres / m MSL',

  levels: {
    bundTop: 38.10,
    designHFL: 37.62,
    crestFSL: 36.12,        // PKW crest = full supply level
    baseSlabTop: 34.02,     // = world Y origin
    baseSlabBottom: 33.52,
    cutoffBottom: 32.02,    // both u/s and d/s cutoffs
    stillingBasinFloor: 32.30,
    endSillTop: 32.73,
    dsCutoffBottom: 30.80,
    dsGround: 32.30,
  },

  weir: {
    typology: 'C',          // downstream overhang only
    W: 50.45,               // total weir width
    P: 2.10,                // weir height
    N: 13,                  // number of units
    Wu: 3.881,              // unit width = W/N
    Wi: 1.90,               // inlet key width
    Wo: 1.50,               // outlet key width
    Ts: 0.24,               // wall thickness
    B: 6.30,                // total sidewall length u/s → d/s
    Bb: 4.30,               // base length (no overhang)
    Bo: 2.00,               // downstream overhang
    Bi: 0,                  // upstream overhang (Type C = 0)
    L: 208.0,               // developed crest length
  },

  baseSlab: {
    thickness: 0.50,
    plan: { u_s_extension: 1.0, length: 6.30, d_s_extension: 0.0 },
    // base slab footprint per unit: 6.30 × 3.881
  },

  cutoffs: {
    upstream: { depth: 1.5, thickness: 0.40 },
    downstream: { depth: 1.5, thickness: 0.40 },
  },

  stillingBasin: {
    length: 8.0,
    width: 50.45,
    floorRL: 32.30,
    trainingWallTop: 35.80,
    chuteBlocks: { h: 0.46, w: 0.46, spacing: 0.46, countAcross: 54 },
    baffleBlocks: {
      h: 0.67,
      spacing: 0.67,
      distanceFromChute: 2.30,
    },
    endSill: { h: 0.43, dentWidth: 0.43 },
    riprap: { length: 6.0, thickness: 0.50, D50: 0.25 },
  },

  rcSpec: {
    concrete: 'M30 / C30-37',
    rebar: 'Fe500',
    sideWalls: 'T16 @ 150 c/c both faces, T12 @ 200 c/c distribution',
    baseSlab: 'T16 @ 150 c/c both ways, top and bottom',
    outletFloor: 'T16 @ 150 c/c top; T12 @ 200 c/c bottom',
    cover: 50, // mm
  },

  rating: [
    { H: 0.20, Q: 23 },  { H: 0.40, Q: 56 },  { H: 0.60, Q: 88 },
    { H: 0.80, Q: 118 }, { H: 1.00, Q: 150 }, { H: 1.20, Q: 179 },
    { H: 1.40, Q: 215 }, { H: 1.50, Q: 234 }, { H: 1.60, Q: 249 },
    { H: 1.80, Q: 275 }, { H: 1.98, Q: 305 },
  ],
};
```

Derive helpers:
```ts
export const rlToY = (rl: number) => rl - DESIGN.levels.baseSlabTop;
export const yToRl = (y: number) => y + DESIGN.levels.baseSlabTop;
export const ratingQ = (H: number) => /* linear interp on DESIGN.rating */;
```

---

## 5. Geometry construction

Use **react-three-fiber** with declarative `<mesh>` primitives wherever the
shape is a box, and `<extrudeGeometry>` / `THREE.Shape` for the sloping
outlet floor.

### 5.1 One PKW unit

Build one component `<PkwUnit unitIndex={i} />` and render 13 of them at
Z-offsets `(i - 6) * Wu` (so i=0..12, centred on Z=0).

The unit, in its local frame with origin at upstream face of base slab on
the inlet-side wall:

| Mesh | Type | Geometry (X, Y, Z lengths) | Position (centre, X/Y/Z) |
|---|---|---|---|
| Base slab | box | `Bb × thickness × Wu` | `(Bb/2, −thickness/2, Wu/2 − Ts/2 offset see note)` |
| Side wall A (inlet/outlet boundary) | box | `B × P × Ts` | `(B/2, P/2, Ts/2)` |
| Side wall B (next boundary) | box | `B × P × Ts` | `(B/2, P/2, Wu − Ts/2)` |
| Inlet apex wall (closes inlet d/s) | box | `Ts × P × Wi` | `(Bb − Ts/2, P/2, Ts + Wi/2)` |
| Outlet apex wall (closes outlet u/s) | box | `Ts × P × Wo` | `(Ts/2, P/2, Ts + Wi + Ts + Wo/2)` |
| Inlet floor (horizontal slab at base level — already part of base slab; render only if base slab is hidden) | — | — | — |
| Outlet floor (sloping 1:3) | extruded shape | trapezoid in X–Y, extruded `Wo` along Z | see note below |
| Downstream overhang (visual extension of outlet floor past base slab) | included in the extruded outlet floor | | |

> **Note on unit packing**: across-Z, the unit contains, in order:
> `[Ts side-wall, Wi inlet, Ts side-wall, Wo outlet]` = `Wu = Wi + Wo + 2Ts`.
> The side walls are shared with the neighbouring unit; the canonical way
> is for each unit to own one full side wall, with the next unit owning
> its own — this gives `N+1` side walls in total. Build it that way.

**Outlet floor geometry** (cross-section in X–Y plane, then extruded along Z by `Wo`):

```
Y
 ↑
P│ ────────╮
 │           ╲╲╲    slope = P/B  (rise P over run B)
 │              ╲╲╲
0│                 ╲────────────                X
 0                  B = Bb + Bo (= 6.30)
```

Use a `THREE.Shape` with points
`[(0, P), (B, 0), (B, 0 - tFloor), (0, P - tFloor·cosθ)]`
where `tFloor = 0.20 m` (slab thickness) and `θ = atan(P/B)`, then
`extrudeGeometry` with depth `Wo` along Z. Position so the floor sits
inside the outlet key and the upstream end aligns with the outlet apex wall.

### 5.2 Stilling basin

One mesh group `<StillingBasin />`:

- Basin floor: `8.0 × 0.30 (thick) × 50.45` box at `Y = rlToY(32.30) − 0.15`,
  `X = Bb + 0` (immediately downstream of the PKW base slab; verify against
  the levels schedule).
- Training walls (both sides): `8.0 × (35.80 − 32.30) × 0.30` boxes.
- 54 chute blocks (instanced mesh): `0.46 × 0.46 × 0.46` cubes, at the
  upstream end of the basin, regular spacing.
- Baffle blocks: similar, at `distanceFromChute = 2.30` downstream of the
  chute blocks. Count = floor(50.45 / (2 × 0.67)) ≈ 37 — confirm against
  USBR Type III layout, where baffles are typically `(2 × h₃)` centres.
- End sill: dentated box `0.43 × 0.43 × 50.45` at the downstream end of
  the basin.
- Riprap apron: a textured `6.0 × 0.50 × 50.45` block with a stone material
  or simply a brown matte cube.

### 5.3 Cutoffs

Two boxes per cutoff (length 50.45, thickness 0.40, depth 1.5), positioned
at the upstream and downstream edges of the base slab.

### 5.4 Bund and abutments (context)

Render the tank bund as two trapezoidal earth masses on either side of the
50.45 m gap, with top RL 38.10, tank-side slope 1:2.5, downstream-side
slope 1:2. Use a brown / earth material. Bund top width 4–5 m. This is
context-only; do not get caught up trying to model the exact contour map.

Render the **upstream tank water** as a large translucent plane that
extends ~30 m upstream and across the full spillway width plus 10 m on
either side, at the **current water level** (driven by the slider).

Render the **downstream channel** as a downward-sloping ground plane
starting at the riprap apron, dropping to RL 30.00 over ~30 m. Brown,
matte.

---

## 6. Materials & visual style

Aim for **engineering-drawing aesthetic**, not photoreal:

- Concrete: matte light-grey (`#c8c8c4`), with `<Edges color="#333" />`
  outlines on every concrete mesh.
- Earth (bund): matte tan (`#a8886a`), no edges.
- Water: translucent cyan-blue (`#3a8fb7`, `opacity: 0.45`, `transparent`,
  `depthWrite: false`); slight Fresnel via `MeshPhysicalMaterial` if cheap.
- Selected element: emissive cyan halo + thicker edge.
- Hover (not selected): edges turn orange.
- Background: light grey gradient (top `#dde3eb`, bottom `#f5f5f5`).
- Lighting: one `directionalLight` at `(50, 80, 40)` with shadows, plus
  ambient `0.4`. No HDRI.
- Shadows: enable on the renderer, cast by concrete and bund, receive on
  the downstream ground.

---

## 7. UI layout

```
┌──────────────────────────────────────────────────────────────┐
│  Kachchimaduwa PKW — Design Viewer            [≡ menu]       │  topbar
├───────────────┬──────────────────────────────────────────────┤
│               │                                              │
│  View         │                                              │
│  ○ 3D iso     │              3D CANVAS                       │
│  ○ Plan       │       (orbit controls; gizmo bottom-right)   │
│  ○ U/S elev   │                                              │
│  ○ D/S elev   │                                              │
│  ○ § Inlet    │                                              │
│  ○ § Outlet   │                                              │
│               │                                              │
│  Water level  │                                              │
│  [====●====]  │                                              │
│  H = 1.50 m   │                                              │
│  WL = 37.62 m │                                              │
│  Q = 234 m³/s │                                              │
│               │                                              │
│  ☑ RL labels  │                                              │
│  ☑ Dim labels │                                              │
│  ☐ X-ray      │                                              │
│  ☐ Exploded   │                                              │
│               │                                              │
└───────────────┴──────────────────────────────────────────────┘
                                                ┌──────────────┐
                                                │  Selected:   │  side-panel
                                                │  Side wall   │  (appears on
                                                │  RL top 36.12│   click)
                                                │  RL bot 34.02│
                                                │  0.24 × 6.30 │
                                                │  × 2.10      │
                                                │  M30, T16@150│
                                                │              │
                                                └──────────────┘
```

- Left sidebar fixed ~240 px wide.
- Right side-panel slides in when something is selected, 280 px wide,
  with a close-X.
- Top bar shows the project title.
- No menu beyond the sidebar. The `[≡ menu]` icon can open an "About this
  app" modal that lists data source (the memo) and revision date.

### Camera presets (snap on button click)

| Preset | Camera position | Camera target | Up |
|---|---|---|---|
| 3D iso | `(20, 18, 35)` | `(3, 1, 0)` | Y |
| Plan | `(3, 60, 0)` | `(3, 0, 0)` | −Z |
| U/S elev | `(−25, 4, 0)` | `(3, 2, 0)` | Y |
| D/S elev | `(30, 4, 0)` | `(3, 2, 0)` | Y |
| § Inlet | `(3, 2, −15)` | `(3, 2, Wu/2 − Wi/2 − Ts)` | Y |
| § Outlet | `(3, 2, +15)` | `(3, 2, Wu/2 + Wo/2 + Ts)` | Y |

Use `@react-three/drei`'s `CameraControls` or animate manually with
`gsap`. Don't disable `OrbitControls` after a preset — let the user keep
moving.

### Water-level slider
- Range: `H` from **−P (= −2.10, shows base apron dry)** to **H_max = 1.98**.
  Default H = 0 (FSL, water exactly at crest). The slider sets a global
  `waterLevelRL` in the store; everything else (water plane Y, Q
  readout) is derived.
- For H ≥ 0, show flow-over: animate a thin layer of water flowing over
  the crest and falling through the outlet keys. Cheap implementation:
  textured plane on the crest with a UV scroll (no real physics).

### Labels
- "RL labels" toggle: show RL of bund top, HFL, FSL, base slab, basin
  floor, end sill at the upstream elevation view (use drei `<Html>` or
  `<Text>`).
- "Dim labels" toggle: show Wi, Wo, Ts, P, Bb, Bo on the plan view.
- Hide labels in 3D iso by default (too cluttered); show on the orthogonal
  preset views.

### X-ray and Exploded
- X-ray: drop concrete opacity to 0.35 so the inner geometry is visible.
- Exploded: animate each major part (base slab down, side walls out,
  outlet floor downstream) by 1.5–2 m over 800 ms. Toggle reverses.

---

## 8. File structure

```
src/
  main.tsx
  App.tsx
  design/
    kachchimaduwa.ts            # the DESIGN object + helpers
    geometry.ts                 # pure functions producing positions/sizes
    geometry.test.ts            # vitest: width packing, slope checks
  store/
    useViewerStore.ts           # zustand: camera preset, waterRL, selection, toggles
  scene/
    Scene.tsx                   # <Canvas> wrapper + lighting + camera
    PkwArray.tsx                # 13 × <PkwUnit>
    PkwUnit.tsx
    StillingBasin.tsx
    Cutoffs.tsx
    Bund.tsx
    Water.tsx                   # upstream tank water + nappe
    Ground.tsx                  # downstream channel
    Labels.tsx
    Selection.tsx               # selection highlight + outline
  ui/
    Sidebar.tsx
    SidePanel.tsx
    TopBar.tsx
    AboutModal.tsx
  index.css
  tailwind.config.ts
  vite.config.ts
public/
  favicon.svg
README.md
```

---

## 9. Specific implementation hints (so the next session doesn't relearn them)

1. **Selection / picking**: every selectable mesh should have `userData.partId`
   set. A single `onClick` handler at scene level (`onClick={(e) => {
   e.stopPropagation(); setSelected(e.object.userData.partId); }}`) plus a
   metadata lookup `PARTS[partId] = { name, dims, rls, rcNote }` keeps the
   per-mesh code clean.
2. **Edges**: wrap concrete meshes in a `<group>` containing both the
   `<mesh>` and `<Edges threshold={15} color="#333" />`. Edges threshold of
   15° hides coplanar lines.
3. **Instancing**: 54 chute blocks + 37+ baffle blocks should use
   `<Instances>` from drei.
4. **Performance**: ~120–180 distinct meshes total — fine without
   optimisation. Disable shadows on the bund (it's huge and the soft
   shadow looks ugly) and only cast shadows from the PKW.
5. **Orthographic for plan/elevation**: when switching to a 2D preset,
   swap `<PerspectiveCamera>` for `<OrthographicCamera>` to get true
   parallel projection. drei has `<OrthographicCamera makeDefault />`.
6. **Avoid the YZ-flip bug**: keep the Y-up / X-downstream convention
   throughout. If anything looks 90° wrong, suspect a sign on Z.
7. **Type C overhang**: the downstream overhang `Bo` is the part of the
   outlet floor that cantilevers past the base slab. The base slab footprint
   stops at `X = Bb = 4.30`; the outlet floor continues to `X = B = 6.30`.
   The side walls go the full length `0 → B`. Get this right or the
   structure won't read as Type C.
8. **Sanity check render-time**: after building, place the camera at the
   "Plan" preset with labels on, take a screenshot, and visually confirm
   13 unit widths, Wi ≠ Wo, total width 50.45 m within a few pixels.

---

## 10. Acceptance test checklist

The build is done when all of these are true:

- [ ] `npm run dev` starts the app, page loads without console errors.
- [ ] Camera orbits smoothly; preset buttons snap correctly to all 6 views.
- [ ] All 13 PKW units are visible in plan view; total width measured by
      a temporary `<gridHelper>` is 50.45 m within ±0.05 m.
- [ ] The downstream overhang (Bo = 2.0 m) cantilevers past the base slab
      in the section-through-outlet view.
- [ ] The inlet floor is horizontal at base level; the outlet floor slopes
      1:3 from crest to base.
- [ ] Water slider at H = 0 puts the water surface exactly at the crest;
      at H = 1.50 the surface is at RL 37.62; at H = 1.98 it touches the
      bund top.
- [ ] Q readout matches the rating table interpolated value within ±2 m³/s.
- [ ] Clicking a side wall, base slab, chute block, baffle block, and end
      sill each opens the right-hand panel with the correct data.
- [ ] Toggling X-ray makes concrete translucent without flicker.
- [ ] Toggling exploded view animates parts apart and back.
- [ ] No part of the geometry is hard-coded outside `src/design/` and
      `src/scene/` — changing a number in `DESIGN` updates the scene.

---

## 11. Stretch (do these only if time allows)

- **Rating chart** mini-panel: a small SVG line chart of Q vs H, with a
  dot marking the current slider value.
- **Section export**: button that snaps to the inlet/outlet section and
  downloads the canvas as a PNG with a title block.
- **Tour mode**: a "Play tour" button that auto-cycles through the 6
  presets with a 4-second pause on each.
- **Annotate mode**: click two points to drop a dimension line with
  computed distance in metres.

---

## 12. Reference materials (in this project folder)

- `Kachchimaduwa_PKW_Design_Memo.md` / `.docx` — full design memo,
  authoritative for every number.
- `Kachchimaduwa spill flat plan-Model.pdf` — existing plan drawing
  (abutments, scour gate, bund context).
- `Kachchimaduwa spill new contour map.pdf` — site contour survey.

The next session should read the design memo first before starting, then
treat this spec as the build brief.

---

*Spec revision 0 — drafted May 2026.*
