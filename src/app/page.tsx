'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { PipelineOrbit } from '@/components/sections/PipelineOrbit';
import { Phase2PipelineOrbit } from '@/components/sections/Phase2PipelineOrbit';
import { FlowchartOverview } from '@/components/sections/FlowchartOverview';
import { StepNavigator } from '@/components/ui/StepNavigator';

// Dynamic import for 3D brain (no SSR)
const HeroBrainCanvas = dynamic(
  () => import('@/components/three/HeroBrainCanvas').then(mod => mod.HeroBrainCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="loading-spinner" />
      </div>
    ),
  }
);

export default function Home() {
  return (
    <div className="relative min-h-screen">
      {/* ===== HERO SECTION ===== */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Wireframe brain background */}
        <HeroBrainCanvas />

        {/* Radial gradient overlay */}
        <div className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_30%,#0a0a0f_80%)]" />

        {/* Hero content */}
        <div className="relative z-[2] text-center px-6 max-w-4xl mx-auto">
          {/* Status badge */}
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-sm mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
            </span>
            <span className="text-xs font-mono text-gray-400 tracking-wider uppercase">
              Phase 1 &amp; Phase 2 — Active Development
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.05] mb-6"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="heading-gradient">3D Brain Glioma</span>
            <br />
            <span className="heading-gradient">Segmentation </span>
            <span className="text-white">using </span>
            <span className="heading-gradient">nnU-Net v2</span>
            <br />
            <span className="text-white">&</span>
            {' '}
            <span className="heading-gradient">3-DOF Manipulator</span>
            <br />
            <span className="heading-gradient">Surgical Simulation</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7 }}
          >
            nnU-Net v2 brain glioma segmentation, 3D reconstruction, volume analysis & 3-DOF manipulator surgical simulation —
            <br className="hidden md:block" />
            from MRI acquisition to clinical simulation support.
          </motion.p>


        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-[2] flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <span className="text-[10px] font-mono text-gray-500 uppercase tracking-[0.2em]">Scroll</span>
          <motion.div
            className="w-5 h-8 rounded-full border border-white/15 flex justify-center pt-1.5"
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-1 h-2 rounded-full bg-cyan-400/60" />
          </motion.div>
        </motion.div>
      </section>

      {/* ===== PHASE SELECTOR ===== */}
      <section className="relative z-10 py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Phase 1 */}
            <motion.div
              className="relative rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/10 to-cyan-500/[0.02] backdrop-blur-xl p-6
                         shadow-[0_0_40px_rgba(0,212,255,0.12)] hover:shadow-[0_0_60px_rgba(0,212,255,0.2)] transition-all duration-500"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-cyan-500/15 border border-cyan-500/20 flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-cyan-400" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" fill="currentColor" />
                  </svg>
                </div>
                <div>
                  <div className="text-cyan-400 font-semibold text-lg">Phase 1</div>
                  <div className="text-gray-400 text-xs font-mono uppercase tracking-wider">Analysis Pipeline</div>
                </div>
                <span className="ml-auto px-2.5 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/20 text-cyan-300 text-[10px] font-semibold uppercase tracking-wider">Active</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                MRI acquisition, preprocessing, AI-driven tumor segmentation, 3D reconstruction, and volume analysis.
              </p>
              <div className="grid grid-cols-2 gap-2">
                {['MRI Processing', 'AI Segmentation', '3D Reconstruction', 'Volume Analysis'].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-400/60" />
                    <span className="text-gray-300 text-xs">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Phase 2 */}
            <motion.div
              className="relative rounded-2xl border border-purple-500/30 bg-gradient-to-br from-purple-500/10 to-purple-500/[0.02] backdrop-blur-xl p-6
                         shadow-[0_0_40px_rgba(168,85,247,0.12)] hover:shadow-[0_0_60px_rgba(168,85,247,0.2)] transition-all duration-500"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-purple-400 to-transparent" />
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-purple-500/15 border border-purple-500/20 flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-purple-400" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="8" y="18" width="8" height="3" rx="1" />
                    <path d="M12 18v-3" />
                    <circle cx="12" cy="13" r="1.5" />
                    <path d="M12 11.5V8" />
                    <circle cx="12" cy="6.5" r="1.5" />
                    <path d="M12 5V3" />
                    <path d="M12 3l3 1.5M12 3l-3 1.5" />
                  </svg>
                </div>
                <div>
                  <div className="text-purple-400 font-semibold text-lg">Phase 2</div>
                  <div className="text-gray-400 text-xs font-mono uppercase tracking-wider">3-DOF Manipulator Simulation</div>
                </div>
                <span className="ml-auto px-2.5 py-1 rounded-full bg-purple-500/15 border border-purple-500/20 text-purple-300 text-[10px] font-semibold uppercase tracking-wider">Active</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Robotic surgical simulation using the reconstructed tumor model with real-time manipulator control.
              </p>
              <div className="grid grid-cols-2 gap-2">
                {['3-DOF Manipulator', 'Serial Communication', 'Blender Integration', 'Tumor Cutting Sim'].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-purple-400/60" />
                    <span className="text-gray-300 text-xs">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== PHASE 1 CONTENT ===== */}
      <main className="relative z-10">
        {/* Phase 1 label */}
        <div className="text-center pb-2">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/20 bg-cyan-500/[0.04]">
            <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-xs font-mono text-cyan-400/80 uppercase tracking-wider">Phase 1 — Analysis Pipeline</span>
          </span>
        </div>

        <PipelineOrbit />

        {/* Phase transition divider */}
        <div className="relative py-16 px-4">
          <div className="max-w-2xl mx-auto">
            <motion.div
              className="flex flex-col items-center gap-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="flex items-center gap-4 w-full">
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-purple-500/30" />
                <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.03]">
                  <div className="w-2 h-2 rounded-full bg-cyan-400" />
                  <svg width="16" height="8" viewBox="0 0 16 8" fill="none" className="text-white/30">
                    <path d="M0 4h12M12 0l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div className="w-2 h-2 rounded-full bg-purple-400" />
                </div>
                <div className="flex-1 h-px bg-gradient-to-r from-purple-500/30 via-purple-500/30 to-transparent" />
              </div>
              <p className="text-gray-500 text-xs font-mono uppercase tracking-wider">
                Phase 1 Output feeds into Phase 2
              </p>
            </motion.div>
          </div>
        </div>

        {/* Phase 2 label */}
        <div className="text-center pb-2">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-500/20 bg-purple-500/[0.04]">
            <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
            <span className="text-xs font-mono text-purple-400/80 uppercase tracking-wider">Phase 2 — 3-DOF Manipulator Simulation</span>
          </span>
        </div>

        <Phase2PipelineOrbit />

        {/* Divider */}
        <div className="max-w-xs mx-auto h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* ===== FLOWCHART OVERVIEW ===== */}
        <FlowchartOverview />
      </main>

      {/* Fixed bottom step navigation */}
      <StepNavigator />
    </div>
  );
}
