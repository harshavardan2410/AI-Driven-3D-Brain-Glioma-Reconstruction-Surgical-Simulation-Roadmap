'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard, ScrollDownArrow } from '@/components/ui';
import { pipelineStages } from '@/lib/pipelineData';

export function MRIAcquisitionSection() {
  const stage = pipelineStages[2];

  const mriModalities = [
    { 
      name: 'T1', 
      color: '#4CAF50', 
      description: 'Baseline anatomical imaging',
      highlight: 'Gray/white matter contrast'
    },
    { 
      name: 'T1CE', 
      color: '#2196F3', 
      description: 'Contrast-enhanced imaging',
      highlight: 'Tumor enhancement visualization'
    },
    { 
      name: 'T2', 
      color: '#FF9800', 
      description: 'Fluid-sensitive imaging',
      highlight: 'Edema and CSF detection'
    },
    { 
      name: 'FLAIR', 
      color: '#E91E63', 
      description: 'Fluid-attenuated imaging',
      highlight: 'Periventricular lesions'
    }
  ];

  return (
    <section
      id="mri-acquisition"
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

        {/* MRI Modalities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mriModalities.map((modality, index) => (
            <motion.div
              key={modality.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              <GlassCard className="p-6 h-full relative overflow-hidden group">
                {/* Color indicator */}
                <div 
                  className="absolute top-0 left-0 w-full h-1"
                  style={{ background: `linear-gradient(90deg, ${modality.color}, transparent)` }}
                />
                
                {/* Modality name */}
                <div 
                  className="text-3xl font-bold mb-3"
                  style={{ color: modality.color }}
                >
                  {modality.name}
                </div>
                
                {/* Description */}
                <p className="text-gray-300 mb-2">{modality.description}</p>
                
                {/* Highlight */}
                <p className="text-sm text-gray-500">{modality.highlight}</p>

                {/* Hover glow effect */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                  style={{ background: modality.color }}
                />
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Info callout */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <GlassCard className="p-4 inline-flex items-center gap-4">
            <span className="text-2xl">📥</span>
            <div className="text-left">
              <p className="text-white font-medium">Multi-modal Input</p>
              <p className="text-gray-400 text-sm">All 4 modalities combined for comprehensive analysis</p>
            </div>
          </GlassCard>
        </motion.div>
      </div>

      <ScrollDownArrow targetId="preprocessing" />
    </section>
  );
}

export default MRIAcquisitionSection;
