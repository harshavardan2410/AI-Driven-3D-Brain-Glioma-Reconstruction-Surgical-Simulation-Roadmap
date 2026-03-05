'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard, ScrollDownArrow } from '@/components/ui';
import { pipelineStages } from '@/lib/pipelineData';

export function ClinicalProblemSection() {
  const stage = pipelineStages[1];

  const problems = [
    { icon: '📊', text: 'Many MRI slices (150+)', detail: 'Each scan produces numerous 2D slices' },
    { icon: '✏️', text: 'Manual tumor outlining', detail: 'Time-consuming and subjective' },
    { icon: '👁️', text: 'Difficult 3D visualization', detail: 'Hard to mentally reconstruct 3D from 2D' },
    { icon: '📈', text: 'Hard to track tumor growth', detail: 'Comparing scans over time is challenging' }
  ];

  return (
    <section
      id="clinical-problem"
      className="section-container min-h-screen flex items-center justify-center"
    >
      <div className="max-w-6xl mx-auto px-4 z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="text-4xl">{stage.icon}</span>
              <span className="text-cyan-400 text-sm font-medium">Stage {stage.number}</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              <span className="heading-gradient">{stage.title}</span>
            </h2>
            
            <p className="text-gray-300 text-lg mb-8">
              {stage.description}
            </p>

            {/* Problem Cards */}
            <div className="grid grid-cols-2 gap-4">
              {problems.map((problem, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <GlassCard className="p-4 h-full">
                    <div className="text-2xl mb-2">{problem.icon}</div>
                    <h3 className="text-white font-medium mb-1">{problem.text}</h3>
                    <p className="text-gray-400 text-sm">{problem.detail}</p>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Visual (placeholder for 3D brain) */}
          <motion.div
            className="flex items-center justify-center"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <GlassCard className="p-8 w-full max-w-md aspect-square flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🩻</div>
                <p className="text-gray-400">MRI Analysis Challenge</p>
                <p className="text-cyan-400 mt-2 text-sm">150+ slices per patient</p>
              </div>
            </GlassCard>
          </motion.div>
        </div>

        {/* Need Statement */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <GlassCard className="p-6 inline-block border-l-4 border-cyan-400">
            <p className="text-xl text-cyan-400 font-medium">
              → Need for automated tumor analysis
            </p>
          </GlassCard>
        </motion.div>
      </div>

      <ScrollDownArrow targetId="mri-acquisition" />
    </section>
  );
}

export default ClinicalProblemSection;
