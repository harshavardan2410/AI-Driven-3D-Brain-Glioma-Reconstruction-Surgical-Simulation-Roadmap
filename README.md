# 3D Brain Glioma Segmentation using nnUNetv2 ResEnc & Exoskeleton-Driven Surgical Simulation

An interactive visualization website showcasing an AI-powered pipeline for brain glioma segmentation & exoskeleton-driven surgical simulation.

## 🧠 Overview

This project presents a scroll-driven visualization of a complete AI medical imaging pipeline featuring:

- **Phase 1** (Implemented): AI tumor segmentation and 3D reconstruction
- **Phase 2** (Coming Soon): Surgical simulation based on reconstructed tumor

## ✨ Features

- 🎯 **Interactive 3D Brain Model** - Procedural brain with animated tumor visualization
- 🖼️ **Scroll-Driven Storytelling** - Progressive reveal of pipeline stages
- 🎨 **Modern UI** - Glassmorphism, glowing effects, neural network backgrounds
- 📊 **Complete Flowchart** - Exportable pipeline diagram
- 📥 **Export Options** - PNG, PDF, and video recording

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Navigate to project directory
cd brain-tumor-viz

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
# Build for production
npm run build

# Serve static export from /out
npm start
```

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Main visualization page
│   ├── flowchart/         # Standalone flowchart page
│   ├── layout.tsx         # Root layout with providers
│   ├── providers.tsx      # Context providers
│   └── globals.css        # Global styles
├── components/
│   ├── layout/            # Header, Footer, ScrollProgress
│   ├── sections/          # Pipeline stage sections
│   ├── three/             # 3D components (R3F)
│   └── ui/                # Reusable UI components
├── context/               # React Context providers
├── hooks/                 # Custom React hooks
├── lib/                   # Data and utilities
└── types/                 # TypeScript definitions
```

## 🎨 Pipeline Stages

1. **Clinical Problem** - Manual MRI analysis challenges
2. **MRI Acquisition** - Multi-modal input (T1, T1CE, T2, FLAIR)
3. **Preprocessing** - nnUNetv2 pipeline
4. **Model Training** - nnUNetv2 ResEnc with Dice + CE loss
5. **Model Inference** - Ensembling + TTA
6. **Tumor Segmentation** - ET, TC, WT regions
7. **3D Reconstruction** - Marching cubes mesh generation
8. **Volume Analysis** - Quantitative measurements
9. **Clinical Output** - Decision support tools

## 🔧 Technologies

| Category | Technologies |
|----------|-------------|
| Framework | Next.js 14 (App Router) |
| Frontend | React 18, TypeScript |
| 3D Rendering | Three.js, React Three Fiber, Drei |
| Animations | GSAP ScrollTrigger, Framer Motion |
| Styling | Tailwind CSS v4 |
| Export | html2canvas, jsPDF, MediaRecorder API |

## 📥 Export Features

### Export as PNG
Click "Export PNG" to capture the flowchart as an image.

### Export as PDF
Click "Export PDF" to generate a research poster format.

### Record Video
1. Click "Record Video"
2. The page will auto-scroll through animations
3. Video is saved locally as WebM

## 🧊 3D Brain Model

The current implementation uses a procedural placeholder brain.

### Replacing with Real MRI-Derived Mesh

1. Export your MRI-derived brain mesh as GLB format using:
   - 3D Slicer
   - FreeSurfer
   - BrainSuite

2. Place the file at: `public/models/brain.glb`

3. Update `src/components/three/BrainModel.tsx`:

```tsx
import { useGLTF } from '@react-three/drei';

export function BrainModel() {
  const { scene } = useGLTF('/models/brain.glb');
  
  return (
    <group ref={brainRef}>
      <primitive object={scene} scale={1.5} />
    </group>
  );
}

// Preload for better performance
useGLTF.preload('/models/brain.glb');
```

**Mesh Requirements:**
- Format: GLB (binary GLTF)
- Polygon count: 50k-200k triangles
- Origin: Centered at (0, 0, 0)
- Scale: Normalized to ~1 unit

## 🎬 Customization

### Adding New Pipeline Stages

1. Add stage data to `src/lib/pipelineData.ts`
2. Create section component in `src/components/sections/`
3. Add animation config for 3D transitions
4. Import and include in `src/app/page.tsx`

### Modifying Colors

Edit CSS variables in `src/app/globals.css`:

```css
:root {
  --accent-cyan: #00d4ff;
  --accent-purple: #a855f7;
  --accent-pink: #ec4899;
}
```

## 📄 License

This project is for research and educational purposes.

## 🙏 Acknowledgments

- nnU-Net for preprocessing pipeline inspiration
- BraTS 2024 Challenge for domain context
- Three.js community for 3D visualization patterns
