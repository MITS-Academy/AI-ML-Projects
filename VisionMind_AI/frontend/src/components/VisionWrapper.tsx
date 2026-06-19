"use client";

import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import NeuralNetwork3D from './NeuralNetwork3D';

export default function VisionWrapper() {
  return (
    <div className="w-full h-full absolute inset-0 -z-10 bg-transparent">
      <Canvas camera={{ position: [0, 0, 35], fov: 60 }}>
        <ambientLight intensity={0.2} />
        <Suspense fallback={null}>
          <NeuralNetwork3D />
        </Suspense>
      </Canvas>
    </div>
  );
}
