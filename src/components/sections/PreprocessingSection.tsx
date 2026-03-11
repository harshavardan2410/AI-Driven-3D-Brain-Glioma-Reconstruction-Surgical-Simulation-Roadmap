'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard, ScrollDownArrow, AnimatedArrow } from '@/components/ui';
import { pipelineStages } from '@/lib/pipelineData';

export function PreprocessingSection() {
  const stage = pipelineStages[3];

  const steps = [
    { icon: '🧠', name: 'HD-BET Skull Stripping', desc: 'Deep learning brain extraction to remove skull, scalp & dura' },
    { icon: '⚖️', name: 'Intensity Normalization', desc: 'Standardize MRI intensity values across modalities' },
    { icon: '🔍', name: 'Dataset Fingerprinting', desc: 'Analyze data characteristics for nnUNetv2' },
    { icon: '📐', name: 'Resampling', desc: 'Uniform voxel spacing across all scans' },
    { icon: '✂️', name: 'Brain Region Cropping', desc: 'Remove background & isolate brain volume' },
    { icon: '🧩', name: 'Patch Extraction', desc: 'Create training patches for segmentation' }
  ];

  return (
    <section
      id="preprocessing"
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
              <span className="text-purple-400 text-sm font-medium">Stage {stage.number}</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              <span className="heading-gradient">{stage.title}</span>
            </h2>
            
            <p className="text-gray-300 text-lg mb-4">
              {stage.description}
            </p>

            {/* nnUNet badge */}
            <GlassCard className="p-3 inline-flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center">
                <span className="text-purple-400 text-xs font-bold">nn</span>
              </div>
              <div>
                <p className="text-white font-medium text-sm">nnUNetv2 Pipeline</p>
                <p className="text-gray-400 text-xs">State-of-the-art preprocessing</p>
              </div>
            </GlassCard>

            {/* HD-BET badge */}
            <GlassCard className="p-3 inline-flex items-center gap-3 mb-8 ml-2">
              <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center">
                <span className="text-cyan-400 text-xs font-bold">HD</span>
              </div>
              <div>
                <p className="text-white font-medium text-sm">HD-BET</p>
                <p className="text-gray-400 text-xs">DL-based brain extraction tool</p>
              </div>
            </GlassCard>
          </motion.div>

          {/* Right: Steps Flow */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex flex-col items-center">
              {steps.map((step, index) => (
                <React.Fragment key={step.name}>
                  <motion.div
                    className="w-full"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 }}
                  >
                    <GlassCard className="p-4 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center text-2xl">
                        {step.icon}
                      </div>
                      <div>
                        <h3 className="text-white font-medium">{step.name}</h3>
                        <p className="text-gray-400 text-sm">{step.desc}</p>
                      </div>
                      <div className="ml-auto text-purple-400 font-mono text-sm">
                        {String(index + 1).padStart(2, '0')}
                      </div>
                    </GlassCard>
                  </motion.div>
                  
                  {/* Arrow between steps */}
                  {index < steps.length - 1 && (
                    <motion.div
                      className="my-2"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.15 + 0.1 }}
                    >
                      <AnimatedArrow direction="down" length={30} delay={index * 0.15} />
                    </motion.div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <ScrollDownArrow targetId="model-training" />
    </section>
  );
}

export default PreprocessingSection;
