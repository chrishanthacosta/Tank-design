import { DESIGN } from './kachchimaduwa';

const { W, N, Wu, Wi, Wo, Ts, B, Bb, Bo, P } = DESIGN.weir;

export const totalWidth = (): number => N * Wu;

/**
 * Z offset for unit i (i in [0..N-1]), centred at Z = 0.
 * Each unit owns one side wall on its low-Z side and the next unit owns its own.
 * The final +1 side wall closes the array on the high-Z end.
 */
export const unitZOffset = (i: number): number => (i - N / 2) * Wu;

/**
 * Width of one unit (Ts + Wi + Ts + Wo = Wu).
 */
export const unitInteriorPacking = () => {
  const positions = {
    sideWallStart: 0,
    inletStart: Ts,
    midWall: Ts + Wi,
    outletStart: Ts + Wi + Ts,
    end: Ts + Wi + Ts + Wo,
  };
  return positions;
};

/**
 * Outlet floor slope angle (radians).
 */
export const outletSlopeAngle = (): number => Math.atan(P / B);

/**
 * Linear interpolation between (x0,y0) and (x1,y1) at x.
 */
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

/**
 * Compute outlet floor 2D cross-section as a polygon (X,Y points, CCW).
 * Origin at the upstream-most foot of the outlet (X=0, Y=P).
 * Slopes downward at 1:(B/P) over distance B.
 */
export const outletFloorPolygon = (tFloor = 0.20): Array<[number, number]> => {
  const theta = outletSlopeAngle();
  const dy = tFloor / Math.cos(theta);
  return [
    [0, P],
    [B, 0],
    [B, -tFloor],
    [0, P - dy],
  ];
};

/**
 * Inlet apex wall cross-section as a polygon (X,Y points, CCW), in the
 * unit's local X-Y plane. The wall is a sloping parallelogram (mirror of
 * the outlet floor):
 *   - top edge at Y = P, X = [B - Ts, B] (= d/s top of the side walls)
 *   - bottom edge at Y = 0, X = [0, Ts] (= u/s bottom of the side walls)
 *
 * I.e., the wall slopes UP from the u/s base to the d/s crest at slope
 * P/(B − Ts) ≈ 1:2.89. Together with the outlet floor sloping the opposite
 * way, this forms the alternating piano-key wedge pattern. Water in the
 * inlet flows up this slope and spills over the d/s top edge.
 */
export const inletApexWallPolygon = (): Array<[number, number]> => {
  return [
    [0, 0],
    [Ts, 0],
    [B, P],
    [B - Ts, P],
  ];
};

/**
 * Camera presets keyed by name. Each preset is { position, target, up, ortho? }.
 */
export type CameraPreset = {
  name: string;
  position: [number, number, number];
  target: [number, number, number];
  up: [number, number, number];
  ortho?: boolean;
};

const Wu_ = Wu;
export const CAMERA_PRESETS: Record<string, CameraPreset> = {
  iso: { name: '3D iso', position: [20, 18, 35], target: [3, 1, 0], up: [0, 1, 0] },
  plan: { name: 'Plan', position: [3, 60, 0], target: [3, 0, 0], up: [0, 0, -1], ortho: true },
  us: { name: 'U/S elev', position: [-25, 4, 0], target: [3, 2, 0], up: [0, 1, 0], ortho: true },
  ds: { name: 'D/S elev', position: [30, 4, 0], target: [3, 2, 0], up: [0, 1, 0], ortho: true },
  sectionInlet: {
    name: '§ Inlet',
    position: [3, 2, -15],
    target: [3, 2, Wu_ / 2 - Wi / 2 - Ts],
    up: [0, 1, 0],
    ortho: true,
  },
  sectionOutlet: {
    name: '§ Outlet',
    position: [3, 2, +15],
    target: [3, 2, Wu_ / 2 + Wo / 2 + Ts],
    up: [0, 1, 0],
    ortho: true,
  },
};

export type PartId =
  | 'baseSlab'
  | 'sideWall'
  | 'inletApexWall'
  | 'outletApexWall'
  | 'outletFloor'
  | 'usCutoff'
  | 'dsCutoff'
  | 'dsToeWall'
  | 'sluiceFrame'
  | 'sluiceColumn'
  | 'sluiceAbutment'
  | 'sluiceGate'
  | 'footBridge'
  | 'accessRoad'
  | 'stream'
  | 'basinFloor'
  | 'trainingWall'
  | 'chuteBlock'
  | 'baffleBlock'
  | 'endSill'
  | 'riprap'
  | 'bund'
  | 'water'
  | 'ground';

export type PartMeta = {
  name: string;
  rls?: { top?: number; bottom?: number };
  dims: string;
  rcNote?: string;
  description?: string;
};

export const PARTS: Record<PartId, PartMeta> = {
  baseSlab: {
    name: 'PKW base slab',
    rls: { top: DESIGN.levels.baseSlabTop, bottom: DESIGN.levels.baseSlabBottom },
    dims: `${DESIGN.baseSlab.plan.length} m × ${DESIGN.weir.W} m × ${DESIGN.baseSlab.thickness} m`,
    rcNote: DESIGN.rcSpec.baseSlab,
    description: 'RCC slab supporting the PKW units; cast monolithically.',
  },
  sideWall: {
    name: 'PKW side wall',
    rls: { top: DESIGN.levels.crestFSL, bottom: DESIGN.levels.baseSlabTop },
    dims: `${DESIGN.weir.B} m × ${DESIGN.weir.P} m × ${DESIGN.weir.Ts} m`,
    rcNote: DESIGN.rcSpec.sideWalls,
    description: 'Vertical wall between inlet and outlet keys; crest at FSL 36.12 m.',
  },
  inletApexWall: {
    name: 'Inlet apex wall (sloping ramp)',
    rls: { top: DESIGN.levels.crestFSL, bottom: DESIGN.levels.baseSlabTop },
    dims: `Sloping slab Ts ${DESIGN.weir.Ts} m thick × ${DESIGN.weir.Wi} m wide; top edge at X = [B-Ts, B] Y = P; bottom edge at X = [0, Ts] Y = 0`,
    rcNote: DESIGN.rcSpec.sideWalls,
    description: 'Sloping slab between the two inlet-side side walls. Slopes from u/s bottom (base RL, u/s edge of side walls) UP to d/s top (crest RL, d/s edge of side walls). Mirror of the outlet floor; together they form the alternating piano-key wedge pattern. Water in the inlet flows up this slope and spills over the d/s top edge.',
  },
  outletApexWall: {
    name: 'Outlet apex wall (u/s end of outlet)',
    rls: { top: DESIGN.levels.crestFSL, bottom: DESIGN.levels.baseSlabTop },
    dims: `${DESIGN.weir.Ts} m × ${DESIGN.weir.P} m × ${DESIGN.weir.Wo} m`,
    rcNote: DESIGN.rcSpec.sideWalls,
    description: 'Closes the upstream end of each outlet key.',
  },
  outletFloor: {
    name: 'Outlet sloping floor',
    rls: { top: DESIGN.levels.crestFSL, bottom: DESIGN.levels.baseSlabTop },
    dims: `${DESIGN.weir.B} m slope × ${DESIGN.weir.Wo} m × 0.20 m`,
    rcNote: DESIGN.rcSpec.outletFloor,
    description: '1:3 sloping outlet floor; cantilevers Bo = 2.0 m past the base slab (Type C overhang).',
  },
  usCutoff: {
    name: 'Upstream cutoff wall',
    rls: { top: DESIGN.levels.baseSlabBottom, bottom: DESIGN.levels.cutoffBottom },
    dims: `${DESIGN.weir.W} m × ${DESIGN.cutoffs.upstream.depth} m × ${DESIGN.cutoffs.upstream.thickness} m`,
    description: 'Seepage and piping cutoff at the upstream edge of the base slab.',
  },
  dsCutoff: {
    name: 'Downstream cutoff wall',
    rls: { top: DESIGN.levels.stillingBasinFloor - 0.30, bottom: DESIGN.levels.dsCutoffBottom },
    dims: `${DESIGN.weir.W} m × ${DESIGN.cutoffs.downstream.depth} m × ${DESIGN.cutoffs.downstream.thickness} m`,
    description: 'Cutoff at the downstream end of the stilling basin.',
  },
  dsToeWall: {
    name: 'D/S toe wall (at d/s edge of side walls)',
    rls: { top: DESIGN.levels.baseSlabTop, bottom: DESIGN.levels.stillingBasinFloor },
    dims: `${DESIGN.weir.W} m × ${(DESIGN.levels.baseSlabTop - DESIGN.levels.stillingBasinFloor).toFixed(2)} m × 0.40 m`,
    rcNote: DESIGN.rcSpec.baseSlab,
    description: 'Vertical wall at X = B = 6.30 m (d/s edge of the side walls), from apron level RL 32.30 up to the bottom of the side walls / base slab top RL 34.02. Prevents basin water from flowing under the d/s overhang and into the space under the weir.',
  },
  sluiceFrame: {
    name: 'Sluice gate frame (foundation + header)',
    rls: { top: DESIGN.sluice.bridgeRL, bottom: DESIGN.levels.stillingBasinFloor },
    dims: `${DESIGN.sluice.totalW} m × ${(DESIGN.sluice.bridgeRL - DESIGN.levels.stillingBasinFloor).toFixed(2)} m × ${DESIGN.sluice.structDepth} m`,
    description: 'Solid concrete framing of the 3-bay sluice gate block: foundation slab from RL 32.30 up to sill RL 34.66, and the header from gate-top RL 36.36 up to the underside of the footbridge.',
  },
  sluiceColumn: {
    name: 'Sluice gate column (pier)',
    rls: { top: DESIGN.sluice.bridgeRL, bottom: DESIGN.sluice.sillRL },
    dims: `${DESIGN.sluice.columnW} m × ${DESIGN.sluice.gateH} m × ${DESIGN.sluice.structDepth} m`,
    description: 'Two reinforced-concrete piers between the 3 gates, supporting the footbridge and forming the gate guide walls.',
  },
  sluiceAbutment: {
    name: 'Sluice gate abutment wall',
    rls: { top: DESIGN.sluice.bridgeRL, bottom: DESIGN.sluice.sillRL },
    dims: `${DESIGN.sluice.abutmentW} m × ${DESIGN.sluice.gateH} m × ${DESIGN.sluice.structDepth} m`,
    description: 'Outer abutment wall of the sluice block — gates are oriented orthogonal to these walls.',
  },
  sluiceGate: {
    name: 'Sluice gate (1.7 × 1.7 m)',
    rls: { top: DESIGN.sluice.sillRL + DESIGN.sluice.gateH, bottom: DESIGN.sluice.sillRL },
    dims: `${DESIGN.sluice.gateW} m × ${DESIGN.sluice.gateH} m steel plate; sill RL ${DESIGN.sluice.sillRL.toFixed(2)} m`,
    description: 'Vertical-lift steel sluice gate, raised by hand-wheel/screw spindle from the footbridge above.',
  },
  footBridge: {
    name: 'Foot bridge',
    rls: { top: DESIGN.sluice.bridgeRL, bottom: DESIGN.sluice.bridgeRL - DESIGN.sluice.bridgeThickness },
    dims: `${DESIGN.sluice.totalW.toFixed(2)} m × ${DESIGN.sluice.bridgeThickness} m × ${DESIGN.sluice.structDepth} m`,
    description: 'RCC walkway at bund-top RL 38.10 spanning the sluice block; operators stand here to raise/lower the gates.',
  },
  accessRoad: {
    name: 'Access road',
    rls: { top: DESIGN.levels.bundTop },
    dims: '4 m wide × 80 m long (top of bund, both sides)',
    description: 'Earth/gravel access roads running along the top of the tank bund on both sides of the spillway.',
  },
  stream: {
    name: 'Downstream stream',
    rls: { top: 30.5 },
    dims: '~40 m × ~60 m water surface',
    description: 'Receiving stream/channel downstream of the spillway apron and riprap.',
  },
  basinFloor: {
    name: 'Stilling basin floor (USBR Type III)',
    rls: { top: DESIGN.levels.stillingBasinFloor },
    dims: `${DESIGN.stillingBasin.length} m × ${DESIGN.stillingBasin.width} m × ${DESIGN.stillingBasin.floorThickness} m`,
    rcNote: DESIGN.rcSpec.baseSlab,
    description: 'Stilling basin floor RL 32.30; USBR Type III layout.',
  },
  trainingWall: {
    name: 'Training wall',
    rls: { top: DESIGN.stillingBasin.trainingWallTop, bottom: DESIGN.levels.stillingBasinFloor },
    dims: `${DESIGN.stillingBasin.length} m × ${(DESIGN.stillingBasin.trainingWallTop - DESIGN.levels.stillingBasinFloor).toFixed(2)} m × ${DESIGN.stillingBasin.trainingWallThickness} m`,
    rcNote: DESIGN.rcSpec.sideWalls,
    description: 'Side walls of stilling basin, top at RL 35.80.',
  },
  chuteBlock: {
    name: 'Chute block',
    dims: `${DESIGN.stillingBasin.chuteBlocks.w} × ${DESIGN.stillingBasin.chuteBlocks.h} × ${DESIGN.stillingBasin.chuteBlocks.w} m`,
    description: '54 blocks at the upstream end of the stilling basin (USBR Type III).',
  },
  baffleBlock: {
    name: 'Baffle block',
    dims: `h = ${DESIGN.stillingBasin.baffleBlocks.h} m`,
    description: 'Mid-basin energy dissipator; 2 × h₃ centres.',
  },
  endSill: {
    name: 'Dentated end sill',
    rls: { top: DESIGN.levels.endSillTop, bottom: DESIGN.levels.stillingBasinFloor },
    dims: `${DESIGN.weir.W} m × ${DESIGN.stillingBasin.endSill.h} m`,
    description: 'Dentated end sill closes the basin and lifts the flow.',
  },
  riprap: {
    name: 'Riprap apron',
    dims: `${DESIGN.stillingBasin.riprap.length} m × ${DESIGN.weir.W} m × ${DESIGN.stillingBasin.riprap.thickness} m (D₅₀ = ${DESIGN.stillingBasin.riprap.D50} m)`,
    description: 'Stone protection apron downstream of the end sill.',
  },
  bund: {
    name: 'Tank bund',
    rls: { top: DESIGN.levels.bundTop },
    dims: 'Top RL 38.10, top width ~5 m, u/s slope 1:2.5, d/s slope 1:2',
    description: 'Earth embankment forming the tank perimeter.',
  },
  water: {
    name: 'Reservoir water surface',
    dims: 'Translucent plane driven by water-level slider',
    description: 'Decorative — not a fluid simulation.',
  },
  ground: {
    name: 'Downstream channel',
    dims: 'Sloping ground downstream of the apron',
    description: 'Context only; drops from RL 32.30 toward RL 30.00.',
  },
};
