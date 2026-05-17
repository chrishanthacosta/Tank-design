import { Html } from '@react-three/drei';
import { DESIGN, rlToY } from '../design/kachchimaduwa';
import { useViewerStore } from '../store/useViewerStore';

type LabelProps = {
  position: [number, number, number];
  text: string;
  color?: string;
};

function Label({ position, text, color = '#1f2937' }: LabelProps) {
  return (
    <Html position={position} center distanceFactor={20} style={{ pointerEvents: 'none' }}>
      <div
        style={{
          background: 'rgba(255,255,255,0.85)',
          padding: '2px 6px',
          borderRadius: 3,
          fontSize: 11,
          color,
          fontFamily: 'monospace',
          whiteSpace: 'nowrap',
          border: `1px solid ${color}33`,
        }}
      >
        {text}
      </div>
    </Html>
  );
}

export function Labels() {
  const preset = useViewerStore((s) => s.preset);
  const showRL = useViewerStore((s) => s.showRLLabels);
  const showDim = useViewerStore((s) => s.showDimLabels);
  const { W, Wi, Wo, Ts, Bb, Bo, P, B } = DESIGN.weir;

  // RL labels are shown on US/DS/section elevation views.
  const showRLNow = showRL && preset !== 'iso';
  // Dim labels are shown on plan view primarily.
  const showDimNow = showDim && (preset === 'plan' || preset === 'sectionInlet' || preset === 'sectionOutlet');

  const xLabel = -2.5;

  return (
    <group>
      {showRLNow && (
        <>
          <Label position={[xLabel, rlToY(DESIGN.levels.bundTop), -W / 2 - 6]} text={`Bund top — RL 38.10`} />
          <Label position={[xLabel, rlToY(DESIGN.levels.designHFL), -W / 2 - 4]} text={`HFL — RL 37.62`} color="#0369a1" />
          <Label position={[xLabel, rlToY(DESIGN.levels.crestFSL), -W / 2 - 2]} text={`Crest / FSL — RL 36.12`} color="#0369a1" />
          <Label position={[xLabel, rlToY(DESIGN.levels.baseSlabTop), -W / 2]} text={`Base slab top — RL 34.02`} />
          <Label
            position={[Bb + DESIGN.stillingBasin.length / 2, rlToY(DESIGN.levels.stillingBasinFloor), -W / 2 - 2]}
            text={`Basin floor — RL 32.30`}
          />
          <Label
            position={[Bb + DESIGN.stillingBasin.length - 0.5, rlToY(DESIGN.levels.endSillTop), -W / 2 - 2]}
            text={`End sill top — RL 32.73`}
          />
        </>
      )}

      {showDimNow && (
        <>
          <Label position={[Bb / 2, 0.05, 0.5]} text={`Bb = ${Bb} m`} />
          <Label position={[Bb + Bo / 2, 0.05, 0.5]} text={`Bo = ${Bo} m`} />
          <Label position={[B + 0.5, 0.05, 0]} text={`B = ${B} m`} />
          <Label position={[0.3, P / 2, -W / 2 - 3]} text={`P = ${P} m`} />
          <Label position={[Bb / 2, P + 0.4, -W / 2 + Ts + Wi / 2]} text={`Wi = ${Wi} m`} />
          <Label position={[Bb / 2, P + 0.4, -W / 2 + 2 * Ts + Wi + Wo / 2]} text={`Wo = ${Wo} m`} />
          <Label position={[Bb / 2, P + 0.4, -W / 2 + Ts / 2]} text={`Ts = ${Ts} m`} />
        </>
      )}
    </group>
  );
}
