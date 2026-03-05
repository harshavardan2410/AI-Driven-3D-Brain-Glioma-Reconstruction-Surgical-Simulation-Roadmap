'use client';

import { useRef, useCallback, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePipeline } from '@/context/PipelineContext';
import { getAnimationConfig } from '@/lib/pipelineData';

interface BrainAnimationState {
  targetRotation: THREE.Euler;
  targetPosition: THREE.Vector3;
  mriSlicesVisible: boolean;
  mriSlicesInBrain: boolean;
  tumorVisible: boolean;
  tumorGlowing: boolean;
  tumorMeshVisible: boolean;
  volumeDisplayed: boolean;
}

export function useBrainAnimation(brainRef: React.RefObject<THREE.Group>) {
  const { currentStage, stages, scrollProgress } = usePipeline();
  const stateRef = useRef<BrainAnimationState>({
    targetRotation: new THREE.Euler(0, 0, 0),
    targetPosition: new THREE.Vector3(0, 0, 0),
    mriSlicesVisible: false,
    mriSlicesInBrain: false,
    tumorVisible: false,
    tumorGlowing: false,
    tumorMeshVisible: false,
    volumeDisplayed: false
  });

  // Get current animation config based on stage
  const currentConfig = useMemo(() => {
    const stageId = stages[currentStage]?.id || 'hero';
    return getAnimationConfig(stageId);
  }, [currentStage, stages]);

  // Update animation state
  const updateAnimationState = useCallback(() => {
    const state = stateRef.current;
    state.targetRotation.set(
      currentConfig.brainRotation.x,
      currentConfig.brainRotation.y,
      currentConfig.brainRotation.z
    );
    state.mriSlicesVisible = currentConfig.mriSlicesVisible;
    state.mriSlicesInBrain = currentConfig.mriSlicesInBrain;
    state.tumorVisible = currentConfig.tumorVisible;
    state.tumorGlowing = currentConfig.tumorGlowing;
    state.tumorMeshVisible = currentConfig.tumorMeshVisible;
    state.volumeDisplayed = currentConfig.volumeDisplayed;
  }, [currentConfig]);

  // Animation frame update
  useFrame((state, delta) => {
    if (!brainRef.current) return;

    updateAnimationState();
    const brain = brainRef.current;
    const animState = stateRef.current;

    // Smooth rotation interpolation
    brain.rotation.x = THREE.MathUtils.lerp(
      brain.rotation.x,
      animState.targetRotation.x,
      delta * 2
    );
    brain.rotation.y = THREE.MathUtils.lerp(
      brain.rotation.y,
      animState.targetRotation.y,
      delta * 2
    );
    brain.rotation.z = THREE.MathUtils.lerp(
      brain.rotation.z,
      animState.targetRotation.z,
      delta * 2
    );

    // Add subtle continuous rotation
    brain.rotation.y += delta * 0.1;
  });

  return {
    state: stateRef.current,
    config: currentConfig,
    currentStage,
    scrollProgress
  };
}

export function useMRISliceAnimation() {
  const { currentStage, stages } = usePipeline();
  
  const config = useMemo(() => {
    const stageId = stages[currentStage]?.id || 'hero';
    return getAnimationConfig(stageId);
  }, [currentStage, stages]);

  return {
    isVisible: config.mriSlicesVisible,
    isInBrain: config.mriSlicesInBrain
  };
}

export function useTumorAnimation() {
  const { currentStage, stages } = usePipeline();
  
  const config = useMemo(() => {
    const stageId = stages[currentStage]?.id || 'hero';
    return getAnimationConfig(stageId);
  }, [currentStage, stages]);

  return {
    isVisible: config.tumorVisible,
    isGlowing: config.tumorGlowing,
    showMesh: config.tumorMeshVisible,
    showVolume: config.volumeDisplayed
  };
}

export default useBrainAnimation;
