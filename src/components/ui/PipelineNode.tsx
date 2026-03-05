'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface PipelineNodeProps {
  icon: string;
  label: string;
  isActive?: boolean;
  isCompleted?: boolean;
  onClick?: () => void;
  size?: 'sm' | 'md' | 'lg';
}

export function PipelineNode({
  icon,
  label,
  isActive = false,
  isCompleted = false,
  onClick,
  size = 'md'
}: PipelineNodeProps) {
  const sizeClasses = {
    sm: 'w-10 h-10 text-sm',
    md: 'w-14 h-14 text-base',
    lg: 'w-20 h-20 text-xl'
  };

  return (
    <motion.div
      className="flex flex-col items-center gap-2 cursor-pointer"
      onClick={onClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        className={`
          pipeline-node ${sizeClasses[size]}
          ${isActive ? 'active' : ''}
          ${isCompleted ? 'opacity-70' : ''}
        `}
        animate={isActive ? {
          boxShadow: [
            '0 0 20px rgba(0, 212, 255, 0.5)',
            '0 0 40px rgba(0, 212, 255, 0.8)',
            '0 0 20px rgba(0, 212, 255, 0.5)'
          ]
        } : {}}
        transition={isActive ? {
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut'
        } : {}}
      >
        <span className="text-lg">{icon}</span>
      </motion.div>
      <span className={`
        text-xs font-medium text-center max-w-[80px]
        ${isActive ? 'text-cyan-400' : 'text-gray-400'}
      `}>
        {label}
      </span>
    </motion.div>
  );
}

export default PipelineNode;
