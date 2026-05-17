import { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Edges } from '@react-three/drei';
import { ThreeEvent } from '@react-three/fiber';
import { useViewerStore } from '../store/useViewerStore';
import type { PartId } from '../design/geometry';

type Props = {
  partId: PartId;
  unitIndex?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  args?: [number, number, number];
  geometry?: THREE.BufferGeometry;
  color?: string;
  castShadow?: boolean;
  receiveShadow?: boolean;
};

const concreteColor = '#c8c8c4';

export function ConcreteMesh({
  partId,
  unitIndex,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  args,
  geometry,
  color = concreteColor,
  castShadow = true,
  receiveShadow = true,
}: Props) {
  const xray = useViewerStore((s) => s.xray);
  const setSelection = useViewerStore((s) => s.setSelection);
  const setHover = useViewerStore((s) => s.setHover);
  const selection = useViewerStore((s) => s.selection);
  const hoverPartId = useViewerStore((s) => s.hoverPartId);
  const [localHover, setLocalHover] = useState(false);
  const meshRef = useRef<THREE.Mesh>(null);

  const isSelected =
    selection?.partId === partId &&
    (selection?.unitIndex === unitIndex || (selection?.unitIndex === undefined && unitIndex === undefined));

  const edgeColor = useMemo(() => {
    if (isSelected) return '#00e5ff';
    if (localHover && hoverPartId === partId) return '#ff9800';
    return '#333333';
  }, [isSelected, localHover, hoverPartId, partId]);

  const opacity = xray ? 0.35 : 1.0;

  const onClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    setSelection({ partId, unitIndex });
  };
  const onPointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setLocalHover(true);
    setHover(partId);
    document.body.style.cursor = 'pointer';
  };
  const onPointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setLocalHover(false);
    setHover(null);
    document.body.style.cursor = 'auto';
  };

  return (
    <group position={position} rotation={rotation}>
      <mesh
        ref={meshRef}
        geometry={geometry}
        castShadow={castShadow}
        receiveShadow={receiveShadow}
        onClick={onClick}
        onPointerOver={onPointerOver}
        onPointerOut={onPointerOut}
        userData={{ partId, unitIndex }}
      >
        {!geometry && args && <boxGeometry args={args} />}
        <meshStandardMaterial
          color={color}
          transparent={xray || isSelected}
          opacity={opacity}
          emissive={isSelected ? '#00bcd4' : '#000000'}
          emissiveIntensity={isSelected ? 0.25 : 0}
          roughness={0.85}
          metalness={0.0}
        />
        <Edges threshold={15} color={edgeColor} scale={1.0} />
      </mesh>
    </group>
  );
}
