import { useMemo } from 'react';
import * as THREE from 'three';
import { DESIGN } from '../design/kachchimaduwa';
import { outletFloorPolygon, inletApexWallPolygon } from '../design/geometry';
import { ConcreteMesh } from './ConcreteMesh';
import { useViewerStore } from '../store/useViewerStore';

type Props = {
  unitIndex: number;
  zOffset: number;
};

/**
 * Half-round crest cap (R = Ts/2) sitting on top of a wall.
 */
function CrestCap({
  length,
  axis,
  position,
}: {
  length: number;
  axis: 'x' | 'z';
  position: [number, number, number];
}) {
  const r = DESIGN.weir.Ts / 2;
  const rotation: [number, number, number] =
    axis === 'x' ? [0, 0, Math.PI / 2] : [Math.PI / 2, 0, 0];
  return (
    <mesh position={position} rotation={rotation} castShadow receiveShadow>
      <cylinderGeometry args={[r, r, length, 16, 1, false, 0, Math.PI]} />
      <meshStandardMaterial color="#c8c8c4" roughness={0.85} />
    </mesh>
  );
}

/**
 * One Type-C PKW unit.
 * Local frame origin: (X=0, Y=baseSlabTop=0, Z=0) at upstream face of base
 * slab on the low-Z side of the unit. Each unit owns:
 *   - low-Z side wall
 *   - mid-Z side wall (between inlet and outlet)
 *   - inlet apex wall (closes inlet at d/s)
 *   - outlet apex wall (closes outlet at u/s)
 *   - inlet top slab (horizontal cap at crest level over the inlet)
 *   - outlet sloping floor (continuous 1:3 from crest at u/s to base at d/s)
 *   - base slab
 *
 * Across-Z packing: [Ts side-wall, Wi inlet, Ts mid-wall, Wo outlet] = Wu.
 */
export function PkwUnit({ unitIndex, zOffset }: Props) {
  const { Wu, Wi, Wo, Ts, B, Bb, P } = DESIGN.weir;
  const slabThickness = DESIGN.baseSlab.thickness;
  const exploded = useViewerStore((s) => s.exploded);

  const explodeY = exploded ? -1.5 : 0;
  const explodeX = exploded ? 1.5 : 0;

  const outletFloorGeom = useMemo(() => {
    const pts = outletFloorPolygon(0.20);
    const shape = new THREE.Shape();
    shape.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) {
      shape.lineTo(pts[i][0], pts[i][1]);
    }
    shape.closePath();
    return new THREE.ExtrudeGeometry(shape, {
      depth: Wo,
      bevelEnabled: false,
    });
  }, []);

  const inletApexWallGeom = useMemo(() => {
    const pts = inletApexWallPolygon();
    const shape = new THREE.Shape();
    shape.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) {
      shape.lineTo(pts[i][0], pts[i][1]);
    }
    shape.closePath();
    return new THREE.ExtrudeGeometry(shape, {
      depth: Wi,
      bevelEnabled: false,
    });
  }, []);

  // Z centres
  const lowZWallCentre = Ts / 2;
  const inletZCentre = Ts + Wi / 2;
  const midZWallCentre = Ts + Wi + Ts / 2;
  const outletZCentre = Ts + Wi + Ts + Wo / 2;

  return (
    <group position={[0, 0, zOffset]}>
      {/* Base slab (top = baseSlabTop = 0) */}
      <ConcreteMesh
        partId="baseSlab"
        unitIndex={unitIndex}
        args={[Bb, slabThickness, Wu]}
        position={[Bb / 2, -slabThickness / 2 + explodeY, Wu / 2]}
      />

      {/* Low-Z side wall + crest cap */}
      <ConcreteMesh
        partId="sideWall"
        unitIndex={unitIndex}
        args={[B, P, Ts]}
        position={[B / 2, P / 2, lowZWallCentre]}
      />
      <CrestCap length={B} axis="x" position={[B / 2, P, lowZWallCentre]} />

      {/* Mid-Z side wall (between inlet and outlet within this unit) + crest cap */}
      <ConcreteMesh
        partId="sideWall"
        unitIndex={unitIndex}
        args={[B, P, Ts]}
        position={[B / 2, P / 2, midZWallCentre]}
      />
      <CrestCap length={B} axis="x" position={[B / 2, P, midZWallCentre]} />

      {/* Inlet apex wall (sloping): top edge at X=[B-Ts, B] Y=P, bottom edge
          shifted d/s by Bo so the wall overhangs and a clean nappe drops off
          the top. Extruded along Z by Wi between the two side walls. */}
      <ConcreteMesh
        partId="inletApexWall"
        unitIndex={unitIndex}
        geometry={inletApexWallGeom}
        position={[0, 0, Ts]}
      />
      <CrestCap length={Wi} axis="z" position={[B - Ts / 2, P, inletZCentre]} />

      {/* Outlet apex wall (closes outlet at u/s end) + crest cap */}
      <ConcreteMesh
        partId="outletApexWall"
        unitIndex={unitIndex}
        args={[Ts, P, Wo]}
        position={[Ts / 2, P / 2, outletZCentre]}
      />
      <CrestCap length={Wo} axis="z" position={[Ts / 2, P, outletZCentre]} />

      {/* Outlet sloping floor (continuous 1:3 from crest at u/s to base at d/s) */}
      <ConcreteMesh
        partId="outletFloor"
        unitIndex={unitIndex}
        geometry={outletFloorGeom}
        position={[explodeX, 0, Ts + Wi + Ts]}
      />
    </group>
  );
}

/**
 * The PKW array: N units across W=50.45 m, centred on Z=0.
 */
export function PkwArray() {
  const { N, Wu, B, P, Ts, W } = DESIGN.weir;
  const startZ = -W / 2;
  const units = [];
  for (let i = 0; i < N; i++) {
    const zOffset = startZ + i * Wu;
    units.push(<PkwUnit key={i} unitIndex={i} zOffset={zOffset} />);
  }
  // Closing side wall at the high-Z end of the last unit's outlet (abutment side).
  const closingZ = startZ + N * Wu + Ts / 2;
  return (
    <group>
      {units}
      <ConcreteMesh
        partId="sideWall"
        args={[B, P, Ts]}
        position={[B / 2, P / 2, closingZ]}
      />
      <mesh position={[B / 2, P, closingZ]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[Ts / 2, Ts / 2, B, 16, 1, false, 0, Math.PI]} />
        <meshStandardMaterial color="#c8c8c4" roughness={0.85} />
      </mesh>
    </group>
  );
}
