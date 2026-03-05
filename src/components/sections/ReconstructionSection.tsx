'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard, ScrollDownArrow } from '@/components/ui';
import { pipelineStages } from '@/lib/pipelineData';

export function ReconstructionSection() {
  const stage = pipelineStages[7];

  const steps = [
    { 
      icon: '📊', 
      name: 'Marching Cubes', 
      desc: 'Extract isosurface from 3D mask',
      detail: 'Converts voxels to polygonal mesh'
    },
    { 
      icon: '🔧', 
      name: 'Surface Smoothing', 
      desc: 'Apply Laplacian smoothing',
      detail: 'Reduces staircase artifacts'
    },
    { 
      icon: '📐', 
      name: 'Mesh Optimization', 
      desc: 'Decimation and cleanup',
      detail: 'Reduces polygon count while preserving shape'
    },
    { 
      icon: '🎨', 
      name: 'Multi-region Rendering', 
      desc: 'Color-code tumor regions',
      detail: 'Different colors for ET, TC, WT'
    }
  ];

  return (
    <section
      id="reconstruction"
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
            <span className="text-pink-400 text-sm font-medium">Stage {stage.number}</span>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            <span className="heading-gradient">{stage.title}</span>
          </h2>
          
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            {stage.description}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Process Steps */}
          <div className="space-y-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.name}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <GlassCard className="p-5 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-pink-500/20 flex items-center justify-center text-2xl shrink-0">
                    {step.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-white font-medium">{step.name}</h3>
                      <span className="text-pink-400 text-xs font-mono">
                        Step {index + 1}
                      </span>
                    </div>
                    <p className="text-gray-300 text-sm">{step.desc}</p>
                    <p className="text-gray-500 text-xs mt-1">{step.detail}</p>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          {/* Right: 3D Mesh Visualization */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <GlassCard className="p-8 w-full max-w-md">
              {/* Mesh visualization placeholder */}
              <div className="relative aspect-square flex items-center justify-center">
                {/* Wireframe effect */}
                <svg viewBox="0 0 200 200" className="w-full h-full absolute">
                  <defs>
                    <linearGradient id="meshGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ff4757" />
                      <stop offset="50%" stopColor="#ff6348" />
                      <stop offset="100%" stopColor="#ffa502" />
                    </linearGradient>
                  </defs>
                  
                  {/* Icosahedron-like wireframe */}
                  <g stroke="url(#meshGradient)" strokeWidth="0.5" fill="none" opacity="0.6">
                    <polygon points="100,20 140,50 140,90 100,120 60,90 60,50" />
                    <polygon points="100,20 130,35 130,65 100,80 70,65 70,35" />
                    <polygon points="100,50 150,80 150,130 100,160 50,130 50,80" />
                    <polygon points="100,70 160,110 160,150 100,180 40,150 40,110" />
                    <line x1="100" y1="20" x2="100" y2="180" />
                    <line x1="40" y1="100" x2="160" y2="100" />
                    <line x1="60" y1="50" x2="140" y2="150" />
                    <line x1="140" y1="50" x2="60" y2="150" />
                  </g>
                </svg>

                {/* Center content */}
                <div className="text-center z-10">
                  <motion.div
                    className="text-6xl mb-4"
                    animate={{ rotateY: [0, 360] }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                  >
                    🏔️
                  </motion.div>
                  <p className="text-gray-400 text-sm">3D Mesh Generated</p>
                  <p className="text-pink-400 text-xs mt-1">~50k polygons</p>
                </div>

                {/* Decorative particles */}
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 rounded-full bg-pink-400"
                    style={{
                      left: `${30 + Math.random() * 40}%`,
                      top: `${30 + Math.random() * 40}%`
                    }}
                    animate={{
                      opacity: [0.3, 1, 0.3],
                      scale: [1, 1.5, 1]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.25
                    }}
                  />
                ))}
              </div>

              {/* Output formats */}
              <div className="mt-6 flex justify-center gap-4">
                {['STL', 'OBJ', 'GLB'].map((format) => (
                  <div 
                    key={format}
                    className="px-3 py-1 rounded bg-white/5 text-xs text-gray-400 border border-white/10"
                  >
                    .{format}
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>

      <ScrollDownArrow targetId="volume-analysis" />
    </section>
  );
}

export default ReconstructionSection;
