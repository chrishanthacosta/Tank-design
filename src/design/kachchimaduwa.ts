export const DESIGN = {
  project: 'Kachchimaduwa Tank PKW Spillway',
  units: 'metres / m MSL',
  revisionDate: '2026-05-17',

  levels: {
    bundTop: 38.10,
    designHFL: 37.62,
    crestFSL: 36.12,
    baseSlabTop: 34.02,
    baseSlabBottom: 33.52,
    cutoffBottom: 32.02,
    stillingBasinFloor: 32.30,
    endSillTop: 32.73,
    dsCutoffBottom: 30.80,
    dsGround: 32.30,
  },

  weir: {
    typology: 'C' as const,
    W: 50.45,
    P: 2.10,
    N: 13,
    Wu: 3.881,
    Wi: 1.90,
    Wo: 1.50,
    Ts: 0.24,
    B: 6.30,
    Bb: 4.30,
    Bo: 2.00,
    Bi: 0,
    L: 208.0,
  },

  baseSlab: {
    thickness: 0.50,
    plan: { u_s_extension: 1.0, length: 6.30, d_s_extension: 0.0 },
  },

  cutoffs: {
    upstream: { depth: 1.5, thickness: 0.40 },
    downstream: { depth: 1.5, thickness: 0.40 },
  },

  stillingBasin: {
    length: 8.0,
    width: 50.45,
    floorRL: 32.30,
    floorThickness: 0.30,
    trainingWallTop: 35.80,
    trainingWallThickness: 0.30,
    chuteBlocks: { h: 0.46, w: 0.46, spacing: 0.46, countAcross: 54 },
    baffleBlocks: {
      h: 0.67,
      spacing: 0.67,
      distanceFromChute: 2.30,
    },
    endSill: { h: 0.43, dentWidth: 0.43 },
    riprap: { length: 6.0, thickness: 0.50, D50: 0.25 },
  },

  sluice: {
    gates: 3,
    gateW: 1.70,
    gateH: 1.70,
    totalW: 8.25,
    innerW: 6.60,
    columnW: 0.75,
    abutmentW: 0.825,
    sillRL: 34.66,
    bridgeRL: 38.10,
    bridgeThickness: 0.25,
    structDepth: 1.8,
  },

  rcSpec: {
    concrete: 'M30 / C30-37',
    rebar: 'Fe500',
    sideWalls: 'T16 @ 150 c/c both faces, T12 @ 200 c/c distribution',
    baseSlab: 'T16 @ 150 c/c both ways, top and bottom',
    outletFloor: 'T16 @ 150 c/c top; T12 @ 200 c/c bottom',
    cover: 50,
  },

  rating: [
    { H: 0.20, Q: 23 },
    { H: 0.40, Q: 56 },
    { H: 0.60, Q: 88 },
    { H: 0.80, Q: 118 },
    { H: 1.00, Q: 150 },
    { H: 1.20, Q: 179 },
    { H: 1.40, Q: 215 },
    { H: 1.50, Q: 234 },
    { H: 1.60, Q: 249 },
    { H: 1.80, Q: 275 },
    { H: 1.98, Q: 305 },
  ] as ReadonlyArray<{ H: number; Q: number }>,
};

export type Design = typeof DESIGN;

export const rlToY = (rl: number): number => rl - DESIGN.levels.baseSlabTop;
export const yToRl = (y: number): number => y + DESIGN.levels.baseSlabTop;

export const ratingQ = (H: number): number => {
  const table = DESIGN.rating;
  if (H <= 0) return 0;
  if (H <= table[0].H) {
    return (H / table[0].H) * table[0].Q;
  }
  for (let i = 0; i < table.length - 1; i++) {
    const a = table[i];
    const b = table[i + 1];
    if (H >= a.H && H <= b.H) {
      const t = (H - a.H) / (b.H - a.H);
      return a.Q + t * (b.Q - a.Q);
    }
  }
  const last = table[table.length - 1];
  const prev = table[table.length - 2];
  const slope = (last.Q - prev.Q) / (last.H - prev.H);
  return last.Q + slope * (H - last.H);
};
