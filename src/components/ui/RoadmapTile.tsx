'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface RoadmapTileProps {
  index: number;
  title: string;
  shortTitle: string;
  description: string;
  bulletPoints: string[];
  icon: string;
  color: 'cyan' | 'purple' | 'pink';
  isLeft: boolean;
  totalSteps: number;
}

const colorMap = {
  cyan: {
    gradient: 'from-cyan-500/20 to-cyan-500/5',
    border: 'border-cyan-500/30',
    borderActive: 'border-cyan-400/60',
    text: 'text-cyan-400',
    dot: 'bg-cyan-400',
    glow: 'shadow-[0_0_30px_rgba(0,212,255,0.3)]',
    line: 'from-cyan-500 to-cyan-400',
    badge: 'bg-cyan-500/20 text-cyan-300',
    bulletDot: 'bg-cyan-400/60',
  },
  purple: {
    gradient: 'from-purple-500/20 to-purple-500/5',
    border: 'border-purple-500/30',
    borderActive: 'border-purple-400/60',
    text: 'text-purple-400',
    dot: 'bg-purple-400',
    glow: 'shadow-[0_0_30px_rgba(168,85,247,0.3)]',
    line: 'from-purple-500 to-purple-400',
    badge: 'bg-purple-500/20 text-purple-300',
    bulletDot: 'bg-purple-400/60',
  },
  pink: {
    gradient: 'from-pink-500/20 to-pink-500/5',
    border: 'border-pink-500/30',
    borderActive: 'border-pink-400/60',
    text: 'text-pink-400',
    dot: 'bg-pink-400',
    glow: 'shadow-[0_0_30px_rgba(236,72,153,0.3)]',
    line: 'from-pink-500 to-pink-400',
    badge: 'bg-pink-500/20 text-pink-300',
    bulletDot: 'bg-pink-400/60',
  },
};

export function RoadmapTile({
  index,
  title,
  shortTitle,
  description,
  bulletPoints,
  icon,
  color,
  isLeft,
  totalSteps,
}: RoadmapTileProps) {
  const [isOpen, setIsOpen] = useState(false);
  const c = colorMap[color];
  const stepNumber = String(index + 1).padStart(2, '0');

  return (
    <motion.div
      className={`
        relative flex items-center w-full
        ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}
        flex-row
      `}
      initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* ---- Tile Card ---- */}
      <div className={`w-full md:w-[calc(50%-40px)] ${isLeft ? 'md:pr-0' : 'md:pl-0'}`}>
        <motion.div
          className={`
            relative rounded-2xl border backdrop-blur-xl cursor-pointer
            transition-all duration-500 overflow-hidden
            ${c.border}
            ${isOpen ? `${c.borderActive} ${c.glow}` : 'hover:border-white/20'}
            bg-gradient-to-br ${c.gradient}
            bg-white/[0.03]
          `}
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.995 }}
          layout
        >
          {/* Header */}
          <div className="flex items-center gap-4 p-5">
            {/* Step badge */}
            <div className={`
              flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-2xl
              bg-white/[0.06] border border-white/10
            `}>
              {icon}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className={`text-xs font-mono font-bold ${c.text} opacity-80`}>
                  STEP {stepNumber}
                </span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${c.badge}`}>
                  {shortTitle}
                </span>
              </div>
              <h3 className="text-white font-semibold text-base leading-tight truncate">
                {title}
              </h3>
            </div>

            {/* Expand icon */}
            <motion.div
              className="flex-shrink-0 w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center"
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className={c.text}>
                <path d="M3 5L7 9L11 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.div>
          </div>

          {/* Collapsible Content */}
          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="px-5 pb-5 pt-0">
                  {/* Divider */}
                  <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-4" />

                  {/* Description */}
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    {description}
                  </p>

                  {/* Bullet points */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {bulletPoints.map((point, i) => (
                      <motion.div
                        key={i}
                        className="flex items-center gap-2.5"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05, duration: 0.3 }}
                      >
                        <div className={`w-1.5 h-1.5 rounded-full ${c.bulletDot} flex-shrink-0`} />
                        <span className="text-gray-300 text-sm">{point}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* ---- Center Timeline Dot ---- */}
      <div className="hidden md:flex flex-shrink-0 w-20 justify-center relative z-10">
        <motion.div
          className={`
            w-10 h-10 rounded-full flex items-center justify-center
            border-2 ${isOpen ? c.borderActive : 'border-white/20'}
            ${isOpen ? c.glow : ''}
            bg-[#0a0a0f] transition-all duration-500
          `}
          whileInView={{ scale: [0.5, 1.1, 1] }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <span className={`text-xs font-mono font-bold ${c.text}`}>{stepNumber}</span>
        </motion.div>
      </div>

      {/* ---- Empty space on opposite side ---- */}
      <div className="hidden md:block w-[calc(50%-40px)]" />
    </motion.div>
  );
}

export default RoadmapTile;
