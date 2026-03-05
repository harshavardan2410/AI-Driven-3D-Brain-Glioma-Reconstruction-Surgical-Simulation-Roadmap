'use client';

import React, { Suspense, memo } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { InteractiveManipulator } from './InteractiveManipulator';

function LoadingFallback() {
  return (
    <mesh>
      <boxGeometry args={[0.3, 1.2, 0.3]} />
      <meshBasicMaterial color="#a855f7" wireframe transparent opacity={0.08} />
    </mesh>
  );
}

interface PipelineManipulatorCanvasProps {
  activeStep: number;
}

// Memoize scene — only re-render when activeStep changes
const ManipulatorScene = memo(function ManipulatorScene({ activeStep }: { activeStep: number }) {
  return (
    <>
      <ambientLight intensity={0.15} />
      <directionalLight position={[5, 5, 5]} intensity={0.35} />
      <pointLight position={[-4, 3, -4]} intensity={0.25} color="#a855f7" />
      <pointLight position={[4, -3, 4]} intensity={0.15} color="#00d4ff" />
      <pointLight position={[0, -4, 2]} intensity={0.1} color="#ec4899" />

      <Suspense fallback={<LoadingFallback />}>
        <InteractiveManipulator activeStep={activeStep} />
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

export function PipelineManipulatorCanvas({ activeStep }: PipelineManipulatorCanvasProps) {
  return (
    <Canvas
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance', stencil: false, depth: true }}
      dpr={[1, 1.5]}
      style={{ background: 'transparent' }}
      flat
    >
      <PerspectiveCamera
        makeDefault
        position={[0, 0.5, 5.5]}
        fov={45}
        near={0.1}
        far={100}
      />
      <ManipulatorScene activeStep={activeStep} />
    </Canvas>
  );
}

export default PipelineManipulatorCanvas;
