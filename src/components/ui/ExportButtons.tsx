'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useExportPNG, useExportPDF, useExportVideo } from '@/hooks/useExport';

interface ExportButtonsProps {
  targetElementId: string;
  className?: string;
}

export function ExportButtons({ targetElementId, className = '' }: ExportButtonsProps) {
  const { exportToPNG, isExporting: isPNGExporting } = useExportPNG();
  const { exportToPDF, isExporting: isPDFExporting } = useExportPDF();
  const { startRecording, stopRecording, isRecording, progress } = useExportVideo();

  const handlePNGExport = () => {
    exportToPNG(targetElementId);
  };

  const handlePDFExport = () => {
    exportToPDF(targetElementId);
  };

  const handleVideoRecord = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  return (
    <motion.div
      className={`flex flex-wrap gap-3 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
    >
      {/* PNG Export */}
      <motion.button
        className="btn-secondary flex items-center gap-2"
        onClick={handlePNGExport}
        disabled={isPNGExporting}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {isPNGExporting ? (
          <span className="loading-spinner w-4 h-4"></span>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="M21 15l-5-5L5 21" />
          </svg>
        )}
        <span>Export PNG</span>
      </motion.button>

      {/* PDF Export */}
      <motion.button
        className="btn-secondary flex items-center gap-2"
        onClick={handlePDFExport}
        disabled={isPDFExporting}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {isPDFExporting ? (
          <span className="loading-spinner w-4 h-4"></span>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <path d="M14 2v6h6" />
            <path d="M16 13H8" />
            <path d="M16 17H8" />
            <path d="M10 9H8" />
          </svg>
        )}
        <span>Export PDF</span>
      </motion.button>

      {/* Video Recording */}
      <motion.button
        className={`flex items-center gap-2 ${isRecording ? 'btn-primary' : 'btn-secondary'}`}
        onClick={handleVideoRecord}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {isRecording ? (
          <>
            <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
            <span>Stop Recording ({Math.round(progress)}%)</span>
          </>
        ) : (
          <>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="23 7 16 12 23 17 23 7" />
              <rect x="1" y="5" width="15" height="14" rx="2" />
            </svg>
            <span>Record Video</span>
          </>
        )}
      </motion.button>
    </motion.div>
  );
}

export default ExportButtons;
