import { Canvas } from '@react-three/fiber';
import { GizmoHelper, GizmoViewport, Sky } from '@react-three/drei';
import { CameraRig } from './CameraRig';
import { PkwArray } from './PkwUnit';
import { StillingBasin } from './StillingBasin';
import { Cutoffs } from './Cutoffs';
import { Bund } from './Bund';
import { Water } from './Water';
import { Ground } from './Ground';
import { Labels } from './Labels';
import { BathingMan } from './BathingMan';
import { SluiceGates } from './SluiceGates';
import { SiteContext } from './SiteContext';
import { useViewerStore } from '../store/useViewerStore';

export function Scene() {
  const setSelection = useViewerStore((s) => s.setSelection);

  return (
    <Canvas
      shadows
      style={{ background: 'linear-gradient(to bottom, #dde3eb, #f5f5f5)' }}
      onPointerMissed={() => setSelection(null)}
      dpr={[1, 2]}
    >
      <CameraRig />

      <ambientLight intensity={0.5} />
      <directionalLight
        position={[50, 80, 40]}
        intensity={1.0}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-50}
        shadow-camera-right={50}
        shadow-camera-top={50}
        shadow-camera-bottom={-50}
        shadow-camera-near={1}
        shadow-camera-far={200}
      />

      <PkwArray />
      <StillingBasin />
      <Cutoffs />
      <Bund />
      <Ground />
      <SluiceGates />
      <SiteContext />
      <Water />
      <BathingMan />
      <Labels />

      <GizmoHelper alignment="bottom-right" margin={[80, 80]}>
        <GizmoViewport axisColors={['#cc4444', '#44aa44', '#4488cc']} labelColor="white" />
      </GizmoHelper>
    </Canvas>
  );
}
