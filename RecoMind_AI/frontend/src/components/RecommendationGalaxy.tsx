"use client";

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function RecommendationGalaxy() {
  const groupRef = useRef<THREE.Group>(null);
  const nodesCount = 300;

  // Generate node positions and colors
  const { positions, colors, sizes } = useMemo(() => {
    const pos = new Float32Array(nodesCount * 3);
    const col = new Float32Array(nodesCount * 3);
    const sz = new Float32Array(nodesCount);

    const colorPalette = [
      new THREE.Color('#8b5cf6'), // Purple
      new THREE.Color('#d946ef'), // Fuchsia
      new THREE.Color('#ec4899'), // Pink
      new THREE.Color('#3b82f6'), // Blue
      new THREE.Color('#14b8a6'), // Teal
    ];

    for (let i = 0; i < nodesCount; i++) {
      const radius = 10 + Math.random() * 15;
      const theta = 2 * Math.PI * Math.random();
      const phi = Math.acos(2 * Math.random() - 1);
      
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      const mixedColor = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      col[i * 3] = mixedColor.r;
      col[i * 3 + 1] = mixedColor.g;
      col[i * 3 + 2] = mixedColor.b;

      sz[i] = Math.random() * 1.5 + 0.5;
    }

    return { positions: pos, colors: col, sizes: sz };
  }, [nodesCount]);

  // Generate connection lines (edges)
  const { linePositions, lineColors } = useMemo(() => {
    const linesPos = [];
    const linesCol = [];
    
    // Connect nodes that are close to each other
    for (let i = 0; i < nodesCount; i++) {
      for (let j = i + 1; j < nodesCount; j++) {
        const dx = positions[i * 3] - positions[j * 3];
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
        const distSq = dx * dx + dy * dy + dz * dz;

        if (distSq < 25 && Math.random() > 0.8) {
          linesPos.push(
            positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2],
            positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]
          );
          
          // Gradient line color
          linesCol.push(
            colors[i * 3], colors[i * 3 + 1], colors[i * 3 + 2],
            colors[j * 3], colors[j * 3 + 1], colors[j * 3 + 2]
          );
        }
      }
    }
    return { 
      linePositions: new Float32Array(linesPos),
      lineColors: new Float32Array(linesCol)
    };
  }, [positions, colors]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Nodes */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={nodesCount} array={positions} itemSize={3} />
          <bufferAttribute attach="attributes-color" count={nodesCount} array={colors} itemSize={3} />
          <bufferAttribute attach="attributes-size" count={nodesCount} array={sizes} itemSize={1} />
        </bufferGeometry>
        <pointsMaterial size={0.3} vertexColors transparent opacity={0.8} sizeAttenuation={true} blending={THREE.AdditiveBlending} />
      </points>

      {/* Edges */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={linePositions.length / 3} array={linePositions} itemSize={3} />
          <bufferAttribute attach="attributes-color" count={lineColors.length / 3} array={lineColors} itemSize={3} />
        </bufferGeometry>
        <lineBasicMaterial vertexColors transparent opacity={0.15} blending={THREE.AdditiveBlending} />
      </lineSegments>
    </group>
  );
}
