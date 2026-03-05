'use client';

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePipeline } from '@/context/PipelineContext';
import { getAnimationConfig } from '@/lib/pipelineData';
import { SCENE_CONFIG } from '@/lib/constants';

/**
 * BrainModel Component
 * 
 * This is a placeholder brain model using procedural geometry.
 * 
 * TO REPLACE WITH REAL MRI-DERIVED BRAIN MESH:
 * 
 * 1. Export your MRI-derived brain mesh as GLB/GLTF format
 *    - Recommended tool: 3D Slicer, FreeSurfer, or BrainSuite
 *    - Export as binary GLB for smaller file size
 * 
 * 2. Place the GLB file in: public/models/brain.glb
 * 
 * 3. Uncomment and use this code instead:
 * 
 *    import { useGLTF } from '@react-three/drei';
 *    
 *    const { scene } = useGLTF('/models/brain.glb');
 *    
 *    return (
 *      <group ref={brainRef}>
 *        <primitive object={scene} scale={SCENE_CONFIG.brain.scale} />
 *      </group>
 *    );
 * 
 * 4. Add preloader for better UX:
 *    useGLTF.preload('/models/brain.glb');
 * 
 * MESH REQUIREMENTS:
 * - Polygon count: 50k-200k triangles for optimal performance
 * - Format: GLB (binary GLTF)
 * - Origin: Centered at (0, 0, 0)
 * - Scale: Normalized to ~1 unit size
 * - Materials: PBR materials work best with Three.js
 */

export function BrainModel() {
  const brainRef = useRef<THREE.Group>(null);
  const { currentStage, stages } = usePipeline();

  // Get current animation config
  const config = useMemo(() => {
    const stageId = stages[currentStage]?.id || 'hero';
    return getAnimationConfig(stageId);
  }, [currentStage, stages]);

  // Create procedural brain geometry (placeholder)
  const brainGeometry = useMemo(() => {
    // Create an ellipsoid shape resembling a brain
    const geometry = new THREE.SphereGeometry(1, 64, 64);
    
    // Deform vertices to create brain-like shape
    const positions = geometry.attributes.position;
    const vertex = new THREE.Vector3();
    
    for (let i = 0; i < positions.count; i++) {
      vertex.fromBufferAttribute(positions, i);
      
      // Scale to ellipsoid shape
      vertex.x *= 1.0;
      vertex.y *= 0.75;
      vertex.z *= 0.85;
      
      // Add surface detail (gyri/sulci simulation)
      const noise = Math.sin(vertex.x * 8) * Math.cos(vertex.y * 6) * Math.sin(vertex.z * 7) * 0.05;
      const noise2 = Math.sin(vertex.x * 15 + vertex.y * 12) * 0.02;
      
      const length = vertex.length();
      vertex.normalize();
      vertex.multiplyScalar(length + noise + noise2);
      
      positions.setXYZ(i, vertex.x, vertex.y, vertex.z);
    }
    
    geometry.computeVertexNormals();
    return geometry;
  }, []);

  // Update animation state each frame
  useFrame((state, delta) => {
    if (!brainRef.current) return;

    // Smooth rotation interpolation
    brainRef.current.rotation.x = THREE.MathUtils.lerp(
      brainRef.current.rotation.x,
      config.brainRotation.x,
      delta * 2
    );
    brainRef.current.rotation.y = THREE.MathUtils.lerp(
      brainRef.current.rotation.y,
      config.brainRotation.y,
      delta * 2
    );

    // Add subtle continuous rotation
    brainRef.current.rotation.y += delta * 0.1;
  });

  return (
    <group ref={brainRef} scale={SCENE_CONFIG.brain.scale}>
      {/* Brain mesh */}
      <mesh geometry={brainGeometry}>
        <meshStandardMaterial
          color="#e8d5c4"
          roughness={0.7}
          metalness={0.1}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Brain outline for visibility */}
      <mesh geometry={brainGeometry}>
        <meshBasicMaterial
          color="#00d4ff"
          wireframe
          transparent
          opacity={0.1}
        />
      </mesh>

      {/* Subtle glow effect */}
      <mesh scale={1.02}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial
          color="#00d4ff"
          transparent
          opacity={0.05}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  );
}

export default BrainModel;
