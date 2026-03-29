import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import * as THREE from "three";
import { AnatomyTube } from "./TubeVein";
import { ProceduralBrain } from "./ProceduralBrain";

/** Craniotomy field: full procedural cerebrum + cerebellum, sagittal sinus, bridging veins, MCA corridor. */
export function NeurosurgicalAnatomy({ pulse }: { pulse: number }) {
  const scene = useRef<Group>(null);
  useFrame((_, delta) => {
    if (!scene.current) return;
    const w = 1 + Math.sin(pulse * 2.1) * 0.003;
    scene.current.scale.setScalar(THREE.MathUtils.lerp(scene.current.scale.x, w, delta * 2));
  });

  const sagittalSinus = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i <= 14; i++) {
      const t = i / 14;
      const x = THREE.MathUtils.lerp(-0.38, 0.38, t);
      const y = 0.33 + 0.03 * Math.sin(Math.PI * t);
      const z = -0.22 + 0.1 * Math.sin(Math.PI * t);
      pts.push([x, y, z]);
    }
    return pts;
  }, []);

  const bridgingVeins = useMemo(
    () => [
      {
        pts: [
          [0.26, 0.2, 0.26],
          [0.3, 0.28, 0.3],
          [0.32, 0.36, 0.34],
        ] as [number, number, number][],
        r: 0.011,
      },
      {
        pts: [
          [-0.22, 0.16, 0.24],
          [-0.2, 0.26, 0.28],
          [-0.18, 0.34, 0.32],
        ] as [number, number, number][],
        r: 0.009,
      },
      {
        pts: [
          [0.08, 0.18, 0.32],
          [0.1, 0.27, 0.36],
          [0.12, 0.35, 0.4],
        ] as [number, number, number][],
        r: 0.01,
      },
    ],
    []
  );

  const sylvianMca = useMemo(
    () =>
      [
        [-0.08, 0.02, 0.34],
        [0.06, -0.02, 0.32],
        [0.22, -0.06, 0.28],
        [0.36, -0.1, 0.24],
        [0.46, -0.12, 0.2],
      ] as [number, number, number][],
    []
  );

  const brainCenter: [number, number, number] = [0.32, 0.52, 0.35];

  return (
    <group ref={scene} position={[0.05, 0, 0]}>
      <mesh position={[brainCenter[0], brainCenter[1], brainCenter[2]]} rotation={[-Math.PI / 2, 0, 0.15]} receiveShadow>
        <ringGeometry args={[0.48, 0.68, 64]} />
        <meshStandardMaterial
          color="#2a3544"
          roughness={0.72}
          metalness={0.18}
          side={THREE.DoubleSide}
        />
      </mesh>

      <group position={brainCenter}>
        <ProceduralBrain pulse={pulse} />

        <AnatomyTube
          points={sagittalSinus}
          radius={0.026}
          color="#1a3050"
          roughness={0.32}
          transparent
          opacity={0.96}
        />
        {bridgingVeins.map((v, i) => (
          <AnatomyTube
            key={i}
            points={v.pts}
            radius={v.r}
            color="#2a4068"
            roughness={0.4}
            transparent
            opacity={0.88}
          />
        ))}
        <AnatomyTube
          points={sylvianMca}
          radius={0.014}
          color="#6b2d2d"
          roughness={0.55}
          transparent
          opacity={0.78}
        />

        {/* Lateral sulcus — shallow groove along sylvian fissure */}
        <mesh position={[0.16, -0.02, 0.28]} rotation={[0.15, -0.55, 0.12]}>
          <boxGeometry args={[0.52, 0.035, 0.1]} />
          <meshStandardMaterial color="#3d2830" roughness={0.92} />
        </mesh>
      </group>
    </group>
  );
}
