import { BufferGeometry, Float32BufferAttribute, LatheGeometry, Vector2 } from 'three';

export function turned(profile: number[][]) {
  return new LatheGeometry(
    profile.map(([r, y]) => new Vector2(r, y)),
    72,
  );
}

// Vary the rounded square cross section and sculpt four cusps into the biting surface.
export function ceramic() {
  const shape = turned([
    [0, 0],
    [0.31, 0],
    [0.37, 0.02],
    [0.43, 0.07],
    [0.48, 0.16],
    [0.53, 0.29],
    [0.57, 0.43],
    [0.59, 0.56],
    [0.585, 0.67],
    [0.565, 0.74],
    [0.52, 0.8],
    [0.45, 0.84],
    [0.38, 0.85],
    [0.32, 0.83],
    [0.27, 0.8],
    [0.22, 0.78],
    [0.16, 0.77],
    [0.09, 0.76],
    [0, 0.76],
  ]);
  const p = shape.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    const angle = Math.atan2(x, z);
    const lobe = -Math.cos(angle * 4);
    const scale = 1 + (0.05 * lobe + 0.028 * Math.sin(3 * angle)) * y;
    const relief = (0.095 * lobe + 0.04 * Math.cos(angle)) * Math.min(1, Math.hypot(x, z) * 3);
    p.setXYZ(i, x * scale, y + relief * Math.max(0, (y - 0.46) / 0.39), z * scale * 0.9);
  }
  shape.computeVertexNormals();
  return shape;
}

export function thread() {
  const vertices: number[] = [],
    indices: number[] = [];
  const steps = 64 * 11;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps,
      a = 22 * Math.PI * t;
    const base = 0.168 + 0.112 * Math.min(1, t * 1.6);
    const height = 0.064 * Math.min(1, t * 24, (1 - t) * 24);
    for (const [dy, dr] of [
      [-0.058, -0.009],
      [-0.012, height],
      [0.002, height],
      [0.048, -0.009],
    ]) {
      vertices.push(Math.cos(a) * (base + dr), 0.13 + t * 1.44 + dy, Math.sin(a) * (base + dr));
    }
    if (i < steps)
      for (let j = 0; j < 3; j++) {
        const n = i * 4 + j;
        indices.push(n, n + 1, n + 4, n + 4, n + 1, n + 5);
      }
  }
  const geo = new BufferGeometry();
  geo.setAttribute('position', new Float32BufferAttribute(vertices, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}
