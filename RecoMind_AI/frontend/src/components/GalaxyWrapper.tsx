"use client";

import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import RecommendationGalaxy from './RecommendationGalaxy';

export default function GalaxyWrapper() {
  return (
    <div className="w-full h-full absolute inset-0 -z-10 bg-transparent">
      <Canvas camera={{ position: [0, 0, 30], fov: 60 }}>
        <ambientLight intensity={0.2} />
        <Suspense fallback={null}>
          <RecommendationGalaxy />
        </Suspense>
      </Canvas>
    </div>
  );
}
