"use client";

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';

const ParticleCluster = ({ position, color, count, speed }: { position: [number, number, number], color: string, count: number, speed: number }) => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  
  const dummy = useMemo(() => new THREE.Object3D(), []);
  
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const t = Math.random() * 100;
      const factor = 0.5 + Math.random() * 2;
      const xFactor = -1 + Math.random() * 2;
      const yFactor = -1 + Math.random() * 2;
      const zFactor = -1 + Math.random() * 2;
      temp.push({ t, factor, speed, xFactor, yFactor, zFactor, mx: 0, my: 0 });
    }
    return temp;
  }, [count, speed]);

  useFrame((state) => {
    particles.forEach((particle, i) => {
      let { t, factor, speed, xFactor, yFactor, zFactor } = particle;
      t = particle.t += speed / 2;
      const a = Math.cos(t) + Math.sin(t * 1) / 10;
      const b = Math.sin(t) + Math.cos(t * 2) / 10;
      const s = Math.cos(t);
      
      dummy.position.set(
        position[0] + (xFactor * 3) + Math.cos((t / 10) * factor) + (Math.sin(t * 1) * factor) / 2,
        position[1] + (yFactor * 3) + Math.sin((t / 10) * factor) + (Math.cos(t * 2) * factor) / 2,
        position[2] + (zFactor * 3) + Math.cos((t / 10) * factor) + (Math.sin(t * 3) * factor) / 2
      );
      dummy.scale.set(s * 0.1, s * 0.1, s * 0.1);
      dummy.rotation.set(s * 5, s * 5, s * 5);
      dummy.updateMatrix();
      if(meshRef.current) {
         meshRef.current.setMatrixAt(i, dummy.matrix);
      }
    });
    if(meshRef.current) {
        meshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[0.08, 16, 16]} />
      <meshPhysicalMaterial 
        color={color} 
        emissive={color}
        emissiveIntensity={2}
        roughness={0.2}
        metalness={0.8}
        transmission={0.5}
      />
    </instancedMesh>
  );
};

export default function EmotionGalaxy3D() {
  return (
    <div className="w-full h-[600px] rounded-xl overflow-hidden glass-panel relative">
      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark to-transparent z-10 pointer-events-none" />
      <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
        <color attach="background" args={['#050508']} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#40c4ff" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#c240ff" />
        
        {/* Happy / Positive Cluster */}
        <ParticleCluster position={[-4, 2, 0]} color="#10b981" count={150} speed={0.015} />
        
        {/* Neutral Cluster */}
        <ParticleCluster position={[0, -2, -2]} color="#40c4ff" count={100} speed={0.01} />
        
        {/* Negative / Angry Cluster */}
        <ParticleCluster position={[4, 1, 2]} color="#ef4444" count={80} speed={0.02} />

        <Stars radius={50} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
}
