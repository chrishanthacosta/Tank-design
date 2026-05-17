import { DESIGN, rlToY } from '../design/kachchimaduwa';
import { ConcreteMesh } from './ConcreteMesh';

const STEEL = '#3d4248';

/**
 * Three sluice gates (1.7 × 1.7 m each) with 2 supporting columns, abutments
 * at both ends and a footbridge on top. Total structure width 8.25 m (= 0.825
 * + 1.7 + 0.75 + 1.7 + 0.75 + 1.7 + 0.825). Inner gate+column band is 6.6 m.
 *
 * Rotation: in the original drawing the gates are aligned with the weir
 * (long axis along Z). Here the structure is placed perpendicular to the
 * weir — its long axis runs along world X, so the gates are orthogonal to
 * the abutment walls and face along world ±Z. The block sits just beyond
 * the +Z end of the spillway in the bund area.
 */
export function SluiceGates() {
  const s = DESIGN.sluice;
  const sillY = rlToY(s.sillRL);
  const gateTopY = sillY + s.gateH;
  const bridgeY = rlToY(s.bridgeRL);
  const foundY = rlToY(DESIGN.levels.stillingBasinFloor);

  const innerW = s.innerW;
  const totalW = s.totalW;
  const halfW = totalW / 2;
  const halfInner = innerW / 2;

  const belowSillH = sillY - foundY;
  const belowSillCY = (sillY + foundY) / 2;
  const aboveGateH = bridgeY - s.bridgeThickness - gateTopY;
  const aboveGateCY = (gateTopY + bridgeY - s.bridgeThickness) / 2;
  const gateBandCY = sillY + s.gateH / 2;

  // X offsets (relative to structure centre) — laid out along world X.
  const gateOffsets = [
    -halfInner + s.gateW / 2,
    0,
    halfInner - s.gateW / 2,
  ];
  const colOffsets = [
    -halfInner + s.gateW + s.columnW / 2,
    halfInner - s.gateW - s.columnW / 2,
  ];

  // Position just beyond the +Z end of the spillway, in the bund area.
  const centerX = -2.0;
  const centerZ = DESIGN.weir.W / 2 + 8.0;

  return (
    <group position={[centerX, 0, centerZ]}>
      {/* Foundation band — full width, from basin floor up to sill */}
      <ConcreteMesh
        partId="sluiceFrame"
        args={[totalW, belowSillH, s.structDepth]}
        position={[0, belowSillCY, 0]}
      />

      {/* Header band — full width, from gate top up to underside of bridge */}
      <ConcreteMesh
        partId="sluiceFrame"
        args={[totalW, aboveGateH, s.structDepth]}
        position={[0, aboveGateCY, 0]}
      />

      {/* Abutments — gate-band height, at the X ends */}
      <ConcreteMesh
        partId="sluiceAbutment"
        args={[s.abutmentW, s.gateH, s.structDepth]}
        position={[-halfW + s.abutmentW / 2, gateBandCY, 0]}
      />
      <ConcreteMesh
        partId="sluiceAbutment"
        args={[s.abutmentW, s.gateH, s.structDepth]}
        position={[halfW - s.abutmentW / 2, gateBandCY, 0]}
      />

      {/* Two columns between the three gates */}
      {colOffsets.map((dx, i) => (
        <ConcreteMesh
          key={`col-${i}`}
          partId="sluiceColumn"
          args={[s.columnW, s.gateH, s.structDepth]}
          position={[dx, gateBandCY, 0]}
        />
      ))}

      {/* Gate plates — steel, closed position, centred on each gate opening */}
      {gateOffsets.map((dx, i) => (
        <mesh
          key={`gate-${i}`}
          position={[dx, gateBandCY, 0]}
          castShadow
          userData={{ partId: 'sluiceGate', unitIndex: i }}
        >
          <boxGeometry args={[s.gateW * 0.92, s.gateH * 0.96, 0.12]} />
          <meshStandardMaterial color={STEEL} roughness={0.4} metalness={0.7} />
        </mesh>
      ))}

      {/* Hand-wheel spindles above each gate (for visual flavour) */}
      {gateOffsets.map((dx, i) => (
        <mesh
          key={`spindle-${i}`}
          position={[dx, (gateTopY + bridgeY - s.bridgeThickness) / 2, 0]}
          castShadow
        >
          <cylinderGeometry args={[0.04, 0.04, aboveGateH, 8]} />
          <meshStandardMaterial color="#5a5a5a" roughness={0.5} metalness={0.6} />
        </mesh>
      ))}

      {/* Footbridge slab on top */}
      <ConcreteMesh
        partId="footBridge"
        args={[totalW + 0.5, s.bridgeThickness, s.structDepth + 0.5]}
        position={[0, bridgeY - s.bridgeThickness / 2, 0]}
      />

      {/* Footbridge handrails (two simple thin slabs) */}
      <ConcreteMesh
        partId="footBridge"
        args={[totalW, 0.9, 0.06]}
        position={[0, bridgeY + 0.45, s.structDepth / 2 + 0.22]}
        castShadow={false}
      />
      <ConcreteMesh
        partId="footBridge"
        args={[totalW, 0.9, 0.06]}
        position={[0, bridgeY + 0.45, -s.structDepth / 2 - 0.22]}
        castShadow={false}
      />
    </group>
  );
}
