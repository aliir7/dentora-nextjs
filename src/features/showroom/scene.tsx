import { useEffect, useMemo, useRef, type RefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Color, Vector3 } from 'three';
import type { MotionValue } from 'motion/react';
import { makeUnit } from './model';
import { parts } from './config';
import { sceneColor } from '../storefront/scene-color';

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
  enamel: { color: '#e4e6ed', shininess: 68, specular: '#626c81' },
  chrome: { color: '#d8dfe6', shininess: 80, specular: '#ffffff' },
  trim: { color: '#192238', shininess: 50, specular: '#626c81' },
  glass: { color: '#0d1b32', shininess: 86, specular: '#626c81' },
  copper: { color: '#f9ba9b', emissive: '#c57652', shininess: 34 },
  screen: { color: '#86e9ea', emissive: '#6be1ed' },
  plinth: { color: '#777177', shininess: 12, specular: '#777177' },
};
const centre = new Vector3(0, 1.88, 0);
const points = parts.map((part) => new Vector3(...part.point));

// Analytic contact shadows on the turntable avoid a shadow-map pass for each camera move.
function Floor() {
  const uniforms = useMemo(() => ({
    stageColor: { value: new Color(sceneColor('brand-dark')) },
    edgeColor: { value: new Color(sceneColor('brand-deep')) },
    accentColor: { value: new Color(sceneColor('accent')) },
  }), []);
  return (
    <mesh position={[0, -0.033, 0]} rotation-x={-Math.PI / 2}>
      <circleGeometry args={[2.399, 96]} />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={`
      varying vec2 coord;
      void main(){
        coord = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }
    `}
        fragmentShader={`
      uniform vec3 stageColor;
      uniform vec3 edgeColor;
      uniform vec3 accentColor;
      varying vec2 coord;
      void main(){
        vec2 d = max(abs(coord)-vec2(1.13,.46),0.);
        float ao = .51 * exp(-6.*dot(d,d)) + .35 * exp(-75.*dot(d,d));
        float foot = distance(coord,vec2(.12,-1.13));
        ao += .62 * (1.-smoothstep(.15,.43,foot));
        float edge = smoothstep(1.4,2.4,length(coord));
        vec3 base = mix(stageColor,edgeColor,edge);
        base += accentColor*.08*smoothstep(.5,2.5,coord.y-coord.x*.32);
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
  const stage = useMemo(() => ({accent: sceneColor('accent'), soft: sceneColor('section'), plum: sceneColor('brand-dark'), glow: sceneColor('brand-glow')}), []);
  const { invalidate, gl } = useThree();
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
    const factor =
      reduced || !state.initialized ? 1 : 1 - Math.exp(-9 * Math.min(0.08, dt));
    let moving = false;
    const smooth = (value: number, end: number) => {
      if (Math.abs(value - end) < 0.0006 || factor === 1) return end;
      moving = true;
      return value + (end - value) * factor;
    };
    target.copy(centre);
    if (focus !== null) target.lerp(points[focus], 0.82);
    state.angle = smooth(state.angle, a);
    state.pitch = smooth(
      state.pitch,
      focus === 3 ? 0.48 : focus === 0 ? 0.08 : 0.265,
    );
    state.zoom = smooth(
      state.zoom,
      focus === null ? 1 : focus === 1 ? 1.54 : 1.88,
    );
    for (const axis of ['x', 'y', 'z'] as const)
      state.centre[axis] = smooth(state.centre[axis], target[axis]);
    camera.position
      .setFromSphericalCoords(10, Math.PI / 2 - state.pitch, state.angle)
      .add(state.centre);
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
      element.style.transform =
        'translate3d(' + x + 'px,' + y + 'px,0) translate(-50%,-50%)';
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
      <hemisphereLight color={stage.soft} groundColor={stage.glow} intensity={1.23} />
      <directionalLight position={[4, 6, 3]} intensity={2.2} color="#fff4e8" />
      <directionalLight
        position={[-3, 2, -3]}
        intensity={2.2}
        color={stage.accent}
      />
      <directionalLight
        position={[-4, 3, 2]}
        intensity={1.18}
        color={stage.soft}
      />
      {light && (
        <pointLight
          position={[-0.68, 3.12, 0.34]}
          distance={2.4}
          intensity={3.1}
          color="#fff0d7"
        />
      )}
      {unit.map(({ geometry, finish }) => (
        <mesh key={finish} geometry={geometry}>
          {finish === 'leather' ? (
            <meshPhongMaterial color={color} shininess={24} />
          ) : finish === 'piping' ? (
            <meshPhongMaterial
              color={new Color(color).multiplyScalar(1.65)}
              shininess={18}
            />
          ) : finish === 'bulb' ? (
            <meshPhongMaterial
              color={light ? '#ffffee' : '#a2afbf'}
              emissive={light ? '#fff5dc' : '#000000'}
              emissiveIntensity={1.7}
            />
          ) : (
            <meshPhongMaterial {...finishes[finish]} color={finish === 'plinth' ? stage.plum : finishes[finish].color} />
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
