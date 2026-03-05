'use client';

import React, { Suspense, memo } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { InteractiveBrain } from './InteractiveBrain';

function LoadingFallback() {
  return (
    <mesh>
      <icosahedronGeometry args={[1, 1]} />
      <meshBasicMaterial color="#00d4ff" wireframe transparent opacity={0.08} />
    </mesh>
  );
}

interface PipelineBrainCanvasProps {
  activeStep: number;
}

// Memoize scene — only re-render when activeStep changes
const PipelineScene = memo(function PipelineScene({ activeStep }: { activeStep: number }) {
  return (
    <>
      <ambientLight intensity={0.15} />
      <directionalLight position={[5, 5, 5]} intensity={0.35} />
      <pointLight position={[-4, 3, -4]} intensity={0.25} color="#00d4ff" />
      <pointLight position={[4, -3, 4]} intensity={0.15} color="#a855f7" />
      <pointLight position={[0, -4, 2]} intensity={0.1} color="#ec4899" />

      <Suspense fallback={<LoadingFallback />}>
        <InteractiveBrain activeStep={activeStep} />
      </Suspense>

      <EffectComposer multisampling={0}>
        <Bloom
          intensity={0.7}
          luminanceThreshold={0.5}
          luminanceSmoothing={0.4}
          mipmapBlur
        />
      </EffectComposer>
    </>
  );
});

export function PipelineBrainCanvas({ activeStep }: PipelineBrainCanvasProps) {
  return (
    <Canvas
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance', stencil: false, depth: true }}
      dpr={[1, 1.5]}
      style={{ background: 'transparent' }}
      flat
    >
      <PerspectiveCamera
        makeDefault
        position={[0, 0, 4.8]}
        fov={50}
        near={0.1}
        far={100}
      />
      <PipelineScene activeStep={activeStep} />
    </Canvas>
  );
}

export default PipelineBrainCanvas;
