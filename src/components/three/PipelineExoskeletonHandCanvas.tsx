'use client';

import React, { Suspense, memo } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import { InteractiveExoskeletonHand } from './InteractiveExoskeletonHand';

interface PipelineExoskeletonHandCanvasProps {
  activeStep: number;
  totalSteps: number;
}

function LoadingFallback() {
  return (
    <mesh>
      <torusGeometry args={[0.4, 0.05, 14, 48]} />
      <meshBasicMaterial color="#a855f7" wireframe transparent opacity={0.14} />
    </mesh>
  );
}

const ExoskeletonHandScene = memo(function ExoskeletonHandScene({
  activeStep,
  totalSteps,
}: PipelineExoskeletonHandCanvasProps) {
  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 6, 4]} intensity={0.72} />
      <pointLight position={[-3, 2, 3]} intensity={0.2} color="#dbeafe" />
      <pointLight position={[2, -2, 2]} intensity={0.16} color="#ffe4d6" />

      <Suspense fallback={<LoadingFallback />}>
        <InteractiveExoskeletonHand activeStep={activeStep} totalSteps={totalSteps} />
      </Suspense>
    </>
  );
});

export function PipelineExoskeletonHandCanvas({
  activeStep,
  totalSteps,
}: PipelineExoskeletonHandCanvasProps) {
  return (
    <Canvas
      gl={{
        antialias: false,
        alpha: true,
        powerPreference: 'high-performance',
        stencil: false,
        depth: true,
      }}
      dpr={[1, 1.5]}
      style={{ background: 'transparent' }}
      flat
    >
      <PerspectiveCamera makeDefault position={[0.28, 0.42, 5.1]} fov={46} near={0.1} far={100} />
      <ExoskeletonHandScene activeStep={activeStep} totalSteps={totalSteps} />
    </Canvas>
  );
}

export default PipelineExoskeletonHandCanvas;
