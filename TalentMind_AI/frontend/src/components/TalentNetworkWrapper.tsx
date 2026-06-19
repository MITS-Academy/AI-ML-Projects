"use client";

import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import TalentNetwork from './TalentNetwork';

export default function TalentNetworkWrapper() {
  return (
    <Canvas camera={{ position: [0, 0, 12] }}>
      <ambientLight intensity={0.5} />
      <Suspense fallback={null}>
        <TalentNetwork />
      </Suspense>
    </Canvas>
  );
}
