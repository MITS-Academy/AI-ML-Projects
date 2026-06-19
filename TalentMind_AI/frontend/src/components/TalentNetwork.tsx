"use client";

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

export default function TalentNetwork() {
  const ref = useRef<THREE.Points>(null);

  const particles = useMemo(() => {
    const pts = new Float32Array(4000 * 3);
    for (let i = 0; i < 4000; i++) {
      const u = Math.random(), v = Math.random();
      const theta = u * 2 * Math.PI;
      const phi = Math.acos(2 * v - 1);
      const r = Math.cbrt(Math.random()) * 4;
      pts[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pts[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      pts[i * 3 + 2] = r * Math.cos(phi) * 1.2;
    }
    return pts;
  }, []);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.15;
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.08;
      const p = 1 + Math.sin(state.clock.elapsedTime * 1.5) * 0.03;
      ref.current.scale.set(p, p, p);
    }
  });

  return (
    <group rotation={[0.3, 0, 0]}>
      <Points ref={ref} positions={particles} stride={3} frustumCulled={false}>
        <PointMaterial transparent color="#6366f1" size={0.025} sizeAttenuation depthWrite={false} opacity={0.7} blending={THREE.AdditiveBlending} />
      </Points>
      <mesh>
        <sphereGeometry args={[1.8, 32, 32]} />
        <meshBasicMaterial color="#14b8a6" transparent opacity={0.06} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}
