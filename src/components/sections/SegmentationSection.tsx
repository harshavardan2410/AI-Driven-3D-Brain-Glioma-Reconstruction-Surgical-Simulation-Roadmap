'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard, ScrollDownArrow } from '@/components/ui';
import { pipelineStages } from '@/lib/pipelineData';

export function SegmentationSection() {
  const stage = pipelineStages[6];

  const tumorRegions = [
    {
      name: 'Enhancing Tumor (ET)',
      color: '#ff4757',
      description: 'Most aggressive, contrast-enhancing region',
      percentage: 15
    },
    {
      name: 'Tumor Core (TC)',
      color: '#ff6348',
      description: 'Necrotic and non-enhancing tumor',
      percentage: 25
    },
    {
      name: 'Whole Tumor (WT)',
      color: '#ffa502',
      description: 'Complete tumor including edema',
      percentage: 60
    }
  ];

  return (
    <section
      id="segmentation"
      className="section-container min-h-screen flex items-center justify-center"
    >
      <div className="max-w-6xl mx-auto px-4 z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Visualization */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <GlassCard className="p-8 relative">
              {/* Tumor visualization */}
              <div className="relative w-64 h-64 mx-auto">
                {/* Outer ring - Whole Tumor */}
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{ 
                    background: 'radial-gradient(circle, transparent 30%, #ffa50230 50%, transparent 70%)',
                    border: '2px solid #ffa50250'
                  }}
                  animate={{ 
                    scale: [1, 1.05, 1],
                    opacity: [0.5, 0.8, 0.5]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                
                {/* Middle ring - Tumor Core */}
                <motion.div
                  className="absolute inset-8 rounded-full"
                  style={{ 
                    background: 'radial-gradient(circle, transparent 20%, #ff634830 60%, transparent 80%)',
                    border: '2px solid #ff634850'
                  }}
                  animate={{ 
                    scale: [1, 1.03, 1],
                    opacity: [0.6, 0.9, 0.6]
                  }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: 0.2 }}
                />
                
                {/* Inner - Enhancing Tumor */}
                <motion.div
                  className="absolute inset-16 rounded-full"
                  style={{ 
                    background: 'radial-gradient(circle, #ff475780 0%, #ff475740 50%, transparent 70%)',
                    border: '2px solid #ff4757',
                    boxShadow: '0 0 30px #ff475750'
                  }}
                  animate={{ 
                    scale: [1, 1.1, 1],
                    boxShadow: [
                      '0 0 20px #ff475730',
                      '0 0 40px #ff475760',
                      '0 0 20px #ff475730'
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
                />

                {/* Center indicator */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-4xl">🎯</span>
                </div>
              </div>

              {/* Legend */}
              <div className="mt-6 space-y-2">
                {tumorRegions.map((region) => (
                  <div key={region.name} className="flex items-center gap-3">
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: region.color }}
                    />
                    <span className="text-sm text-gray-300">{region.name}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="text-4xl">{stage.icon}</span>
              <span className="text-pink-400 text-sm font-medium">Stage {stage.number}</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              <span className="heading-gradient">{stage.title}</span>
            </h2>
            
            <p className="text-gray-300 text-lg mb-8">
              {stage.description}
            </p>

            {/* Region Details */}
            <div className="space-y-4">
              {tumorRegions.map((region, index) => (
                <motion.div
                  key={region.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <GlassCard className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: region.color }}
                        />
                        <span className="text-white font-medium">{region.name}</span>
                      </div>
                      <span 
                        className="text-sm font-mono"
                        style={{ color: region.color }}
                      >
                        ~{region.percentage}%
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm pl-6">{region.description}</p>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <ScrollDownArrow targetId="reconstruction" />
    </section>
  );
}

export default SegmentationSection;
