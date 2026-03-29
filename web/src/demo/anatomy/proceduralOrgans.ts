import * as THREE from "three";

function clamp(v: number, a: number, b: number): number {
  return Math.max(a, Math.min(b, v));
}

function brainGyri(x: number, y: number, z: number): number {
  return (
    0.065 * Math.sin(9.2 * x) * Math.cos(8.1 * y) +
    0.058 * Math.sin(11 * y + 1.7 * z) * Math.sin(6.8 * x) +
    0.05 * Math.cos(12.5 * z + 3.1 * x) * Math.sin(5.5 * y) +
    0.032 * Math.sin(17 * x * y + 2 * z)
  );
}

function longitudinalFissure(nx: number): number {
  return -0.12 * Math.exp(-Math.pow(nx / 0.095, 2));
}

function basalFlatten(ny: number, nx: number, nz: number): number {
  if (ny > -0.12) return 0;
  const t = clamp((-ny - 0.12) / 0.5, 0, 1);
  return -0.048 * t * (0.65 + 0.35 * Math.sin(5 * nx) * Math.cos(4 * nz));
}

/**
 * Full cerebrum: ovoid with interhemispheric fissure + cortical folding displacement.
 */
export function createFullBrainGeometry(radius = 0.44, segments = 120): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(radius, segments, segments);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const len = v.length() || 1;
    const nx = v.x / len;
    const ny = v.y / len;
    const nz = v.z / len;

    const g = brainGyri(nx, ny, nz);
    const f = longitudinalFissure(nx);
    const b = basalFlatten(ny, nx, nz);
    const rMul = clamp(1 + g + f + b, 0.82, 1.18);

    v.set(
      nx * radius * rMul * 0.9,
      ny * radius * rMul * 0.86,
      nz * radius * rMul * 0.98
    );
    pos.setXYZ(i, v.x, v.y, v.z);
  }

  geo.computeVertexNormals();
  return geo;
}

/** Inferior cerebellum — foliated ovoid (separate mesh under cerebrum). */
export function createCerebellumGeometry(): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(0.17, 72, 72);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const len = v.length() || 1;
    const nx = v.x / len;
    const ny = v.y / len;
    const nz = v.z / len;

    const folia =
      0.045 * Math.sin(22 * nx + 4 * ny) * Math.cos(18 * nz) +
      0.03 * Math.sin(35 * ny) * Math.sin(12 * nx);

    const r = 0.17 * (1 + folia) * (1.15 - 0.25 * Math.max(0, ny));
    v.set(nx * r * 1.05, ny * r * 0.62, nz * r * 0.88);
    pos.setXYZ(i, v.x, v.y, v.z);
  }

  geo.computeVertexNormals();
  return geo;
}

function liverLobeDetail(nx: number, ny: number, nz: number): number {
  const right = 0.12 * Math.exp(-((nx - 0.42) ** 2 + (ny + 0.12) ** 2 + (nz - 0.18) ** 2) / 0.12);
  const left = 0.065 * Math.exp(-((nx + 0.38) ** 2 + (ny + 0.08) ** 2 + (nz - 0.05) ** 2) / 0.1);
  const caudate = 0.04 * Math.exp(-((nx + 0.15) ** 2 + (ny - 0.15) ** 2 + (nz - 0.25) ** 2) / 0.06);
  const porta =
    -0.07 *
    Math.exp(-((ny + 0.52) ** 2) / 0.08 - (nx * nx + nz * nz) / 0.35) *
    (ny < 0.05 ? 1 : 0.3);
  const noise =
    0.028 * Math.sin(7 * nx) * Math.cos(6 * ny) + 0.022 * Math.sin(9 * nz) * Math.cos(5 * nx);

  return right + left + caudate + porta + noise;
}

/**
 * Whole liver volume: large right lobe, smaller left, porta hepatis notch, surface variation.
 */
export function createLiverGeometry(): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(1, 112, 112);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const len = v.length() || 1;
    const nx = v.x / len;
    const ny = v.y / len;
    const nz = v.z / len;

    const detail = liverLobeDetail(nx, ny, nz);
    const r = 0.46 * (1 + detail);

    v.set(nx * r * 1.18, ny * r * 0.74, nz * r * 0.96);
    pos.setXYZ(i, v.x, v.y, v.z);
  }

  geo.computeVertexNormals();
  return geo;
}

/** Pear-shaped gallbladder in fossa (local space; parent positions on liver). */
export function createGallbladderGeometry(): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(1, 48, 48);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const len = v.length() || 1;
    const nx = v.x / len;
    const ny = v.y / len;
    const nz = v.z / len;

    const fundus = ny > 0.2 ? 0.06 * Math.sin(14 * nx) * Math.cos(12 * nz) : 0;
    const r = 0.11 * (1 + fundus);

    v.set(nx * r * 0.85, ny * r * 1.15, nz * r * 0.9);
    pos.setXYZ(i, v.x, v.y, v.z);
  }

  geo.computeVertexNormals();
  return geo;
}
