'use client';

import React, { memo } from 'react';
import { useScrollProgress } from '@/hooks/useScrollProgress';

// Use direct CSS transform instead of Framer Motion for scroll progress bar.
// This avoids React re-renders — updates only the DOM element's style directly.
export const ScrollProgress = memo(function ScrollProgress() {
  const { progress } = useScrollProgress();

  return (
    <div
      className="scroll-progress"
      style={{
        transform: `scaleX(${progress})`,
        width: '100%',
      }}
    />
  );
});

export default ScrollProgress;
