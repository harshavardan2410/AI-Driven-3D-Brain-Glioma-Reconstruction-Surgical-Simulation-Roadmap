import { PipelineStage, AnimationConfig, MRISliceData, TumorData } from '@/types';

// ===== Pipeline Stages Data =====

export const pipelineStages: PipelineStage[] = [
  {
    id: 'hero',
    number: 0,
    title: '3D Brain Glioma Segmentation using nnU-Net v2 & 3-DOF Manipulator Surgical Simulation',
    shortTitle: 'Overview',
    description: 'An AI-powered pipeline for brain glioma segmentation using nnU-Net v2 & 3-DOF manipulator surgical simulation.',
    bulletPoints: [
      'nnU-Net v2 tumor segmentation',
      '3D reconstruction from MRI',
      'Volume quantification',
      '3-DOF manipulator surgical simulation (Phase 2)'
    ],
    phase: 1,
    icon: '🧠',
    color: 'cyan'
  },
  {
    id: 'clinical-problem',
    number: 1,
    title: 'Clinical Problem',
    shortTitle: 'Problem',
    description: 'Doctors analyze MRI scans manually, which is time-consuming and error-prone.',
    bulletPoints: [
      'Many MRI slices (150+)',
      'Manual tumor outlining',
      'Difficult 3D visualization',
      'Hard to track tumor growth'
    ],
    phase: 1,
    icon: '⚕️',
    color: 'cyan'
  },
  {
    id: 'mri-acquisition',
    number: 2,
    title: 'MRI Data Acquisition',
    shortTitle: 'MRI Input',
    description: 'Multi-modal MRI input provides comprehensive brain imaging data.',
    bulletPoints: [
      'T1-weighted imaging',
      'T1CE (contrast-enhanced)',
      'T2-weighted imaging',
      'FLAIR sequences'
    ],
    phase: 1,
    icon: '📡',
    color: 'cyan'
  },
  {
    id: 'preprocessing',
    number: 3,
    title: 'Preprocessing',
    shortTitle: 'Preprocessing',
    description: 'MRI normalization & skull stripping (HD-BET) to remove non-brain tissues, followed by nnUNetv2 data preparation for optimal model performance.',
    bulletPoints: [
      'HD-BET skull stripping',
      'Intensity normalization',
      'Dataset fingerprinting',
      'Resampling to uniform spacing',
      'Brain region cropping',
      'Patch extraction'
    ],
    phase: 1,
    icon: '⚙️',
    color: 'purple'
  },
  {
    id: 'model-training',
    number: 4,
    title: 'Model Training',
    shortTitle: 'Training',
    description: '3D U-Net architecture trained with state-of-the-art techniques.',
    bulletPoints: [
      '3D U-Net architecture',
      'Dice + Cross Entropy loss',
      '5-fold cross validation',
      'Data augmentation'
    ],
    phase: 1,
    icon: '🤖',
    color: 'purple'
  },
  {
    id: 'model-inference',
    number: 5,
    title: 'Model Inference',
    shortTitle: 'Inference',
    description: 'Robust prediction through model ensembling and test-time augmentation.',
    bulletPoints: [
      'Model ensembling',
      'Test time augmentation',
      'Sliding window inference',
      'Post-processing'
    ],
    phase: 1,
    icon: '🔮',
    color: 'purple'
  },
  {
    id: 'segmentation',
    number: 6,
    title: 'Tumor Segmentation',
    shortTitle: 'Segmentation',
    description: 'Precise tumor boundary detection and region classification.',
    bulletPoints: [
      'Enhancing tumor core',
      'Tumor core',
      'Whole tumor region',
      'Peritumoral edema'
    ],
    phase: 1,
    icon: '🎯',
    color: 'pink'
  },
  {
    id: 'reconstruction',
    number: 7,
    title: '3D Tumor Reconstruction',
    shortTitle: '3D Reconstruction',
    description: 'Generate 3D mesh from segmentation mask for visualization.',
    bulletPoints: [
      'Marching cubes algorithm',
      'Surface smoothing',
      'Mesh optimization',
      'Multi-region rendering'
    ],
    phase: 1,
    icon: '🏔️',
    color: 'pink'
  },
  {
    id: 'volume-analysis',
    number: 8,
    title: 'Volume Analysis',
    shortTitle: 'Analysis',
    description: 'Quantitative analysis of tumor volume and longitudinal tracking.',
    bulletPoints: [
      'Tumor volume calculation',
      'Region-wise metrics',
      'Longitudinal comparison',
      'Growth rate estimation'
    ],
    phase: 1,
    icon: '📊',
    color: 'pink'
  },
  {
    id: 'clinical-output',
    number: 9,
    title: 'Clinical Output',
    shortTitle: 'Output',
    description: 'Comprehensive clinical decision support for physicians.',
    bulletPoints: [
      'Automatic tumor segmentation',
      '3D tumor visualization',
      'Accurate volume measurement',
      'Tumor progression monitoring'
    ],
    phase: 1,
    icon: '✅',
    color: 'cyan'
  }
];

// ===== Phase 2 Pipeline Stages =====

export const phase2Stages: PipelineStage[] = [
  {
    id: 'p2-export-mesh',
    number: 1,
    title: 'Export 3D Brain + Tumor Mesh',
    shortTitle: 'Export Mesh',
    description: 'Export the reconstructed 3D brain and tumor model in standard mesh formats for simulation.',
    bulletPoints: [
      'STL mesh export',
      'OBJ format support',
      'GLB/glTF export',
      'Preserves tumor boundaries'
    ],
    phase: 2,
    icon: 'export',
    color: 'cyan'
  },
  {
    id: 'p2-load-blender',
    number: 2,
    title: 'Load Model into Blender',
    shortTitle: 'Blender Scene',
    description: 'Import the 3D brain model into Blender to set up the 3-DOF manipulator surgical simulation scene.',
    bulletPoints: [
      'Blender 3D environment',
      'Surgical scene setup',
      'Material assignment',
      'Collision mesh generation'
    ],
    phase: 2,
    icon: 'blender',
    color: 'cyan'
  },
  {
    id: 'p2-manipulator',
    number: 3,
    title: '3-DOF Surgical Manipulator',
    shortTitle: 'Manipulator',
    description: 'A 3-degree-of-freedom manipulator designed for precise surgical tool control across X, Y & Z rotations.',
    bulletPoints: [
      'DOF 1 — Base rotation (X-axis)',
      'DOF 2 — Arm joint (Y-axis)',
      'DOF 3 — Knife rotation (Z-axis)'
    ],
    phase: 2,
    icon: 'robot-arm',
    color: 'purple'
  },
  {
    id: 'p2-encoders',
    number: 4,
    title: 'Rotary Encoders Measure Joint Angles',
    shortTitle: 'Encoders',
    description: 'High-precision rotary encoders capture real-time joint angle data from each DOF.',
    bulletPoints: [
      'Incremental encoders',
      'Angular position sensing',
      'Real-time sampling',
      'Sub-degree precision'
    ],
    phase: 2,
    icon: 'encoder',
    color: 'purple'
  },
  {
    id: 'p2-microcontroller',
    number: 5,
    title: 'Microcontroller Processing',
    shortTitle: 'Micro Controller Unit',
    description: 'Convert raw encoder angles into structured motion data for serial transmission.',
    bulletPoints: [
      'Angle-to-motion conversion',
      'Real-time processing',
      'Data packet formatting',
      'Noise filtering'
    ],
    phase: 2,
    icon: 'chip',
    color: 'purple'
  },
  {
    id: 'p2-serial',
    number: 6,
    title: 'Serial Communication',
    shortTitle: 'Serial Link',
    description: 'USB/UART serial link transmits motion data from microcontroller to computer.',
    bulletPoints: [
      'USB / UART interface',
      'Low-latency transfer',
      'Bi-directional comms',
      'Error checking'
    ],
    phase: 2,
    icon: 'serial',
    color: 'pink'
  },
  {
    id: 'p2-blendxserial',
    number: 7,
    title: 'BlendXSerial Interface',
    shortTitle: 'BlendXSerial',
    description: 'Custom interface that maps incoming serial data to the Blender armature for real-time control.',
    bulletPoints: [
      'Serial → Blender bridge',
      'Armature bone mapping',
      'Coordinate transform',
      'Latency compensation'
    ],
    phase: 2,
    icon: 'bridge',
    color: 'pink'
  },
  {
    id: 'p2-virtual-control',
    number: 8,
    title: 'Virtual Manipulator Control',
    shortTitle: 'Virtual Sync',
    description: 'Real physical tool movements are mirrored in the 3D virtual surgical environment.',
    bulletPoints: [
      'Real ↔ virtual sync',
      'Joint angle mirroring',
      'Inverse kinematics',
      'Haptic feedback ready'
    ],
    phase: 2,
    icon: 'sync',
    color: 'pink'
  },
  {
    id: 'p2-tumor-cutting',
    number: 9,
    title: 'Real-Time Tumor Cutting Simulation',
    shortTitle: 'Cutting Simulation',
    description: 'Simulate tumor resection in real time using the synchronized virtual surgical knife.',
    bulletPoints: [
      'Boolean mesh cutting',
      'Real-time deformation',
      'Tissue interaction',
      'Visual feedback'
    ],
    phase: 2,
    icon: 'knife',
    color: 'cyan'
  },
  {
    id: 'p2-surgical-planning',
    number: 10,
    title: 'Pre-Operative Surgical Planning & Practice',
    shortTitle: 'Surgical Planning',
    description: 'Surgeons use the simulation for pre-operative planning, approach optimization, and practice.',
    bulletPoints: [
      'Approach planning',
      'Risk assessment',
      'Resection rehearsal',
      'Outcome prediction'
    ],
    phase: 2,
    icon: 'planning',
    color: 'cyan'
  }
];

// ===== Combined Flowchart Nodes (Phase 1 + Phase 2) =====

export const combinedFlowchartNodes = [
  // Phase 1
  { id: 'mri-data', label: 'MRI Data', phase: 1 as const },
  { id: 'ai-segmentation', label: 'AI Tumor Segmentation', phase: 1 as const },
  { id: '3d-reconstruction', label: '3D Tumor Reconstruction', phase: 1 as const },
  // Phase 2
  { id: 'export-model', label: 'Export 3D Brain Model', phase: 2 as const },
  { id: 'load-blender', label: 'Load Model in Blender', phase: 2 as const },
  { id: 'manipulator', label: '3-DOF Surgical Manipulator', phase: 2 as const },
  { id: 'encoder-data', label: 'Encoder Data Acquisition', phase: 2 as const },
  { id: 'mcu-processing', label: 'Microcontroller Processing', phase: 2 as const },
  { id: 'blendxserial', label: 'BlendXSerial Communication', phase: 2 as const },
  { id: 'virtual-sync', label: 'Virtual Tool Synchronization', phase: 2 as const },
  { id: 'tumor-cutting', label: 'Tumor Cutting Simulation', phase: 2 as const },
  { id: 'surgical-planning', label: 'Surgical Planning', phase: 2 as const },
];

// ===== Animation Configurations =====

export const animationConfigs: Record<string, AnimationConfig> = {
  'hero': {
    brainRotation: { x: 0, y: 0, z: 0 },
    mriSlicesVisible: false,
    mriSlicesInBrain: false,
    tumorVisible: false,
    tumorGlowing: false,
    tumorMeshVisible: false,
    volumeDisplayed: false,
    cameraPosition: { x: 0, y: 0, z: 5 }
  },
  'clinical-problem': {
    brainRotation: { x: 0, y: 0, z: 0 },
    mriSlicesVisible: true,
    mriSlicesInBrain: false,
    tumorVisible: false,
    tumorGlowing: false,
    tumorMeshVisible: false,
    volumeDisplayed: false,
    cameraPosition: { x: 0, y: 0, z: 5 }
  },
  'mri-acquisition': {
    brainRotation: { x: 0, y: 0.2, z: 0 },
    mriSlicesVisible: true,
    mriSlicesInBrain: false,
    tumorVisible: false,
    tumorGlowing: false,
    tumorMeshVisible: false,
    volumeDisplayed: false,
    cameraPosition: { x: 0, y: 0, z: 5 }
  },
  'preprocessing': {
    brainRotation: { x: 0, y: 0.5, z: 0 },
    mriSlicesVisible: true,
    mriSlicesInBrain: true,
    tumorVisible: false,
    tumorGlowing: false,
    tumorMeshVisible: false,
    volumeDisplayed: false,
    cameraPosition: { x: 0, y: 0, z: 4.5 }
  },
  'model-training': {
    brainRotation: { x: 0.1, y: 0.8, z: 0 },
    mriSlicesVisible: false,
    mriSlicesInBrain: true,
    tumorVisible: false,
    tumorGlowing: false,
    tumorMeshVisible: false,
    volumeDisplayed: false,
    cameraPosition: { x: 0, y: 0, z: 4 }
  },
  'model-inference': {
    brainRotation: { x: 0.1, y: 1.2, z: 0 },
    mriSlicesVisible: false,
    mriSlicesInBrain: true,
    tumorVisible: true,
    tumorGlowing: false,
    tumorMeshVisible: false,
    volumeDisplayed: false,
    cameraPosition: { x: 0, y: 0, z: 4 }
  },
  'segmentation': {
    brainRotation: { x: 0, y: 1.5, z: 0 },
    mriSlicesVisible: false,
    mriSlicesInBrain: true,
    tumorVisible: true,
    tumorGlowing: true,
    tumorMeshVisible: false,
    volumeDisplayed: false,
    cameraPosition: { x: 0.5, y: 0, z: 3.5 }
  },
  'reconstruction': {
    brainRotation: { x: 0, y: 2, z: 0 },
    mriSlicesVisible: false,
    mriSlicesInBrain: true,
    tumorVisible: true,
    tumorGlowing: true,
    tumorMeshVisible: true,
    volumeDisplayed: false,
    cameraPosition: { x: 0.5, y: 0, z: 3 }
  },
  'volume-analysis': {
    brainRotation: { x: 0.2, y: 2.5, z: 0 },
    mriSlicesVisible: false,
    mriSlicesInBrain: true,
    tumorVisible: true,
    tumorGlowing: true,
    tumorMeshVisible: true,
    volumeDisplayed: true,
    cameraPosition: { x: 0, y: 0, z: 3.5 }
  },
  'clinical-output': {
    brainRotation: { x: 0, y: 3.14, z: 0 },
    mriSlicesVisible: false,
    mriSlicesInBrain: true,
    tumorVisible: true,
    tumorGlowing: true,
    tumorMeshVisible: true,
    volumeDisplayed: true,
    cameraPosition: { x: 0, y: 0, z: 4 }
  }
};

// ===== MRI Slice Data =====

export const mriSlices: MRISliceData[] = [
  {
    id: 't1',
    modality: 'T1',
    color: '#4CAF50',
    position: [-2, 0.5, 0],
    rotation: [0, 0.3, 0]
  },
  {
    id: 't1ce',
    modality: 'T1CE',
    color: '#2196F3',
    position: [2, 0.5, 0],
    rotation: [0, -0.3, 0]
  },
  {
    id: 't2',
    modality: 'T2',
    color: '#FF9800',
    position: [-1.5, -0.5, 1],
    rotation: [0, 0.2, 0]
  },
  {
    id: 'flair',
    modality: 'FLAIR',
    color: '#E91E63',
    position: [1.5, -0.5, 1],
    rotation: [0, -0.2, 0]
  }
];

// ===== Tumor Data =====

export const tumorData: TumorData = {
  position: [0.3, 0.2, 0.1],
  scale: [0.4, 0.35, 0.3],
  volume: 23.7,
  volumeUnit: 'cm³'
};

// ===== Flowchart Data =====

export const flowchartNodes = [
  { id: 'clinical-problem', label: 'Clinical Problem', level: 0 },
  { id: 'mri-acquisition', label: 'MRI Acquisition', level: 1 },
  { id: 'preprocessing', label: 'Preprocessing', level: 2 },
  { id: 'model-training', label: 'Model Training', level: 3 },
  { id: 'model-inference', label: 'Model Inference', level: 4 },
  { id: 'segmentation', label: 'Tumor Segmentation', level: 5 },
  { id: 'reconstruction', label: '3D Reconstruction', level: 6 },
  { id: 'volume-analysis', label: 'Volume Analysis', level: 7 },
  { id: 'clinical-output', label: 'Clinical Output', level: 8 }
];

// ===== Helper Functions =====

export const getStageById = (id: string): PipelineStage | undefined => {
  return pipelineStages.find(stage => stage.id === id);
};

export const getAnimationConfig = (stageId: string): AnimationConfig => {
  return animationConfigs[stageId] || animationConfigs['hero'];
};

export const getStageIndex = (id: string): number => {
  return pipelineStages.findIndex(stage => stage.id === id);
};
