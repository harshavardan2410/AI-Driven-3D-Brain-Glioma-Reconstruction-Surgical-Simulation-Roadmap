'use client';

import React, { useRef, useMemo, memo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface InteractiveManipulatorProps {
  activeStep: number; // 0-9
}

/**
 * Mechanical smoothstep — trapezoidal velocity profile
 * Moves to target, holds, returns. Like a real servo/crane.
 */
function mechanicalCycle(
  t: number,
  period: number,
  amplitude: number,
  offset = 0,
): number {
  const p = (((t + offset) % period) / period); // 0→1 phase
  // 0.00–0.20  ease to +amplitude
  // 0.20–0.45  hold at +amplitude
  // 0.45–0.65  ease back to 0
  // 0.65–0.80  hold at 0
  // 0.80–0.95  ease to -amplitude*0.4 (small counter)
  // 0.95–1.00  ease back to 0
  if (p < 0.20) {
    const u = p / 0.20;
    return amplitude * (u * u * (3 - 2 * u)); // smoothstep
  }
  if (p < 0.45) return amplitude;
  if (p < 0.65) {
    const u = (p - 0.45) / 0.20;
    return amplitude * (1 - u * u * (3 - 2 * u));
  }
  if (p < 0.80) return 0;
  if (p < 0.95) {
    const u = (p - 0.80) / 0.15;
    return -amplitude * 0.35 * (u * u * (3 - 2 * u));
  }
  {
    const u = (p - 0.95) / 0.05;
    return -amplitude * 0.35 * (1 - u * u * (3 - 2 * u));
  }
}

/**
 * Phase 2 — 4-DOF Surgical Manipulator wireframe + Blender screen visualization
 *
 * Professional crane-like arm with mechanical joint motions.
 * DOF 1: Base rotation (turret)
 * DOF 2: Shoulder joint (boom tilt)
 * DOF 3: Elbow joint (forearm angle)
 * DOF 4: End-effector (knife orientation)
 */
export const InteractiveManipulator = memo(function InteractiveManipulator({ activeStep }: InteractiveManipulatorProps) {
  const groupRef = useRef<THREE.Group>(null);

  // Manipulator parts — proper kinematic chain
  const baseRef = useRef<THREE.Group>(null);
  const shoulderRef = useRef<THREE.Group>(null);
  const elbowRef = useRef<THREE.Group>(null);
  const wristRef = useRef<THREE.Group>(null);

  // Screen / Monitor
  const screenRef = useRef<THREE.Mesh>(null);
  const screenBrainRef = useRef<THREE.Group>(null);
  const screenKnifeRef = useRef<THREE.Mesh>(null);

  // Tumor wireframe refs (dynamic visibility / glow)
  const tumorMeshRef = useRef<THREE.Mesh>(null);
  const tumorEdgesRef = useRef<THREE.LineSegments>(null);

  // Data stream
  const dataStreamRef = useRef<THREE.Points>(null);
  const serialLinesRef = useRef<THREE.LineSegments>(null);

  // Encoder rings
  const encoderRing1Ref = useRef<THREE.Mesh>(null);
  const encoderRing2Ref = useRef<THREE.Mesh>(null);
  const encoderRing3Ref = useRef<THREE.Mesh>(null);

  // Ambient particles
  const ambientRef = useRef<THREE.Points>(null);

  const smoothStep = useRef(0);

  // Current angles — lerped toward targets for smooth mechanical motion
  const currentAngles = useRef({ dof1: 0, dof2: 0, dof3: 0, dof4: 0 });

  // ---- GEOMETRIES ----

  // Base platform — heavy octagonal cylinder
  const baseGeo = useMemo(() => new THREE.CylinderGeometry(0.5, 0.6, 0.2, 8), []);
  const basePlateGeo = useMemo(() => new THREE.CylinderGeometry(0.65, 0.65, 0.06, 8), []);

  // Arm segments — rectangular box sections (crane-like)
  const upperArmGeo = useMemo(() => new THREE.BoxGeometry(0.14, 1.1, 0.14), []);
  const foreArmGeo = useMemo(() => new THREE.BoxGeometry(0.11, 0.85, 0.11), []);
  const wristSegGeo = useMemo(() => new THREE.BoxGeometry(0.07, 0.45, 0.07), []);

  // Joints — small spheres (pivot points)
  const jointGeo = useMemo(() => new THREE.IcosahedronGeometry(0.1, 1), []);
  const smallJointGeo = useMemo(() => new THREE.IcosahedronGeometry(0.07, 1), []);

  // Joint brackets — L-shaped bend indicators at each joint
  const bracketGeo = useMemo(() => {
    const shape = new THREE.Shape();
    // L-bracket profile
    shape.moveTo(0, 0);
    shape.lineTo(0.12, 0);
    shape.lineTo(0.12, 0.02);
    shape.lineTo(0.02, 0.02);
    shape.lineTo(0.02, 0.12);
    shape.lineTo(0, 0.12);
    shape.closePath();
    return new THREE.ExtrudeGeometry(shape, { depth: 0.02, bevelEnabled: false });
  }, []);

  // Cross-brace lines along arm segments
  const crossBraceGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const w = 0.07; // half-width of arm
    // X-pattern cross braces along upper arm
    const positions = new Float32Array([
      // Brace 1 (X on front face)
      -w, 0.15, w,   w, 0.5, w,
       w, 0.15, w,  -w, 0.5, w,
      // Brace 2 (X on back face)
      -w, 0.5, -w,   w, 0.85, -w,
       w, 0.5, -w,  -w, 0.85, -w,
      // Brace 3 (X on side face)
      w, 0.15, -w,   w, 0.5, w,
      w, 0.5, -w,    w, 0.15, w,
    ]);
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  const crossBrace2Geo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const w = 0.055;
    const positions = new Float32Array([
      -w, 0.1, w,   w, 0.4, w,
       w, 0.1, w,  -w, 0.4, w,
      -w, 0.4, -w,  w, 0.7, -w,
       w, 0.4, -w, -w, 0.7, -w,
    ]);
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  // Knife blade
  const knifeGeo = useMemo(() => new THREE.ConeGeometry(0.04, 0.35, 4), []);

  // Encoder rings (torus at joints)
  const encoderGeo = useMemo(() => new THREE.TorusGeometry(0.15, 0.015, 8, 24), []);

  // Monitor screen — a flat plane
  const screenGeo = useMemo(() => new THREE.PlaneGeometry(2.2, 1.5), []);
  const screenFrameGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-1.15, -0.8);
    shape.lineTo(1.15, -0.8);
    shape.lineTo(1.15, 0.8);
    shape.lineTo(-1.15, 0.8);
    shape.closePath();
    const hole = new THREE.Path();
    hole.moveTo(-1.05, -0.7);
    hole.lineTo(1.05, -0.7);
    hole.lineTo(1.05, 0.7);
    hole.lineTo(-1.05, 0.7);
    hole.closePath();
    shape.holes.push(hole);
    return new THREE.ExtrudeGeometry(shape, { depth: 0.05, bevelEnabled: false });
  }, []);

  // Brain inside screen — smaller icosahedron
  const screenBrainGeo = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(0.35, 3);
    const pos = geo.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      v.x *= 1.0; v.y *= 0.82; v.z *= 0.9;
      const noise = Math.sin(v.x * 6) * Math.cos(v.y * 5) * Math.sin(v.z * 5) * 0.02;
      const len = v.length();
      v.normalize().multiplyScalar(len + noise);
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  // Tumor inside screen brain — larger for visibility
  const screenTumorGeo = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(0.16, 2);
    const pos = geo.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      const n = Math.sin(v.x * 4.5 + 1.2) * 0.03 + Math.cos(v.y * 3.8) * 0.02;
      const len = v.length();
      v.normalize().multiplyScalar(len + n);
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    return geo;
  }, []);
  const screenTumorEdgesGeo = useMemo(() => new THREE.EdgesGeometry(screenTumorGeo, 1), [screenTumorGeo]);

  // Data stream particles — flowing from arm to screen
  const dataStreamPositions = useMemo(() => {
    const count = 200;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const t = i / count;
      const x = THREE.MathUtils.lerp(0.8, -1.2, t) + (Math.random() - 0.5) * 0.3;
      const y = Math.sin(t * Math.PI) * 0.5 + (Math.random() - 0.5) * 0.2;
      const z = (Math.random() - 0.5) * 0.3;
      arr[i * 3] = x;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = z;
    }
    return arr;
  }, []);

  // Serial connection lines
  const serialLinesGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const count = 30;
    const positions = new Float32Array(count * 6);
    for (let i = 0; i < count; i++) {
      const t = i / count;
      const x1 = THREE.MathUtils.lerp(0.6, -0.8, t);
      const y1 = Math.sin(t * Math.PI * 2) * 0.3;
      const z1 = Math.cos(t * Math.PI * 2) * 0.15;
      const x2 = THREE.MathUtils.lerp(0.6, -0.8, t + 1 / count);
      const y2 = Math.sin((t + 1 / count) * Math.PI * 2) * 0.3;
      const z2 = Math.cos((t + 1 / count) * Math.PI * 2) * 0.15;
      positions[i * 6] = x1;
      positions[i * 6 + 1] = y1;
      positions[i * 6 + 2] = z1;
      positions[i * 6 + 3] = x2;
      positions[i * 6 + 4] = y2;
      positions[i * 6 + 5] = z2;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  // Ambient particles
  const ambientPositions = useMemo(() => {
    const count = 100;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 5;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 4;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 3;
    }
    return arr;
  }, []);

  // Screen virtual knife
  const screenKnifeGeo = useMemo(() => new THREE.ConeGeometry(0.02, 0.15, 4), []);

  // ---- ANIMATION LOOP ----
  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    smoothStep.current = THREE.MathUtils.lerp(smoothStep.current, activeStep, delta * 4);
    const s = smoothStep.current;

    // NO group-level rotation — keeps the scene stable and professional
    // (removed the dancing float)

    // ============================================================
    // MECHANICAL CRANE MOTION — compute target angles per DOF
    // Each DOF uses mechanicalCycle with different periods/offsets
    // so they don't move in sync (mechanical, not organic)
    // ============================================================
    const armActive = s >= 1.5;
    const armBuild = THREE.MathUtils.clamp((s - 1.5) / 2.5, 0, 1);
    const armBuilt = 1 - Math.pow(1 - armBuild, 3);

    // Target angles depend on whether the arm is in "operating" mode (s >= 7)
    const operating = s >= 7;
    let targetDof1: number, targetDof2: number, targetDof3: number, targetDof4: number;

    if (operating) {
      // During simulation: controlled, purposeful surgical movements
      targetDof1 = mechanicalCycle(t, 12, 0.25, 0);       // slow turret sweep
      targetDof2 = mechanicalCycle(t, 8, 0.15, 2) - 0.1;  // boom lowers toward target
      targetDof3 = mechanicalCycle(t, 10, 0.12, 4);        // forearm adjusts
      targetDof4 = mechanicalCycle(t, 6, 0.08, 1);         // precise knife orientation
    } else if (s >= 3) {
      // Encoder / MCU steps: gentle positioning demo
      targetDof1 = mechanicalCycle(t, 16, 0.15, 0);
      targetDof2 = mechanicalCycle(t, 14, 0.08, 3);
      targetDof3 = mechanicalCycle(t, 12, 0.06, 6);
      targetDof4 = 0; // knife idle
    } else {
      // Building phase: hold still
      targetDof1 = 0;
      targetDof2 = 0;
      targetDof3 = 0;
      targetDof4 = 0;
    }

    // Lerp toward targets — creates smooth but decisive mechanical transitions
    const lerpRate = delta * 2.5;
    currentAngles.current.dof1 = THREE.MathUtils.lerp(currentAngles.current.dof1, targetDof1, lerpRate);
    currentAngles.current.dof2 = THREE.MathUtils.lerp(currentAngles.current.dof2, targetDof2, lerpRate);
    currentAngles.current.dof3 = THREE.MathUtils.lerp(currentAngles.current.dof3, targetDof3, lerpRate);
    currentAngles.current.dof4 = THREE.MathUtils.lerp(currentAngles.current.dof4, targetDof4, lerpRate);

    const a = currentAngles.current;

    // ============================================================
    // DOF 1: BASE ROTATION (turret)
    // ============================================================
    if (baseRef.current) {
      baseRef.current.visible = armActive;
      if (armActive) {
        baseRef.current.scale.setScalar(Math.min(1, armBuilt * 2));
        baseRef.current.rotation.y = a.dof1;
      }
    }

    // ============================================================
    // DOF 2: SHOULDER JOINT (boom tilt — rotates around Z axis)
    // ============================================================
    if (shoulderRef.current) {
      const vis = s >= 2;
      shoulderRef.current.visible = vis;
      if (vis) {
        const b2 = THREE.MathUtils.clamp((s - 2) / 1.5, 0, 1);
        shoulderRef.current.scale.setScalar(Math.min(1, b2 * 1.5));
        shoulderRef.current.rotation.z = a.dof2;
      }
    }

    // ============================================================
    // DOF 3: ELBOW JOINT (forearm tilt)
    // ============================================================
    if (elbowRef.current) {
      const vis = s >= 2.3;
      elbowRef.current.visible = vis;
      if (vis) {
        const b3 = THREE.MathUtils.clamp((s - 2.3) / 1.5, 0, 1);
        elbowRef.current.scale.setScalar(Math.min(1, b3 * 1.5));
        elbowRef.current.rotation.z = a.dof3;
      }
    }

    // ============================================================
    // DOF 4: WRIST / KNIFE (end-effector orientation)
    // ============================================================
    if (wristRef.current) {
      const vis = s >= 2.6;
      wristRef.current.visible = vis;
      if (vis) {
        const b4 = THREE.MathUtils.clamp((s - 2.6) / 1.5, 0, 1);
        wristRef.current.scale.setScalar(Math.min(1, b4 * 1.5));
        wristRef.current.rotation.z = a.dof4;
      }
    }

    // ============================================================
    // ENCODER RINGS — spin at measured rate, glow when data flows
    // ============================================================
    const encoderActive = s >= 2.8;
    const encoderGlow = s >= 3 && s < 5.5;

    [encoderRing1Ref, encoderRing2Ref, encoderRing3Ref].forEach((ref, idx) => {
      if (ref.current) {
        ref.current.visible = encoderActive;
        if (encoderActive) {
          // Encoder ticks — proportional to actual joint motion
          const jointAngle = idx === 0 ? a.dof1 : idx === 1 ? a.dof2 : a.dof3;
          ref.current.rotation.z = jointAngle * 8; // gear ratio visualization
          const mat = ref.current.material as THREE.MeshBasicMaterial;
          if (encoderGlow) {
            mat.opacity = 0.5 + Math.abs(jointAngle) * 2;
            mat.color.setHex(0x22c55e);
          } else {
            mat.opacity = 0.3;
            mat.color.setHex(0xa855f7);
          }
        }
      }
    });

    // ============================================================
    // DATA STREAM — particles flow from arm to screen (steps 4-7)
    // ============================================================
    const streamActive = s >= 3.8 && s < 8;

    if (dataStreamRef.current) {
      dataStreamRef.current.visible = streamActive;
      if (streamActive) {
        dataStreamRef.current.rotation.y = t * 0.3;
        const mat = dataStreamRef.current.material as THREE.PointsMaterial;
        const fadeIn = Math.min(1, (s - 3.8) * 2);
        const fadeOut = Math.min(1, (8 - s) * 2);
        mat.opacity = Math.min(fadeIn, fadeOut) * 0.8;
        mat.color.setHex(s >= 6 ? 0x00d4ff : 0xa855f7);
      }
    }

    if (serialLinesRef.current) {
      serialLinesRef.current.visible = streamActive;
      if (streamActive) {
        const mat = serialLinesRef.current.material as THREE.LineBasicMaterial;
        const flicker = Math.sin(t * 10) * 0.3 + 0.5;
        const fadeIn = Math.min(1, (s - 3.8) * 2);
        const fadeOut = Math.min(1, (8 - s) * 2);
        mat.opacity = Math.min(fadeIn, fadeOut) * flicker * 0.5;
        mat.color.setHex(s >= 6 ? 0x00d4ff : 0xa855f7);
      }
    }

    // ============================================================
    // MONITOR SCREEN
    // ============================================================
    if (screenRef.current) {
      const screenShow = s >= 0.3;
      screenRef.current.visible = screenShow;
      if (screenShow) {
        const screenBuild = THREE.MathUtils.clamp((s - 0.3) / 1.5, 0, 1);
        const eased = 1 - Math.pow(1 - screenBuild, 3);
        screenRef.current.scale.setScalar(eased);
        const mat = screenRef.current.material as THREE.MeshBasicMaterial;
        mat.opacity = eased * 0.08;
      }
    }

    if (screenBrainRef.current) {
      const brainShow = s >= 0.5;
      screenBrainRef.current.visible = brainShow;
      if (brainShow) {
        screenBrainRef.current.rotation.y = t * 0.15; // slow, steady rotation
        const brainBuild = THREE.MathUtils.clamp((s - 0.5) / 1.5, 0, 1);
        screenBrainRef.current.scale.setScalar(brainBuild);
      }
    }

    if (screenKnifeRef.current) {
      const virtKnifeShow = s >= 6.5;
      screenKnifeRef.current.visible = virtKnifeShow;
      if (virtKnifeShow) {
        const kBuild = THREE.MathUtils.clamp((s - 6.5) / 1.5, 0, 1);
        screenKnifeRef.current.scale.setScalar(kBuild);
        // Mirror the real knife DOF4 angle, scaled down for screen
        if (s >= 8) {
          screenKnifeRef.current.rotation.z = a.dof4 * 0.8;
        }
      }
    }

    // ============================================================
    // TUMOR WIREFRAME — visible from step 0, glows on cutting steps
    // ============================================================
    if (tumorMeshRef.current && tumorEdgesRef.current) {
      // Always visible when brain is visible
      const tumorShow = s >= 0.5;
      tumorMeshRef.current.visible = tumorShow;
      tumorEdgesRef.current.visible = tumorShow;

      if (tumorShow) {
        const tumorMat = tumorMeshRef.current.material as THREE.MeshBasicMaterial;
        const edgeMat = tumorEdgesRef.current.material as THREE.LineBasicMaterial;

        // During tumor-cutting and surgical-planning steps (8-9): glow red
        if (s >= 7.5) {
          const pulse = Math.sin(t * 3) * 0.15 + 0.75;
          tumorMat.opacity = pulse;
          tumorMat.color.setHex(0xff2020);
          edgeMat.opacity = pulse + 0.15;
          edgeMat.color.setHex(0xff4040);
          // Slight pulsing scale
          const sc = 1 + Math.sin(t * 2) * 0.04;
          tumorMeshRef.current.scale.setScalar(sc);
          tumorEdgesRef.current.scale.setScalar(sc);
        } else {
          tumorMat.opacity = 0.45;
          tumorMat.color.setHex(0xff4757);
          edgeMat.opacity = 0.6;
          edgeMat.color.setHex(0xff6b6b);
          tumorMeshRef.current.scale.setScalar(1);
          tumorEdgesRef.current.scale.setScalar(1);
        }
      }
    }

    // Ambient particles
    if (ambientRef.current) {
      ambientRef.current.rotation.y = t * 0.02;
    }
  });

  // ---- RENDER ----
  return (
    <group ref={groupRef}>
      {/* ===== MONITOR SCREEN (left side) ===== */}
      <group position={[-1.45, 0.1, 0]}>
        <mesh ref={screenRef} geometry={screenGeo}>
          <meshBasicMaterial color="#00d4ff" transparent opacity={0.06} side={THREE.DoubleSide} />
        </mesh>

        <mesh geometry={screenFrameGeo} position={[0, 0, -0.025]}>
          <meshBasicMaterial color="#a855f7" wireframe transparent opacity={0.25} />
        </mesh>

        <gridHelper args={[2, 10, '#00d4ff', '#00d4ff']} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.01]}>
          <meshBasicMaterial transparent opacity={0.04} />
        </gridHelper>

        <group ref={screenBrainRef} position={[0.1, 0, 0.1]}>
          <mesh geometry={screenBrainGeo}>
            <meshBasicMaterial color="#00d4ff" wireframe transparent opacity={0.25} />
          </mesh>
          <mesh geometry={screenBrainGeo}>
            <meshStandardMaterial color="#060b14" transparent opacity={0.3} roughness={1} metalness={0} />
          </mesh>
          <mesh ref={tumorMeshRef} geometry={screenTumorGeo} position={[0.06, 0.03, 0.01]}>
            <meshBasicMaterial color="#ff4757" wireframe transparent opacity={0.45} />
          </mesh>
          <lineSegments ref={tumorEdgesRef} geometry={screenTumorEdgesGeo} position={[0.06, 0.03, 0.01]}>
            <lineBasicMaterial color="#ff6b6b" transparent opacity={0.6} />
          </lineSegments>
        </group>

        <mesh ref={screenKnifeRef} geometry={screenKnifeGeo} position={[0.3, -0.05, 0.1]} rotation={[0, 0, -Math.PI / 4]}>
          <meshBasicMaterial color="#22c55e" transparent opacity={0.8} />
        </mesh>
      </group>

      {/* ===== 4-DOF CRANE ARM (right side) ===== */}
      {/* DOF 1: Base turret rotation */}
      <group ref={baseRef} position={[1.3, -0.8, 0]}>
        {/* Ground plate */}
        <mesh geometry={basePlateGeo} position={[0, -0.13, 0]}>
          <meshBasicMaterial color="#a855f7" wireframe transparent opacity={0.2} />
        </mesh>
        {/* Base cylinder */}
        <mesh geometry={baseGeo}>
          <meshBasicMaterial color="#a855f7" wireframe transparent opacity={0.3} />
        </mesh>
        {/* Encoder ring at base */}
        <mesh ref={encoderRing1Ref} geometry={encoderGeo} position={[0, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <meshBasicMaterial color="#a855f7" transparent opacity={0.3} />
        </mesh>

        {/* DOF 2: Shoulder joint (boom) — slight resting bend */}
        <group ref={shoulderRef} position={[0, 0.15, 0]} rotation={[0, 0, 0.08]}>
          {/* Shoulder pivot */}
          <mesh geometry={jointGeo}>
            <meshBasicMaterial color="#00d4ff" wireframe transparent opacity={0.4} />
          </mesh>
          {/* Shoulder L-brackets (4 around joint, showing bend) */}
          <mesh geometry={bracketGeo} position={[-0.06, -0.06, 0.06]} rotation={[0, 0, 0]}>
            <meshBasicMaterial color="#00d4ff" wireframe transparent opacity={0.3} />
          </mesh>
          <mesh geometry={bracketGeo} position={[0.06, -0.06, -0.06]} rotation={[0, Math.PI, 0]}>
            <meshBasicMaterial color="#00d4ff" wireframe transparent opacity={0.3} />
          </mesh>
          {/* Upper arm (boom) with cross-braces */}
          <mesh geometry={upperArmGeo} position={[0, 0.6, 0]}>
            <meshBasicMaterial color="#a855f7" wireframe transparent opacity={0.35} />
          </mesh>
          <lineSegments geometry={crossBraceGeo} position={[0, 0, 0]}>
            <lineBasicMaterial color="#a855f7" transparent opacity={0.15} />
          </lineSegments>
          {/* Encoder ring at elbow */}
          <mesh ref={encoderRing2Ref} geometry={encoderGeo} position={[0, 1.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <meshBasicMaterial color="#a855f7" transparent opacity={0.3} />
          </mesh>

          {/* DOF 3: Elbow joint (forearm) — slight counter-bend */}
          <group ref={elbowRef} position={[0, 1.15, 0]} rotation={[0, 0, -0.12]}>
            <mesh geometry={jointGeo}>
              <meshBasicMaterial color="#00d4ff" wireframe transparent opacity={0.4} />
            </mesh>
            {/* Elbow L-brackets */}
            <mesh geometry={bracketGeo} position={[-0.06, -0.06, 0.05]} rotation={[0, 0, 0]}>
              <meshBasicMaterial color="#00d4ff" wireframe transparent opacity={0.3} />
            </mesh>
            <mesh geometry={bracketGeo} position={[0.06, -0.06, -0.05]} rotation={[0, Math.PI, 0]}>
              <meshBasicMaterial color="#00d4ff" wireframe transparent opacity={0.3} />
            </mesh>
            {/* Forearm with cross-braces */}
            <mesh geometry={foreArmGeo} position={[0, 0.48, 0]}>
              <meshBasicMaterial color="#ec4899" wireframe transparent opacity={0.35} />
            </mesh>
            <lineSegments geometry={crossBrace2Geo} position={[0, 0, 0]}>
              <lineBasicMaterial color="#ec4899" transparent opacity={0.12} />
            </lineSegments>
            {/* Encoder ring at wrist */}
            <mesh ref={encoderRing3Ref} geometry={encoderGeo} position={[0, 0.92, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <meshBasicMaterial color="#a855f7" transparent opacity={0.3} />
            </mesh>

            {/* DOF 4: Wrist / End-effector — slight tilt */}
            <group ref={wristRef} position={[0, 0.92, 0]} rotation={[0, 0, 0.06]}>
              <mesh geometry={smallJointGeo}>
                <meshBasicMaterial color="#22c55e" wireframe transparent opacity={0.5} />
              </mesh>
              {/* Wrist L-brackets */}
              <mesh geometry={bracketGeo} position={[-0.04, -0.04, 0.04]} rotation={[0, 0, 0]} scale={0.7}>
                <meshBasicMaterial color="#22c55e" wireframe transparent opacity={0.3} />
              </mesh>
              <mesh geometry={bracketGeo} position={[0.04, -0.04, -0.04]} rotation={[0, Math.PI, 0]} scale={0.7}>
                <meshBasicMaterial color="#22c55e" wireframe transparent opacity={0.3} />
              </mesh>
              <mesh geometry={wristSegGeo} position={[0, 0.22, 0]}>
                <meshBasicMaterial color="#22c55e" wireframe transparent opacity={0.4} />
              </mesh>
              {/* Knife blade */}
              <mesh geometry={knifeGeo} position={[0, 0.48, 0]} rotation={[Math.PI, 0, 0]}>
                <meshBasicMaterial color="#ff4757" transparent opacity={0.6} />
              </mesh>
            </group>
          </group>
        </group>
      </group>

      {/* ===== DATA STREAM (arm → screen) ===== */}
      <points ref={dataStreamRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dataStreamPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#a855f7" size={0.025} transparent opacity={0.8} sizeAttenuation />
      </points>

      {/* ===== SERIAL CONNECTION LINES ===== */}
      <lineSegments ref={serialLinesRef} geometry={serialLinesGeo}>
        <lineBasicMaterial color="#a855f7" transparent opacity={0.4} />
      </lineSegments>

      {/* ===== AMBIENT PARTICLES ===== */}
      <points ref={ambientRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[ambientPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#a855f7" size={0.012} transparent opacity={0.25} sizeAttenuation />
      </points>
    </group>
  );
});

export default InteractiveManipulator;
