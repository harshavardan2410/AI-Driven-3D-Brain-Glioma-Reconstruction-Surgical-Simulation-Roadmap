'use client';

import React, { createContext, useContext, useState, useCallback, useMemo, ReactNode } from 'react';
import { AnimationContextType, AnimationConfig } from '@/types';
import { animationConfigs } from '@/lib/pipelineData';

const AnimationContext = createContext<AnimationContextType | undefined>(undefined);

interface AnimationProviderProps {
  children: ReactNode;
}

export function AnimationProvider({ children }: AnimationProviderProps) {
  const [globalProgress, setGlobalProgress] = useState(0);
  const [isRecording, setIsRecording] = useState(false);

  const handleSetGlobalProgress = useCallback((progress: number) => {
    setGlobalProgress(Math.max(0, Math.min(progress, 1)));
  }, []);

  const handleSetIsRecording = useCallback((recording: boolean) => {
    setIsRecording(recording);
  }, []);

  const value: AnimationContextType = useMemo(() => ({
    globalProgress,
    setGlobalProgress: handleSetGlobalProgress,
    isRecording,
    setIsRecording: handleSetIsRecording,
    animationConfigs
  }), [globalProgress, isRecording, handleSetGlobalProgress, handleSetIsRecording]);

  return (
    <AnimationContext.Provider value={value}>
      {children}
    </AnimationContext.Provider>
  );
}

export function useAnimation(): AnimationContextType {
  const context = useContext(AnimationContext);
  if (context === undefined) {
    throw new Error('useAnimation must be used within an AnimationProvider');
  }
  return context;
}

export default AnimationContext;
