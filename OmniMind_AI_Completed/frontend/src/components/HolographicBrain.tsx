"use client";

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

export default function HolographicBrain() {
  const pointsRef = useRef<THREE.Points>(null);

  // Generate brain-like point cluster
  const brainParticles = useMemo(() => {
    const points = new Float32Array(3000 * 3);
    for (let i = 0; i < 3000; i++) {
      // Create a rough hemisphere shape to simulate a brain
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = Math.cbrt(Math.random()) * 3; // radius

      // Scale to make it slightly oval like a brain
      let x = r * Math.sin(phi) * Math.cos(theta) * 1.2;
      let y = r * Math.sin(phi) * Math.sin(theta) * 0.8;
      let z = r * Math.cos(phi) * 1.5;

      points[i * 3] = x;
      points[i * 3 + 1] = y;
      points[i * 3 + 2] = z;
    }
    return points;
  }, []);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.2;
      pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      
      // Pulse effect via scale
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.05;
      pointsRef.current.scale.set(pulse, pulse, pulse);
    }
  });

  return (
    <group rotation={[Math.PI / 6, 0, 0]}>
      <Points ref={pointsRef} positions={brainParticles} stride={3} frustumCulled={false}>
        <PointMaterial 
          transparent 
          color="#a855f7" 
          size={0.03} 
          sizeAttenuation={true} 
          depthWrite={false} 
          opacity={0.6}
          blending={THREE.AdditiveBlending}
        />
      </Points>
      {/* Core Glow */}
      <mesh>
        <sphereGeometry args={[1.5, 32, 32]} />
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.1} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}
