'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { RoadmapTile } from '@/components/ui/RoadmapTile';
import { pipelineStages } from '@/lib/pipelineData';

export function RoadmapTimeline() {
  // Skip the hero stage (index 0), use pipeline stages 1-9
  const roadmapStages = pipelineStages.slice(1);

  return (
    <section className="relative py-24 px-4">
      {/* Section header */}
      <motion.div
        className="text-center mb-20"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.03] mb-6"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">Pipeline Architecture</span>
        </motion.div>

        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          <span className="heading-gradient">AI Pipeline</span>
          <span className="text-white"> Roadmap</span>
        </h2>
        <p className="text-gray-500 text-lg max-w-2xl mx-auto">
          From raw MRI data to clinical decision support — each step in our automated analysis pipeline.
        </p>
      </motion.div>

      {/* Timeline container */}
      <div className="relative max-w-5xl mx-auto">
        {/* Center vertical line */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 -translate-x-px">
          <motion.div
            className="w-[2px] h-full bg-gradient-to-b from-cyan-500/40 via-purple-500/40 to-pink-500/40"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            style={{ transformOrigin: 'top' }}
          />
        </div>

        {/* Mobile left line */}
        <div className="md:hidden absolute left-6 top-0 bottom-0">
          <div className="w-[2px] h-full bg-gradient-to-b from-cyan-500/30 via-purple-500/30 to-pink-500/30" />
        </div>

        {/* Roadmap tiles */}
        <div className="flex flex-col gap-8 md:gap-12">
          {roadmapStages.map((stage, index) => (
            <RoadmapTile
              key={stage.id}
              index={index}
              title={stage.title}
              shortTitle={stage.shortTitle}
              description={stage.description}
              bulletPoints={stage.bulletPoints}
              icon={stage.icon}
              color={stage.color}
              isLeft={index % 2 === 0}
              totalSteps={roadmapStages.length}
            />
          ))}
        </div>

        {/* End marker */}
        <motion.div
          className="hidden md:flex justify-center mt-12"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-14 h-14 rounded-full border-2 border-cyan-400/50 bg-[#0a0a0f] flex items-center justify-center shadow-[0_0_40px_rgba(0,212,255,0.3)]">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M4 10L8 14L16 6" stroke="#00d4ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default RoadmapTimeline;
