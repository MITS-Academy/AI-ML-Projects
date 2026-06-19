"use client";

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, OrbitControls, Points, PointMaterial } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';

function ParticleGlobe() {
  const ref = useRef<any>();
  // Generate random points on a sphere to look like financial data nodes
  const sphereData = random.inSphere(new Float32Array(3000), { radius: 2.0 });

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphereData} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#00BFFF"
          size={0.02}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
      {/* Core Wireframe */}
      <Sphere args={[1.95, 32, 32]}>
        <meshBasicMaterial color="#1E88E5" wireframe transparent opacity={0.15} />
      </Sphere>
    </group>
  );
}

export default function FinancialGlobe() {
  return (
    <div className="w-full h-[600px] relative">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
        <ambientLight intensity={0.5} />
        <ParticleGlobe />
      </Canvas>
    </div>
  );
}
