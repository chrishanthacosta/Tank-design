import { Instances, Instance } from '@react-three/drei';
import { DESIGN, rlToY } from '../design/kachchimaduwa';
import { ConcreteMesh } from './ConcreteMesh';

/**
 * Stilling basin lies immediately downstream of the PKW base slab.
 * Upstream face of basin is at X = Bb (the d/s edge of the PKW base slab).
 */
export function StillingBasin() {
  const { Bb, W } = DESIGN.weir;
  const sb = DESIGN.stillingBasin;
  const floorY = rlToY(sb.floorRL);
  const basinTW = sb.trainingWallThickness;
  const wallH = sb.trainingWallTop - sb.floorRL;

  // Basin floor centred along X starting at Bb
  const floorX = Bb + sb.length / 2;
  const floorYCenter = floorY - sb.floorThickness / 2;

  // End sill at downstream end
  const endSillH = sb.endSill.h;
  const endSillX = Bb + sb.length - endSillH / 2 - 0.05;
  const endSillY = floorY + endSillH / 2;

  // Dentated end sill: alternate teeth across Z
  const dentW = sb.endSill.dentWidth;
  const dentCount = Math.floor(W / (2 * dentW));
  const dentTotalSpan = dentCount * dentW + (dentCount - 1) * dentW;
  const dentStartZ = -dentTotalSpan / 2 + dentW / 2;

  // Riprap apron
  const riprapX = Bb + sb.length + sb.riprap.length / 2;
  const riprapY = rlToY(DESIGN.levels.dsGround) - sb.riprap.thickness / 2;

  return (
    <group>
      {/* Basin floor */}
      <ConcreteMesh
        partId="basinFloor"
        args={[sb.length, sb.floorThickness, W]}
        position={[floorX, floorYCenter, 0]}
      />

      {/* Training walls — both sides */}
      <ConcreteMesh
        partId="trainingWall"
        args={[sb.length, wallH, basinTW]}
        position={[floorX, floorY + wallH / 2, -W / 2 - basinTW / 2]}
      />
      <ConcreteMesh
        partId="trainingWall"
        args={[sb.length, wallH, basinTW]}
        position={[floorX, floorY + wallH / 2, +W / 2 + basinTW / 2]}
      />

      {/* End sill (continuous + dentations on top) */}
      <ConcreteMesh
        partId="endSill"
        args={[endSillH, endSillH * 0.6, W]}
        position={[endSillX, floorY + (endSillH * 0.6) / 2, 0]}
      />
      <Instances limit={dentCount} castShadow receiveShadow>
        <boxGeometry args={[endSillH, endSillH * 0.4, dentW]} />
        <meshStandardMaterial color="#c8c8c4" roughness={0.85} />
        {Array.from({ length: dentCount }).map((_, i) => {
          const z = dentStartZ + i * (2 * dentW);
          return (
            <Instance
              key={`dent-${i}`}
              position={[endSillX, floorY + endSillH * 0.6 + (endSillH * 0.4) / 2, z]}
              userData={{ partId: 'endSill' }}
            />
          );
        })}
      </Instances>

      {/* Riprap apron */}
      <ConcreteMesh
        partId="riprap"
        args={[sb.riprap.length, sb.riprap.thickness, W]}
        position={[riprapX, riprapY, 0]}
        color="#7a6a55"
        castShadow={false}
      />
    </group>
  );
}
