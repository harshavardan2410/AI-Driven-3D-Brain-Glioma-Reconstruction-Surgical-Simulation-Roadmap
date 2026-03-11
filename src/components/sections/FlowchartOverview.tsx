'use client';

import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { pipelineStages, phase2Stages } from '@/lib/pipelineData';

// Phase 1 steps (skip hero at index 0) → 9 steps
const phase1Steps = pipelineStages.slice(1).map(s => ({ id: s.id, label: s.shortTitle }));
// Phase 2 steps → 10 steps
const phase2Steps = phase2Stages.map(s => ({ id: s.id, label: s.shortTitle }));

// Color palette for step nodes
const p1Color = {
  bg: 'from-cyan-500/12 to-cyan-500/4',
  border: 'border-cyan-500/30',
  text: 'text-cyan-300',
  num: 'text-cyan-400',
  dot: 'bg-cyan-400/60',
  arrow: 'from-cyan-400/25 to-cyan-400/8',
};
const p2Color = {
  bg: 'from-purple-500/12 to-purple-500/4',
  border: 'border-purple-500/30',
  text: 'text-purple-300',
  num: 'text-purple-400',
  dot: 'bg-purple-400/60',
  arrow: 'from-purple-400/25 to-purple-400/8',
};

/** Vertical arrow connector between steps */
const StepArrow = memo(function StepArrow({ color, delay }: { color: string; delay: number }) {
  return (
    <motion.div
      className="flex flex-col items-center"
      initial={{ opacity: 0, scaleY: 0 }}
      whileInView={{ opacity: 1, scaleY: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.25 }}
      style={{ transformOrigin: 'top' }}
    >
      <div className={`w-px h-4 bg-gradient-to-b ${color}`} />
      <svg width="8" height="5" viewBox="0 0 8 5" className="text-white/20 -mt-px">
        <path d="M0 0L4 5L8 0" fill="currentColor" />
      </svg>
    </motion.div>
  );
});

/** Single step node */
const StepNode = memo(function StepNode({
  label,
  num,
  colors,
  delay,
}: {
  label: string;
  num: number;
  colors: typeof p1Color;
  delay: number;
}) {
  return (
    <motion.div
      className={`
        relative w-full py-2.5 px-4 rounded-lg border backdrop-blur-sm
        bg-gradient-to-r ${colors.bg} ${colors.border}
        flex items-center gap-3 cursor-default transition-all duration-200
        hover:scale-[1.02]
      `}
      initial={{ opacity: 0, y: 14, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ delay, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex-shrink-0 w-6 h-6 rounded bg-white/[0.05] border border-white/10 flex items-center justify-center">
        <span className={`text-[10px] font-mono font-bold ${colors.num}`}>
          {String(num).padStart(2, '0')}
        </span>
      </div>
      <span className="text-white font-medium text-xs md:text-sm flex-1 leading-tight">
        {label}
      </span>
      <div className={`flex-shrink-0 w-1.5 h-1.5 rounded-full ${colors.dot}`} />
    </motion.div>
  );
});

export const FlowchartOverview = memo(function FlowchartOverview() {
  // Max steps between the two phases — pad the shorter column
  const maxSteps = Math.max(phase1Steps.length, phase2Steps.length);

  return (
    <section className="relative py-24 px-4" id="flowchart-overview" data-roadmap-step="19" data-roadmap-label="Flowchart" data-roadmap-phase="overview">
      {/* Section header */}
      <motion.div
        className="text-center mb-14"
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
          <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
          <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">System Overview</span>
        </motion.div>

        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          <span className="heading-gradient">Complete</span>
          <span className="text-white"> Pipeline Flow</span>
        </h2>
        <p className="text-gray-500 text-lg max-w-2xl mx-auto">
          End-to-end architecture from MRI acquisition to 3-DOF manipulator surgical simulation.
        </p>
      </motion.div>

      {/* ===== TWO-TILE LAYOUT ===== */}
      <div className="max-w-6xl mx-auto relative">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-0 items-start">

          {/* ——— LEFT TILE: PHASE 1 ——— */}
          <div className="flex flex-col items-center">
            {/* Phase 1 header */}
            <motion.div
              className="mb-5 text-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/25 bg-cyan-500/[0.06]">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-[0.2em] font-bold">
                  Phase 1 — AI Reconstruction
                </span>
              </div>
            </motion.div>

            {/* Phase 1 steps */}
            <div className="w-full max-w-xs flex flex-col items-center gap-0">
              {phase1Steps.map((step, i) => (
                <React.Fragment key={step.id}>
                  <StepNode label={step.label} num={i + 1} colors={p1Color} delay={0.1 + i * 0.04} />
                  {i < phase1Steps.length - 1 && (
                    <StepArrow color={p1Color.arrow} delay={0.12 + i * 0.04} />
                  )}
                </React.Fragment>
              ))}

              {/* Pad if Phase 1 has fewer steps */}
              {phase1Steps.length < maxSteps && (
                <div style={{ height: `${(maxSteps - phase1Steps.length) * 52}px` }} />
              )}
            </div>
          </div>

          {/* ——— CROSS-PHASE ARROWS (center column) ——— */}
          <div className="hidden lg:flex flex-col items-center justify-center px-6 pt-14" style={{ minHeight: '100%' }}>
            {/* P1 → P2 connection arrow */}
            <motion.div
              className="flex flex-col items-center gap-2 my-auto"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              {/* Top connection line from P1 */}
              <div className="w-px h-8 bg-gradient-to-b from-cyan-500/30 to-transparent" />

              {/* Arrow bridge label */}
              <div className="flex items-center gap-0">
                <div className="w-12 h-px bg-gradient-to-r from-cyan-500/40 to-transparent" />
                <div className="px-3 py-2 rounded-lg border border-white/10 bg-white/[0.03] flex flex-col items-center gap-1.5">
                  <span className="text-[9px] font-mono text-cyan-400 uppercase tracking-wider">P1 Output</span>
                  <svg width="14" height="18" viewBox="0 0 14 18" className="text-white/30">
                    <path d="M7 0V14M1 10L7 17L13 10" stroke="currentColor" strokeWidth="1.5" fill="none" />
                  </svg>
                  <span className="text-[9px] font-mono text-purple-400 uppercase tracking-wider">P2 Input</span>
                </div>
                <div className="w-12 h-px bg-gradient-to-l from-purple-500/40 to-transparent" />
              </div>

              {/* Bottom connection line to P2 */}
              <div className="w-px h-8 bg-gradient-to-b from-transparent to-purple-500/30" />

              {/* Data flow indicators */}
              <div className="flex flex-col items-center gap-3 mt-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-1 h-1 rounded-full bg-cyan-400/40 animate-pulse" />
                  <span className="text-[8px] font-mono text-gray-500 uppercase">3D Mesh</span>
                </div>
                <svg width="10" height="12" viewBox="0 0 10 12" className="text-white/15">
                  <path d="M5 0V9M1 6L5 11L9 6" stroke="currentColor" strokeWidth="1" fill="none" />
                </svg>
                <div className="flex items-center gap-1.5">
                  <div className="w-1 h-1 rounded-full bg-purple-400/40 animate-pulse" />
                  <span className="text-[8px] font-mono text-gray-500 uppercase">Blender</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Mobile: cross-phase divider */}
          <div className="lg:hidden flex items-center gap-4 my-6 w-full max-w-xs mx-auto">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-purple-500/20 bg-purple-500/[0.05]">
              <svg width="10" height="12" viewBox="0 0 10 12" className="text-white/30">
                <path d="M5 0V9M1 6L5 11L9 6" stroke="currentColor" strokeWidth="1.5" fill="none" />
              </svg>
              <span className="text-[9px] font-mono text-purple-400 uppercase tracking-wider">P1 → P2</span>
            </div>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
          </div>

          {/* ——— RIGHT TILE: PHASE 2 ——— */}
          <div className="flex flex-col items-center">
            {/* Phase 2 header */}
            <motion.div
              className="mb-5 text-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-500/25 bg-purple-500/[0.06]">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
                <span className="text-[11px] font-mono text-purple-400 uppercase tracking-[0.2em] font-bold">
                  Phase 2 — 3-DOF Manipulator Simulation
                </span>
              </div>
            </motion.div>

            {/* Phase 2 steps */}
            <div className="w-full max-w-xs flex flex-col items-center gap-0">
              {phase2Steps.map((step, i) => (
                <React.Fragment key={step.id}>
                  <StepNode label={step.label} num={i + 1} colors={p2Color} delay={0.15 + i * 0.04} />
                  {i < phase2Steps.length - 1 && (
                    <StepArrow color={p2Color.arrow} delay={0.17 + i * 0.04} />
                  )}
                </React.Fragment>
              ))}

              {/* Pad if Phase 2 has fewer steps */}
              {phase2Steps.length < maxSteps && (
                <div style={{ height: `${(maxSteps - phase2Steps.length) * 52}px` }} />
              )}
            </div>
          </div>
        </div>

        {/* Final output badge */}
        <motion.div
          className="flex justify-center mt-12"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-purple-500/30 bg-purple-500/10 backdrop-blur-sm">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-sm font-medium text-purple-300">
              Empowers <span className="text-cyan-400">neurosurgeons</span> with <span className="text-pink-400">data-driven</span> <span className="text-yellow-500">tumor analysis</span> and <span className="text-green-400">pre-operative</span> <span className="text-cyan-300">surgical strategy</span> development.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
});

export default FlowchartOverview;
