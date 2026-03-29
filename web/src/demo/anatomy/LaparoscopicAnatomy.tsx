import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import * as THREE from "three";
import { MeshDistortMaterial } from "@react-three/drei";
import { AnatomyTube } from "./TubeVein";
import { ProceduralLiver } from "./ProceduralLiver";

/** Upper abdominal lap view: wall muscles, omentum, full procedural liver + GB, portal/biliary tree. */
export function LaparoscopicAnatomy({ pulse }: { pulse: number }) {
  const root = useRef<Group>(null);
  useFrame((_, delta) => {
    if (!root.current) return;
    const b = 1 + Math.sin(pulse * 1.8) * 0.006;
    root.current.scale.setScalar(THREE.MathUtils.lerp(root.current.scale.x, b, delta * 2));
  });

  /** All vasculature/ducts in local space relative to this liver group origin. */
  const portalSystem = useMemo(
    () => ({
      main: [
        [0.0, -0.02, 0.06],
        [0.1, 0.04, 0.12],
        [0.2, 0.1, 0.18],
        [0.3, 0.14, 0.24],
      ] as [number, number, number][],
      branchA: [
        [0.2, 0.1, 0.18],
        [0.24, 0.16, 0.26],
        [0.32, 0.2, 0.32],
      ] as [number, number, number][],
      branchB: [
        [0.2, 0.1, 0.18],
        [0.26, 0.08, 0.26],
        [0.36, 0.06, 0.34],
      ] as [number, number, number][],
    }),
    []
  );

  const bileDucts = useMemo(
    () => ({
      cystic: [
        [0.34, -0.06, 0.14],
        [0.3, -0.08, 0.12],
        [0.24, -0.1, 0.1],
        [0.18, -0.08, 0.08],
      ] as [number, number, number][],
      common: [
        [0.18, -0.08, 0.08],
        [0.1, -0.1, 0.06],
        [0.02, -0.12, 0.04],
      ] as [number, number, number][],
    }),
    []
  );

  const cysticArtery = useMemo(
    () =>
      [
        [0.32, 0.0, 0.16],
        [0.28, 0.02, 0.14],
        [0.24, 0.04, 0.12],
      ] as [number, number, number][],
    []
  );

  const hepaticVeinOutflow = useMemo(
    () =>
      [
        [0.18, 0.22, 0.12],
        [0.12, 0.28, 0.1],
        [0.04, 0.34, 0.06],
      ] as [number, number, number][],
    []
  );

  const liverOrigin: [number, number, number] = [0.2, 0.44, 0.24];

  return (
    <group ref={root} position={[0.02, 0.02, 0]}>
      <mesh position={[0.1, 0.36, 0.34]} castShadow receiveShadow>
        <boxGeometry args={[0.14, 0.55, 0.08]} />
        <meshStandardMaterial color="#9e4e4e" roughness={0.92} metalness={0.02} />
      </mesh>
      <mesh position={[0.3, 0.36, 0.34]} castShadow receiveShadow>
        <boxGeometry args={[0.14, 0.55, 0.08]} />
        <meshStandardMaterial color="#9e4e4e" roughness={0.92} metalness={0.02} />
      </mesh>
      <mesh position={[0.2, 0.33, 0.41]} rotation={[0, 0, -0.35]} castShadow>
        <boxGeometry args={[0.38, 0.12, 0.06]} />
        <meshStandardMaterial color="#8b4040" roughness={0.9} metalness={0.02} />
      </mesh>

      <mesh position={[0.26, 0.46, 0.36]} rotation={[0.15, -0.2, 0.05]} castShadow receiveShadow>
        <sphereGeometry args={[0.2, 28, 28]} />
        <meshPhysicalMaterial
          color="#c9a227"
          roughness={0.65}
          metalness={0}
          transmission={0.12}
          thickness={0.3}
          opacity={0.85}
          transparent
        />
      </mesh>

      <group position={liverOrigin}>
        <ProceduralLiver pulse={pulse} />

        <AnatomyTube
          points={portalSystem.main}
          radius={0.032}
          color="#1e3a5c"
          roughness={0.35}
          transparent
          opacity={0.92}
        />
        <AnatomyTube
          points={portalSystem.branchA}
          radius={0.02}
          color="#2d4f78"
          roughness={0.38}
          transparent
          opacity={0.9}
        />
        <AnatomyTube
          points={portalSystem.branchB}
          radius={0.022}
          color="#2d4f78"
          roughness={0.38}
          transparent
          opacity={0.9}
        />
        <AnatomyTube
          points={hepaticVeinOutflow}
          radius={0.016}
          color="#3d5a8a"
          roughness={0.4}
          transparent
          opacity={0.85}
        />
        <AnatomyTube points={bileDucts.cystic} radius={0.013} color="#a8a85a" roughness={0.55} />
        <AnatomyTube points={bileDucts.common} radius={0.016} color="#b8b060" roughness={0.5} />
        <AnatomyTube points={cysticArtery} radius={0.009} color="#8b2d2d" roughness={0.65} />
      </group>

      <mesh position={[0.42, 0.48, 0.34]}>
        <sphereGeometry args={[0.26, 16, 16]} />
        <MeshDistortMaterial
          color="#4a6741"
          roughness={0.8}
          metalness={0}
          distort={0.06}
          speed={0.8}
          radius={0.5}
          transparent
          opacity={0.1}
        />
      </mesh>
    </group>
  );
}
