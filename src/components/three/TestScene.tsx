"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Mesh } from "three";

function RotatingCube() {
  const meshRef = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += delta * 0.6;
    meshRef.current.rotation.y += delta * 0.9;
  });

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[1.6, 1.6, 1.6]} />
      <meshStandardMaterial color="#22c55e" roughness={0.35} metalness={0.15} />
    </mesh>
  );
}

function SceneCanvas() {
  return (
    <Canvas camera={{ position: [0, 0, 4.2], fov: 50 }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 6, 5]} intensity={1.2} />
      <RotatingCube />
    </Canvas>
  );
}

const ClientOnlyScene = dynamic(() => Promise.resolve(SceneCanvas), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center text-sm text-slate-400">
      Loading 3D scene...
    </div>
  ),
});

export default function TestScene() {
  return (
    <div className="h-[360px] w-full max-w-xl overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/80 shadow-xl">
      <ClientOnlyScene />
    </div>
  );
}
