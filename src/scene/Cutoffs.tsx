import { DESIGN, rlToY } from '../design/kachchimaduwa';
import { ConcreteMesh } from './ConcreteMesh';

export function Cutoffs() {
  const { W, Bb, B } = DESIGN.weir;
  const us = DESIGN.cutoffs.upstream;
  const ds = DESIGN.cutoffs.downstream;

  const usTopY = rlToY(DESIGN.levels.baseSlabBottom);
  const usBottomY = rlToY(DESIGN.levels.cutoffBottom);
  const usCenterY = (usTopY + usBottomY) / 2;

  const dsTopY = rlToY(DESIGN.levels.stillingBasinFloor - 0.30);
  const dsBottomY = rlToY(DESIGN.levels.dsCutoffBottom);
  const dsCenterY = (dsTopY + dsBottomY) / 2;

  const basinEndX = Bb + DESIGN.stillingBasin.length;

  // D/S toe wall: closes the gap from the basin floor (RL 32.30) up to
  // the bottom of the side walls (RL 34.02 = base slab top) at the d/s
  // edge of the side walls (X = B). Prevents basin water from getting
  // into the space under the weir.
  const toeTopY = rlToY(DESIGN.levels.baseSlabTop);
  const toeBotY = rlToY(DESIGN.levels.stillingBasinFloor);
  const toeHeight = toeTopY - toeBotY;
  const toeCenterY = (toeTopY + toeBotY) / 2;
  const toeThickness = 0.40;

  return (
    <group>
      <ConcreteMesh
        partId="usCutoff"
        args={[us.thickness, usTopY - usBottomY, W]}
        position={[us.thickness / 2, usCenterY, 0]}
      />
      <ConcreteMesh
        partId="dsCutoff"
        args={[ds.thickness, dsTopY - dsBottomY, W]}
        position={[basinEndX - ds.thickness / 2, dsCenterY, 0]}
      />
      <ConcreteMesh
        partId="dsToeWall"
        args={[toeThickness, toeHeight, W]}
        position={[B - toeThickness / 2, toeCenterY, 0]}
      />
    </group>
  );
}
