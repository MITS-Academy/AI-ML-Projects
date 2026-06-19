"use client";

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Float, Box } from '@react-three/drei';
import * as THREE from 'three';

const Building = ({ position, height, value }: { position: [number, number, number], height: number, value: string }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // High value = Emerald, Med = Amber, Low = Red
  const color = value === 'high' ? '#10b981' : value === 'med' ? '#f59e0b' : '#ef4444';
  
  useFrame((state) => {
    if (meshRef.current) {
      // Subtle pulse effect
      meshRef.current.scale.y = 1 + Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.05;
    }
  });

  return (
    <Box ref={meshRef} args={[1, height, 1]} position={[position[0], height / 2, position[2]]}>
      <meshStandardMaterial 
        color={color} 
        emissive={color}
        emissiveIntensity={0.5}
        transparent 
        opacity={0.8}
        roughness={0.2}
        metalness={0.8}
      />
    </Box>
  );
};

const CityGrid = () => {
  const buildings = useMemo(() => {
    const b = [];
    for(let i=0; i<40; i++) {
      const x = (Math.random() - 0.5) * 20;
      const z = (Math.random() - 0.5) * 20;
      const height = Math.random() * 4 + 1;
      
      // Determine value based on random distribution (more high value in center)
      const distFromCenter = Math.sqrt(x*x + z*z);
      let value = 'low';
      if (distFromCenter < 4) value = 'high';
      else if (distFromCenter < 8) value = 'med';
      
      b.push({ id: i, position: [x, 0, z] as [number, number, number], height, value });
    }
    return b;
  }, []);

  return (
    <group>
      {/* Ground Grid */}
      <gridHelper args={[30, 30, '#3b82f6', '#1e1e2d']} position={[0, -0.1, 0]} />
      
      {/* Buildings */}
      {buildings.map((b) => (
        <Building key={b.id} position={b.position} height={b.height} value={b.value} />
      ))}
      
      {/* Ambient particles representing data points */}
      {buildings.map((b, i) => (
        <mesh key={`p-${i}`} position={[b.position[0], b.height + 0.5, b.position[2]]}>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshBasicMaterial color={b.value === 'high' ? '#10b981' : '#ffffff'} />
        </mesh>
      ))}
    </group>
  );
};

const CameraRig = () => {
  useFrame((state) => {
    state.camera.position.x = Math.sin(state.clock.elapsedTime * 0.1) * 15;
    state.camera.position.z = Math.cos(state.clock.elapsedTime * 0.1) * 15;
    state.camera.lookAt(0, 0, 0);
  });
  return null;
};

export default function SmartCity3D() {
  return (
    <div className="w-full h-full relative pointer-events-none">
      <Canvas camera={{ position: [15, 10, 15], fov: 45 }}>
        <color attach="background" args={['#0a0a0f']} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 10]} intensity={1} color="#3b82f6" />
        <directionalLight position={[-10, 10, -10]} intensity={0.5} color="#818cf8" />
        
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
          <CityGrid />
        </Float>
        
        <CameraRig />
        <Environment preset="night" />
        <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 2.5} />
      </Canvas>
      
      {/* Overlay UI elements */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f] via-transparent to-transparent z-10" />
    </div>
  );
}
