'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GlassCardProps } from '@/types';

export function GlassCard({ 
  children, 
  className = '', 
  glowOnHover = true 
}: GlassCardProps) {
  return (
    <motion.div
      className={`
        glass-card p-6 
        ${glowOnHover ? 'glass-card-hover' : ''} 
        ${className}
      `}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      whileHover={glowOnHover ? { scale: 1.02 } : undefined}
    >
      {children}
    </motion.div>
  );
}

export default GlassCard;
