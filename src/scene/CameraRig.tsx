import { useEffect, useRef } from 'react';
import { useThree } from '@react-three/fiber';
import { OrbitControls, OrthographicCamera, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { useViewerStore } from '../store/useViewerStore';
import { CAMERA_PRESETS } from '../design/geometry';

/**
 * Camera + OrbitControls that respond to the global preset.
 * On preset change, we tween position+target into place over ~600ms.
 */
export function CameraRig() {
  const preset = useViewerStore((s) => s.preset);
  const controlsRef = useRef<any>(null);
  const perspRef = useRef<THREE.PerspectiveCamera>(null);
  const orthoRef = useRef<THREE.OrthographicCamera>(null);
  const { invalidate } = useThree();

  const presetCfg = CAMERA_PRESETS[preset];
  const useOrtho = !!presetCfg.ortho;

  // Animate to preset whenever it changes.
  useEffect(() => {
    const cam = useOrtho ? orthoRef.current : perspRef.current;
    const controls = controlsRef.current;
    if (!cam || !controls) return;

    const startPos = cam.position.clone();
    const startTarget = (controls.target as THREE.Vector3).clone();
    const endPos = new THREE.Vector3(...presetCfg.position);
    const endTarget = new THREE.Vector3(...presetCfg.target);
    const endUp = new THREE.Vector3(...presetCfg.up);

    const startTime = performance.now();
    const duration = 600;

    let raf = 0;
    const tick = () => {
      const t = Math.min(1, (performance.now() - startTime) / duration);
      const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      cam.position.lerpVectors(startPos, endPos, ease);
      controls.target.lerpVectors(startTarget, endTarget, ease);
      cam.up.copy(endUp);
      cam.lookAt(controls.target);
      controls.update();
      invalidate();
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [preset, presetCfg, useOrtho, invalidate]);

  return (
    <>
      {useOrtho ? (
        <OrthographicCamera
          ref={orthoRef}
          makeDefault
          position={presetCfg.position}
          zoom={18}
          near={0.1}
          far={500}
          up={presetCfg.up}
        />
      ) : (
        <PerspectiveCamera
          ref={perspRef}
          makeDefault
          fov={45}
          position={presetCfg.position}
          near={0.1}
          far={500}
          up={presetCfg.up}
        />
      )}
      <OrbitControls
        ref={controlsRef}
        target={presetCfg.target}
        enableDamping
        dampingFactor={0.08}
        makeDefault
      />
    </>
  );
}
