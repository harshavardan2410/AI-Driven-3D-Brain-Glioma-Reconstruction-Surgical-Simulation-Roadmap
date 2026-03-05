'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard, ScrollDownArrow } from '@/components/ui';
import { pipelineStages, tumorData } from '@/lib/pipelineData';

export function VolumeAnalysisSection() {
  const stage = pipelineStages[8];

  const metrics = [
    { label: 'Total Volume', value: '23.7', unit: 'cm³', icon: '📦' },
    { label: 'Enhancing Tumor', value: '4.2', unit: 'cm³', icon: '🔴' },
    { label: 'Tumor Core', value: '8.5', unit: 'cm³', icon: '🟠' },
    { label: 'Edema Region', value: '11.0', unit: 'cm³', icon: '🟡' }
  ];

  const timePoints = [
    { date: 'Baseline', volume: 18.2, change: null },
    { date: 'Month 3', volume: 20.5, change: '+12.6%' },
    { date: 'Month 6', volume: 23.7, change: '+15.6%' },
    { date: 'Month 9', volume: null, change: 'Projected' }
  ];

  return (
    <section
      id="volume-analysis"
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

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Volume Metrics */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-semibold text-white mb-6">Volume Measurements</h3>
            
            <div className="grid grid-cols-2 gap-4">
              {metrics.map((metric, index) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <GlassCard className="p-5 text-center">
                    <div className="text-3xl mb-2">{metric.icon}</div>
                    <div className="text-3xl font-bold heading-gradient mb-1">
                      {metric.value}
                    </div>
                    <div className="text-gray-400 text-sm">{metric.unit}</div>
                    <div className="text-gray-300 text-xs mt-2">{metric.label}</div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>

            {/* Volume comparison */}
            <motion.div
              className="mt-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <GlassCard className="p-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Vs. Normal Brain Volume</span>
                  <span className="text-cyan-400 font-mono">1.8% of total</span>
                </div>
              </GlassCard>
            </motion.div>
          </motion.div>

          {/* Right: Longitudinal Analysis */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-xl font-semibold text-white mb-6">Longitudinal Tracking</h3>
            
            <GlassCard className="p-6">
              {/* Chart visualization */}
              <div className="h-48 relative mb-6">
                {/* Y-axis */}
                <div className="absolute left-0 top-0 bottom-0 w-8 flex flex-col justify-between text-xs text-gray-500">
                  <span>30</span>
                  <span>20</span>
                  <span>10</span>
                  <span>0</span>
                </div>

                {/* Chart area */}
                <div className="ml-10 h-full relative">
                  {/* Grid lines */}
                  {[0, 1, 2, 3].map((i) => (
                    <div 
                      key={i}
                      className="absolute w-full border-t border-white/5"
                      style={{ top: `${i * 33}%` }}
                    />
                  ))}

                  {/* Data line */}
                  <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#00d4ff" />
                        <stop offset="100%" stopColor="#ec4899" />
                      </linearGradient>
                      <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#00d4ff" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    
                    {/* Area fill */}
                    <motion.path
                      d="M 0 140 L 0 88 L 100 76 L 200 54 L 200 140 Z"
                      fill="url(#areaGradient)"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                    />
                    
                    {/* Line */}
                    <motion.path
                      d="M 0 88 L 100 76 L 200 54"
                      stroke="url(#lineGradient)"
                      strokeWidth="3"
                      fill="none"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: 0.3 }}
                    />

                    {/* Projection line (dashed) */}
                    <motion.path
                      d="M 200 54 L 280 30"
                      stroke="#ec4899"
                      strokeWidth="2"
                      strokeDasharray="5,5"
                      fill="none"
                      opacity="0.5"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 1.5 }}
                    />
                  </svg>

                  {/* Data points */}
                  {timePoints.slice(0, 3).map((point, index) => (
                    <motion.div
                      key={point.date}
                      className="absolute w-3 h-3 rounded-full bg-cyan-400 border-2 border-white shadow-lg shadow-cyan-400/50"
                      style={{
                        left: `${index * 33}%`,
                        bottom: `${(point.volume! / 30) * 100}%`,
                        transform: 'translate(-50%, 50%)'
                      }}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + index * 0.2 }}
                    />
                  ))}
                </div>
              </div>

              {/* Timeline */}
              <div className="flex justify-between text-xs">
                {timePoints.map((point, index) => (
                  <div key={point.date} className="text-center">
                    <div className="text-gray-400">{point.date}</div>
                    {point.volume && (
                      <div className="text-cyan-400 font-mono">{point.volume} cm³</div>
                    )}
                    {point.change && (
                      <div className={`text-xs ${point.change.startsWith('+') ? 'text-red-400' : 'text-gray-500'}`}>
                        {point.change}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Growth rate */}
            <motion.div
              className="mt-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <GlassCard className="p-4 border-l-4 border-yellow-500">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">⚠️</span>
                  <div>
                    <p className="text-white font-medium">Growth Rate Detected</p>
                    <p className="text-gray-400 text-sm">~14% volume increase per quarter</p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <ScrollDownArrow targetId="clinical-output" />
    </section>
  );
}

export default VolumeAnalysisSection;
