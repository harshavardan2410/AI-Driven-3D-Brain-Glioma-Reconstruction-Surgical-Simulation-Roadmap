'use client';

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePipeline } from '@/context/PipelineContext';
import { getAnimationConfig, tumorData } from '@/lib/pipelineData';
import { COLORS } from '@/lib/constants';
import { Text } from '@react-three/drei';

export function TumorMesh() {
  const tumorRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const { currentStage, stages } = usePipeline();
  
  // Get current animation config
  const config = useMemo(() => {
    const stageId = stages[currentStage]?.id || 'hero';
    return getAnimationConfig(stageId);
  }, [currentStage, stages]);

  // Target states
  const targetOpacity = useRef(0);
  const targetGlowIntensity = useRef(0);
  const targetScale = useRef(new THREE.Vector3(0, 0, 0));

  // Create tumor geometry (irregular shape)
  const tumorGeometry = useMemo(() => {
    const geometry = new THREE.IcosahedronGeometry(0.3, 3);
    const positions = geometry.attributes.position;
    const vertex = new THREE.Vector3();
    
    // Add irregularity to tumor shape
    for (let i = 0; i < positions.count; i++) {
      vertex.fromBufferAttribute(positions, i);
      
      // Apply irregular deformation
      const noise = Math.sin(vertex.x * 10) * Math.cos(vertex.y * 8) * Math.sin(vertex.z * 12) * 0.15;
      const noise2 = Math.cos(vertex.x * 5 + vertex.y * 7) * 0.1;
      
      const length = vertex.length();
      vertex.normalize();
      vertex.multiplyScalar(length * (1 + noise + noise2));
      
      positions.setXYZ(i, vertex.x, vertex.y, vertex.z);
    }
    
    geometry.computeVertexNormals();
    return geometry;
  }, []);

  useFrame((state, delta) => {
    if (!tumorRef.current || !meshRef.current || !glowRef.current) return;

    // Update targets based on config
    if (config.tumorVisible) {
      targetOpacity.current = 0.9;
      targetScale.current.set(...tumorData.scale);
    } else {
      targetOpacity.current = 0;
      targetScale.current.set(0, 0, 0);
    }

    if (config.tumorGlowing) {
      targetGlowIntensity.current = 0.8;
    } else {
      targetGlowIntensity.current = 0.2;
    }

    // Smooth scale transition
    tumorRef.current.scale.lerp(targetScale.current, delta * 3);

    // Update tumor material
    const tumorMaterial = meshRef.current.material as THREE.MeshStandardMaterial;
    tumorMaterial.opacity = THREE.MathUtils.lerp(tumorMaterial.opacity, targetOpacity.current, delta * 3);
    tumorMaterial.emissiveIntensity = THREE.MathUtils.lerp(
      tumorMaterial.emissiveIntensity,
      targetGlowIntensity.current,
      delta * 3
    );

    // Update glow
    const glowMaterial = glowRef.current.material as THREE.MeshBasicMaterial;
    glowMaterial.opacity = THREE.MathUtils.lerp(
      glowMaterial.opacity,
      config.tumorGlowing ? 0.3 : 0.1,
      delta * 3
    );

    // Pulsing glow effect when active
    if (config.tumorGlowing) {
      const pulse = Math.sin(state.clock.elapsedTime * 2) * 0.1 + 1;
      glowRef.current.scale.setScalar(1.3 * pulse);
    }
  });

  return (
    <group ref={tumorRef} position={tumorData.position}>
      {/* Main tumor mesh */}
      <mesh ref={meshRef} geometry={tumorGeometry}>
        <meshStandardMaterial
          color={COLORS.tumorCore}
          emissive={COLORS.tumorCore}
          emissiveIntensity={0.2}
          roughness={0.6}
          metalness={0.2}
          transparent
          opacity={0}
        />
      </mesh>

      {/* Inner glow */}
      <mesh ref={glowRef} scale={1.3}>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshBasicMaterial
          color={COLORS.tumorEnhancing}
          transparent
          opacity={0}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Edema region (outer glow) */}
      <mesh scale={1.8}>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshBasicMaterial
          color={COLORS.tumorEdema}
          transparent
          opacity={config.tumorMeshVisible ? 0.1 : 0}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Volume label */}
      {config.volumeDisplayed && (
        <group position={[0.6, 0.4, 0]}>
          <Text
            fontSize={0.08}
            color="#00d4ff"
            anchorX="left"
            anchorY="middle"
          >
            Volume: {tumorData.volume} {tumorData.volumeUnit}
          </Text>
        </group>
      )}

      {/* Wireframe overlay for mesh visualization */}
      {config.tumorMeshVisible && (
        <mesh geometry={tumorGeometry} scale={1.01}>
          <meshBasicMaterial
            color="#ffffff"
            wireframe
            transparent
            opacity={0.3}
          />
        </mesh>
      )}
    </group>
  );
}

export default TumorMesh;
