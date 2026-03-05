// ===== Pipeline Types =====

export interface PipelineStage {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  description: string;
  bulletPoints: string[];
  phase: 1 | 2;
  icon: string;
  color: 'cyan' | 'purple' | 'pink';
}

export interface AnimationConfig {
  brainRotation: { x: number; y: number; z: number };
  mriSlicesVisible: boolean;
  mriSlicesInBrain: boolean;
  tumorVisible: boolean;
  tumorGlowing: boolean;
  tumorMeshVisible: boolean;
  volumeDisplayed: boolean;
  cameraPosition: { x: number; y: number; z: number };
}

export interface PipelineContextType {
  currentStage: number;
  setCurrentStage: (stage: number) => void;
  scrollProgress: number;
  setScrollProgress: (progress: number) => void;
  isAnimating: boolean;
  setIsAnimating: (animating: boolean) => void;
  stages: PipelineStage[];
}

export interface AnimationContextType {
  globalProgress: number;
  setGlobalProgress: (progress: number) => void;
  isRecording: boolean;
  setIsRecording: (recording: boolean) => void;
  animationConfigs: Record<string, AnimationConfig>;
}

// ===== Export Types =====

export interface ExportOptions {
  format: 'png' | 'pdf' | 'video';
  quality: 'high' | 'medium' | 'low';
  includeFlowchart: boolean;
}

export interface RecordingState {
  isRecording: boolean;
  progress: number;
  duration: number;
}

// ===== 3D Types =====

export interface BrainModelProps {
  scrollProgress: number;
  currentStage: number;
}

export interface MRISliceData {
  id: string;
  modality: 'T1' | 'T1CE' | 'T2' | 'FLAIR';
  color: string;
  position: [number, number, number];
  rotation: [number, number, number];
}

export interface TumorData {
  position: [number, number, number];
  scale: [number, number, number];
  volume: number;
  volumeUnit: string;
}

// ===== Component Props =====

export interface SectionProps {
  id: string;
  isActive: boolean;
  onInView: () => void;
}

export interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glowOnHover?: boolean;
}

export interface ScrollDownArrowProps {
  targetId: string;
  className?: string;
}

export interface FlowchartNodeProps {
  title: string;
  isActive?: boolean;
  description?: string;
}
