'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard, ScrollDownArrow } from '@/components/ui';
import { pipelineStages } from '@/lib/pipelineData';

export function ClinicalOutputSection() {
  const stage = pipelineStages[9];

  const outputs = [
    {
      icon: '🎯',
      title: 'Automatic Tumor Segmentation',
      description: 'AI-powered precise boundary detection',
      benefit: 'Saves 30+ minutes per case'
    },
    {
      icon: '🧊',
      title: '3D Tumor Visualization',
      description: 'Interactive 3D model for spatial understanding',
      benefit: 'Better surgical planning'
    },
    {
      icon: '📏',
      title: 'Accurate Volume Measurement',
      description: 'Sub-millimeter precision volumetrics',
      benefit: 'Objective quantification'
    },
    {
      icon: '📈',
      title: 'Tumor Progression Monitoring',
      description: 'Longitudinal analysis and trend detection',
      benefit: 'Early intervention alerts'
    }
  ];

  return (
    <section
      id="clinical-output"
      className="section-container min-h-screen flex items-center justify-center"
    >
      <div className="max-w-6xl mx-auto px-4 z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="text-4xl">{stage.icon}</span>
            <span className="text-cyan-400 text-sm font-medium">Stage {stage.number}</span>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            <span className="heading-gradient">{stage.title}</span>
          </h2>
          
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            {stage.description}
          </p>
        </motion.div>

        {/* Output Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {outputs.map((output, index) => (
            <motion.div
              key={output.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <GlassCard className="p-6 h-full">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-cyan-500/20 flex items-center justify-center text-3xl shrink-0">
                    {output.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{output.title}</h3>
                    <p className="text-gray-300 mb-3">{output.description}</p>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                      <span className="text-cyan-400 text-sm">{output.benefit}</span>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Final Outcome Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <GlassCard className="p-8 text-center relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-0 left-0 w-64 h-64 bg-cyan-500 rounded-full filter blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-500 rounded-full filter blur-3xl translate-x-1/2 translate-y-1/2"></div>
            </div>

            <div className="relative z-10">
              <motion.div
                className="text-6xl mb-4"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🎉
              </motion.div>
              
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                <span className="heading-gradient">Final Outcome</span>
              </h3>
              
              <p className="text-xl text-gray-200 max-w-2xl mx-auto mb-6">
                Doctors are facilitated with{' '}
                <span className="text-cyan-400 font-semibold">faster</span>,{' '}
                <span className="text-purple-400 font-semibold">more accurate</span>, and{' '}
                <span className="text-pink-400 font-semibold">consistent</span> diagnosis.
              </p>

              {/* Stats */}
              <div className="flex flex-wrap justify-center gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-400">90%</div>
                  <div className="text-sm text-gray-400">Time Saved</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-400">95%</div>
                  <div className="text-sm text-gray-400">Accuracy</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-pink-400">100%</div>
                  <div className="text-sm text-gray-400">Reproducible</div>
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Phase 2 Teaser */}
        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          <GlassCard className="p-4 inline-flex items-center gap-4 opacity-60 hover:opacity-100 transition-opacity">
            <span className="text-2xl">🔮</span>
            <div className="text-left">
              <p className="text-white font-medium">Phase 2: Exoskeleton Hand Surgical Simulation</p>
              <p className="text-gray-400 text-sm">Coming soon — Simulate surgical approaches with a 5-finger exoskeleton hand</p>
            </div>
            <div className="px-2 py-1 rounded bg-purple-500/20 text-purple-400 text-xs">
              Coming Soon
            </div>
          </GlassCard>
        </motion.div>
      </div>

      <ScrollDownArrow targetId="flowchart" label="View Complete Pipeline" />
    </section>
  );
}

export default ClinicalOutputSection;
