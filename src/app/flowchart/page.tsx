'use client';

import React from 'react';
import { Flowchart, ExportButtons } from '@/components/ui';

export default function FlowchartPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      {/* Title */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold heading-gradient mb-2">
          AI Brain Glioma Pipeline
        </h1>
        <p className="text-gray-400">Complete flowchart for export</p>
      </div>

      {/* Flowchart Container */}
      <div 
        id="flowchart-export-standalone"
        className="glass-card p-8 max-w-2xl w-full"
      >
        <Flowchart />
      </div>

      {/* Export Buttons */}
      <div className="mt-8">
        <ExportButtons targetElementId="flowchart-export-standalone" />
      </div>

      {/* Back link */}
      <a 
        href="/" 
        className="mt-8 text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-2"
      >
        <span>←</span>
        <span>Back to Pipeline</span>
      </a>
    </div>
  );
}
