'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard, ScrollDownArrow } from '@/components/ui';
import { pipelineStages } from '@/lib/pipelineData';

export function ModelTrainingSection() {
  const stage = pipelineStages[4];

  const architectureFeatures = [
    { label: 'nnUNetv2 ResEnc', desc: 'Residual encoder-decoder with automated planning' },
    { label: 'BraTS 2024', desc: 'Training protocol aligned to current benchmark split' },
    { label: 'Multi-scale', desc: 'Captures features at different resolutions' }
  ];

  const lossComponents = [
    { name: 'Dice Loss', value: 50, color: '#00d4ff' },
    { name: 'Cross Entropy', value: 50, color: '#a855f7' }
  ];

  return (
    <section
      id="model-training"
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

        <div className="grid md:grid-cols-3 gap-8">
          {/* Architecture Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <GlassCard className="p-6 h-full">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-purple-400">🏗️</span> Architecture
              </h3>
              
              {/* Simple U-Net visualization */}
              <div className="mb-6 p-4 bg-white/5 rounded-lg">
                <svg viewBox="0 0 200 100" className="w-full h-24">
                  {/* Encoder path */}
                  <rect x="10" y="10" width="30" height="80" rx="4" fill="#00d4ff" opacity="0.3" />
                  <rect x="50" y="20" width="25" height="60" rx="4" fill="#00d4ff" opacity="0.4" />
                  <rect x="85" y="30" width="20" height="40" rx="4" fill="#00d4ff" opacity="0.5" />
                  
                  {/* Decoder path */}
                  <rect x="115" y="30" width="20" height="40" rx="4" fill="#a855f7" opacity="0.5" />
                  <rect x="145" y="20" width="25" height="60" rx="4" fill="#a855f7" opacity="0.4" />
                  <rect x="180" y="10" width="15" height="80" rx="4" fill="#a855f7" opacity="0.3" />
                  
                  {/* Skip connections */}
                  <path d="M40 25 L180 25" stroke="#00d4ff" strokeWidth="1" strokeDasharray="4" opacity="0.5" />
                  <path d="M75 35 L145 35" stroke="#00d4ff" strokeWidth="1" strokeDasharray="4" opacity="0.5" />
                  
                  {/* Labels */}
                  <text x="25" y="98" fill="#888" fontSize="8" textAnchor="middle">Encoder</text>
                  <text x="175" y="98" fill="#888" fontSize="8" textAnchor="middle">Decoder</text>
                </svg>
              </div>

              <div className="space-y-3">
                {architectureFeatures.map((feature, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-2" />
                    <div>
                      <span className="text-white">{feature.label}</span>
                      <span className="text-gray-400 text-sm block">{feature.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Loss Function Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <GlassCard className="p-6 h-full">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-purple-400">📉</span> Loss Function
              </h3>
              
              <div className="mb-6">
                <div className="h-8 rounded-full overflow-hidden flex">
                  {lossComponents.map((loss, i) => (
                    <div 
                      key={i}
                      className="h-full flex items-center justify-center text-xs font-medium"
                      style={{ 
                        width: `${loss.value}%`, 
                        backgroundColor: loss.color 
                      }}
                    >
                      {loss.name}
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-3 bg-cyan-500/10 rounded-lg border border-cyan-500/20">
                  <h4 className="text-cyan-400 font-medium">Dice Loss</h4>
                  <p className="text-gray-400 text-sm">Optimizes overlap between prediction and ground truth</p>
                </div>
                <div className="p-3 bg-purple-500/10 rounded-lg border border-purple-500/20">
                  <h4 className="text-purple-400 font-medium">Cross Entropy</h4>
                  <p className="text-gray-400 text-sm">Penalizes confident wrong predictions</p>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Cross Validation Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <GlassCard className="p-6 h-full">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-purple-400">🔄</span> Validation
              </h3>
              
              {/* 5-fold visualization */}
              <div className="mb-6 space-y-2">
                {[1, 2, 3, 4, 5].map((fold) => (
                  <div key={fold} className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((part) => (
                      <div
                        key={part}
                        className={`h-6 flex-1 rounded ${
                          part === fold 
                            ? 'bg-pink-500' 
                            : 'bg-cyan-500/30'
                        }`}
                        title={part === fold ? 'Validation' : 'Training'}
                      />
                    ))}
                    <span className="text-xs text-gray-400 w-12 text-right">
                      Fold {fold}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-cyan-500/30" />
                  <span className="text-gray-400">Training</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-pink-500" />
                  <span className="text-gray-400">Validation</span>
                </div>
              </div>

              <p className="mt-4 text-gray-400 text-sm">
                5-fold cross validation ensures robust model performance across different data splits.
              </p>
            </GlassCard>
          </motion.div>
        </div>
      </div>

      <ScrollDownArrow targetId="model-inference" />
    </section>
  );
}

export default ModelTrainingSection;
