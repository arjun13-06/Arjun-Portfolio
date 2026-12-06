import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import React, { useMemo, useRef } from "react";
import * as THREE from "three";

function OrbitShape({ position, scale = 1, speed = 0.18, intensity = 1 }) {
  const mesh = useRef();
  useFrame(({ clock, pointer }) => {
    if (!mesh.current) return;
    mesh.current.rotation.x = clock.elapsedTime * speed + pointer.y * 0.08 * intensity;
    mesh.current.rotation.y = clock.elapsedTime * speed * 0.7 + pointer.x * 0.12 * intensity;
  });
  return (
    <Float speed={intensity < 0.5 ? 0.25 : 0.7} rotationIntensity={0.12 * intensity} floatIntensity={0.35 * intensity}>
      <mesh ref={mesh} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#e50932" wireframe transparent opacity={0.28} />
      </mesh>
    </Float>
  );
}

function WireSphere({ intensity }) {
  const mesh = useRef();
  useFrame(({ clock, pointer }) => {
    if (!mesh.current) return;
    mesh.current.rotation.y = clock.elapsedTime * 0.08 + pointer.x * 0.08 * intensity;
    mesh.current.rotation.x = clock.elapsedTime * 0.045 + pointer.y * 0.06 * intensity;
  });
  return (
    <mesh ref={mesh} position={[0, 0, -4]} scale={1.8}>
      <sphereGeometry args={[1, 24, 16]} />
      <meshBasicMaterial color="#700018" wireframe transparent opacity={0.14} />
    </mesh>
  );
}

function ParticleField({ intensity }) {
  const points = useRef();
  const positions = useMemo(() => {
    const data = new Float32Array(180 * 3);
    for (let i = 0; i < 180; i += 1) {
      data[i * 3] = (Math.random() - 0.5) * 15;
      data[i * 3 + 1] = (Math.random() - 0.5) * 10;
      data[i * 3 + 2] = (Math.random() - 0.5) * 7 - 2;
    }
    return data;
  }, []);
  useFrame(({ clock, pointer }) => {
    if (!points.current) return;
    points.current.rotation.y = clock.elapsedTime * 0.012 + pointer.x * 0.025 * intensity;
    points.current.rotation.x = pointer.y * 0.018 * intensity;
  });
  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#e50932" size={0.018} transparent opacity={0.7} sizeAttenuation />
    </points>
  );
}

function SceneContents({ intensity, mobile }) {
  return (
    <>
      <ambientLight intensity={0.3} />
      <OrbitShape position={[-4.5, 1.5, -1.5]} scale={0.75} speed={0.11 * intensity} intensity={intensity} />
      <OrbitShape position={[4.7, -1.8, -1]} scale={0.52} speed={-0.16 * intensity} intensity={intensity} />
      <OrbitShape position={[2.8, 3, -3]} scale={0.32} speed={0.1 * intensity} intensity={intensity} />
      <WireSphere intensity={intensity} />
      <Sparkles count={mobile ? 20 : 45} scale={[13, 8, 6]} size={mobile ? 1.1 : 1.6} speed={0.12 * intensity} color="#e50932" opacity={0.55} />
      <ParticleField intensity={intensity} />
    </>
  );
}

export default function Scene() {
  const reduceMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobile = typeof window !== "undefined" && window.innerWidth < 700;
  return (
    <div className="scene" aria-hidden="true">
      <Canvas
        dpr={mobile ? [1, 1] : [1, 1.5]}
        camera={{ position: [0, 0, 8], fov: 55 }}
        gl={{ alpha: true, antialias: !mobile, powerPreference: "low-power" }}
        frameloop={reduceMotion ? "demand" : "always"}
        fallback={<div className="scene-fallback" />}
      >
        <SceneContents intensity={reduceMotion ? 0.12 : mobile ? 0.35 : 1} mobile={mobile} />
      </Canvas>
    </div>
  );
}
