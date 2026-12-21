import {
  BufferGeometry,
  CatmullRomCurve3,
  CylinderGeometry,
  Euler,
  Float32BufferAttribute,
  LatheGeometry,
  Quaternion,
  TorusGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

type Point = [number, number, number];
type Finish =
  | 'enamel'
  | 'chrome'
  | 'trim'
  | 'leather'
  | 'piping'
  | 'glass'
  | 'bulb'
  | 'copper'
  | 'screen'
  | 'plinth';
type Station = [x: number, y: number, halfWidth: number, halfThickness: number];
const v = (p: Point) => new Vector3(...p);
const halfPi = Math.PI / 2;

// Sweep a soft rectangular cross-section along the seat's curved centreline.
function cushion(stations: Station[]) {
  const centre = new CatmullRomCurve3(stations.map(([x, y]) => new Vector3(x, y, 0)));
  const profile = new CatmullRomCurve3(stations.map(([, , w, h], i) => new Vector3(w, h, i)));
  const vertices: number[] = [],
    indices: number[] = [];
  const sides = 36,
    steps = 48;
  const signedPower = (x: number) => Math.sign(x) * Math.abs(x) ** 0.63;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps,
      c = centre.getPoint(t),
      d = centre.getTangent(t),
      shape = profile.getPoint(t);
    for (let j = 0; j < sides; j++) {
      const a = (j * 2 * Math.PI) / sides;
      const z = signedPower(Math.sin(a));
      const height = shape.y * (signedPower(Math.cos(a)) + 0.17 * z * z);
      vertices.push(c.x - height * d.y, c.y + height * d.x, shape.x * z);
      if (i < steps) {
        const n = i * sides + j,
          m = i * sides + ((j + 1) % sides);
        indices.push(n, m, n + sides, m, m + sides, n + sides);
      }
    }
  }
  const geo = new BufferGeometry();
  geo.setAttribute('position', new Float32BufferAttribute(vertices, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

// Bake transforms once and batch fixed pieces by finish to keep draw calls low.
export function makeUnit() {
  const batches = new Map<Finish, BufferGeometry[]>();
  function add(f: Finish, g: BufferGeometry, p: Point = [0, 0, 0], rotation: Point = [0, 0, 0]) {
    const shape = g.index ? g.toNonIndexed() : g;
    shape.deleteAttribute('uv');
    shape.applyQuaternion(new Quaternion().setFromEuler(new Euler(...rotation)));
    shape.translate(...p);
    if (!batches.has(f)) batches.set(f, []);
    batches.get(f)!.push(shape);
    if (shape !== g) g.dispose();
  }
  function block(f: Finish, p: Point, d: Point, r = 0.05, rotation: Point = [0, 0, 0]) {
    add(f, new RoundedBoxGeometry(...d, 2, r), p, rotation);
  }
  function rod(f: Finish, a: Point, b: Point, r: number, top = r) {
    const vector = v(b).sub(v(a));
    const g = new CylinderGeometry(top, r, vector.length(), 24);
    g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), vector.normalize()));
    add(f, g, v(a).lerp(v(b), 0.5).toArray());
  }
  function hose(f: Finish, points: Point[], r: number) {
    add(f, new TubeGeometry(new CatmullRomCurve3(points.map(v)), 32, r, 8, false));
  }
  function ring(f: Finish, p: Point, r: number, t: number, rotation: Point = [halfPi, 0, 0]) {
    add(f, new TorusGeometry(r, t, 8, 64), p, rotation);
  }
  // Display dais, enamel chassis, pivoted lift and foot control.
  rod('plinth', [0, -0.17, 0], [0, -0.035, 0], 2.42, 2.4);
  ring('copper', [0, -0.063, 0], 2.414, 0.012);
  ring('trim', [0, -0.031, 0], 2.28, 0.006);
  block('trim', [0, 0.01, 0], [2.5, 0.1, 1.14], 0.05);
  block('enamel', [0, 0.115, 0], [2.44, 0.2, 1.08], 0.095);
  block('chrome', [0.15, 0.22, 0], [1.76, 0.05, 0.79], 0.02);
  block('enamel', [0.22, 0.46, 0], [1.24, 0.52, 0.76], 0.16, [0, 0, -0.39]);
  block('trim', [-0.12, 0.78, 0], [1.04, 0.22, 0.71], 0.09);
  block('enamel', [-0.08, 0.91, 0], [1.47, 0.24, 0.89], 0.1);
  for (const z of [-1, 1]) {
    rod('chrome', [0.53, 0.39, z * 0.36], [0.53, 0.39, z * 0.394], 0.125);
    rod('trim', [0.53, 0.39, z * 0.394], [0.53, 0.39, z * 0.398], 0.078);
    rod('chrome', [-0.16, 0.65, z * 0.37], [-0.16, 0.65, z * 0.395], 0.085);
  }
  hose(
    'trim',
    [
      [0.67, 0.11, 0.44],
      [0.87, -0.015, 0.72],
      [0.64, -0.013, 1.05],
      [0.16, -0.013, 1.13],
    ],
    0.017,
  );
  rod('chrome', [0.12, -0.025, 1.13], [0.12, 0.04, 1.13], 0.24, 0.22);
  rod('trim', [0.12, 0.04, 1.13], [0.12, 0.094, 1.13], 0.2, 0.17);
  block('enamel', [0.12, 0.105, 1.13], [0.25, 0.04, 0.15], 0.018, [0, 0, 0.1]);

  // Upholstery, continuous seat, split backrest, head pad and piping.
  const seat: Station[] = [
    [-0.66, 1.19, 0, 0],
    [-0.61, 1.19, 0.47, 0.105],
    [-0.46, 1.16, 0.602, 0.16],
    [-0.06, 1.13, 0.63, 0.159],
    [0.36, 1.15, 0.61, 0.154],
    [0.67, 1.19, 0.559, 0.15],
    [0.86, 1.15, 0.536, 0.145],
    [1.22, 1.01, 0.497, 0.13],
    [1.68, 0.875, 0.46, 0.106],
    [1.9, 0.85, 0.445, 0.1],
    [1.99, 0.84, 0.36, 0.065],
    [2.025, 0.84, 0, 0],
  ];
  const back: Station[] = [
    [-1.52, 2.65, 0, 0],
    [-1.49, 2.61, 0.3, 0.085],
    [-1.42, 2.52, 0.47, 0.135],
    [-1.27, 2.35, 0.53, 0.155],
    [-1.12, 2.14, 0.525, 0.164],
    [-0.94, 1.83, 0.48, 0.16],
    [-0.79, 1.5, 0.52, 0.17],
    [-0.707, 1.32, 0.54, 0.144],
    [-0.65, 1.25, 0.43, 0.105],
    [-0.63, 1.23, 0, 0],
  ];
  for (const path of [seat, back]) {
    const isSeat = path === seat;
    add(
      'enamel',
      cushion(
        path.map(([x, y, w, h]) => [
          x - (isSeat ? 0 : 0.108),
          y - (isSeat ? 0.12 : 0.066),
          w * 0.96,
          h * 0.82,
        ]),
      ),
    );
    add('leather', cushion(path));
    for (const z of [-1, 1])
      hose(
        'piping',
        path.slice(1, -1).map(([x, y, w]) => [x, y + 0.016, w * z]),
        0.009,
      );
  }
  block('chrome', [-1.57, 2.686, 0], [0.12, 0.49, 0.21], 0.045, [0, 0, 0.56]);
  block('enamel', [-1.73, 2.92, 0], [0.19, 0.46, 0.62], 0.09, [0, 0, 0.49]);
  block('leather', [-1.63, 2.975, 0], [0.235, 0.46, 0.657], 0.115, [0, 0, 0.49]);
  for (const side of [-1, 1]) {
    const z = side * 0.625;
    rod('chrome', [-0.58, 1.08, z * 0.78], [-0.58, 1.08, z], 0.085);
    hose(
      'enamel',
      [
        [-0.58, 1.08, z],
        [-0.63, 1.17, z],
        [-0.61, 1.46, z],
        [-0.48, 1.57, z],
        [0.1, 1.575, z],
      ],
      0.057,
    );
    block('leather', [-0.18, 1.63, z], [0.84, 0.124, 0.153], 0.058);
    block('chrome', [-0.18, 1.564, z], [0.77, 0.028, 0.13], 0.013);
  }

  // Instrument column, rinse bowl, faucet and articulated delivery arm.
  block('enamel', [-0.45, 0.86, -0.88], [0.67, 1.24, 0.49], 0.16);
  block('trim', [-0.45, 1.31, -0.88], [0.675, 0.055, 0.49], 0.022);
  rod('chrome', [-0.55, 1.42, -0.9], [-0.55, 3.55, -0.9], 0.055);
  rod('enamel', [-0.55, 1.45, -0.9], [-0.55, 2.99, -0.9], 0.084);
  rod('copper', [-0.55, 2.98, -0.9], [-0.55, 3.02, -0.9], 0.085);
  add(
    'enamel',
    new LatheGeometry(
      [
        [0, 0],
        [0.14, 0],
        [0.22, 0.08],
        [0.315, 0.17],
        [0.324, 0.215],
        [0.3, 0.228],
        [0.28, 0.2],
        [0.21, 0.13],
        [0.09, 0.075],
        [0, 0.075],
      ].map(([x, y]) => new Vector2(x, y)),
      40,
    ),
    [0.023, 1.45, -0.9],
  );
  hose(
    'chrome',
    [
      [-0.32, 1.455, -0.93],
      [-0.32, 1.84, -0.93],
      [-0.15, 1.89, -0.93],
      [-0.056, 1.84, -0.93],
    ],
    0.02,
  );
  rod('enamel', [-0.55, 1.36, -1], [1.24, 1.41, -1], 0.072);
  rod('chrome', [1.24, 1.4, -1], [1.24, 1.93, -1], 0.046);
  rod('enamel', [1.24, 1.42, -1], [1.24, 1.75, -1], 0.072);
  block('enamel', [1.25, 1.96, -0.73], [1.05, 0.17, 0.72], 0.079);
  block('trim', [1.25, 2.045, -0.73], [0.95, 0.016, 0.61], 0.008);
  block('glass', [1.25, 1.97, -0.369], [0.9, 0.1, 0.036], 0.016);
  for (let i = 0; i < 4; i++) {
    const x = 0.94 + i * 0.192;
    hose(
      'trim',
      [
        [x, 1.83, -0.335],
        [x - 0.03, 1.24, -0.39],
        [x + 0.11, 0.77 - i * 0.03, -0.575],
        [x + 0.24, 1.25, -0.75],
        [x + 0.14, 1.9, -0.85],
      ],
      0.015,
    );
    rod('chrome', [x, 1.82, -0.337], [x, 2.135, -0.235], 0.031, 0.024);
    rod('trim', [x, 1.88, -0.318], [x, 1.93, -0.3], 0.038);
    rod('chrome', [x, 2.135, -0.235], [x - 0.049, 2.178, -0.22], 0.026);
  }
  block('enamel', [1.56, 2.26, -0.97], [0.48, 0.37, 0.075], 0.036, [-0.17, -0.27, 0]);
  block('glass', [1.547, 2.269, -0.929], [0.435, 0.32, 0.018], 0.009, [-0.17, -0.27, 0]);
  for (let i = 0; i < 3; i++)
    block(
      'screen',
      [1.542, 2.33 - 0.061 * i, -0.902 - 0.011 * i],
      [0.29 - i * 0.047, 0.019, 0.009],
      0.004,
      [-0.17, -0.27, 0],
    );

  // Jointed overhead exam lamp with warm LED reflectors.
  rod('enamel', [-0.55, 3.35, -0.9], [-0.55, 3.64, -0.9], 0.11);
  rod('enamel', [-0.55, 3.53, -0.9], [0.59, 3.82, -0.58], 0.079);
  rod('chrome', [0.59, 3.72, -0.58], [0.59, 3.92, -0.58], 0.095);
  rod('enamel', [0.59, 3.82, -0.58], [-0.62, 3.87, 0.05], 0.069);
  rod('chrome', [-0.62, 3.88, 0.05], [-0.62, 3.55, 0.05], 0.045);
  block('enamel', [-0.62, 3.44, 0.05], [1, 0.52, 0.215], 0.106, [0.52, -0.13, 0]);
  block('glass', [-0.631, 3.389, 0.144], [0.924, 0.441, 0.047], 0.022, [0.52, -0.13, 0]);
  const face = new Quaternion().setFromEuler(new Euler(0.52, -0.13, 0));
  const local = (x: number, y: number, z: number) =>
    new Vector3(x, y, z)
      .applyQuaternion(face)
      .add(new Vector3(-0.62, 3.44, 0.05))
      .toArray();
  for (const x of [-0.32, -0.12, 0.12, 0.32])
    for (const y of [-0.096, 0.096]) {
      rod('chrome', local(x, y, 0.13), local(x, y, 0.156), 0.082, 0.071);
      rod('bulb', local(x, y, 0.156), local(x, y, 0.167), 0.058, 0.054);
    }
  for (const s of [-1, 1])
    hose(
      'enamel',
      [
        local(0.46 * s, 0.145, 0),
        local(0.59 * s, 0.145, 0.05),
        local(0.59 * s, -0.145, 0.05),
        local(0.46 * s, -0.145, 0),
      ],
      0.027,
    );
  return [...batches].map(([finish, geos]) => {
    const geometry = mergeGeometries(geos);
    geos.forEach((g) => g.dispose());
    return { finish, geometry };
  });
}
