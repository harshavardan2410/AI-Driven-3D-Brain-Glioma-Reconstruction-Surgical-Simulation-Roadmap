'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface ScrollDownArrowProps {
  targetId: string;
  className?: string;
  label?: string;
}

export function ScrollDownArrow({
  targetId,
  className = '',
  label = 'Scroll Down'
}: ScrollDownArrowProps) {
  const handleClick = () => {
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.div
      className={`scroll-down-arrow flex flex-col items-center gap-2 ${className}`}
      onClick={handleClick}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1, duration: 0.5 }}
    >
      <span className="text-xs text-gray-400 uppercase tracking-wider">{label}</span>
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          className="text-cyan-400"
        >
          <path
            d="M12 5v14M5 12l7 7 7-7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>
    </motion.div>
  );
}

export default ScrollDownArrow;
