import { DESIGN, rlToY } from '../design/kachchimaduwa';

/**
 * Site context elements visible in the spill plan drawing:
 *  - Access roads along the top of each tank bund
 *  - Downstream stream (the receiving channel beyond the apron)
 */
export function SiteContext() {
  const { W, B } = DESIGN.weir;
  const sb = DESIGN.stillingBasin;
  const bundTopY = rlToY(DESIGN.levels.bundTop);

  // Bund top in world X: shape goes from X=0 to X=topWidth=5 with xShift=-2
  // → bund top spans X = [-2, 3], centred at X = 0.5.
  const roadCx = 0.5;
  const roadWidth = 4.0;
  const roadLen = 80.0;
  const roadColor = '#9d8c72';

  // Stream sits beyond the riprap apron at a slightly elevated water RL
  // (just above the sloping ground that drops to RL 30).
  const apronEndX = B + sb.length + sb.riprap.length; // end of riprap
  const streamCx = apronEndX + 18; // 18 m d/s of riprap
  const streamLx = 36;
  const streamLz = W + 40;
  const streamY = rlToY(30.5);
  const streamColor = '#5a8db0';

  return (
    <group>
      {/* Left bund access road */}
      <mesh
        position={[roadCx, bundTopY + 0.02, -W / 2 - roadLen / 2]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
        userData={{ partId: 'accessRoad' }}
      >
        <planeGeometry args={[roadWidth, roadLen]} />
        <meshStandardMaterial color={roadColor} roughness={0.95} />
      </mesh>

      {/* Right bund access road */}
      <mesh
        position={[roadCx, bundTopY + 0.02, W / 2 + roadLen / 2]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
        userData={{ partId: 'accessRoad' }}
      >
        <planeGeometry args={[roadWidth, roadLen]} />
        <meshStandardMaterial color={roadColor} roughness={0.95} />
      </mesh>

      {/* Downstream stream — translucent water plane in the receiving channel */}
      <mesh
        position={[streamCx, streamY, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        userData={{ partId: 'stream' }}
      >
        <planeGeometry args={[streamLx, streamLz]} />
        <meshStandardMaterial
          color={streamColor}
          transparent
          opacity={0.6}
          depthWrite={false}
          roughness={0.4}
        />
      </mesh>
    </group>
  );
}
