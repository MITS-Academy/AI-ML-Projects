"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, OrbitControls, Sphere, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function DataNodes() {
  const group = useRef<THREE.Group>(null);
  const nodesCount = 100;

  const positions = useMemo(() => {
    const pos = [];
    for (let i = 0; i < nodesCount; i++) {
      pos.push(
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 15
      );
    }
    return new Float32Array(pos);
  }, []);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.getElapsedTime() * 0.05;
      group.current.rotation.x = state.clock.getElapsedTime() * 0.02;
    }
  });

  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={nodesCount} array={positions} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial size={0.15} color="#60a5fa" transparent opacity={0.8} sizeAttenuation />
      </points>
      
      {/* Central AI Core */}
      <Sphere args={[1.5, 64, 64]} position={[0, 0, 0]}>
        <MeshDistortMaterial color="#3b82f6" attach="material" distort={0.4} speed={2} roughness={0.2} metalness={0.8} />
      </Sphere>
    </group>
  );
}

export default function TalentGalaxy() {
  return (
    <div className="w-full h-full absolute inset-0 -z-10 pointer-events-auto">
      <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} color="#a78bfa" />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#3b82f6" />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        <DataNodes />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
}
