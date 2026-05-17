import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { DESIGN, rlToY } from '../design/kachchimaduwa';
import { useViewerStore } from '../store/useViewerStore';

/**
 * Water rendering for the PKW:
 *
 *  - **Upstream tank + inlet pools**: the upstream water surface continues
 *    INTO each inlet up to the inlet apex wall (the vertical wall connecting
 *    the two side walls at the d/s end of the inlet). At any waterRL above
 *    the base slab top, every inlet contains a pool at the same level as
 *    the tank.
 *  - **Overtopping sheet**: for H > 0, water spills above the apex walls
 *    and the side walls (the developed crest). A translucent sheet sits at
 *    waterY over the inlets and side-wall crests showing the overflow.
 *  - **Outlet nappe**: above each outlet floor, a thin sheet animates the
 *    flow down the sloping floor.
 *  - **D/S overhang lip nappe**: a falling sheet off the d/s edge of each
 *    outlet into the stilling basin.
 *  - **Tailwater**: translucent plane in the basin when H > 0.
 *
 * Decorative — not a fluid simulation.
 */
export function Water() {
  const waterRL = useViewerStore((s) => s.waterRL);
  const crestRL = DESIGN.levels.crestFSL;
  const baseRL = DESIGN.levels.baseSlabTop;
  const H = waterRL - crestRL;
  const waterY = rlToY(waterRL);

  const { W, N, Wu, Wi, Wo, Ts, B, Bb, P } = DESIGN.weir;
  const startZ = -W / 2;

  const nappeRefs = useRef<Array<THREE.Mesh | null>>([]);
  useFrame((_, dt) => {
    nappeRefs.current.forEach((m) => {
      if (m) {
        const mat = m.material as THREE.MeshStandardMaterial;
        if (mat.map) mat.map.offset.y -= dt * 0.8;
      }
    });
  });

  // Upstream tank surface extends u/s ~30 m and across the full spillway
  // width plus the bund toes.
  const tankX0 = -30;
  const tankX1 = 0;
  const tankCx = (tankX0 + tankX1) / 2;
  const tankLx = tankX1 - tankX0;
  const tankLz = W + 20;

  // Inlet apex wall sits at X = B - Ts (d/s edge of the side walls). The
  // inlet pool fills the inlet up to that wall.
  const inletX0 = 0;
  const inletX1 = B - Ts;
  const inletCx = (inletX0 + inletX1) / 2;
  const inletLx = inletX1 - inletX0;

  const showWaterInInlet = waterRL > baseRL + 0.01;

  return (
    <group>
      {/* Upstream tank surface */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[tankCx, waterY, 0]}
        userData={{ partId: 'water' }}
      >
        <planeGeometry args={[tankLx, tankLz]} />
        <meshPhysicalMaterial
          color="#3a8fb7"
          transparent
          opacity={0.55}
          depthWrite={false}
          roughness={0.2}
          metalness={0.0}
          transmission={0.4}
          thickness={0.5}
        />
      </mesh>

      {/* Inlet pools — one per unit, between the two side walls of that unit's
          inlet, from the u/s face (X=0) to the inlet apex wall (X=Bb-Ts).
          Surface sits at waterY (= tank surface). */}
      {showWaterInInlet &&
        Array.from({ length: N }).map((_, i) => {
          const unitZ0 = startZ + i * Wu;
          const zCentre = unitZ0 + Ts + Wi / 2;
          return (
            <mesh
              key={`inlet-pool-${i}`}
              rotation={[-Math.PI / 2, 0, 0]}
              position={[inletCx, waterY, zCentre]}
              userData={{ partId: 'water' }}
            >
              <planeGeometry args={[inletLx, Wi]} />
              <meshPhysicalMaterial
                color="#3a8fb7"
                transparent
                opacity={0.55}
                depthWrite={false}
                roughness={0.2}
                metalness={0.0}
              />
            </mesh>
          );
        })}

      {/* Overtopping sheet — only when H > 0. Spans the full structure
          footprint at waterY, showing water above the apex walls and side
          walls (= the developed crest). */}
      {H > 0 && (
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[B / 2, waterY, 0]}
          userData={{ partId: 'water' }}
        >
          <planeGeometry args={[B, W]} />
          <meshPhysicalMaterial
            color="#3a8fb7"
            transparent
            opacity={0.35}
            depthWrite={false}
            roughness={0.25}
            metalness={0.0}
          />
        </mesh>
      )}

      {/* Tailwater plane in stilling basin */}
      {H > 0 && (
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[
            B + DESIGN.stillingBasin.length / 2,
            rlToY(DESIGN.levels.stillingBasinFloor) + Math.min(1.5, H),
            0,
          ]}
        >
          <planeGeometry args={[DESIGN.stillingBasin.length + 4, W]} />
          <meshPhysicalMaterial
            color="#3a8fb7"
            transparent
            opacity={0.45}
            depthWrite={false}
            roughness={0.4}
            metalness={0.0}
          />
        </mesh>
      )}

      {/* Falling nappe off the d/s overhang lip — one per unit's outlet */}
      {H > 0 &&
        Array.from({ length: N }).map((_, i) => {
          const unitZ0 = startZ + i * Wu;
          const outletZ = unitZ0 + Ts + Wi + Ts + Wo / 2;
          const lipY = rlToY(baseRL) - 0.05;
          const basinY = rlToY(DESIGN.levels.stillingBasinFloor) + Math.min(1.0, H * 0.6);
          const fallHeight = Math.max(0.2, lipY - basinY);
          const nappeMidY = (lipY + basinY) / 2;
          const xLip = B + 0.05;
          return (
            <mesh
              key={`nappe-${i}`}
              ref={(el) => (nappeRefs.current[i] = el)}
              position={[xLip, nappeMidY, outletZ]}
            >
              <planeGeometry args={[0.6, fallHeight, 1, 8]} />
              <meshStandardMaterial
                color="#9fcde2"
                transparent
                opacity={0.55}
                depthWrite={false}
                roughness={0.2}
                side={THREE.DoubleSide}
              />
            </mesh>
          );
        })}

      {/* Thin film flowing down the sloping outlet floor (H > 0) */}
      {H > 0 &&
        Array.from({ length: N }).map((_, i) => {
          const unitZ0 = startZ + i * Wu;
          const outletZ = unitZ0 + Ts + Wi + Ts + Wo / 2;
          return (
            <mesh
              key={`film-${i}`}
              position={[B / 2, rlToY(crestRL) / 2 + 0.05, outletZ]}
              rotation={[-Math.atan(P / B), Math.PI / 2, 0]}
            >
              <planeGeometry args={[Wo * 0.85, Math.hypot(B, P)]} />
              <meshStandardMaterial
                color="#6fb4d4"
                transparent
                opacity={0.5}
                depthWrite={false}
                roughness={0.3}
                side={THREE.DoubleSide}
              />
            </mesh>
          );
        })}
    </group>
  );
}
