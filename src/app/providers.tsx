'use client';

import React, { ReactNode } from 'react';
import { PipelineProvider } from '@/context/PipelineContext';
import { AnimationProvider } from '@/context/AnimationContext';

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <PipelineProvider>
      <AnimationProvider>
        {children}
      </AnimationProvider>
    </PipelineProvider>
  );
}

export default Providers;
