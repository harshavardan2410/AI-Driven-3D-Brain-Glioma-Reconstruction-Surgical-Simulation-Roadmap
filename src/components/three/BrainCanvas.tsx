'use client';

import React, { Suspense, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, PerspectiveCamera } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import BrainModel from './BrainModel';
import MRISlices from './MRISlices';
import TumorMesh from './TumorMesh';
import { SCENE_CONFIG } from '@/lib/constants';

interface BrainCanvasProps {
  className?: string;
}

function LoadingFallback() {
  return (
    <mesh>
      <sphereGeometry args={[0.5, 32, 32]} />
      <meshStandardMaterial color="#1a1a2e" wireframe />
    </mesh>
  );
}

function Scene() {
  const groupRef = useRef(null);

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={SCENE_CONFIG.lighting.ambientIntensity} />
      <directionalLight
        position={SCENE_CONFIG.lighting.directionalPosition}
        intensity={SCENE_CONFIG.lighting.directionalIntensity}
        castShadow
      />
      <pointLight position={[-5, 5, -5]} intensity={0.3} color="#00d4ff" />
      <pointLight position={[5, -5, 5]} intensity={0.3} color="#a855f7" />

      {/* Environment */}
      <Environment preset="night" />

      {/* Main group */}
      <group ref={groupRef}>
        <Suspense fallback={<LoadingFallback />}>
          <BrainModel />
          <MRISlices />
          <TumorMesh />
        </Suspense>
      </group>

      {/* Controls - disabled rotation during scroll */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableRotate={false}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 4}
      />

      {/* Post-processing */}
      <EffectComposer>
        <Bloom
          intensity={SCENE_CONFIG.postProcessing.bloomIntensity}
          luminanceThreshold={SCENE_CONFIG.postProcessing.bloomThreshold}
          luminanceSmoothing={SCENE_CONFIG.postProcessing.bloomSmoothing}
        />
      </EffectComposer>
    </>
  );
}

export function BrainCanvas({ className = '' }: BrainCanvasProps) {
  return (
    <div className={`fixed inset-0 z-0 pointer-events-none ${className}`}>
      <Canvas
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: 'high-performance'
        }}
        dpr={[1, 2]}
        style={{ background: 'transparent' }}
      >
        <PerspectiveCamera
          makeDefault
          position={SCENE_CONFIG.camera.position}
          fov={SCENE_CONFIG.camera.fov}
          near={SCENE_CONFIG.camera.near}
          far={SCENE_CONFIG.camera.far}
        />
        <Scene />
      </Canvas>
    </div>
  );
}

export default BrainCanvas;
