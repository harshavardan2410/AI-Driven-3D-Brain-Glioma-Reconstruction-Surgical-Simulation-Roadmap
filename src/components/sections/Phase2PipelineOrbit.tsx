'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import dynamic from 'next/dynamic';
import { phase2Stages } from '@/lib/pipelineData';
import { StepIcon, stageIconMap } from '@/components/ui/StepIcon';

// Dynamic import for 3D canvas
const PipelineManipulatorCanvas = dynamic(
  () =>
    import('@/components/three/PipelineManipulatorCanvas').then(
      (mod) => mod.PipelineManipulatorCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center">
        <div className="loading-spinner" />
      </div>
    ),
  }
);

const colorMap = {
  cyan: {
    border: 'border-cyan-500/30',
    borderActive: 'border-cyan-400/60',
    bg: 'from-cyan-500/15 to-cyan-500/5',
    text: 'text-cyan-400',
    badge: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/20',
    dot: 'bg-cyan-400',
    glow: 'shadow-[0_0_40px_rgba(0,212,255,0.25)]',
    bulletDot: 'bg-cyan-400/60',
    ring: 'ring-cyan-400/30',
    line: 'rgba(0,212,255,0.35)',
    lineDim: 'rgba(0,212,255,0.08)',
  },
  purple: {
    border: 'border-purple-500/30',
    borderActive: 'border-purple-400/60',
    bg: 'from-purple-500/15 to-purple-500/5',
    text: 'text-purple-400',
    badge: 'bg-purple-500/15 text-purple-300 border-purple-500/20',
    dot: 'bg-purple-400',
    glow: 'shadow-[0_0_40px_rgba(168,85,247,0.25)]',
    bulletDot: 'bg-purple-400/60',
    ring: 'ring-purple-400/30',
    line: 'rgba(168,85,247,0.35)',
    lineDim: 'rgba(168,85,247,0.08)',
  },
  pink: {
    border: 'border-pink-500/30',
    borderActive: 'border-pink-400/60',
    bg: 'from-pink-500/15 to-pink-500/5',
    text: 'text-pink-400',
    badge: 'bg-pink-500/15 text-pink-300 border-pink-500/20',
    dot: 'bg-pink-400',
    glow: 'shadow-[0_0_40px_rgba(236,72,153,0.25)]',
    bulletDot: 'bg-pink-400/60',
    ring: 'ring-pink-400/30',
    line: 'rgba(236,72,153,0.35)',
    lineDim: 'rgba(236,72,153,0.08)',
  },
} as const;

const manipulatorStateLabels: Record<number, string> = {
  0: 'Exporting 3D brain mesh...',
  1: 'Loading model into Blender...',
  2: 'Assembling 3-DOF manipulator...',
  3: 'Reading encoder joint angles...',
  4: 'Processing microcontroller data...',
  5: 'Serial communication active...',
  6: 'Mapping data to Blender armature...',
  7: 'Synchronizing virtual manipulator...',
  8: 'Simulating tumor cutting...',
  9: 'Surgical planning ready.',
};

const phaseByColor: Record<string, string> = {
  cyan: 'Model Export & Planning',
  purple: 'Hardware Interface',
  pink: 'Communication Bridge',
};

export function Phase2PipelineOrbit() {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  const stages = phase2Stages;

  // Auto-expand active tile
  const expandedStep = activeStep;

  // Single IntersectionObserver for all steps (replaces 10 individual observers)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = stepRefs.current.indexOf(entry.target as HTMLDivElement);
            if (index !== -1) {
              setActiveStep(index);
            }
          }
        });
      },
      {
        threshold: 0.4,
        rootMargin: '-25% 0px -25% 0px',
      }
    );

    stepRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const setStepRef = useCallback(
    (index: number) => (el: HTMLDivElement | null) => {
      stepRefs.current[index] = el;
    },
    []
  );

  // Get color hex for a step
  const getColorHex = (color: string) =>
    color === 'cyan' ? '#00d4ff' : color === 'purple' ? '#a855f7' : '#ec4899';

  return (
    <section ref={sectionRef} className="relative" id="roadmap-phase2">
      {/* Section header */}
      <div className="text-center pt-24 pb-8 px-4">
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.03] mb-6"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
          <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">
            3-DOF Manipulator Simulation Pipeline
          </span>
        </motion.div>
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="heading-gradient">Robotic Surgical</span>
          <span className="text-white"> Simulation</span>
        </motion.h2>
        <motion.p
          className="text-gray-500 text-lg max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          Scroll through each stage — watch the manipulator build and operate in real time.
        </motion.p>
      </div>

      {/* ---- Scroll-driven layout ---- */}
      <div className="relative">
        {/* Sticky manipulator canvas — center of viewport */}
        <div className="sticky top-0 h-screen w-full z-0 flex items-center justify-center pointer-events-none">
          {/* 3D Canvas */}
          <div className="w-[min(80vw,500px)] h-[min(80vw,500px)] md:w-[420px] md:h-[420px] lg:w-[480px] lg:h-[480px]">
            <PipelineManipulatorCanvas activeStep={activeStep} />
          </div>

          {/* State label */}
          <div className="absolute bottom-[15%] left-1/2 -translate-x-1/2">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/40 backdrop-blur-md border border-white/[0.06]"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
                <span className="text-xs font-mono text-gray-400 whitespace-nowrap">
                  {manipulatorStateLabels[activeStep]}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Step counter */}
          <div className="absolute top-[12%] left-1/2 -translate-x-1/2">
            <div className="flex items-center gap-1.5">
              {stages.map((_, i) => (
                <div
                  key={i}
                  className={`h-1 rounded-full transition-all duration-500 ${
                    i === activeStep
                      ? 'w-6 bg-purple-400'
                      : i < activeStep
                      ? 'w-2 bg-purple-400/40'
                      : 'w-2 bg-white/10'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Scrollable step cards with snap — overlaid on top */}
        <div className="relative z-10 -mt-[100vh] snap-y snap-mandatory">
          {stages.map((stage, index) => {
            const isLeft = index % 2 === 0;
            const c = colorMap[stage.color];
            const stepNum = String(index + 1).padStart(2, '0');
            const isActive = index === activeStep;
            const isExpanded = expandedStep === index;
            const isPast = index < activeStep;
            const colorHex = getColorHex(stage.color);

            // Check if next step is a different phase
            const nextStage = stages[index + 1];
            const prevStage = stages[index - 1];
            const isPhaseStart = !prevStage || prevStage.color !== stage.color;

            return (
              <div
                key={stage.id}
                ref={setStepRef(index)}
                data-roadmap-step={index + 9}
                data-roadmap-label={stage.shortTitle}
                data-roadmap-phase="2"
                className="min-h-screen flex items-center px-4 md:px-8 lg:px-12 snap-center relative"
              >
                {/* ---- Vertical timeline connector ---- */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-0 bottom-0 flex-col items-center z-0 pointer-events-none">
                  {/* Line above */}
                  {index > 0 && (
                    <div
                      className="flex-1 w-px transition-all duration-700"
                      style={{
                        background: `linear-gradient(to bottom, ${
                          isPast || isActive
                            ? (colorMap[prevStage?.color ?? stage.color] as typeof c).line
                            : (colorMap[prevStage?.color ?? stage.color] as typeof c).lineDim
                        }, ${isPast || isActive ? c.line : c.lineDim})`,
                      }}
                    />
                  )}
                  {/* Phase label */}
                  {isPhaseStart && (
                    <div
                      className="absolute -top-1 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full border text-[10px] font-mono uppercase tracking-wider whitespace-nowrap z-10"
                      style={{
                        borderColor: `${colorHex}30`,
                        backgroundColor: '#060b14',
                        color: `${colorHex}aa`,
                      }}
                    >
                      {phaseByColor[stage.color] ?? stage.color}
                    </div>
                  )}
                  {/* Step dot */}
                  <div className="relative flex-shrink-0 flex items-center justify-center">
                    {/* Pulse ring on active */}
                    {isActive && (
                      <div
                        className="absolute w-10 h-10 rounded-full animate-ping"
                        style={{ backgroundColor: `${colorHex}15` }}
                      />
                    )}
                    <div
                      className="w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-500"
                      style={{
                        borderColor: isPast || isActive ? colorHex : `${colorHex}30`,
                        backgroundColor: isPast ? colorHex : isActive ? `${colorHex}40` : 'transparent',
                        boxShadow: isActive ? `0 0 16px ${colorHex}60` : 'none',
                      }}
                    >
                      {isPast && (
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path d="M2 5L4.2 7.2L8 3" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                      {isActive && (
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: colorHex }} />
                      )}
                    </div>
                  </div>
                  {/* Line below */}
                  {index < stages.length - 1 && (
                    <div
                      className="flex-1 w-px transition-all duration-700"
                      style={{
                        background: `linear-gradient(to bottom, ${
                          isPast ? c.line : c.lineDim
                        }, ${
                          isPast
                            ? (colorMap[nextStage?.color ?? stage.color] as typeof c).line
                            : (colorMap[nextStage?.color ?? stage.color] as typeof c).lineDim
                        })`,
                      }}
                    />
                  )}
                </div>

                {/* ---- Card ---- */}
                <div
                  className={`w-full max-w-md ${
                    isLeft
                      ? 'mr-auto md:ml-[5%] lg:ml-[8%]'
                      : 'ml-auto md:mr-[5%] lg:mr-[8%]'
                  }`}
                >
                  {/* Connector line from card to center dot */}
                  <div
                    className={`hidden lg:block absolute top-1/2 ${
                      isLeft ? 'left-[calc(8%+28rem)]' : 'right-[calc(8%+28rem)]'
                    } h-px transition-all duration-700 z-0`}
                    style={{
                      width: `calc(50% - 8% - 28rem - 12px)`,
                      background: isActive
                        ? `linear-gradient(${isLeft ? '90deg' : '270deg'}, ${colorHex}40, ${colorHex})`
                        : `linear-gradient(${isLeft ? '90deg' : '270deg'}, ${colorHex}08, ${colorHex}15)`,
                    }}
                  />

                  <motion.div
                    className={`
                      relative rounded-2xl border backdrop-blur-xl overflow-hidden
                      pointer-events-auto
                      transition-all duration-700
                      bg-gradient-to-br ${c.bg}
                      ${isActive ? `${c.borderActive} ${c.glow}` : `${c.border} bg-black/30`}
                    `}
                    initial={{ opacity: 0, x: isLeft ? -80 : 80, scale: 0.9 }}
                    whileInView={{ opacity: 1, x: 0, scale: 1 }}
                    viewport={{ once: true, margin: '-15%' }}
                    transition={{
                      duration: 0.7,
                      ease: [0.22, 1, 0.36, 1] as const,
                    }}
                    whileHover={{ scale: 1.015 }}
                  >
                    {/* Active indicator line */}
                    <div
                      className={`absolute top-0 left-0 w-full h-[2px] transition-opacity duration-500 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                      style={{
                        background: `linear-gradient(90deg, transparent, ${colorHex}, transparent)`,
                      }}
                    />

                    {/* Header */}
                    <div className="flex items-center gap-4 p-5">
                      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center">
                        <StepIcon name={stageIconMap[stage.id] || 'robot-arm'} className={c.text} size={22} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className={`text-xs font-mono font-bold ${c.text} opacity-80`}
                          >
                            STEP {stepNum}
                          </span>
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded-full font-medium border ${c.badge}`}
                          >
                            {stage.shortTitle}
                          </span>
                        </div>
                        <h3 className="text-white font-semibold text-base leading-tight truncate">
                          {stage.title}
                        </h3>
                      </div>
                      {/* Expand/collapse chevron */}
                      <motion.div
                        className="flex-shrink-0 w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center"
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 14 14"
                          fill="none"
                          className={c.text}
                        >
                          <path
                            d="M3 5L7 9L11 5"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </motion.div>
                    </div>

                    {/* Collapsed description */}
                    {!isExpanded && (
                      <div className="px-5 pb-4">
                        <p className="text-gray-500 text-sm line-clamp-2">
                          {stage.description}
                        </p>
                      </div>
                    )}

                    {/* Expanded content — auto-opens on active step */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.4,
                            ease: [0.22, 1, 0.36, 1] as const,
                          }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5">
                            <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-4" />
                            <p className="text-gray-400 text-sm leading-relaxed mb-4">
                              {stage.description}
                            </p>
                            <div className={`grid gap-2 ${stage.bulletPoints.length <= 3 ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}`}>
                              {stage.bulletPoints.map((point, i) => (
                                <motion.div
                                  key={i}
                                  className="flex items-center gap-2.5"
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{
                                    delay: i * 0.05,
                                    duration: 0.3,
                                  }}
                                >
                                  <div
                                    className={`w-1.5 h-1.5 rounded-full ${c.bulletDot} flex-shrink-0`}
                                  />
                                  <span className="text-gray-300 text-sm">
                                    {point}
                                  </span>
                                </motion.div>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Phase2PipelineOrbit;
