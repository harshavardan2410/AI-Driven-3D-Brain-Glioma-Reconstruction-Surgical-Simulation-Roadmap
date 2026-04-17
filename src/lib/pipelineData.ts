import { PipelineStage, AnimationConfig, MRISliceData, TumorData } from '@/types';

// ===== Pipeline Stages Data =====

export const pipelineStages: PipelineStage[] = [
  {
    id: 'hero',
    number: 0,
    title: '3D Brain Glioma Segmentation using nnUNetv2 ResEnc & Exoskeleton-Driven Surgical Simulation',
    shortTitle: 'Overview',
    description: 'An AI-powered pipeline for brain glioma segmentation using nnUNetv2 ResEnc trained on BraTS 2024 data and real-time exoskeleton-driven surgical simulation.',
    bulletPoints: [
      'nnUNetv2 ResEnc tumor segmentation',
      '3D reconstruction from MRI',
      'Volume quantification',
      'Exoskeleton-driven surgical simulation (Phase 2)'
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
    description: 'nnUNetv2 ResEnc architecture trained with state-of-the-art techniques on BraTS 2024.',
    bulletPoints: [
      'nnUNetv2 ResEnc architecture',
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
    id: 'p2-scene-init',
    number: 1,
    title: 'Unity Scene Initialization',
    shortTitle: 'Scene Init',
    description: 'Initialize the surgical scene in Unity using the locked Phase 1 outputs: brain mesh, tumor mesh, tumor boundaries, voxel spacing, and the shared spatial coordinate system.',
    bulletPoints: [
      'Brain mesh ingestion',
      'Tumor mesh ingestion',
      'Tumor boundary overlays',
      'Voxel spacing preserved'
    ],
    phase: 2,
    icon: 'scene',
    color: 'cyan'
  },
  {
    id: 'p2-python-bridge',
    number: 2,
    title: 'Python Tracking System (Dual Mode)',
    shortTitle: 'Tracking',
    description: 'A Python bridge runs two input modes: Surgical Mode uses ArUco plus Xsens, while Control Mode uses MediaPipe Hands plus Xsens wrist orientation.',
    bulletPoints: [
      'Webcam marker detection',
      'MediaPipe hand tracking',
      'Xsens MTi-630 stream',
      'Seamless mode switching'
    ],
    phase: 2,
    icon: 'tracking',
    color: 'cyan'
  },
  {
    id: 'p2-sensor-fusion',
    number: 3,
    title: 'Sensor Fusion + Pose Estimation',
    shortTitle: 'Fusion',
    description: 'A delayed-state EKF fuses ArUco position with high-rate Xsens motion for surgical mode, while localized Kalman filters stabilize thumb and index keypoints in control mode.',
    bulletPoints: [
      'Delayed-state EKF',
      '6DoF drift correction',
      'Localized finger filtering',
      'Stable pose continuity'
    ],
    phase: 2,
    icon: 'fusion',
    color: 'purple'
  },
  {
    id: 'p2-udp-stream',
    number: 4,
    title: 'UDP Streaming Layer',
    shortTitle: 'UDP',
    description: 'The Python bridge streams the latest mode, pose, velocity, pinch state, and timestamp to Unity at interactive rates with minimal latency.',
    bulletPoints: [
      '60-120 Hz transport',
      'Mode-aware packets',
      'Quaternion rotation',
      'Low-latency delivery'
    ],
    phase: 2,
    icon: 'udp',
    color: 'purple'
  },
  {
    id: 'p2-unity-ingest',
    number: 5,
    title: 'Unity Lock-Free Data Ingestion',
    shortTitle: 'Ingestion',
    description: 'Unity receives packets on a background thread, flushes the socket queue, and atomically swaps the newest sample into a double buffer for FixedUpdate.',
    bulletPoints: [
      'Background UDP receive',
      'Double buffering',
      'Interlocked.Exchange',
      'Zero per-frame allocations'
    ],
    phase: 2,
    icon: 'buffer',
    color: 'purple'
  },
  {
    id: 'p2-exoskeleton-map',
    number: 6,
    title: 'Exoskeleton Mapping Layer',
    shortTitle: 'Exoskeleton',
    description: 'Incoming fused motion is mapped onto an anatomically aligned exoskeleton rig and then routed either to a virtual scalpel or a thumb-index control hand.',
    bulletPoints: [
      'Joint angle extraction',
      'IK rig mapping',
      'Scalpel pose target',
      'Virtual hand target'
    ],
    phase: 2,
    icon: 'exoskeleton',
    color: 'purple'
  },
  {
    id: 'p2-physics-engine',
    number: 7,
    title: 'Physics + Interaction Engine',
    shortTitle: 'Physics',
    description: 'Surgical mode activates localized Obi fluid particles near the cortex, while control mode turns thumb and index motion into natural contact, grasp, and resistance interactions.',
    bulletPoints: [
      'Localized fluid activation',
      'Surface deformation',
      'Thumb/index colliders',
      'Depth-based resistance'
    ],
    phase: 2,
    icon: 'physics',
    color: 'pink'
  },
  {
    id: 'p2-gpu-effects',
    number: 8,
    title: 'GPU Bleeding + Surface Reconstruction',
    shortTitle: 'GPU FX',
    description: 'When the scalpel intersects tissue, compute shaders write directly into render textures while ObiFluidSurfaceMesher reconstructs a smooth localized surface from particles.',
    bulletPoints: [
      'Compute shader bleeding',
      'No CPU readback',
      'Marching-cubes meshing',
      'Localized surgical FX'
    ],
    phase: 2,
    icon: 'gpu',
    color: 'pink'
  },
  {
    id: 'p2-feedback-loop',
    number: 9,
    title: 'User Interaction + Feedback Loop',
    shortTitle: 'Feedback',
    description: 'Pinch depth, contact forces, and tool interactions drive resistance feedback to the exoskeleton so motion, perception, and visual response stay tightly coupled.',
    bulletPoints: [
      'Pinch strength mapping',
      'Force feedback channel',
      'Mode-aware control',
      'Low-latency response'
    ],
    phase: 2,
    icon: 'feedback',
    color: 'pink'
  },
  {
    id: 'p2-clinical-sim',
    number: 10,
    title: 'Real-Time Clinical Simulation',
    shortTitle: 'Simulation',
    description: 'Doctors rehearse safe, immersive, physics-based tumor interaction using natural arm motion, accurate 3D anatomy, and exoskeleton-assisted control.',
    bulletPoints: [
      '3D spatial rehearsal',
      'Safe procedure training',
      'Tumor relationship analysis',
      'Immersive practice loop'
    ],
    phase: 2,
    icon: 'simulation',
    color: 'pink'
  }
];

// ===== Combined Flowchart Nodes (Phase 1 + Phase 2) =====

export const combinedFlowchartNodes = [
  // Phase 1
  { id: 'mri-data', label: 'MRI Data', phase: 1 as const },
  { id: 'ai-segmentation', label: 'AI Tumor Segmentation', phase: 1 as const },
  { id: '3d-reconstruction', label: '3D Tumor Reconstruction', phase: 1 as const },
  // Phase 2
  { id: 'export-model', label: 'Unity Scene Initialization', phase: 2 as const },
  { id: 'load-blender', label: 'Python Tracking (Dual Mode)', phase: 2 as const },
  { id: 'exoskeleton-hand', label: 'Sensor Fusion (Delayed-State EKF)', phase: 2 as const },
  { id: 'encoder-data', label: 'UDP Streaming Layer', phase: 2 as const },
  { id: 'mcu-processing', label: 'Unity Lock-Free UDP Ingestion', phase: 2 as const },
  { id: 'blendxserial', label: 'Exoskeleton Mapping Layer', phase: 2 as const },
  { id: 'virtual-sync', label: 'Physics + Interaction Engine', phase: 2 as const },
  { id: 'tumor-cutting', label: 'GPU Bleeding + Surface Reconstruction', phase: 2 as const },
  { id: 'surgical-planning', label: 'Feedback Loop + Clinical Simulation', phase: 2 as const },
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
