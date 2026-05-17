# Kachchimaduwa PKW — Design Viewer

Three.js + React + TypeScript single-page web app that presents the detail
design of the Kachchimaduwa Piano Key Weir (PKW) spillway. Built from
`web-app-spec.md`; geometry data baked into `src/design/kachchimaduwa.ts`.

## Run

```bash
npm install
npm run dev      # local dev server
npm run test     # vitest (geometry only)
npm run build    # production build
```

## Stack

- Vite + React 18 + TypeScript
- three + @react-three/fiber + @react-three/drei
- Zustand store
- Tailwind CSS

## File tree

```
src/
  main.tsx
  App.tsx
  design/
    kachchimaduwa.ts    # DESIGN object + rlToY/yToRl/ratingQ
    geometry.ts         # pure geometry helpers + camera presets + PARTS metadata
    geometry.test.ts
  store/
    useViewerStore.ts
  scene/
    Scene.tsx
    CameraRig.tsx
    PkwUnit.tsx         # also exports PkwArray
    ConcreteMesh.tsx
    StillingBasin.tsx
    Cutoffs.tsx
    Bund.tsx
    Water.tsx
    Ground.tsx
    Labels.tsx
  ui/
    TopBar.tsx
    Sidebar.tsx
    SidePanel.tsx
    AboutModal.tsx
```

## World coordinates

- `+X` downstream, `+Y` up, `+Z` across the spillway.
- World origin at the upstream face of the base slab, centred across the
  spillway, at base slab top (RL 34.02 m MSL).
- `rlToY(rl) = rl − 34.02`; `yToRl(y) = y + 34.02`.

## Data source

All numbers come from `Kachchimaduwa_PKW_Design_Memo.md` in the project
root. The single source of truth in code is `DESIGN` in
`src/design/kachchimaduwa.ts`.
