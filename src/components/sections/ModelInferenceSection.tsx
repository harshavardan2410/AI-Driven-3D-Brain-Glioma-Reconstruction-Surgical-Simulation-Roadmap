'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard, ScrollDownArrow } from '@/components/ui';
import { pipelineStages } from '@/lib/pipelineData';

export function ModelInferenceSection() {
  const stage = pipelineStages[5];

  const techniques = [
    {
      icon: '🔗',
      title: 'Model Ensembling',
      description: 'Combine predictions from all 5 folds',
      details: 'Average predictions for robust results'
    },
    {
      icon: '🔄',
      title: 'Test Time Augmentation',
      description: 'Apply transformations during inference',
      details: 'Flip, rotate, and average predictions'
    },
    {
      icon: '🪟',
      title: 'Sliding Window',
      description: 'Process large volumes in patches',
      details: 'Overlap and stitch for seamless output'
    },
    {
      icon: '🧹',
      title: 'Post-processing',
      description: 'Refine segmentation masks',
      details: 'Remove small components, fill holes'
    }
  ];

  return (
    <section
      id="model-inference"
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
            <span className="text-purple-400 text-sm font-medium">Stage {stage.number}</span>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            <span className="heading-gradient">{stage.title}</span>
          </h2>
          
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            {stage.description}
          </p>
        </motion.div>

        {/* Inference Pipeline Visualization */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <GlassCard className="p-8">
            <div className="flex flex-wrap items-center justify-center gap-4">
              {/* Input */}
              <div className="text-center">
                <div className="w-16 h-16 rounded-lg bg-cyan-500/20 flex items-center justify-center text-2xl mb-2">
                  🧠
                </div>
                <span className="text-xs text-gray-400">MRI Input</span>
              </div>

              <motion.div
                className="text-cyan-400"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                →
              </motion.div>

              {/* Model Ensemble */}
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((n) => (
                  <div key={n} className="text-center">
                    <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center text-xl mb-1">
                      🤖
                    </div>
                    <span className="text-xs text-gray-500">M{n}</span>
                  </div>
                ))}
              </div>

              <motion.div
                className="text-purple-400"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
              >
                →
              </motion.div>

              {/* TTA */}
              <div className="text-center">
                <div className="w-16 h-16 rounded-lg bg-pink-500/20 flex items-center justify-center text-2xl mb-2">
                  🔄
                </div>
                <span className="text-xs text-gray-400">TTA</span>
              </div>

              <motion.div
                className="text-pink-400"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
              >
                →
              </motion.div>

              {/* Output */}
              <div className="text-center">
                <div className="w-16 h-16 rounded-lg bg-green-500/20 flex items-center justify-center text-2xl mb-2">
                  🎯
                </div>
                <span className="text-xs text-gray-400">Prediction</span>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Technique Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {techniques.map((technique, index) => (
            <motion.div
              key={technique.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <GlassCard className="p-6 h-full">
                <div className="text-3xl mb-4">{technique.icon}</div>
                <h3 className="text-white font-medium mb-2">{technique.title}</h3>
                <p className="text-gray-300 text-sm mb-2">{technique.description}</p>
                <p className="text-gray-500 text-xs">{technique.details}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>

      <ScrollDownArrow targetId="segmentation" />
    </section>
  );
}

export default ModelInferenceSection;
