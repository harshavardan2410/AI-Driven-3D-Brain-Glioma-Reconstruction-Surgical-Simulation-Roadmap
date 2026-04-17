'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { usePipeline } from '@/context/PipelineContext';

export function Header() {
  const { currentStage, stages } = usePipeline();
  const currentStageName = stages[currentStage]?.shortTitle || 'Overview';

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2C9.5 2 7.5 3.5 6.8 5.5C5.2 5.9 4 7.3 4 9c0 1.5.8 2.8 2 3.5V14c0 2 1 3.5 2.5 4.3C9.5 19.3 10.5 20 12 20s2.5-.7 3.5-1.7C17 17.5 18 16 18 14v-1.5c1.2-.7 2-2 2-3.5 0-1.7-1.2-3.1-2.8-3.5C16.5 3.5 14.5 2 12 2zM12 10v6M9 12h6" /></svg>
          </div>
          <div className="hidden md:block">
            <div className="text-white font-semibold text-sm">Brain Glioma</div>
            <div className="text-gray-400 text-xs">nnUNetv2 ResEnc Pipeline</div>
          </div>
        </div>

        {/* Current Stage Indicator */}
        <div className="glass-card px-4 py-2 flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
          <span className="text-gray-300 text-sm">
            Stage {currentStage}: <span className="text-cyan-400">{currentStageName}</span>
          </span>
        </div>

        {/* Navigation dots */}
        <div className="hidden md:flex items-center gap-2">
          {stages.slice(0, 10).map((stage, index) => (
            <button
              key={stage.id}
              onClick={() => {
                document.getElementById(stage.id)?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentStage 
                  ? 'bg-cyan-400 w-6' 
                  : index < currentStage 
                    ? 'bg-cyan-400/50' 
                    : 'bg-gray-600'
              }`}
              title={stage.shortTitle}
            />
          ))}
        </div>
      </div>
    </motion.header>
  );
}

export default Header;
