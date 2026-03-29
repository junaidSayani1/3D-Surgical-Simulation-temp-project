import { useMemo } from "react";
import * as THREE from "three";

type Vec3 = [number, number, number];

/** Branching vein or duct along Catmull–Rom curve (anatomical proxy). */
export function AnatomyTube({
  points,
  radius,
  color,
  roughness = 0.45,
  metalness = 0.05,
  transparent,
  opacity = 1,
}: {
  points: Vec3[];
  radius: number;
  color: string;
  roughness?: number;
  metalness?: number;
  transparent?: boolean;
  opacity?: number;
}) {
  const curve = useMemo(() => {
    const vs = points.map((p) => new THREE.Vector3(...p));
    return new THREE.CatmullRomCurve3(vs);
  }, [points]);

  return (
    <mesh castShadow receiveShadow>
      <tubeGeometry args={[curve, Math.min(48, points.length * 12), radius, 10, false]} />
      <meshPhysicalMaterial
        color={color}
        roughness={roughness}
        metalness={metalness}
        transparent={transparent}
        opacity={opacity}
        clearcoat={0.15}
        clearcoatRoughness={0.4}
      />
    </mesh>
  );
}
