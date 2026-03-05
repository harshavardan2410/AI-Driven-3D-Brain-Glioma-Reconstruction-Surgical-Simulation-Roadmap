'use client';

import React, { createContext, useContext, useState, useCallback, useMemo, ReactNode } from 'react';
import { PipelineContextType } from '@/types';
import { pipelineStages } from '@/lib/pipelineData';

const PipelineContext = createContext<PipelineContextType | undefined>(undefined);

interface PipelineProviderProps {
  children: ReactNode;
}

export function PipelineProvider({ children }: PipelineProviderProps) {
  const [currentStage, setCurrentStage] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleSetCurrentStage = useCallback((stage: number) => {
    setCurrentStage(Math.max(0, Math.min(stage, pipelineStages.length - 1)));
  }, []);

  const handleSetScrollProgress = useCallback((progress: number) => {
    setScrollProgress(Math.max(0, Math.min(progress, 1)));
  }, []);

  const handleSetIsAnimating = useCallback((animating: boolean) => {
    setIsAnimating(animating);
  }, []);

  const value: PipelineContextType = useMemo(() => ({
    currentStage,
    setCurrentStage: handleSetCurrentStage,
    scrollProgress,
    setScrollProgress: handleSetScrollProgress,
    isAnimating,
    setIsAnimating: handleSetIsAnimating,
    stages: pipelineStages
  }), [currentStage, scrollProgress, isAnimating, handleSetCurrentStage, handleSetScrollProgress, handleSetIsAnimating]);

  return (
    <PipelineContext.Provider value={value}>
      {children}
    </PipelineContext.Provider>
  );
}

export function usePipeline(): PipelineContextType {
  const context = useContext(PipelineContext);
  if (context === undefined) {
    throw new Error('usePipeline must be used within a PipelineProvider');
  }
  return context;
}

export default PipelineContext;
