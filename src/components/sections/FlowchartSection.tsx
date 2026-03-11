'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Flowchart, ExportButtons, GlassCard } from '@/components/ui';

export function FlowchartSection() {
  return (
    <section
      id="flowchart"
      className="section-container min-h-screen flex flex-col items-center justify-center py-20"
    >
      <div className="w-full max-w-4xl mx-auto px-4 z-10">
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="heading-gradient">Complete Pipeline Overview</span>
          </h2>
          <p className="text-gray-400">
            A summary of the entire AI-driven brain tumor analysis pipeline
          </p>
        </motion.div>

        {/* Flowchart */}
        <motion.div
          id="export-container"
          className="relative"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <GlassCard className="p-4">
            <Flowchart compact />
          </GlassCard>
        </motion.div>

        {/* Export Buttons */}
        <motion.div
          className="mt-8 flex justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <ExportButtons targetElementId="export-container" />
        </motion.div>

        {/* Footer info */}
        <motion.div
          className="mt-12 text-center text-gray-500 text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
        >
          <p>3D Brain Glioma Segmentation using nnU-Net v2 & 3-DOF Manipulator Surgical Simulation</p>
          <p className="mt-1">Phase 1 Complete • Phase 2 Coming Soon</p>
        </motion.div>
      </div>
    </section>
  );
}

export default FlowchartSection;
