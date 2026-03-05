'use client';

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePipeline } from '@/context/PipelineContext';
import { getAnimationConfig, mriSlices } from '@/lib/pipelineData';
import { COLORS } from '@/lib/constants';

interface MRISliceProps {
  modality: 'T1' | 'T1CE' | 'T2' | 'FLAIR';
  position: [number, number, number];
  rotation: [number, number, number];
  color: string;
  visible: boolean;
  inBrain: boolean;
}

function MRISlice({ modality, position, rotation, color, visible, inBrain }: MRISliceProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const targetPosition = useRef(new THREE.Vector3(...position));
  const targetOpacity = useRef(visible ? 1 : 0);

  // Create procedural MRI-like texture
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    
    if (ctx) {
      // Dark background
      ctx.fillStyle = '#0a0a0f';
      ctx.fillRect(0, 0, 256, 256);
      
      // Create brain cross-section pattern
      const gradient = ctx.createRadialGradient(128, 128, 20, 128, 128, 100);
      gradient.addColorStop(0, color);
      gradient.addColorStop(0.5, `${color}88`);
      gradient.addColorStop(1, 'transparent');
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.ellipse(128, 128, 80, 60, 0, 0, Math.PI * 2);
      ctx.fill();
      
      // Add some detail/noise
      for (let i = 0; i < 50; i++) {
        const x = 40 + Math.random() * 176;
        const y = 40 + Math.random() * 176;
        const r = Math.random() * 5 + 2;
        ctx.fillStyle = `${color}${Math.floor(Math.random() * 50 + 20).toString(16)}`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      
      // Add modality label
      ctx.fillStyle = color;
      ctx.font = 'bold 16px Arial';
      ctx.fillText(modality, 10, 25);
    }
    
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [modality, color]);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // Calculate target position based on state
    if (inBrain) {
      targetPosition.current.set(0, 0, 0);
      targetOpacity.current = 0;
    } else if (visible) {
      targetPosition.current.set(...position);
      targetOpacity.current = 1;
    } else {
      targetPosition.current.set(position[0] * 2, position[1], position[2] * 2);
      targetOpacity.current = 0;
    }

    // Smooth position interpolation
    meshRef.current.position.lerp(targetPosition.current, delta * 3);
    
    // Smooth opacity transition
    const material = meshRef.current.material as THREE.MeshBasicMaterial;
    material.opacity = THREE.MathUtils.lerp(material.opacity, targetOpacity.current, delta * 3);

    // Slight floating animation
    meshRef.current.position.y += Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.001;
  });

  return (
    <mesh
      ref={meshRef}
      position={position}
      rotation={rotation}
    >
      <planeGeometry args={[1.2, 1.2]} />
      <meshBasicMaterial
        map={texture}
        transparent
        opacity={0}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

export function MRISlices() {
  const { currentStage, stages } = usePipeline();

  // Get current animation config
  const config = useMemo(() => {
    const stageId = stages[currentStage]?.id || 'hero';
    return getAnimationConfig(stageId);
  }, [currentStage, stages]);

  return (
    <group>
      {mriSlices.map((slice) => (
        <MRISlice
          key={slice.id}
          modality={slice.modality}
          position={slice.position}
          rotation={slice.rotation}
          color={slice.color}
          visible={config.mriSlicesVisible}
          inBrain={config.mriSlicesInBrain}
        />
      ))}
    </group>
  );
}

export default MRISlices;
