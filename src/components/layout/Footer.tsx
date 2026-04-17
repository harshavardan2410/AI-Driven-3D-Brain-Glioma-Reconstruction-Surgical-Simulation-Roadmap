'use client';

import React, { memo } from 'react';
import { motion } from 'framer-motion';

export const Footer = memo(function Footer() {
  return (
    <motion.footer
      className="relative z-10 py-12 px-6"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="glass-card p-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2C9.5 2 7.5 3.5 6.8 5.5C5.2 5.9 4 7.3 4 9c0 1.5.8 2.8 2 3.5V14c0 2 1 3.5 2.5 4.3C9.5 19.3 10.5 20 12 20s2.5-.7 3.5-1.7C17 17.5 18 16 18 14v-1.5c1.2-.7 2-2 2-3.5 0-1.7-1.2-3.1-2.8-3.5C16.5 3.5 14.5 2 12 2zM12 10v6M9 12h6" />
                </svg>
              </div>
              <div>
                <div className="text-white font-semibold text-sm">3D Brain Glioma Segmentation - nnUNetv2 ResEnc</div>
                <div className="text-gray-500 text-xs">& Exoskeleton-Driven Surgical Simulation</div>
              </div>
            </div>
            <p className="text-gray-600 text-xs font-mono">Research Project</p>
          </div>
        </div>
      </div>
    </motion.footer>
  );
});

export default Footer;
