import { PipelineStage } from '@/types';

export const phase2ExosystemStages: PipelineStage[] = [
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

export const phase2StateLabels: Record<number, string> = {
  0: 'Initializing Unity surgical scene...',
  1: 'Activating dual-mode Python tracking...',
  2: 'Fusing ArUco, MediaPipe, and Xsens...',
  3: 'Streaming 6DoF packets over UDP...',
  4: 'Swapping latest samples into Unity...',
  5: 'Solving exoskeleton mapping and IK...',
  6: 'Running localized tissue physics...',
  7: 'Rendering GPU bleeding and surface FX...',
  8: 'Closing the haptic feedback loop...',
  9: 'Clinical rehearsal environment ready.'
};

export const phase2PhaseLabels: Record<'cyan' | 'purple' | 'pink', string> = {
  cyan: 'Scene & Tracking',
  purple: 'Fusion & Runtime',
  pink: 'Interaction & Feedback'
};
