import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

function FloatingParticles({ count = 120 }) {
  const mesh = useRef();

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 18;
    }
    return pos;
  }, [count]);

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    mesh.current.rotation.y = clock.getElapsedTime() * 0.015;
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color="#00d4ff"
        transparent
        opacity={0.4}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function FloatingRing({ radius = 2.5, tubeRadius = 0.006, color = '#8b5cf6' }) {
  const ringRef = useRef();

  useFrame(({ clock }) => {
    if (!ringRef.current) return;
    const t = clock.getElapsedTime();
    ringRef.current.rotation.x = Math.sin(t * 0.2) * 0.5 + 0.8;
    ringRef.current.rotation.z = t * 0.1;
  });

  return (
    <mesh ref={ringRef}>
      <torusGeometry args={[radius, tubeRadius, 12, 64]} />
      <meshBasicMaterial color={color} transparent opacity={0.2} />
    </mesh>
  );
}

export default function Scene3D() {
  const sphereRef = useRef();

  useFrame(({ clock, pointer }) => {
    if (!sphereRef.current) return;
    const t = clock.getElapsedTime();
    sphereRef.current.position.y = Math.sin(t * 0.4) * 0.12;
    // Smooth lerp toward pointer
    sphereRef.current.rotation.x += (pointer.y * 0.2 - sphereRef.current.rotation.x) * 0.015;
    sphereRef.current.rotation.y += (pointer.x * 0.2 - sphereRef.current.rotation.y) * 0.015;
  });

  return (
    <>
      <color attach="background" args={['#030304']} />
      <fog attach="fog" args={['#030304', 6, 18]} />

      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={0.5} color="#00d4ff" />
      <directionalLight position={[-5, -5, -5]} intensity={0.3} color="#8b5cf6" />

      {/* Main distorted sphere - reduced segments for perf */}
      <Sphere ref={sphereRef} args={[1, 64, 64]} scale={1.6}>
        <MeshDistortMaterial
          color="#0a0a12"
          distort={0.3}
          speed={1.2}
          roughness={0.15}
          metalness={0.9}
        />
      </Sphere>

      {/* Orbital rings */}
      <FloatingRing radius={2.2} tubeRadius={0.005} color="#00d4ff" />
      <FloatingRing radius={2.8} tubeRadius={0.004} color="#8b5cf6" />

      {/* Particles - reduced count */}
      <FloatingParticles count={120} />
    </>
  );
}
