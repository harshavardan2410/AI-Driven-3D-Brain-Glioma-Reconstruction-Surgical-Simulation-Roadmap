'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard, ScrollDownArrow } from '@/components/ui';
import { pipelineStages } from '@/lib/pipelineData';

export function HeroSection() {
  const stage = pipelineStages[0];

  return (
    <section
      id="hero"
      className="section-container min-h-screen flex flex-col items-center justify-center relative"
    >
      <div className="max-w-4xl mx-auto text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
            <span className="text-sm text-gray-300">AI Medical Imaging Pipeline</span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <span className="heading-gradient">3D Brain Glioma</span>
            <br />
            <span className="heading-gradient">Segmentation </span>
            <span className="text-white">using </span>
            <span className="heading-gradient">nnU-Net v2</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-xl md:text-2xl mb-8 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <span className="text-white font-bold">&</span>{' '}
            <span className="heading-gradient font-semibold">3-DOF Manipulator</span>{' '}
            <span className="heading-gradient font-semibold">Surgical Simulation</span>
          </motion.p>

          {/* Description */}
          <motion.p
            className="text-gray-300 max-w-2xl mx-auto mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            {stage.description}
          </motion.p>

          {/* Features Grid */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            {stage.bulletPoints.map((point, index) => (
              <GlassCard key={index} className="p-4">
                <span className="text-sm text-gray-300">{point}</span>
              </GlassCard>
            ))}
          </motion.div>

          {/* Phase indicator */}
          <motion.div
            className="flex justify-center gap-6 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-cyan-400"></div>
              <span className="text-sm text-gray-400">Phase 1: Analysis & Reconstruction</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-purple-400 opacity-50"></div>
              <span className="text-sm text-gray-500">Phase 2: 3-DOF Manipulator Simulation (Coming Soon)</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <ScrollDownArrow targetId="clinical-problem" label="Begin Journey" />
    </section>
  );
}

export default HeroSection;
