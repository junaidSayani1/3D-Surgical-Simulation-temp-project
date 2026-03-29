import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import * as THREE from "three";
import { createGallbladderGeometry, createLiverGeometry } from "./proceduralOrgans";

/** Whole liver + gallbladder — lobed silhouette, porta-hepatis region, GB fossa. */
export function ProceduralLiver({ pulse }: { pulse: number }) {
  const group = useRef<Group>(null);

  const liverGeo = useMemo(() => createLiverGeometry(), []);
  const gbGeo = useMemo(() => createGallbladderGeometry(), []);

  useEffect(() => {
    return () => {
      liverGeo.dispose();
      gbGeo.dispose();
    };
  }, [liverGeo, gbGeo]);

  useFrame((_, delta) => {
    if (!group.current) return;
    const b = 1 + Math.sin(pulse * 1.8) * 0.004;
    group.current.scale.setScalar(THREE.MathUtils.lerp(group.current.scale.x, b, delta * 2));
  });

  return (
    <group ref={group}>
      <mesh castShadow receiveShadow geometry={liverGeo} rotation={[0.06, -0.22, 0.04]}>
        <meshPhysicalMaterial
          color="#6e2c2c"
          roughness={0.38}
          metalness={0.06}
          clearcoat={0.1}
          clearcoatRoughness={0.55}
        />
      </mesh>
      {/* Gallbladder — fossa between right/left lobe (inferior aspect) */}
      <mesh
        castShadow
        receiveShadow
        geometry={gbGeo}
        position={[0.36, -0.14, 0.12]}
        rotation={[0.55, -0.45, 0.25]}
      >
        <meshPhysicalMaterial
          color="#5a6d3a"
          roughness={0.32}
          metalness={0.02}
          transmission={0.28}
          thickness={0.35}
          ior={1.38}
          attenuationColor="#4a5a2a"
          attenuationDistance={0.2}
        />
      </mesh>
    </group>
  );
}
