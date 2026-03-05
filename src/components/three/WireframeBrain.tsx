'use client';

import React, { useRef, useMemo, memo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * WireframeBrain - A rotating wireframe sphere representing the brain.
 * Clean, modern, AI-company aesthetic.
 */
export const WireframeBrain = memo(function WireframeBrain() {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const outerRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  // Create brain-like deformed sphere
  const brainGeometry = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(1.6, 5);
    const positions = geo.attributes.position;
    const vertex = new THREE.Vector3();

    for (let i = 0; i < positions.count; i++) {
      vertex.fromBufferAttribute(positions, i);
      // Slight brain-like deformation
      vertex.x *= 1.0;
      vertex.y *= 0.82;
      vertex.z *= 0.9;
      // Surface noise
      const noise = Math.sin(vertex.x * 6) * Math.cos(vertex.y * 5) * Math.sin(vertex.z * 5) * 0.04;
      const length = vertex.length();
      vertex.normalize().multiplyScalar(length + noise);
      positions.setXYZ(i, vertex.x, vertex.y, vertex.z);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  // Outer shell
  const outerGeometry = useMemo(() => {
    return new THREE.IcosahedronGeometry(2.0, 2);
  }, []);

  // Neural particle system
  const particleData = useMemo(() => {
    const count = 200;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1.5 + Math.random() * 0.8;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.82;
      positions[i * 3 + 2] = r * Math.cos(phi) * 0.9;
    }
    return positions;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.15;
      groupRef.current.rotation.x = Math.sin(t * 0.08) * 0.1;
    }
    if (outerRef.current) {
      outerRef.current.rotation.y = -t * 0.05;
      outerRef.current.rotation.z = t * 0.03;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.08;
    }
  });

  return (
    <group>
      {/* Main wireframe brain */}
      <group ref={groupRef}>
        <mesh ref={innerRef} geometry={brainGeometry}>
          <meshBasicMaterial
            color="#00d4ff"
            wireframe
            transparent
            opacity={0.25}
          />
        </mesh>
        {/* Solid inner glow */}
        <mesh geometry={brainGeometry}>
          <meshStandardMaterial
            color="#0a1628"
            transparent
            opacity={0.4}
            roughness={1}
            metalness={0}
          />
        </mesh>
      </group>

      {/* Outer rotating cage */}
      <mesh ref={outerRef} geometry={outerGeometry}>
        <meshBasicMaterial
          color="#a855f7"
          wireframe
          transparent
          opacity={0.08}
        />
      </mesh>

      {/* Neural particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particleData, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#00d4ff"
          size={0.02}
          transparent
          opacity={0.6}
          sizeAttenuation
        />
      </points>
    </group>
  );
});

export default WireframeBrain;
