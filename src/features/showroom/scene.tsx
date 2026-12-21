import { useEffect, useMemo, useRef, type RefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Color, PMREMGenerator, Vector3 } from 'three';
import type { MotionValue } from 'motion/react';
import { makeUnit } from './model';
import { parts } from './config';

type Props = {
  color: string;
  angle: number | null;
  focus: number | null;
  light: boolean;
  reduced: boolean;
  visible: boolean;
  progress: MotionValue<number>;
  markers: RefObject<(HTMLButtonElement | null)[]>;
  onReady: () => void;
  onFail: () => void;
};
const finishes = {
  enamel: { color: '#e4e6ed', roughness: 0.32, metalness: 0.15 },
  chrome: { color: '#d8dfe6', roughness: 0.20, metalness: 0.86 },
  trim: { color: '#192238', roughness: 0.5, metalness: 0.23 },
  glass: { color: '#0d1b32', roughness: 0.14, metalness: 0.21 },
  copper: { color: '#f9ba9b', emissive: '#c57652', roughness: 0.38 },
  screen: { color: '#86e9ea', emissive: '#6be1ed' },
  plinth: { color: '#242d46', roughness: 0.88, metalness: 0.09 },
};
const centre = new Vector3(0, 1.88, 0);
const points = parts.map((part) => new Vector3(...part.point));

// Analytic contact shadows on the turntable avoid a shadow-map pass for each camera move.
function Floor() {
  return (
    <mesh position={[0, -0.033, 0]} rotation-x={-Math.PI / 2}>
      <circleGeometry args={[2.399, 96]} />
      <shaderMaterial
        vertexShader={`
      varying vec2 coord;
      void main(){
        coord = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }
    `}
        fragmentShader={`
      varying vec2 coord;
      void main(){
        vec2 d = max(abs(coord)-vec2(1.13,.46),0.);
        float ao = .51 * exp(-6.*dot(d,d)) + .35 * exp(-75.*dot(d,d));
        float foot = distance(coord,vec2(.12,-1.13));
        ao += .62 * (1.-smoothstep(.15,.43,foot));
        float edge = smoothstep(1.4,2.4,length(coord));
        vec3 base = mix(vec3(.101,.126,.196),vec3(.039,.052,.09),edge);
        base += vec3(.08,.034,.017)*smoothstep(.5,2.5,coord.y-coord.x*.32);
        gl_FragColor=vec4(base*(1.-min(ao,.92)),1.);
        #include <colorspace_fragment>
      }
    `}
      />
    </mesh>
  );
}

function Studio({
  angle,
  focus,
  color,
  light,
  progress,
  markers,
  reduced,
  visible,
  onReady,
  onFail,
}: Props) {
  const unit = useMemo(() => makeUnit(), []);
  const { invalidate, gl, scene } = useThree();
  const current = useRef({
    angle: 0.53,
    zoom: 1,
    centre: centre.clone(),
    pitch: 0.265,
    initialized: false,
  });
  const projected = useMemo(() => new Vector3(), []);
  const target = useMemo(() => new Vector3(), []);
  useEffect(() => {
    const room = new RoomEnvironment();
    const generator = new PMREMGenerator(gl);
    const reflections = generator.fromScene(room, 0.04);
    Object.assign(scene, { environment: reflections.texture });
    room.dispose();
    generator.dispose();
    invalidate();
    return () => { Object.assign(scene, { environment: null }); reflections.dispose(); };
  }, [gl, scene, invalidate]);

  useEffect(() => {
    const canvas = gl.domElement;
    canvas.addEventListener('webglcontextlost', onFail);
    const stop = progress.on('change', () => {
      if (visible && !reduced && angle === null && focus === null) invalidate();
    });
    invalidate();
    return () => {
      stop();
      canvas.removeEventListener('webglcontextlost', onFail);
    };
  }, [angle, focus, gl, invalidate, progress, reduced, visible, onFail]);

  useFrame(({ camera, size }, dt) => {
    const state = current.current;
    if (!visible && state.initialized) return;
    const auto = reduced ? 0.53 : 0.53 + (progress.get() - 0.5) * 0.8;
    const a = angle ?? (focus !== null ? parts[focus].angle : auto);
    const factor = reduced || !state.initialized ? 1 : 1 - Math.exp(-9 * Math.min(0.08, dt));
    let moving = false;
    const smooth = (value: number, end: number) => {
      if (Math.abs(value - end) < 0.0006 || factor === 1) return end;
      moving = true;
      return value + (end - value) * factor;
    };
    target.copy(centre);
    if (focus !== null) target.lerp(points[focus], 0.82);
    state.angle = smooth(state.angle, a);
    state.pitch = smooth(state.pitch, focus === 3 ? 0.48 : focus === 0 ? 0.08 : 0.265);
    state.zoom = smooth(state.zoom, focus === null ? 1 : focus === 1 ? 1.54 : 1.88);
    for (const axis of ['x', 'y', 'z'] as const)
      state.centre[axis] = smooth(state.centre[axis], target[axis]);
    camera.position.setFromSphericalCoords(10, Math.PI / 2 - state.pitch, state.angle).add(state.centre);
    camera.lookAt(state.centre);
    camera.zoom = Math.min(size.width / 5.46, size.height / 5.32) * state.zoom;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    points.forEach((point, i) => {
      const element = markers.current[i];
      if (!element) return;
      projected.copy(point).project(camera);
      const x = ((projected.x + 1) * size.width) / 2,
        y = ((1 - projected.y) * size.height) / 2;
      element.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) translate(-50%,-50%)';
    });
    if (!state.initialized) {
      state.initialized = true;
      requestAnimationFrame(onReady);
    }
    if (moving) invalidate();
  });
  return (
    <>
      <Floor />
      <hemisphereLight color="#e1edff" groundColor="#625368" intensity={1.23} />
      <directionalLight position={[4, 6, 3]} intensity={2.2} color="#fff4e8" />
      <directionalLight position={[-3, 2, -3]} intensity={2.2} color="#ffb797" />
      <directionalLight position={[-4, 3, 2]} intensity={1.18} color="#b4dbff" />
      {light && (
        <pointLight position={[-0.68, 3.12, 0.34]} distance={2.4} intensity={3.1} color="#fff0d7" />
      )}
      {unit.map(({ geometry, finish }) => (
        <mesh key={finish} geometry={geometry}>
          {finish === 'leather' ? (
            <meshStandardMaterial color={color} roughness={0.48} />
          ) : finish === 'piping' ? (
            <meshStandardMaterial color={new Color(color).multiplyScalar(1.65)} roughness={0.54} />
          ) : finish === 'bulb' ? (
            <meshStandardMaterial
              color={light ? '#ffffee' : '#a2afbf'}
              emissive={light ? '#fff5dc' : '#000000'}
              emissiveIntensity={1.7}
            />
          ) : (
            <meshStandardMaterial {...finishes[finish]} />
          )}
        </mesh>
      ))}
    </>
  );
}

export default function UnitScene(props: Props) {
  return (
    <Canvas
      orthographic
      camera={{ near: 0.1, far: 30, position: [0, 2, 10] }}
      dpr={[1, 1.5]}
      frameloop="demand"
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
    >
      <Studio {...props} />
    </Canvas>
  );
}
