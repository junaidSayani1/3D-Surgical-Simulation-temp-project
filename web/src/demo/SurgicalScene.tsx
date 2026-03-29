import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, OrbitControls, PerspectiveCamera, ContactShadows } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import type { Group } from "three";
import * as THREE from "three";
import type { ProcedureStep } from "../core/types";
import { LaparoscopicAnatomy } from "./anatomy/LaparoscopicAnatomy";
import { NeurosurgicalAnatomy } from "./anatomy/NeurosurgicalAnatomy";

function TargetOrb({
  position,
  active,
  color,
}: {
  position: [number, number, number];
  active: boolean;
  color: string;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * (active ? 0.8 : 0.2);
  });
  return (
    <Float speed={active ? 3 : 1} rotationIntensity={0.2} floatIntensity={active ? 0.6 : 0.2}>
      <group ref={ref} position={position}>
        <mesh>
          <torusGeometry args={[0.12, 0.012, 12, 32]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={active ? 0.55 : 0.15}
            metalness={0.35}
            roughness={0.28}
            transparent
            opacity={active ? 0.95 : 0.4}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.08, 0.008, 10, 28]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={active ? 0.35 : 0.08}
            transparent
            opacity={active ? 0.85 : 0.25}
          />
        </mesh>
      </group>
    </Float>
  );
}

function InstrumentTip({
  target,
  progress,
}: {
  target: [number, number, number];
  progress: number;
}) {
  const group = useRef<Group>(null);
  const rest: [number, number, number] = [1.1, 0.85, 1.2];
  useFrame((_, delta) => {
    if (!group.current) return;
    const t = THREE.MathUtils.lerp(0.15, 1, progress);
    group.current.position.lerp(
      new THREE.Vector3(
        THREE.MathUtils.lerp(rest[0], target[0], t),
        THREE.MathUtils.lerp(rest[1], target[1], t),
        THREE.MathUtils.lerp(rest[2], target[2], t)
      ),
      delta * 2.5
    );
    group.current.rotation.y += delta * 0.4;
  });
  return (
    <group ref={group} position={rest}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.02, 0.045, 0.55, 16]} />
        <meshStandardMaterial color="#c0c8d4" metalness={0.85} roughness={0.25} />
      </mesh>
      <mesh position={[0, -0.35, 0]}>
        <sphereGeometry args={[0.06, 24, 24]} />
        <meshStandardMaterial color="#22d3ee" emissive="#0891b2" emissiveIntensity={0.3} metalness={0.3} roughness={0.4} />
      </mesh>
    </group>
  );
}

function ORRoom() {
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color="#121a26" metalness={0.2} roughness={0.85} />
      </mesh>
      <mesh position={[0, 1.4, -2.4]}>
        <planeGeometry args={[10, 3.2]} />
        <meshStandardMaterial color="#0f1620" emissive="#0c1220" emissiveIntensity={0.25} />
      </mesh>
    </>
  );
}

function stepToWorld(s: ProcedureStep): [number, number, number] {
  const { x, y, z } = s.target;
  return [x * 2.2 - 0.5, y * 1.2 + 0.25, z * 2.2 - 0.5];
}

export function SurgicalScene({
  procedureId,
  steps,
  currentIndex,
  timeSec,
  isComplete,
}: {
  procedureId: string;
  steps: ProcedureStep[];
  currentIndex: number;
  timeSec: number;
  isComplete: boolean;
}) {
  const activeStep =
    !isComplete && currentIndex < steps.length ? steps[currentIndex] : steps[steps.length - 1];
  const targets = useMemo(
    () =>
      steps.map((st, i) => ({
        pos: stepToWorld(st),
        active: !isComplete && i === currentIndex && currentIndex < steps.length,
        done: isComplete || i < currentIndex,
      })),
    [steps, currentIndex, isComplete]
  );

  const target = activeStep ? stepToWorld(activeStep) : ([0.5, 0.75, 0.4] as [number, number, number]);
  const progress = isComplete ? 1 : Math.min(1, (timeSec % 12) / 10);

  const orbitTarget = useMemo(
    (): [number, number, number] =>
      procedureId === "neuro-crani-demo" ? [0.34, 0.56, 0.36] : [0.24, 0.58, 0.34],
    [procedureId]
  );

  return (
    <Suspense
      fallback={
        <div className="flex h-[min(60vh,520px)] min-h-[420px] w-full items-center justify-center bg-clinical-950 text-sm text-clinical-500">
          Loading 3D environment…
        </div>
      }
    >
    <Canvas shadows dpr={[1, 2]} className="h-full w-full min-h-[420px]">
      <color attach="background" args={["#0a0f14"]} />
      <fog attach="fog" args={["#0a0f14", 6, 22]} />
      <PerspectiveCamera
        makeDefault
        position={procedureId === "neuro-crani-demo" ? [2.4, 1.75, 2.5] : [2.8, 1.9, 2.8]}
        fov={42}
      />
      <ambientLight intensity={0.35} />
      <spotLight
        castShadow
        intensity={2.2}
        angle={0.45}
        penumbra={0.65}
        position={[3.5, 5.5, 2]}
        shadow-mapSize={[1024, 1024]}
        color="#e0f2fe"
      />
      <pointLight position={[-2, 2.5, 1]} intensity={0.6} color="#2dd4bf" />

      <ORRoom />
      {procedureId === "neuro-crani-demo" ? (
        <NeurosurgicalAnatomy pulse={timeSec} />
      ) : (
        <LaparoscopicAnatomy pulse={timeSec} />
      )}

      {targets.map((t, i) => (
        <TargetOrb
          key={steps[i].id}
          position={t.pos}
          active={!!t.active}
          color={t.done ? "#64748b" : t.active ? "#22d3ee" : "#334155"}
        />
      ))}

      <InstrumentTip target={target} progress={progress} />

      <ContactShadows
        position={[0, 0.01, 0]}
        opacity={0.55}
        scale={12}
        blur={2.5}
        far={4}
        color="#000000"
      />

      <Environment preset="city" />
      <OrbitControls
        enablePan={false}
        minPolarAngle={0.85}
        maxPolarAngle={Math.PI / 2.05}
        minDistance={2.2}
        maxDistance={6}
        target={orbitTarget}
      />
    </Canvas>
    </Suspense>
  );
}
