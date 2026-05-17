import { describe, it, expect } from 'vitest';
import { DESIGN, rlToY, yToRl, ratingQ } from './kachchimaduwa';
import { outletSlopeAngle, outletFloorPolygon, totalWidth, unitInteriorPacking } from './geometry';

describe('RL ↔ Y conversion', () => {
  it('places baseSlabTop at world Y = 0', () => {
    expect(rlToY(DESIGN.levels.baseSlabTop)).toBeCloseTo(0, 6);
  });
  it('round-trips RL → Y → RL', () => {
    [33.5, 34.02, 36.12, 37.62, 38.10].forEach((rl) => {
      expect(yToRl(rlToY(rl))).toBeCloseTo(rl, 6);
    });
  });
});

describe('Geometry packing', () => {
  it('Wu equals Wi + Wo + 2·Ts within 0.01 m', () => {
    const { Wu, Wi, Wo, Ts } = DESIGN.weir;
    expect(Math.abs(Wu - (Wi + Wo + 2 * Ts))).toBeLessThan(0.01);
  });
  it('total width N·Wu equals W within 0.05 m', () => {
    expect(Math.abs(totalWidth() - DESIGN.weir.W)).toBeLessThan(0.05);
  });
  it('B equals Bb + Bo', () => {
    const { B, Bb, Bo } = DESIGN.weir;
    expect(B).toBeCloseTo(Bb + Bo, 6);
  });
  it('unit interior packing positions are monotone increasing', () => {
    const p = unitInteriorPacking();
    expect(p.sideWallStart).toBe(0);
    expect(p.inletStart).toBeGreaterThan(p.sideWallStart);
    expect(p.midWall).toBeGreaterThan(p.inletStart);
    expect(p.outletStart).toBeGreaterThan(p.midWall);
    expect(p.end).toBeGreaterThan(p.outletStart);
    // Wu in the spec is 3.881 while Wi+Wo+2Ts = 3.880; spec tolerance is ~1 mm.
    expect(p.end).toBeCloseTo(DESIGN.weir.Wu, 2);
  });
});

describe('Outlet floor slope', () => {
  it('slope equals P/B (≈ 1:3)', () => {
    const theta = outletSlopeAngle();
    const slope = Math.tan(theta);
    expect(slope).toBeCloseTo(DESIGN.weir.P / DESIGN.weir.B, 6);
    expect(slope).toBeGreaterThan(0.32);
    expect(slope).toBeLessThan(0.36);
  });
  it('outlet polygon has 4 points spanning from crest (Y=P) to base (Y=0)', () => {
    const pts = outletFloorPolygon();
    expect(pts).toHaveLength(4);
    expect(pts[0][1]).toBeCloseTo(DESIGN.weir.P, 6);
    expect(pts[1][1]).toBeCloseTo(0, 6);
    expect(pts[0][0]).toBeCloseTo(0, 6);
    expect(pts[1][0]).toBeCloseTo(DESIGN.weir.B, 6);
  });
});

describe('Rating interpolation', () => {
  it('returns 0 for H ≤ 0', () => {
    expect(ratingQ(0)).toBe(0);
    expect(ratingQ(-1)).toBe(0);
  });
  it('matches the table at known points', () => {
    expect(ratingQ(1.0)).toBe(150);
    expect(ratingQ(1.5)).toBe(234);
    expect(ratingQ(1.98)).toBe(305);
  });
  it('linearly interpolates between rows', () => {
    // Between H=1.0 (Q=150) and H=1.20 (Q=179), at H=1.10 → ~164.5
    expect(ratingQ(1.10)).toBeCloseTo(164.5, 1);
  });
});
