'use client';

import React, { memo } from 'react';

const iconPaths: Record<string, React.ReactNode> = {
  brain: (
    <path d="M12 2C9.5 2 7.5 3.5 6.8 5.5C5.2 5.9 4 7.3 4 9c0 1.5.8 2.8 2 3.5V14c0 2 1 3.5 2.5 4.3C9.5 19.3 10.5 20 12 20s2.5-.7 3.5-1.7C17 17.5 18 16 18 14v-1.5c1.2-.7 2-2 2-3.5 0-1.7-1.2-3.1-2.8-3.5C16.5 3.5 14.5 2 12 2zM12 4c1.7 0 3 1 3.6 2.4.2.4.6.6 1 .6h.2C18 7.2 19 8 19 9c0 .8-.5 1.5-1.2 1.8-.4.2-.8.6-.8 1.1V14c0 1.3-.7 2.5-1.7 3.2-.8.6-1.8 1-2.8 1h-.1M12 4c-1.7 0-3 1-3.6 2.4-.2.4-.6.6-1 .6H7.2C6 7.2 5 8 5 9c0 .8.5 1.5 1.2 1.8.4.2.8.6.8 1.1V14c0 1.3.7 2.5 1.7 3.2.8.6 1.8 1 2.8 1M12 10v6M9 12h6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  ),
  clinical: (
    <path d="M9 3H15V8H20V14H15V21H9V14H4V8H9V3Z" strokeWidth="1.5" strokeLinejoin="round" />
  ),
  mri: (
    <>
      <circle cx="12" cy="12" r="3" strokeWidth="1.5" />
      <path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  gear: (
    <path d="M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  ),
  network: (
    <>
      <circle cx="6" cy="6" r="2" strokeWidth="1.5" />
      <circle cx="18" cy="6" r="2" strokeWidth="1.5" />
      <circle cx="6" cy="18" r="2" strokeWidth="1.5" />
      <circle cx="18" cy="18" r="2" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="2.5" strokeWidth="1.5" />
      <path d="M7.8 7.5l2.7 3M13.5 10.5l2.7-3M7.8 16.5l2.7-3M13.5 13.5l2.7 3" strokeWidth="1.2" strokeLinecap="round" />
    </>
  ),
  inference: (
    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" strokeWidth="1.5" strokeLinejoin="round" />
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="5" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </>
  ),
  cube: (
    <>
      <path d="M12 2l8 4.5v9L12 20l-8-4.5v-9L12 2z" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M12 11L4 6.5M12 11l8-4.5M12 11v9" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  chart: (
    <>
      <path d="M3 3v18h18" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 16l4-6 4 4 5-8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="9" strokeWidth="1.5" />
      <path d="M8 12l3 3 5-6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  scene: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" strokeWidth="1.5" />
      <path d="M8 20h8M12 16v4" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M7 10l5-3 5 3-5 3z" strokeWidth="1.2" strokeLinejoin="round" />
    </>
  ),
  tracking: (
    <>
      <rect x="4" y="6" width="10" height="8" rx="1.5" strokeWidth="1.5" />
      <path d="M14 8.5c2 .2 3.5 1.9 3.5 3.9S16 16.1 14 16.3" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="9" cy="10" r="1.5" strokeWidth="1.2" />
      <path d="M6 18l2-2h8l2 2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  fusion: (
    <>
      <circle cx="8" cy="12" r="3" strokeWidth="1.5" />
      <circle cx="16" cy="12" r="3" strokeWidth="1.5" />
      <path d="M10.5 10.2l3-3M10.5 13.8l3 3" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M12 5v2M12 17v2" strokeWidth="1.2" strokeLinecap="round" />
    </>
  ),
  udp: (
    <>
      <path d="M4 8h10" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M10 4l4 4-4 4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M20 16H10" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M14 12l-4 4 4 4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  buffer: (
    <>
      <rect x="5" y="5" width="10" height="10" rx="1.5" strokeWidth="1.5" />
      <rect x="9" y="9" width="10" height="10" rx="1.5" strokeWidth="1.5" />
      <path d="M12 8v4M12 12h4" strokeWidth="1.2" strokeLinecap="round" />
    </>
  ),
  exoskeleton: (
    <>
      <path d="M8 19v-5l3-3 2-4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 7l2 1 2 4v4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="13" cy="7" r="1.6" strokeWidth="1.5" />
      <circle cx="11" cy="11" r="1.3" strokeWidth="1.2" />
      <circle cx="17" cy="12" r="1.3" strokeWidth="1.2" />
    </>
  ),
  physics: (
    <>
      <circle cx="9" cy="12" r="4" strokeWidth="1.5" />
      <path d="M13 12h7" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M17 8l3 4-3 4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 8v8" strokeWidth="1.2" strokeLinecap="round" />
    </>
  ),
  gpu: (
    <>
      <rect x="6" y="6" width="12" height="12" rx="1.5" strokeWidth="1.5" />
      <path d="M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M11 9l-1 3h2l-1 3 3-4h-2l1-2" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  feedback: (
    <>
      <path d="M12 20c4 0 7-2.8 7-6.4S16 7 12 7 5 9.8 5 13.6 8 20 12 20z" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M12 7V4M9 4h6" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M9.5 12.5h5M10.5 15h3" strokeWidth="1.2" strokeLinecap="round" />
    </>
  ),
  simulation: (
    <>
      <path d="M6 4h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2z" strokeWidth="1.5" />
      <path d="M8 15l2.5-3 2 2 3.5-5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 9h.01M12 9h.01M16 9h.01" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
};

interface StepIconProps {
  name: string;
  className?: string;
  size?: number;
}

export const StepIcon = memo(function StepIcon({ name, className = '', size = 24 }: StepIconProps) {
  const icon = iconPaths[name];
  if (!icon) return null;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      className={className}
    >
      {icon}
    </svg>
  );
});

export const stageIconMap: Record<string, string> = {
  hero: 'brain',
  'clinical-problem': 'clinical',
  'mri-acquisition': 'mri',
  preprocessing: 'gear',
  'model-training': 'network',
  'model-inference': 'inference',
  segmentation: 'target',
  reconstruction: 'cube',
  'volume-analysis': 'chart',
  'clinical-output': 'check',
  'p2-scene-init': 'scene',
  'p2-python-bridge': 'tracking',
  'p2-sensor-fusion': 'fusion',
  'p2-udp-stream': 'udp',
  'p2-unity-ingest': 'buffer',
  'p2-exoskeleton-map': 'exoskeleton',
  'p2-physics-engine': 'physics',
  'p2-gpu-effects': 'gpu',
  'p2-feedback-loop': 'feedback',
  'p2-clinical-sim': 'simulation',
};

export default StepIcon;
