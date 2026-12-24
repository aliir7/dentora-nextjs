import type { MotionValue } from 'motion/react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import { Group, MathUtils } from 'three';
import { ceramic, thread, turned } from './model';
import { sceneColor } from '../storefront/scene-color';

type Props = {
  angle: MotionValue<number>;
  hover: MotionValue<number>;
  progress: MotionValue<number>;
  manual: boolean | null;
  visible: boolean;
  zoom: number;
  reduced: boolean;
  onReady: () => void;
  onFail: () => void;
};

function Assembly({
  angle,
  hover,
  progress,
  manual,
  visible,
  zoom,
  reduced,
  onReady,
  onFail,
}: Props) {
  const rig = useRef<Group>(null!),
    cap = useRef<Group>(null!),
    joint = useRef<Group>(null!);
  const { gl, size, invalidate } = useThree();
  const ready = useRef(false);
  const pieces = useMemo(
    () => ({
      cap: ceramic(),
      screw: thread(),
      root: turned([
        [0, 0],
        [0.1, 0],
        [0.135, 0.035],
        [0.168, 0.13],
        [0.28, 1.03],
        [0.28, 1.61],
        [0.313, 1.64],
        [0.313, 1.69],
        [0.285, 1.7],
        [0.285, 1.72],
        [0.32, 1.734],
        [0.32, 1.79],
        [0.3, 1.82],
        [0.14, 1.82],
        [0.14, 1.62],
        [0, 1.62],
      ]),
      connector: turned([
        [0, -0.17],
        [0.12, -0.17],
        [0.12, -0.04],
        [0.18, -0.04],
        [0.19, 0],
        [0.29, 0.046],
        [0.32, 0.08],
        [0.32, 0.13],
        [0.265, 0.17],
        [0.205, 0.24],
        [0.158, 0.57],
        [0.14, 0.59],
        [0.07, 0.59],
        [0.07, 0.43],
        [0, 0.43],
      ]),
    }),
    [],
  );
  useEffect(() => {
    const canvas = gl.domElement;
    canvas.addEventListener('webglcontextlost', onFail);
    invalidate();
    return () => {
      canvas.removeEventListener('webglcontextlost', onFail);
    };
  }, [gl, invalidate, onFail]);
  useEffect(() => {
    if (!visible) return;
    const wake = () => invalidate();
    const stops = [angle.on('change', wake)];
    if (!reduced) {
      stops.push(hover.on('change', wake));
      if (manual === null) stops.push(progress.on('change', wake));
    }
    wake();
    return () => stops.forEach((stop) => stop());
  }, [angle, hover, progress, visible, manual, zoom, reduced, invalidate]);
  useFrame((state, dt) => {
    if (!visible && ready.current) return;
    const travel =
      reduced || manual !== null ? 0 : Math.min(1, progress.get() * 1.45);
    const spread = manual === null ? 1 - travel : manual ? 1 : 0;
    const g = rig.current;
    const factor =
      reduced || !ready.current ? 1 : 1 - Math.exp(-10 * Math.min(0.08, dt));
    let moving = false;
    function approach(value: number, target: number) {
      if (factor === 1 || Math.abs(value - target) < 0.0005) return target;
      moving = true;
      return MathUtils.lerp(value, target, factor);
    }
    g.rotation.y = approach(
      g.rotation.y,
      angle.get() + (reduced ? 0 : hover.get() * 0.55) + travel * 1.7,
    );
    g.rotation.x = approach(g.rotation.x, 0.14 + travel * 0.18);
    joint.current.position.y = approach(
      joint.current.position.y,
      0.05 + 0.53 * spread,
    );
    cap.current.position.y = approach(
      cap.current.position.y,
      0.36 + 1.23 * spread,
    );
    g.position.y = approach(g.position.y, 0.29 - 0.61 * spread);
    const scale = Math.max(1, Math.min(size.height / 5.65, size.width / 3.6));
    const nextZoom = approach(state.camera.zoom, scale * zoom);
    if (nextZoom !== state.camera.zoom) {
      state.camera.zoom = nextZoom;
      state.camera.updateProjectionMatrix();
    }
    if (moving) invalidate();
    if (!ready.current) {
      ready.current = true;
      requestAnimationFrame(onReady);
    }
  });
  const stage = useMemo(() => ({accent: sceneColor('accent'), soft: sceneColor('section'), plum: sceneColor('brand')}), []);
  const metal = { color: '#b5b4b8', specular: '#ffffff', shininess: 95 };
  return (
    <>
      <hemisphereLight intensity={1.4} color="#fffaff" groundColor={stage.plum} />
      <directionalLight position={[4, 5, 4]} intensity={1.6} />
      <directionalLight
        position={[-5, 2, 4]}
        intensity={0.85}
        color={stage.soft}
      />
      <directionalLight
        position={[-3, 2, -3]}
        intensity={2.2}
        color="#fff3e5"
      />
      <mesh position={[0, -2.37, 0]} rotation-x={0.14}>
        <cylinderGeometry args={[1.42, 1.46, 0.19, 64]} />
        <meshPhongMaterial color={stage.accent} shininess={22} />
      </mesh>
      <group
        rotation-z={-0.18}
        ref={rig}
        position-y={-0.32}
        rotation-x={0.13}
        rotation-y={-0.4}
      >
        <group position-y={-1.77}>
          <mesh geometry={pieces.root}>
            <meshPhongMaterial {...metal} />
          </mesh>
          <mesh geometry={pieces.screw}>
            <meshPhongMaterial {...metal} shininess={72} />
          </mesh>
        </group>
        <mesh ref={joint} position-y={0.58} geometry={pieces.connector}>
          <meshPhongMaterial {...metal} shininess={120} />
        </mesh>
        <mesh ref={cap} position-y={1.59} geometry={pieces.cap}>
          <meshPhongMaterial
            color="#fff5df"
            specular="#ffffff"
            shininess={66}
          />
        </mesh>
      </group>
    </>
  );
}

export default function Scene(props: Props) {
  return (
    <Canvas
      orthographic
      camera={{ position: [0, 0, 9], zoom: 70, near: 0.1, far: 25 }}
      frameloop="demand"
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
    >
      <Assembly {...props} />
    </Canvas>
  );
}
