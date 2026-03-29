import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import * as THREE from "three";
import { createCerebellumGeometry, createFullBrainGeometry } from "./proceduralOrgans";

/** Full cerebrum + inferior cerebellum — reads as a complete brain at education-demo fidelity. */
export function ProceduralBrain({ pulse }: { pulse: number }) {
  const group = useRef<Group>(null);

  const cerebrumGeo = useMemo(() => createFullBrainGeometry(0.44, 128), []);
  const cerebellumGeo = useMemo(() => createCerebellumGeometry(), []);

  useEffect(() => {
    return () => {
      cerebrumGeo.dispose();
      cerebellumGeo.dispose();
    };
  }, [cerebrumGeo, cerebellumGeo]);

  useFrame((_, delta) => {
    if (!group.current) return;
    const w = 1 + Math.sin(pulse * 2.1) * 0.004;
    group.current.scale.setScalar(THREE.MathUtils.lerp(group.current.scale.x, w, delta * 2.5));
  });

  return (
    <group ref={group}>
      <mesh castShadow receiveShadow geometry={cerebrumGeo}>
        <meshPhysicalMaterial
          color="#e8b8b8"
          roughness={0.48}
          metalness={0}
          clearcoat={0.12}
          clearcoatRoughness={0.35}
          sheen={0.15}
          sheenRoughness={0.5}
          sheenColor="#f5d0d0"
        />
      </mesh>
      <mesh
        castShadow
        receiveShadow
        geometry={cerebellumGeo}
        position={[0.02, -0.39, -0.06]}
        rotation={[0.12, 0, 0]}
      >
        <meshPhysicalMaterial
          color="#d9a0a0"
          roughness={0.5}
          metalness={0}
          clearcoat={0.08}
          clearcoatRoughness={0.45}
        />
      </mesh>
    </group>
  );
}
