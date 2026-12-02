import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Brand amber (hsl 38 92% 50%) and white only: no new colours.
const AMBER = "#F59E0B";

const CABLES = [
  { y: 2.2, z: -2, sag: 1.1, speed: 0.07 },
  { y: 0.9, z: -3.2, sag: 1.5, speed: 0.05 },
  { y: -0.6, z: -4.4, sag: 1.9, speed: 0.04 },
];

const makeCurve = (y: number, z: number, sag: number) =>
  new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(-9, y, z),
    new THREE.Vector3(0, y - sag * 2, z),
    new THREE.Vector3(9, y, z)
  );

/** Power lines with glowing pulses of current running along them. */
const Cable = ({ y, z, sag, speed, pulses }: { y: number; z: number; sag: number; speed: number; pulses: number }) => {
  const curve = useMemo(() => makeCurve(y, z, sag), [y, z, sag]);
  const lineGeo = useMemo(() => new THREE.BufferGeometry().setFromPoints(curve.getPoints(80)), [curve]);
  const pts = useRef<THREE.Points>(null);
  const positions = useMemo(() => new Float32Array(pulses * 3), [pulses]);
  const tmp = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ clock }) => {
    if (!pts.current) return;
    const t = clock.getElapsedTime() * speed;
    for (let i = 0; i < pulses; i++) {
      curve.getPoint((t + i / pulses) % 1, tmp);
      positions[i * 3] = tmp.x;
      positions[i * 3 + 1] = tmp.y;
      positions[i * 3 + 2] = tmp.z;
    }
    (pts.current.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
  });

  return (
    <>
      <line>
        <primitive object={lineGeo} attach="geometry" />
        <lineBasicMaterial color="#ffffff" transparent opacity={0.22} />
      </line>
      <points ref={pts}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" array={positions} count={pulses} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial
          color={AMBER}
          size={0.11}
          sizeAttenuation
          transparent
          opacity={0.95}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  );
};

/** Rotating wireframe energy core. */
const Core = () => {
  const outer = useRef<THREE.Mesh>(null);
  const inner = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (outer.current) {
      outer.current.rotation.y += dt * 0.25;
      outer.current.rotation.x += dt * 0.1;
    }
    if (inner.current) {
      inner.current.rotation.y -= dt * 0.5;
      inner.current.rotation.z += dt * 0.2;
    }
  });
  return (
    <group position={[3.6, 0.2, 0]}>
      <mesh ref={outer}>
        <icosahedronGeometry args={[1.7, 1]} />
        <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.35} />
      </mesh>
      <mesh ref={inner}>
        <octahedronGeometry args={[0.85, 0]} />
        <meshBasicMaterial color={AMBER} wireframe transparent opacity={0.95} />
      </mesh>
    </group>
  );
};

/** Moves the camera gently with the pointer for depth. */
const Rig = () => {
  useFrame(({ camera, pointer }) => {
    camera.position.x += (pointer.x * 0.9 - camera.position.x) * 0.04;
    camera.position.y += (pointer.y * 0.5 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
  });
  return null;
};

const HeroScene = ({ visible, lite }: { visible: boolean; lite: boolean }) => (
  <Canvas
    dpr={[1, lite ? 1 : 1.5]}
    frameloop={visible ? "always" : "never"}
    camera={{ position: [0, 0, 8], fov: 55 }}
    gl={{ alpha: true, antialias: !lite, powerPreference: "low-power" }}
    style={{ pointerEvents: "none" }}
  >
    {CABLES.map((c) => (
      <Cable key={c.y} {...c} pulses={lite ? 10 : 22} />
    ))}
    <Core />
    <Rig />
  </Canvas>
);

export default HeroScene;
