// ===== Application Constants =====

export const APP_CONFIG = {
  title: '3D Brain Glioma Segmentation using nnUNetv2 ResEnc',
  subtitle: '& Exoskeleton-Driven Surgical Simulation',
  version: '1.0.0',
  author: 'Brain Tumor Research Team'
};

// ===== Animation Constants =====

export const ANIMATION = {
  // Scroll animation
  scrollEase: 0.1,
  scrollDuration: 1.2,
  
  // Section transitions
  sectionFadeIn: 0.8,
  sectionFadeOut: 0.4,
  
  // 3D animations
  brainRotationSpeed: 0.001,
  mriSlideInDuration: 1.5,
  tumorGlowPulse: 2,
  
  // UI animations
  cardHoverScale: 1.02,
  buttonHoverLift: -2,
  arrowBounceHeight: 15
};

// ===== Colors =====

export const COLORS = {
  // Primary palette
  cyan: '#00d4ff',
  purple: '#a855f7',
  pink: '#ec4899',
  
  // Background
  background: '#0a0a0f',
  foreground: '#ededed',
  
  // Glassmorphism
  glassBg: 'rgba(255, 255, 255, 0.05)',
  glassBorder: 'rgba(255, 255, 255, 0.1)',
  
  // 3D colors
  brainColor: '#e8d5c4',
  tumorCore: '#ff4757',
  tumorEdema: '#ffa502',
  tumorEnhancing: '#ff6348',
  
  // MRI modality colors
  mriT1: '#4CAF50',
  mriT1CE: '#2196F3',
  mriT2: '#FF9800',
  mriFLAIR: '#E91E63'
};

// ===== Breakpoints =====

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536
};

// ===== 3D Scene Configuration =====

export const SCENE_CONFIG = {
  camera: {
    fov: 50,
    near: 0.1,
    far: 1000,
    position: [0, 0, 5] as [number, number, number]
  },
  lighting: {
    ambientIntensity: 0.4,
    directionalIntensity: 0.8,
    directionalPosition: [5, 5, 5] as [number, number, number]
  },
  brain: {
    scale: 1.5,
    initialRotation: [0, 0, 0] as [number, number, number]
  },
  postProcessing: {
    bloomIntensity: 0.5,
    bloomThreshold: 0.8,
    bloomSmoothing: 0.3
  }
};

// ===== Export Configuration =====

export const EXPORT_CONFIG = {
  png: {
    scale: 2,
    backgroundColor: '#0a0a0f'
  },
  pdf: {
    format: 'a4' as const,
    orientation: 'landscape' as const,
    margin: 20
  },
  video: {
    frameRate: 30,
    duration: 15000, // 15 seconds
    mimeType: 'video/webm'
  }
};

// ===== Section IDs =====

export const SECTION_IDS = [
  'hero',
  'clinical-problem',
  'mri-acquisition',
  'preprocessing',
  'model-training',
  'model-inference',
  'segmentation',
  'reconstruction',
  'volume-analysis',
  'clinical-output',
  'flowchart'
] as const;

export type SectionId = typeof SECTION_IDS[number];
