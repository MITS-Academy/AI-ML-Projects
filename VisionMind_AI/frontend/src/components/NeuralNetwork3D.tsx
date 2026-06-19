"use client";

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function NeuralNetwork3D() {
  const groupRef = useRef<THREE.Group>(null);
  const layers = [12, 16, 20, 16, 8]; // Example NN architecture

  const { nodes, edges } = useMemo(() => {
    const nds: { pos: THREE.Vector3, color: THREE.Color }[] = [];
    const egs: { start: THREE.Vector3, end: THREE.Vector3 }[] = [];
    const layerNodes: THREE.Vector3[][] = [];

    // Colors: Cyan to Teal to Emerald (NVIDIA/Tesla vibe)
    const colorStart = new THREE.Color('#2dd4bf'); // Teal
    const colorEnd = new THREE.Color('#34d399');   // Emerald

    const xSpacing = 6;
    const ySpacing = 1.5;

    // Generate Nodes
    layers.forEach((nodeCount, layerIdx) => {
      const currentLayerNodes: THREE.Vector3[] = [];
      const x = (layerIdx - (layers.length - 1) / 2) * xSpacing;
      
      for (let i = 0; i < nodeCount; i++) {
        const y = (i - (nodeCount - 1) / 2) * ySpacing;
        
        // Add some random z depth for 3D effect
        const z = (Math.random() - 0.5) * 3;
        
        const pos = new THREE.Vector3(x, y, z);
        currentLayerNodes.push(pos);
        
        // Interpolate color based on layer depth
        const lerpFactor = layerIdx / (layers.length - 1);
        const color = colorStart.clone().lerp(colorEnd, lerpFactor);
        
        nds.push({ pos, color });
      }
      layerNodes.push(currentLayerNodes);
    });

    // Generate Edges
    for (let l = 0; l < layerNodes.length - 1; l++) {
      const currentLayer = layerNodes[l];
      const nextLayer = layerNodes[l + 1];
      
      currentLayer.forEach(startNode => {
        nextLayer.forEach(endNode => {
          // Connect probabilistically to reduce clutter
          if (Math.random() > 0.6) {
            egs.push({ start: startNode, end: endNode });
          }
        });
      });
    }

    return { nodes: nds, edges: egs };
  }, []);

  const edgePositions = useMemo(() => {
    const arr = new Float32Array(edges.length * 6);
    edges.forEach((edge, i) => {
      arr[i * 6] = edge.start.x;
      arr[i * 6 + 1] = edge.start.y;
      arr[i * 6 + 2] = edge.start.z;
      arr[i * 6 + 3] = edge.end.x;
      arr[i * 6 + 4] = edge.end.y;
      arr[i * 6 + 5] = edge.end.z;
    });
    return arr;
  }, [edges]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.3;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, -5]}>
      {/* Edges */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={edgePositions.length / 3} array={edgePositions} itemSize={3} />
        </bufferGeometry>
        <lineBasicMaterial color="#14b8a6" transparent opacity={0.15} blending={THREE.AdditiveBlending} />
      </lineSegments>

      {/* Nodes */}
      {nodes.map((node, i) => (
        <mesh key={i} position={node.pos}>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshBasicMaterial color={node.color} transparent opacity={0.8} />
          <pointLight color={node.color} intensity={0.5} distance={2} />
        </mesh>
      ))}
    </group>
  );
}
