'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface AnimatedArrowProps {
  direction?: 'down' | 'right' | 'up' | 'left';
  length?: number;
  color?: string;
  animated?: boolean;
  delay?: number;
}

export function AnimatedArrow({
  direction = 'down',
  length = 50,
  color = 'url(#gradient)',
  animated = true,
  delay = 0
}: AnimatedArrowProps) {
  const getPath = () => {
    switch (direction) {
      case 'down':
        return `M 15 0 L 15 ${length - 10} M 8 ${length - 18} L 15 ${length - 8} L 22 ${length - 18}`;
      case 'right':
        return `M 0 15 L ${length - 10} 15 M ${length - 18} 8 L ${length - 8} 15 L ${length - 18} 22`;
      case 'up':
        return `M 15 ${length} L 15 10 M 8 18 L 15 8 L 22 18`;
      case 'left':
        return `M ${length} 15 L 10 15 M 18 8 L 8 15 L 18 22`;
      default:
        return '';
    }
  };

  const getViewBox = () => {
    if (direction === 'down' || direction === 'up') {
      return `0 0 30 ${length}`;
    }
    return `0 0 ${length} 30`;
  };

  return (
    <svg
      width={direction === 'down' || direction === 'up' ? 30 : length}
      height={direction === 'down' || direction === 'up' ? length : 30}
      viewBox={getViewBox()}
      className="overflow-visible"
    >
      <defs>
        <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#00d4ff" />
          <stop offset="100%" stopColor="#a855f7" />
        </linearGradient>
      </defs>
      <motion.path
        d={getPath()}
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        initial={animated ? { pathLength: 0, opacity: 0 } : {}}
        animate={animated ? { pathLength: 1, opacity: 1 } : {}}
        transition={{
          duration: 0.8,
          delay,
          ease: 'easeInOut'
        }}
      />
    </svg>
  );
}

export default AnimatedArrow;
