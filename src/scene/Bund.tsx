import { useMemo } from 'react';
import * as THREE from 'three';
import { DESIGN, rlToY } from '../design/kachchimaduwa';
import { useViewerStore } from '../store/useViewerStore';

/**
 * Trapezoidal earth bund on either side of the W=50.45 m spillway gap.
 * Top RL 38.10, top width ~5 m, u/s slope 1:2.5, d/s slope 1:2.
 * Extruded along Z away from the spillway.
 */
function BundMass({ side }: { side: 'left' | 'right' }) {
  const topY = rlToY(DESIGN.levels.bundTop);
  const bottomY = rlToY(DESIGN.levels.dsGround);
  const height = topY - bottomY;
  const topWidth = 5.0;
  const usSlope = 2.5; // 1V:2.5H
  const dsSlope = 2.0;
  const length = 80.0; // each bund piece extends 80 m to side

  const geom = useMemo(() => {
    // X-Y cross-section, extruded along Z by `length`.
    // X is downstream direction; bund top centred over the upstream face area.
    const usToe = -usSlope * height; // upstream toe
    const dsToe = topWidth + dsSlope * height;
    const shape = new THREE.Shape();
    shape.moveTo(usToe, bottomY);
    shape.lineTo(dsToe, bottomY);
    shape.lineTo(topWidth, topY);
    shape.lineTo(0, topY);
    shape.closePath();
    return new THREE.ExtrudeGeometry(shape, { depth: length, bevelEnabled: false });
  }, [usSlope, dsSlope, height, topY, bottomY, topWidth, length]);

  // Z position: side bund extends from the abutment line outward.
  // The spillway gap is W = 50.45 m centred on Z=0.
  const W = DESIGN.weir.W;
  const z = side === 'left' ? -W / 2 - length : W / 2;
  // Shift bund inward slightly so it abuts the abutment side wall.
  const xShift = -2.0; // start the bund slightly upstream of the base slab face

  return (
    <mesh geometry={geom} position={[xShift, 0, z]} castShadow={false} receiveShadow>
      <meshStandardMaterial color="#a8886a" roughness={1.0} />
    </mesh>
  );
}

export function Bund() {
  return (
    <group>
      <BundMass side="left" />
      <BundMass side="right" />
    </group>
  );
}
