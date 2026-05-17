import { useMemo } from 'react';
import * as THREE from 'three';
import { DESIGN, rlToY } from '../design/kachchimaduwa';

/**
 * Downstream channel: ground that drops from RL 32.30 at the riprap edge
 * to RL 30.00 over about 30 m.
 */
export function Ground() {
  const { W, Bb } = DESIGN.weir;
  const sb = DESIGN.stillingBasin;
  const startX = Bb + sb.length + sb.riprap.length;
  const startY = rlToY(DESIGN.levels.dsGround);
  const endX = startX + 30;
  const endY = rlToY(30.0);

  const geom = useMemo(() => {
    const g = new THREE.PlaneGeometry(endX - startX, W + 60, 8, 8);
    g.rotateX(-Math.PI / 2);
    // Tilt: dropping in +X by (startY - endY) over (endX - startX)
    const drop = startY - endY;
    const len = endX - startX;
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      // x ranges from -(endX-startX)/2 to +(endX-startX)/2; convert to [0..1]
      const t = (x + len / 2) / len;
      pos.setY(i, -t * drop);
    }
    pos.needsUpdate = true;
    g.computeVertexNormals();
    return g;
  }, [startX, endX, startY, endY, W]);

  return (
    <mesh
      geometry={geom}
      position={[(startX + endX) / 2, startY, 0]}
      receiveShadow
      userData={{ partId: 'ground' }}
    >
      <meshStandardMaterial color="#9b7d5a" roughness={1.0} />
    </mesh>
  );
}
