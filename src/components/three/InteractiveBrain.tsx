'use client';

import React, { useRef, useMemo, memo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface InteractiveBrainProps {
  activeStep: number; // 0-8
}

export const InteractiveBrain = memo(function InteractiveBrain({ activeStep }: InteractiveBrainProps) {
  const brainGroupRef = useRef<THREE.Group>(null);
  const outerCageRef = useRef<THREE.Mesh>(null);

  // Scan refs
  const scanRingRef = useRef<THREE.Mesh>(null);
  const scanRing2Ref = useRef<THREE.Mesh>(null);
  const scanPlaneRef = useRef<THREE.Mesh>(null);

  // AI Training refs
  const dataStreamRef = useRef<THREE.Points>(null);
  const neuralLinesRef = useRef<THREE.LineSegments>(null);
  const binaryRingRef = useRef<THREE.Points>(null);

  // Tumor refs — inner wireframe polyhedra
  const tumorWireRef = useRef<THREE.Mesh>(null);
  const tumorWire2Ref = useRef<THREE.Mesh>(null);
  const tumorEdgesRef = useRef<THREE.LineSegments>(null);
  const tumorEdges2Ref = useRef<THREE.LineSegments>(null);
  const tumorGlowRef = useRef<THREE.Mesh>(null);

  // Ambient
  const ambientParticlesRef = useRef<THREE.Points>(null);

  const smoothStep = useRef(0);

  // ---- GEOMETRIES ----

  const brainGeometry = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(1.6, 5);
    const pos = geo.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      v.x *= 1.0; v.y *= 0.82; v.z *= 0.9;
      const noise = Math.sin(v.x * 6) * Math.cos(v.y * 5) * Math.sin(v.z * 5) * 0.04;
      const len = v.length();
      v.normalize().multiplyScalar(len + noise);
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  const outerCageGeo = useMemo(() => new THREE.IcosahedronGeometry(2.0, 2), []);
  const scanRingGeo = useMemo(() => new THREE.TorusGeometry(1.8, 0.025, 16, 64), []);
  const scanRing2Geo = useMemo(() => new THREE.TorusGeometry(1.5, 0.015, 12, 48), []);
  const scanPlaneGeo = useMemo(() => new THREE.RingGeometry(0, 1.7, 64), []);

  // TUMOR — low-poly irregular wireframe polyhedron (inner wireframe inside brain)
  // Core: detail 1 icosahedron with aggressive deformation → obvious triangular mesh
  const tumorGeo = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(0.7, 1);
    const pos = geo.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      // Aggressive organic deformation so it looks like an irregular growth
      const n = Math.sin(v.x * 4.5 + 1.2) * 0.18
        + Math.cos(v.y * 3.8 + 0.7) * 0.14
        + Math.sin(v.z * 5.1 + 2.0) * 0.12
        + Math.sin(v.x * 8 + v.y * 6) * 0.06;
      const len = v.length();
      v.normalize().multiplyScalar(len + n);
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  // Second layer: slightly larger, different deformation (edema / outer boundary)
  const tumorGeo2 = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(0.95, 1);
    const pos = geo.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      const n = Math.cos(v.x * 3.2 + 0.5) * 0.2
        + Math.sin(v.y * 4.7 + 1.8) * 0.15
        + Math.cos(v.z * 3.9 + 0.3) * 0.1;
      const len = v.length();
      v.normalize().multiplyScalar(len + n);
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  // Edge lines for crisp wireframe visibility
  const tumorEdgesGeo = useMemo(() => new THREE.EdgesGeometry(tumorGeo, 1), [tumorGeo]);
  const tumorEdges2Geo = useMemo(() => new THREE.EdgesGeometry(tumorGeo2, 1), [tumorGeo2]);

  // AI Data stream particles — flowing binary data
  const dataStreamPositions = useMemo(() => {
    const count = 400;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const r = 0.3 + Math.random() * 1.2;
      const y = (Math.random() - 0.5) * 3;
      arr[i * 3] = r * Math.cos(theta);
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = r * Math.sin(theta);
    }
    return arr;
  }, []);

  // Neural connection lines (for training visual)
  const neuralLinesGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const count = 60;
    const positions = new Float32Array(count * 6); // pairs
    for (let i = 0; i < count; i++) {
      // Random node inside brain
      const t1 = Math.random() * Math.PI * 2;
      const p1 = Math.acos(2 * Math.random() - 1);
      const r1 = 0.4 + Math.random() * 0.8;
      positions[i * 6] = r1 * Math.sin(p1) * Math.cos(t1);
      positions[i * 6 + 1] = r1 * Math.sin(p1) * Math.sin(t1) * 0.82;
      positions[i * 6 + 2] = r1 * Math.cos(p1) * 0.9;
      // Another random node
      const t2 = Math.random() * Math.PI * 2;
      const p2 = Math.acos(2 * Math.random() - 1);
      const r2 = 0.4 + Math.random() * 0.8;
      positions[i * 6 + 3] = r2 * Math.sin(p2) * Math.cos(t2);
      positions[i * 6 + 4] = r2 * Math.sin(p2) * Math.sin(t2) * 0.82;
      positions[i * 6 + 5] = r2 * Math.cos(p2) * 0.9;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  // Binary orbit ring particles
  const binaryRingPositions = useMemo(() => {
    const count = 120;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const r = 2.2 + Math.sin(angle * 8) * 0.1;
      arr[i * 3] = r * Math.cos(angle);
      arr[i * 3 + 1] = Math.sin(angle * 3) * 0.3;
      arr[i * 3 + 2] = r * Math.sin(angle);
    }
    return arr;
  }, []);

  // Ambient particles
  const ambientPositions = useMemo(() => {
    const count = 120;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1.5 + Math.random() * 0.5;
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.82;
      arr[i * 3 + 2] = r * Math.cos(phi) * 0.9;
    }
    return arr;
  }, []);

  // ---- ANIMATION LOOP ----

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    // Smooth interpolation towards target step
    smoothStep.current = THREE.MathUtils.lerp(smoothStep.current, activeStep, delta * 4);
    const s = smoothStep.current;

    // ---- Brain rotation ----
    if (brainGroupRef.current) {
      brainGroupRef.current.rotation.y = t * 0.1;
      brainGroupRef.current.rotation.x = Math.sin(t * 0.05) * 0.06;
    }

    if (outerCageRef.current) {
      outerCageRef.current.rotation.y = -t * 0.035;
      outerCageRef.current.rotation.z = t * 0.02;
      // Cage pulses more during training
      const cageOpacity = s >= 2 && s < 5 ? 0.06 + Math.sin(t * 4) * 0.04 : 0.05;
      (outerCageRef.current.material as THREE.MeshBasicMaterial).opacity = cageOpacity;
    }

    // ============================================================
    // PHASE 1: MRI SCAN (Steps 0–1)
    // ============================================================
    const scanActive = s < 2.5;

    if (scanRingRef.current) {
      scanRingRef.current.visible = scanActive;
      if (scanActive) {
        scanRingRef.current.position.y = Math.sin(t * 1.2) * 1.3;
        scanRingRef.current.rotation.x = Math.PI / 2;
        scanRingRef.current.rotation.z = t * 0.5;
        (scanRingRef.current.material as THREE.MeshBasicMaterial).opacity =
          THREE.MathUtils.lerp(0.9, 0, Math.max(0, (s - 1.5) * 2));
      }
    }
    if (scanRing2Ref.current) {
      scanRing2Ref.current.visible = scanActive;
      if (scanActive) {
        scanRing2Ref.current.position.y = Math.sin(t * 1.2 + Math.PI) * 1.3;
        scanRing2Ref.current.rotation.x = Math.PI / 2;
        scanRing2Ref.current.rotation.z = -t * 0.3;
        (scanRing2Ref.current.material as THREE.MeshBasicMaterial).opacity =
          THREE.MathUtils.lerp(0.6, 0, Math.max(0, (s - 1.5) * 2));
      }
    }
    if (scanPlaneRef.current) {
      scanPlaneRef.current.visible = scanActive;
      if (scanActive) {
        scanPlaneRef.current.position.y = Math.sin(t * 1.2) * 1.3;
        scanPlaneRef.current.rotation.x = Math.PI / 2;
        (scanPlaneRef.current.material as THREE.MeshBasicMaterial).opacity =
          THREE.MathUtils.lerp(0.15, 0, Math.max(0, (s - 1.5) * 2));
      }
    }

    // ============================================================
    // PHASE 2: AI TRAINING / INFERENCE (Steps 2–4)
    // Binary data streams, neural connections flashing
    // ============================================================
    const aiActive = s >= 1.5 && s < 5.5;

    if (dataStreamRef.current) {
      dataStreamRef.current.visible = aiActive;
      if (aiActive) {
        // Spiral data flow
        dataStreamRef.current.rotation.y = t * 0.8;
        dataStreamRef.current.rotation.x = Math.sin(t * 0.4) * 0.3;
        const breathe = 0.7 + Math.sin(t * 3) * 0.3;
        dataStreamRef.current.scale.setScalar(breathe);
        const mat = dataStreamRef.current.material as THREE.PointsMaterial;
        const fadeIn = Math.min(1, (s - 1.5) * 2);
        const fadeOut = Math.min(1, (5.5 - s) * 2);
        mat.opacity = Math.min(fadeIn, fadeOut) * 0.9;
        // Color shift: purple during training, green during inference
        if (s >= 4) {
          mat.color.setHex(0x22c55e); // green for inference
        } else {
          mat.color.setHex(0xa855f7); // purple for training
        }
      }
    }

    if (neuralLinesRef.current) {
      neuralLinesRef.current.visible = aiActive;
      if (aiActive) {
        neuralLinesRef.current.rotation.y = t * 0.15;
        const mat = neuralLinesRef.current.material as THREE.LineBasicMaterial;
        // Flicker effect — simulates neural firing
        const flicker = Math.sin(t * 12) * 0.5 + 0.5;
        const fadeIn = Math.min(1, (s - 1.5) * 2);
        const fadeOut = Math.min(1, (5.5 - s) * 2);
        mat.opacity = Math.min(fadeIn, fadeOut) * flicker * 0.5;
        if (s >= 4) {
          mat.color.setHex(0x22c55e);
        } else {
          mat.color.setHex(0xa855f7);
        }
      }
    }

    if (binaryRingRef.current) {
      binaryRingRef.current.visible = aiActive;
      if (aiActive) {
        binaryRingRef.current.rotation.y = t * 0.6;
        binaryRingRef.current.rotation.x = 0.3;
        const mat = binaryRingRef.current.material as THREE.PointsMaterial;
        const fadeIn = Math.min(1, (s - 1.5) * 2);
        const fadeOut = Math.min(1, (5.5 - s) * 2);
        // Pulsing ring
        mat.opacity = Math.min(fadeIn, fadeOut) * (0.5 + Math.sin(t * 5) * 0.3);
        mat.size = 0.03 + Math.sin(t * 8) * 0.01;
      }
    }

    // ============================================================
    // PHASE 3: TUMOR — wireframe polyhedron growing inside brain
    // Step 5: Tiny wireframe appears
    // Step 6: Grows, second shell appears
    // Step 7: Full size, pulsing
    // Step 8: Complete, bright glow
    // ============================================================
    const tumorActive = s >= 4.2;

    // Growth factor: 0 at step 4.2 → 1 at step 8
    const growRaw = THREE.MathUtils.clamp((s - 4.2) / 3.8, 0, 1);
    const grow = 1 - Math.pow(1 - growRaw, 3); // ease-out

    // -- Inner wireframe tumor (core) --
    if (tumorWireRef.current) {
      tumorWireRef.current.visible = tumorActive;
      if (tumorActive) {
        // Scale: 0.15 → 1.0 over steps 5–8
        const pulse = s >= 6.5 ? Math.sin(t * 3) * 0.04 : 0;
        const scale = 0.15 + grow * 0.85 + pulse;
        tumorWireRef.current.scale.setScalar(scale);
        tumorWireRef.current.rotation.y = t * 0.18;
        tumorWireRef.current.rotation.x = t * 0.07;
        const mat = tumorWireRef.current.material as THREE.MeshBasicMaterial;
        mat.opacity = Math.min(1, grow * 1.5) * 0.5;
      }
    }
    // Edge lines on inner tumor (crisp triangle edges)
    if (tumorEdgesRef.current) {
      tumorEdgesRef.current.visible = tumorActive;
      if (tumorActive) {
        const pulse = s >= 6.5 ? Math.sin(t * 3) * 0.04 : 0;
        const scale = 0.15 + grow * 0.85 + pulse;
        tumorEdgesRef.current.scale.setScalar(scale);
        tumorEdgesRef.current.rotation.y = t * 0.18;
        tumorEdgesRef.current.rotation.x = t * 0.07;
        const mat = tumorEdgesRef.current.material as THREE.LineBasicMaterial;
        // Bright edges that glow
        const brightness = 0.5 + grow * 0.5;
        mat.opacity = brightness;
        // Flicker during segmentation phase
        if (s < 6) {
          mat.opacity = brightness * (0.6 + Math.sin(t * 8) * 0.4);
        }
      }
    }

    // -- Outer wireframe tumor (edema shell, appears at step 6) --
    if (tumorWire2Ref.current) {
      const shell2Active = s >= 5.8;
      tumorWire2Ref.current.visible = shell2Active;
      if (shell2Active) {
        const grow2 = THREE.MathUtils.clamp((s - 5.8) / 2.2, 0, 1);
        const eased2 = 1 - Math.pow(1 - grow2, 2);
        const pulse = s >= 7 ? Math.sin(t * 2.5) * 0.03 : 0;
        const scale = 0.2 + eased2 * 0.8 + pulse;
        tumorWire2Ref.current.scale.setScalar(scale);
        tumorWire2Ref.current.rotation.y = t * 0.12;
        tumorWire2Ref.current.rotation.z = t * 0.05;
        const mat = tumorWire2Ref.current.material as THREE.MeshBasicMaterial;
        mat.opacity = eased2 * 0.25;
      }
    }
    if (tumorEdges2Ref.current) {
      const shell2Active = s >= 5.8;
      tumorEdges2Ref.current.visible = shell2Active;
      if (shell2Active) {
        const grow2 = THREE.MathUtils.clamp((s - 5.8) / 2.2, 0, 1);
        const eased2 = 1 - Math.pow(1 - grow2, 2);
        const pulse = s >= 7 ? Math.sin(t * 2.5) * 0.03 : 0;
        const scale = 0.2 + eased2 * 0.8 + pulse;
        tumorEdges2Ref.current.scale.setScalar(scale);
        tumorEdges2Ref.current.rotation.y = t * 0.12;
        tumorEdges2Ref.current.rotation.z = t * 0.05;
        const mat = tumorEdges2Ref.current.material as THREE.LineBasicMaterial;
        mat.opacity = eased2 * 0.5;
      }
    }

    // -- Glow sphere behind tumor --
    if (tumorGlowRef.current) {
      tumorGlowRef.current.visible = tumorActive;
      if (tumorActive) {
        const glowScale = 0.3 + grow * 0.9;
        tumorGlowRef.current.scale.setScalar(glowScale);
        tumorGlowRef.current.rotation.y = t * 0.12;
        const mat = tumorGlowRef.current.material as THREE.MeshBasicMaterial;
        mat.opacity = grow * 0.12 + (s >= 7 ? Math.sin(t * 2) * 0.04 : 0);
      }
    }

    // ---- Ambient particles ----
    if (ambientParticlesRef.current) {
      ambientParticlesRef.current.rotation.y = t * 0.04;
    }
  });

  // ---- RENDER ----

  return (
    <group>
      {/* Brain wireframe */}
      <group ref={brainGroupRef}>
        <mesh geometry={brainGeometry}>
          <meshBasicMaterial color="#00d4ff" wireframe transparent opacity={0.2} />
        </mesh>
        <mesh geometry={brainGeometry}>
          <meshStandardMaterial color="#060b14" transparent opacity={0.3} roughness={1} metalness={0} />
        </mesh>
      </group>

      {/* Outer cage */}
      <mesh ref={outerCageRef} geometry={outerCageGeo}>
        <meshBasicMaterial color="#a855f7" wireframe transparent opacity={0.05} />
      </mesh>

      {/* ---- MRI SCAN ---- */}
      <mesh ref={scanRingRef} geometry={scanRingGeo}>
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.9} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={scanRing2Ref} geometry={scanRing2Geo}>
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.6} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={scanPlaneRef} geometry={scanPlaneGeo}>
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.15} side={THREE.DoubleSide} />
      </mesh>

      {/* ---- AI TRAINING: Data stream ---- */}
      <points ref={dataStreamRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dataStreamPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#a855f7" size={0.03} transparent opacity={0.9} sizeAttenuation />
      </points>

      {/* ---- AI TRAINING: Neural connection lines ---- */}
      <lineSegments ref={neuralLinesRef} geometry={neuralLinesGeo}>
        <lineBasicMaterial color="#a855f7" transparent opacity={0.4} />
      </lineSegments>

      {/* ---- AI TRAINING: Binary orbit ring ---- */}
      <points ref={binaryRingRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[binaryRingPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#c084fc" size={0.035} transparent opacity={0.6} sizeAttenuation />
      </points>

      {/* ---- TUMOR: Inner wireframe polyhedron ---- */}
      <mesh ref={tumorWireRef} geometry={tumorGeo} position={[0.25, 0.1, 0.05]}>
        <meshBasicMaterial color="#ff4757" wireframe transparent opacity={0.4} />
      </mesh>
      {/* Crisp triangle edges on inner tumor */}
      <lineSegments ref={tumorEdgesRef} geometry={tumorEdgesGeo} position={[0.25, 0.1, 0.05]}>
        <lineBasicMaterial color="#ff6b6b" transparent opacity={0.8} />
      </lineSegments>

      {/* ---- TUMOR: Outer wireframe shell (edema boundary) ---- */}
      <mesh ref={tumorWire2Ref} geometry={tumorGeo2} position={[0.25, 0.1, 0.05]}>
        <meshBasicMaterial color="#ffa502" wireframe transparent opacity={0.2} />
      </mesh>
      <lineSegments ref={tumorEdges2Ref} geometry={tumorEdges2Geo} position={[0.25, 0.1, 0.05]}>
        <lineBasicMaterial color="#ffa502" transparent opacity={0.4} />
      </lineSegments>

      {/* ---- TUMOR: Glow sphere behind ---- */}
      <mesh ref={tumorGlowRef} position={[0.25, 0.1, 0.05]}>
        <sphereGeometry args={[0.7, 12, 12]} />
        <meshBasicMaterial color="#ff4757" transparent opacity={0.08} side={THREE.BackSide} />
      </mesh>

      {/* ---- Ambient particles ---- */}
      <points ref={ambientParticlesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[ambientPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#00d4ff" size={0.015} transparent opacity={0.35} sizeAttenuation />
      </points>
    </group>
  );
});

export default InteractiveBrain;
