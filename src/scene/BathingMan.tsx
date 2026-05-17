import { DESIGN, rlToY } from '../design/kachchimaduwa';

const SKIN = '#c8a17b';
const HAIR = '#3d2c20';
const SHORTS = '#1f5fa5';

/**
 * A small humanoid figure standing in the stilling basin in front of the
 * central spillway cell, "bathing" under the falling nappe.
 *
 * Composed of primitive shapes (sphere head, cylinder torso/limbs). The
 * figure faces upstream (toward the spill); a tiny nose-bump on the -X side
 * of the head gives a viewing direction.
 *
 * Standing height ≈ 1.78 m; feet on the basin floor at RL 32.30.
 */
export function BathingMan() {
  const basinY = rlToY(DESIGN.levels.stillingBasinFloor);
  const x = DESIGN.weir.B + 0.85; // just d/s of the overhang lip
  const z = 0; // centred — in front of the middle unit's outlet

  const legH = 0.85;
  const legR = 0.10;
  const shortsH = 0.20;
  const torsoH = 0.62;
  const torsoR = 0.18;
  const armH = 0.65;
  const armR = 0.055;
  const headR = 0.13;
  const neckGap = 0.04;

  const legCenter = basinY + legH / 2;
  const shortsCenter = basinY + legH + shortsH / 2;
  const torsoCenter = basinY + legH + shortsH + torsoH / 2;
  const torsoTop = basinY + legH + shortsH + torsoH;
  const headCenter = torsoTop + neckGap + headR;

  return (
    <group position={[x, 0, z]}>
      {/* Legs */}
      <mesh position={[-0.085, legCenter, 0]} castShadow>
        <cylinderGeometry args={[legR, legR * 0.9, legH, 12]} />
        <meshStandardMaterial color={SKIN} roughness={0.7} />
      </mesh>
      <mesh position={[0.085, legCenter, 0]} castShadow>
        <cylinderGeometry args={[legR, legR * 0.9, legH, 12]} />
        <meshStandardMaterial color={SKIN} roughness={0.7} />
      </mesh>

      {/* Shorts at hips */}
      <mesh position={[0, shortsCenter, 0]} castShadow>
        <cylinderGeometry args={[torsoR * 0.95, torsoR * 0.95, shortsH, 14]} />
        <meshStandardMaterial color={SHORTS} roughness={0.85} />
      </mesh>

      {/* Torso */}
      <mesh position={[0, torsoCenter, 0]} castShadow>
        <cylinderGeometry args={[torsoR, torsoR * 1.05, torsoH, 14]} />
        <meshStandardMaterial color={SKIN} roughness={0.7} />
      </mesh>

      {/* Arms — shoulders at the top of the torso, raised up overhead with a
          slight outward tilt (hands reaching up into the spill). */}
      {(() => {
        const torsoTop = torsoCenter + torsoH / 2;
        const tilt = 0.18; // ~10° outward from vertical
        // Cylinder is along +Y in local frame; after Z-rotation by `tilt`,
        // the bottom of the cylinder (shoulder) lands at the torso side at
        // torsoTop, and the top (hand) is up and slightly outward.
        const lx = -(torsoR + 0.02) - (armH / 2) * Math.sin(tilt);
        const rx = (torsoR + 0.02) + (armH / 2) * Math.sin(tilt);
        const cy = torsoTop + (armH / 2) * Math.cos(tilt);
        return (
          <>
            <mesh position={[lx, cy, 0]} rotation={[0, 0, tilt]} castShadow>
              <cylinderGeometry args={[armR, armR * 0.85, armH, 10]} />
              <meshStandardMaterial color={SKIN} roughness={0.7} />
            </mesh>
            <mesh position={[rx, cy, 0]} rotation={[0, 0, -tilt]} castShadow>
              <cylinderGeometry args={[armR, armR * 0.85, armH, 10]} />
              <meshStandardMaterial color={SKIN} roughness={0.7} />
            </mesh>
          </>
        );
      })()}

      {/* Head */}
      <mesh position={[0, headCenter, 0]} castShadow>
        <sphereGeometry args={[headR, 18, 18]} />
        <meshStandardMaterial color={SKIN} roughness={0.6} />
      </mesh>

      {/* Hair cap covering the top half of the head */}
      <mesh position={[0, headCenter + 0.015, 0]} castShadow>
        <sphereGeometry args={[headR * 1.02, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
        <meshStandardMaterial color={HAIR} roughness={0.85} />
      </mesh>

      {/* Nose (small bump on -X side, so the figure faces upstream / the spill) */}
      <mesh position={[-headR * 0.9, headCenter, 0]} castShadow>
        <sphereGeometry args={[0.024, 8, 8]} />
        <meshStandardMaterial color={SKIN} roughness={0.7} />
      </mesh>
    </group>
  );
}
