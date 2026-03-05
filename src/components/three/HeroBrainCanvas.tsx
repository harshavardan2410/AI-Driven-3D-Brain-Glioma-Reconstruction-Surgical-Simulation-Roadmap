'use client';

import React, { Suspense, memo } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { WireframeBrain } from './WireframeBrain';

function LoadingFallback() {
  return (
    <mesh>
      <icosahedronGeometry args={[1, 1]} />
      <meshBasicMaterial color="#00d4ff" wireframe transparent opacity={0.1} />
    </mesh>
  );
}

// Memoize scene to prevent re-renders from parent — scene is static
const HeroScene = memo(function HeroScene() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <directionalLight position={[5, 5, 5]} intensity={0.4} />
      <pointLight position={[-4, 3, -4]} intensity={0.3} color="#00d4ff" />
      <pointLight position={[4, -3, 4]} intensity={0.2} color="#a855f7" />

      <Suspense fallback={<LoadingFallback />}>
        <WireframeBrain />
      </Suspense>

      <EffectComposer multisampling={0}>
        <Bloom
          intensity={0.6}
          luminanceThreshold={0.6}
          luminanceSmoothing={0.4}
          mipmapBlur
        />
      </EffectComposer>
    </>
  );
});

export function HeroBrainCanvas() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance', stencil: false, depth: true }}
        dpr={[1, 1.5]}
        style={{ background: 'transparent' }}
        flat
      >
        <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} near={0.1} far={100} />
        <HeroScene />
      </Canvas>
    </div>
  );
}

export default HeroBrainCanvas;
