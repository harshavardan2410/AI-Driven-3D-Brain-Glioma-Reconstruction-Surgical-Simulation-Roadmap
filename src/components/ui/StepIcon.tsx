'use client';

import React, { memo } from 'react';

// Professional SVG icons for each pipeline step (no emojis)
const iconPaths: Record<string, React.ReactNode> = {
  // Brain overview
  brain: (
    <path d="M12 2C9.5 2 7.5 3.5 6.8 5.5C5.2 5.9 4 7.3 4 9c0 1.5.8 2.8 2 3.5V14c0 2 1 3.5 2.5 4.3C9.5 19.3 10.5 20 12 20s2.5-.7 3.5-1.7C17 17.5 18 16 18 14v-1.5c1.2-.7 2-2 2-3.5 0-1.7-1.2-3.1-2.8-3.5C16.5 3.5 14.5 2 12 2zM12 4c1.7 0 3 1 3.6 2.4.2.4.6.6 1 .6h.2C18 7.2 19 8 19 9c0 .8-.5 1.5-1.2 1.8-.4.2-.8.6-.8 1.1V14c0 1.3-.7 2.5-1.7 3.2-.8.6-1.8 1-2.8 1h-.1M12 4c-1.7 0-3 1-3.6 2.4-.2.4-.6.6-1 .6H7.2C6 7.2 5 8 5 9c0 .8.5 1.5 1.2 1.8.4.2.8.6.8 1.1V14c0 1.3.7 2.5 1.7 3.2.8.6 1.8 1 2.8 1M12 10v6M9 12h6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  ),
  // Clinical / medical cross
  clinical: (
    <>
      <path d="M9 3H15V8H20V14H15V21H9V14H4V8H9V3Z" strokeWidth="1.5" strokeLinejoin="round" />
    </>
  ),
  // MRI / scan signal
  mri: (
    <>
      <circle cx="12" cy="12" r="3" strokeWidth="1.5" />
      <path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  // Gear / preprocessing
  gear: (
    <path d="M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  ),
  // Neural network / training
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
  // Inference / lightning bolt
  inference: (
    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" strokeWidth="1.5" strokeLinejoin="round" />
  ),
  // Target / segmentation
  target: (
    <>
      <circle cx="12" cy="12" r="9" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="5" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </>
  ),
  // 3D cube / reconstruction
  cube: (
    <>
      <path d="M12 2l8 4.5v9L12 20l-8-4.5v-9L12 2z" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M12 11L4 6.5M12 11l8-4.5M12 11v9" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  // Chart / volume analysis
  chart: (
    <>
      <path d="M3 3v18h18" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 16l4-6 4 4 5-8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  // Checkmark circle / clinical output
  check: (
    <>
      <circle cx="12" cy="12" r="9" strokeWidth="1.5" />
      <path d="M8 12l3 3 5-6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  // ===== PHASE 2 ICONS =====
  // Export / download mesh
  'export': (
    <>
      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="7 10 12 15 17 10" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="12" y1="15" x2="12" y2="3" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  // Blender / 3D viewport
  blender: (
    <>
      <rect x="2" y="3" width="20" height="14" rx="2" strokeWidth="1.5" />
      <path d="M8 21h8M12 17v4" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M7 10l5-4 5 4-5 4z" strokeWidth="1.2" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="1" fill="currentColor" />
    </>
  ),
  // Robotic arm / manipulator
  'robot-arm': (
    <>
      <rect x="8" y="18" width="8" height="3" rx="1" strokeWidth="1.5" />
      <path d="M12 18v-3" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="12" cy="13" r="1.5" strokeWidth="1.5" />
      <path d="M12 11.5V8" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="12" cy="6.5" r="1.5" strokeWidth="1.5" />
      <path d="M12 5V3" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 3l3 1.5M12 3l-3 1.5" strokeWidth="1.2" strokeLinecap="round" />
    </>
  ),
  // Encoder / rotary sensor
  encoder: (
    <>
      <circle cx="12" cy="12" r="8" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="3" strokeWidth="1.5" />
      <path d="M12 4v5M12 15v5M4 12h5M15 12h5" strokeWidth="1" strokeLinecap="round" />
      <path d="M6.34 6.34l3.54 3.54M14.12 14.12l3.54 3.54" strokeWidth="1" strokeLinecap="round" />
    </>
  ),
  // Microchip / MCU
  chip: (
    <>
      <rect x="6" y="6" width="12" height="12" rx="1" strokeWidth="1.5" />
      <rect x="9" y="9" width="6" height="6" rx="0.5" strokeWidth="1" />
      <path d="M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3" strokeWidth="1.2" strokeLinecap="round" />
    </>
  ),
  // Serial / USB connection
  serial: (
    <>
      <path d="M4 12h3M17 12h3" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="7" y="8" width="4" height="8" rx="1" strokeWidth="1.5" />
      <rect x="13" y="8" width="4" height="8" rx="1" strokeWidth="1.5" />
      <path d="M11 10h2M11 12h2M11 14h2" strokeWidth="1" strokeLinecap="round" />
    </>
  ),
  // Bridge / interface
  bridge: (
    <>
      <path d="M4 18V6a2 2 0 012-2h2" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M20 18V6a2 2 0 00-2-2h-2" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M8 8h8M8 12h8M8 16h8" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="4" cy="18" r="1.5" strokeWidth="1.2" />
      <circle cx="20" cy="18" r="1.5" strokeWidth="1.2" />
    </>
  ),
  // Sync / bidirectional arrows
  sync: (
    <>
      <path d="M4 12h16" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M16 8l4 4-4 4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 6h16" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M8 2l-4 4 4 4" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 18h16" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M16 14l4 4-4 4" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  // Knife / cutting tool
  knife: (
    <>
      <path d="M14.5 3.5L3 15l3 3 11.5-11.5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14.5 3.5l3-1 3 3-1 3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 13l4 4" strokeWidth="1.2" strokeLinecap="round" />
    </>
  ),
  // Planning / clipboard with checkmarks
  planning: (
    <>
      <path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="8" y="2" width="8" height="4" rx="1" strokeWidth="1.5" />
      <path d="M9 12l2 2 4-4M9 16l2 2 4-4" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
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

// Mapping from pipeline stage id to icon name
export const stageIconMap: Record<string, string> = {
  // Phase 1
  'hero': 'brain',
  'clinical-problem': 'clinical',
  'mri-acquisition': 'mri',
  'preprocessing': 'gear',
  'model-training': 'network',
  'model-inference': 'inference',
  'segmentation': 'target',
  'reconstruction': 'cube',
  'volume-analysis': 'chart',
  'clinical-output': 'check',
  // Phase 2
  'p2-export-mesh': 'export',
  'p2-load-blender': 'blender',
  'p2-manipulator': 'robot-arm',
  'p2-encoders': 'encoder',
  'p2-microcontroller': 'chip',
  'p2-serial': 'serial',
  'p2-blendxserial': 'bridge',
  'p2-virtual-control': 'sync',
  'p2-tumor-cutting': 'knife',
  'p2-surgical-planning': 'planning',
};

export default StepIcon;
