'use client';

import React, { memo, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface InteractiveExoskeletonHandProps {
  activeStep: number;
  totalSteps: number;
}

interface FingerSpec {
  id: 'thumb' | 'index' | 'middle' | 'ring' | 'pinky';
  base: [number, number, number];
  spread: number;
  lengths: [number, number, number];
  thumb?: boolean;
}

const fingerSpecs: FingerSpec[] = [
  { id: 'thumb', base: [0.22, 0.02, 0.07], spread: -0.74, lengths: [0.14, 0.1, 0.08], thumb: true },
  { id: 'index', base: [0.11, 0.08, 0.15], spread: -0.2, lengths: [0.18, 0.13, 0.1] },
  { id: 'middle', base: [0.03, 0.09, 0.17], spread: -0.06, lengths: [0.2, 0.14, 0.11] },
  { id: 'ring', base: [-0.05, 0.08, 0.15], spread: 0.07, lengths: [0.18, 0.13, 0.1] },
  { id: 'pinky', base: [-0.13, 0.07, 0.12], spread: 0.22, lengths: [0.15, 0.11, 0.09] },
];

export const InteractiveExoskeletonHand = memo(function InteractiveExoskeletonHand({
  activeStep,
  totalSteps,
}: InteractiveExoskeletonHandProps) {
  const rootRef = useRef<THREE.Group>(null);
  const handRigRef = useRef<THREE.Group>(null);
  const harnessRef = useRef<THREE.Group>(null);
  const palmFrameRef = useRef<THREE.Group>(null);

  const computerRef = useRef<THREE.Group>(null);
  const screenRef = useRef<THREE.Mesh>(null);
  const scanLineRef = useRef<THREE.Mesh>(null);
  const unityCoreRef = useRef<THREE.Mesh>(null);
  const unityHaloRef = useRef<THREE.Mesh>(null);
  const commLineRef = useRef<THREE.Line>(null);
  const returnLineRef = useRef<THREE.Line>(null);

  const fingerBaseRefs = useRef<(THREE.Group | null)[]>([]);
  const proxRefs = useRef<(THREE.Group | null)[]>([]);
  const midRefs = useRef<(THREE.Group | null)[]>([]);
  const distRefs = useRef<(THREE.Group | null)[]>([]);
  const packetsRef = useRef<(THREE.Mesh | null)[]>([]);
  const returnPacketsRef = useRef<(THREE.Mesh | null)[]>([]);

  const smoothStep = useRef(0);

  const cuffGeo = useMemo(() => new THREE.TorusGeometry(0.36, 0.055, 18, 72), []);
  const braceGeo = useMemo(() => new THREE.BoxGeometry(0.08, 0.48, 0.08), []);
  const railGeo = useMemo(() => new THREE.BoxGeometry(0.06, 0.68, 0.07), []);
  const palmPlateGeo = useMemo(() => new THREE.BoxGeometry(0.56, 0.085, 0.43), []);
  const linkGeo = useMemo(() => new THREE.BoxGeometry(0.06, 0.18, 0.06), []);
  const jointGeo = useMemo(() => new THREE.SphereGeometry(0.022, 12, 12), []);
  const ringGeo = useMemo(() => new THREE.TorusGeometry(0.048, 0.01, 12, 36), []);

  const monitorBodyGeo = useMemo(() => new THREE.BoxGeometry(1.9, 1.24, 0.1), []);
  const screenGeo = useMemo(() => new THREE.PlaneGeometry(1.68, 0.96), []);
  const screenFrameGeo = useMemo(
    () => new THREE.EdgesGeometry(new THREE.BoxGeometry(1.82, 1.06, 0.08)),
    []
  );
  const standStemGeo = useMemo(() => new THREE.CylinderGeometry(0.05, 0.06, 0.28, 14), []);
  const standBaseGeo = useMemo(() => new THREE.BoxGeometry(0.68, 0.06, 0.42), []);
  const keyboardGeo = useMemo(() => new THREE.BoxGeometry(0.88, 0.04, 0.36), []);
  const unityCoreGeo = useMemo(() => new THREE.IcosahedronGeometry(0.16, 1), []);
  const unityHaloGeo = useMemo(() => new THREE.TorusGeometry(0.24, 0.01, 12, 48), []);
  const packetGeo = useMemo(() => new THREE.SphereGeometry(0.03, 12, 12), []);

  const screenBrainGeo = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(0.24, 2);
    const pos = geo.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      v.x *= 1.0;
      v.y *= 0.78;
      v.z *= 0.88;
      const noise = Math.sin(v.x * 6.5) * Math.cos(v.y * 5.8) * 0.016;
      const len = v.length();
      v.normalize().multiplyScalar(len + noise);
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  const screenTumorGeo = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(0.08, 1);
    const pos = geo.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      const noise = Math.sin(v.x * 5 + 0.8) * 0.018;
      const len = v.length();
      v.normalize().multiplyScalar(len + noise);
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  const forwardCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(-0.56, 0.2, 0.06),
          new THREE.Vector3(-0.08, 0.34, 0.28),
          new THREE.Vector3(0.44, 0.33, 0.38),
          new THREE.Vector3(0.95, 0.22, 0.2),
        ],
        false,
        'catmullrom',
        0.2
      ),
    []
  );

  const returnCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(0.95, 0.12, 0.12),
          new THREE.Vector3(0.46, 0.04, 0.01),
          new THREE.Vector3(-0.06, 0.06, -0.04),
          new THREE.Vector3(-0.56, 0.14, 0.02),
        ],
        false,
        'catmullrom',
        0.24
      ),
    []
  );

  const forwardGeometry = useMemo(
    () => new THREE.BufferGeometry().setFromPoints(forwardCurve.getPoints(80)),
    [forwardCurve]
  );
  const returnGeometry = useMemo(
    () => new THREE.BufferGeometry().setFromPoints(returnCurve.getPoints(80)),
    [returnCurve]
  );
  const commLineMaterial = useMemo(
    () => new THREE.LineBasicMaterial({ color: '#00d4ff', transparent: true, opacity: 0.45 }),
    []
  );
  const returnLineMaterial = useMemo(
    () => new THREE.LineBasicMaterial({ color: '#c084fc', transparent: true, opacity: 0.35 }),
    []
  );
  const commLineObject = useMemo(
    () => new THREE.Line(forwardGeometry, commLineMaterial),
    [forwardGeometry, commLineMaterial]
  );
  const returnLineObject = useMemo(
    () => new THREE.Line(returnGeometry, returnLineMaterial),
    [returnGeometry, returnLineMaterial]
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    smoothStep.current = THREE.MathUtils.lerp(smoothStep.current, activeStep, delta * 4.5);

    const maxStep = Math.max(totalSteps - 1, 1);
    const p = THREE.MathUtils.clamp(smoothStep.current / maxStep, 0, 1);
    const assembly = THREE.MathUtils.smoothstep(p, 0.05, 0.35);
    const dexterity = THREE.MathUtils.smoothstep(p, 0.3, 0.8);
    const interaction = THREE.MathUtils.smoothstep(p, 0.62, 1);
    const commReady = THREE.MathUtils.smoothstep(p, 0.18, 0.55);
    const feedbackReady = THREE.MathUtils.smoothstep(p, 0.58, 1);
    const pinch = THREE.MathUtils.clamp(1 - Math.abs(p - 0.64) / 0.2, 0, 1);

    if (rootRef.current) {
      rootRef.current.rotation.y = -0.04 + Math.sin(t * 0.2) * 0.04;
      rootRef.current.rotation.x = -0.04 + Math.sin(t * 0.14) * 0.02;
      rootRef.current.position.y = -0.2 + Math.sin(t * 0.65) * 0.02;
    }

    if (handRigRef.current) {
      handRigRef.current.rotation.y = -0.62 + Math.sin(t * 0.24) * 0.06;
      handRigRef.current.rotation.x = -0.08 + Math.sin(t * 0.19) * 0.02;
      handRigRef.current.rotation.z = Math.sin(t * 0.28) * 0.02;
      handRigRef.current.scale.setScalar(1.08);
    }

    if (harnessRef.current) {
      harnessRef.current.rotation.z = Math.sin(t * 0.9) * 0.05 * assembly;
      harnessRef.current.scale.setScalar(0.82 + assembly * 0.18);
    }

    if (palmFrameRef.current) {
      palmFrameRef.current.rotation.x = -0.06 + Math.sin(t * 1.05) * 0.04 * dexterity;
      palmFrameRef.current.rotation.y = Math.sin(t * 0.8 + 0.5) * 0.06 * dexterity;
    }

    if (computerRef.current) {
      computerRef.current.rotation.y = 0.14 + Math.sin(t * 0.24) * 0.07;
      computerRef.current.rotation.x = Math.sin(t * 0.19) * 0.03;
    }

    if (screenRef.current) {
      const material = screenRef.current.material as THREE.MeshBasicMaterial;
      material.opacity = 0.22 + commReady * 0.28 + Math.sin(t * 3.2) * 0.025;
    }

    if (scanLineRef.current) {
      scanLineRef.current.visible = commReady > 0.08;
      scanLineRef.current.position.y = -0.4 + ((t * 0.22) % 0.8);
      const material = scanLineRef.current.material as THREE.MeshBasicMaterial;
      material.opacity = 0.08 + commReady * 0.2;
    }

    if (unityCoreRef.current) {
      unityCoreRef.current.visible = commReady > 0.04;
      unityCoreRef.current.rotation.y = t * 0.75;
      unityCoreRef.current.rotation.x = t * 0.45;
      unityCoreRef.current.scale.setScalar(0.75 + commReady * 0.25);
      const material = unityCoreRef.current.material as THREE.MeshStandardMaterial;
      material.emissiveIntensity = 0.22 + commReady * 0.52;
    }

    if (unityHaloRef.current) {
      unityHaloRef.current.visible = commReady > 0.04;
      unityHaloRef.current.rotation.z = t * (0.5 + feedbackReady * 0.35);
      unityHaloRef.current.scale.setScalar(0.75 + commReady * 0.32 + Math.sin(t * 3.1) * 0.04);
      const material = unityHaloRef.current.material as THREE.MeshBasicMaterial;
      material.opacity = 0.1 + commReady * 0.28;
    }

    if (commLineRef.current) {
      commLineRef.current.visible = commReady > 0.04;
      const material = commLineRef.current.material as THREE.LineBasicMaterial;
      material.opacity = 0.1 + commReady * 0.55 + Math.sin(t * 3.6) * 0.06;
    }

    if (returnLineRef.current) {
      returnLineRef.current.visible = feedbackReady > 0.04;
      const material = returnLineRef.current.material as THREE.LineBasicMaterial;
      material.opacity = 0.08 + feedbackReady * 0.46 + Math.sin(t * 3.1 + 1.2) * 0.05;
    }

    packetsRef.current.forEach((packet, idx) => {
      if (!packet) return;
      const phase = (t * (0.22 + commReady * 0.62) + idx / 6) % 1;
      packet.visible = commReady > 0.06;
      packet.position.copy(forwardCurve.getPoint(phase));
      packet.scale.setScalar(0.45 + commReady * 0.55);
      const material = packet.material as THREE.MeshBasicMaterial;
      material.opacity = 0.16 + commReady * 0.75;
    });

    returnPacketsRef.current.forEach((packet, idx) => {
      if (!packet) return;
      const phase = (1 - (t * (0.2 + feedbackReady * 0.55) + idx / 4) % 1 + 1) % 1;
      packet.visible = feedbackReady > 0.06;
      packet.position.copy(returnCurve.getPoint(phase));
      packet.scale.setScalar(0.4 + feedbackReady * 0.5);
      const material = packet.material as THREE.MeshBasicMaterial;
      material.opacity = 0.14 + feedbackReady * 0.62;
    });

    fingerSpecs.forEach((finger, idx) => {
      const base = fingerBaseRefs.current[idx];
      const prox = proxRefs.current[idx];
      const mid = midRefs.current[idx];
      const dist = distRefs.current[idx];
      if (!base || !prox || !mid || !dist) return;

      const reveal = THREE.MathUtils.smoothstep(p, 0.08 + idx * 0.05, 0.42 + idx * 0.06);
      const noise = Math.sin(t * (2 + idx * 0.2) + idx * 0.8) * 0.05 * dexterity;

      let curl = 0.12 + dexterity * (0.34 + idx * 0.03) + interaction * 0.2 + noise;
      let spread = finger.spread;
      let baseX = finger.base[0];
      let baseZ = finger.base[2];

      if (finger.thumb) {
        curl = 0.2 + dexterity * 0.26 + interaction * 0.15 + pinch * 0.28 + noise;
        spread = finger.spread + pinch * 0.34;
        baseX -= pinch * 0.06;
        baseZ -= pinch * 0.04;
      } else if (finger.id === 'index') {
        curl += pinch * 0.4;
        baseX -= pinch * 0.04;
        baseZ -= pinch * 0.05;
      }

      base.visible = reveal > 0.03;
      base.position.set(baseX, finger.base[1], baseZ);
      base.scale.setScalar(Math.max(0.01, reveal));
      base.rotation.z = spread + Math.sin(t * 1.2 + idx) * 0.03 * dexterity;
      base.rotation.x = finger.thumb ? 0.18 : 0.04;

      prox.rotation.x = -curl;
      mid.rotation.x = -(curl * 0.74);
      dist.rotation.x = -(curl * 0.56);
    });
  });

  return (
    <group ref={rootRef} position={[0, -0.2, 0]}>
      <group ref={computerRef} position={[-1.78, -0.02, -0.14]} scale={[0.9, 0.9, 0.9]}>
        <mesh geometry={monitorBodyGeo}>
          <meshStandardMaterial color="#0d121f" metalness={0.76} roughness={0.3} />
        </mesh>
        <mesh ref={screenRef} geometry={screenGeo} position={[0, 0, 0.055]}>
          <meshBasicMaterial color="#1cb6d3" transparent opacity={0.24} />
        </mesh>
        <lineSegments geometry={screenFrameGeo}>
          <lineBasicMaterial color="#6b21a8" transparent opacity={0.55} />
        </lineSegments>

        <group position={[0, 0, 0.08]}>
          <mesh geometry={screenBrainGeo} position={[-0.32, -0.02, 0]}>
            <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.45} />
          </mesh>
          <mesh geometry={screenTumorGeo} position={[-0.29, -0.02, 0.05]}>
            <meshBasicMaterial color="#ef4444" wireframe transparent opacity={0.7} />
          </mesh>

          <mesh ref={unityCoreRef} geometry={unityCoreGeo} position={[0.42, 0.06, 0.03]}>
            <meshStandardMaterial
              color="#22c55e"
              emissive="#22c55e"
              emissiveIntensity={0.3}
              metalness={0.48}
              roughness={0.3}
            />
          </mesh>
          <mesh ref={unityHaloRef} geometry={unityHaloGeo} position={[0.42, 0.06, 0.03]}>
            <meshBasicMaterial color="#22c55e" transparent opacity={0.2} />
          </mesh>
          <mesh ref={scanLineRef} position={[0, 0, 0.02]}>
            <planeGeometry args={[1.62, 0.08]} />
            <meshBasicMaterial color="#a855f7" transparent opacity={0.15} />
          </mesh>
        </group>

        <mesh geometry={standStemGeo} position={[0, -0.68, 0]}>
          <meshStandardMaterial color="#1f2937" metalness={0.6} roughness={0.34} />
        </mesh>
        <mesh geometry={standBaseGeo} position={[0, -0.86, 0.02]}>
          <meshStandardMaterial color="#111827" metalness={0.72} roughness={0.32} />
        </mesh>
        <mesh geometry={keyboardGeo} position={[0, -0.98, 0.34]} rotation={[-0.22, 0, 0]}>
          <meshStandardMaterial color="#1f2937" metalness={0.38} roughness={0.46} />
        </mesh>
      </group>

      <primitive
        object={commLineObject}
        ref={(node: THREE.Object3D | null) => {
          commLineRef.current = node as THREE.Line | null;
        }}
      />
      <primitive
        object={returnLineObject}
        ref={(node: THREE.Object3D | null) => {
          returnLineRef.current = node as THREE.Line | null;
        }}
      />

      {Array.from({ length: 6 }).map((_, idx) => (
        <mesh
          key={`forward-packet-${idx}`}
          ref={(node) => {
            packetsRef.current[idx] = node;
          }}
          geometry={packetGeo}
        >
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.8} />
        </mesh>
      ))}

      {Array.from({ length: 4 }).map((_, idx) => (
        <mesh
          key={`return-packet-${idx}`}
          ref={(node) => {
            returnPacketsRef.current[idx] = node;
          }}
          geometry={packetGeo}
        >
          <meshBasicMaterial color="#c084fc" transparent opacity={0.7} />
        </mesh>
      ))}

      <group ref={handRigRef} position={[0.88, -0.02, 0.02]}>
        <group ref={harnessRef} position={[0, -0.45, 0]}>
          <mesh geometry={cuffGeo} position={[0, -0.18, -0.02]} rotation={[Math.PI / 2, 0, 0]}>
            <meshStandardMaterial color="#e53935" metalness={0.48} roughness={0.34} />
          </mesh>
          <mesh geometry={cuffGeo} position={[0, 0.1, -0.04]} rotation={[Math.PI / 2, 0, 0]}>
            <meshStandardMaterial color="#ef4444" metalness={0.45} roughness={0.35} />
          </mesh>

          <mesh geometry={braceGeo} position={[0.2, -0.04, 0.1]} rotation={[0.2, 0, 0.18]}>
            <meshStandardMaterial color="#17191f" metalness={0.62} roughness={0.35} />
          </mesh>
          <mesh geometry={braceGeo} position={[-0.2, -0.04, 0.1]} rotation={[0.2, 0, -0.18]}>
            <meshStandardMaterial color="#17191f" metalness={0.62} roughness={0.35} />
          </mesh>

          <mesh geometry={railGeo} position={[0.18, 0.33, 0.15]} rotation={[-0.28, 0.1, 0.06]}>
            <meshStandardMaterial color="#0f1117" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh geometry={railGeo} position={[-0.18, 0.33, 0.15]} rotation={[-0.28, -0.1, -0.06]}>
            <meshStandardMaterial color="#0f1117" metalness={0.7} roughness={0.3} />
          </mesh>
        </group>

        <group ref={palmFrameRef} position={[0, -0.02, 0.14]}>
          <mesh geometry={palmPlateGeo}>
            <meshStandardMaterial color="#0f1218" metalness={0.74} roughness={0.3} />
          </mesh>
          <mesh geometry={palmPlateGeo} scale={[0.88, 0.35, 0.82]} position={[0, 0.05, 0]}>
            <meshStandardMaterial color="#21252f" metalness={0.66} roughness={0.36} />
          </mesh>

          <mesh geometry={ringGeo} position={[0.15, 0.02, 0.18]} rotation={[Math.PI / 2, 0, 0]}>
            <meshStandardMaterial color="#ef4444" metalness={0.46} roughness={0.34} />
          </mesh>
          <mesh geometry={ringGeo} position={[-0.15, 0.02, 0.18]} rotation={[Math.PI / 2, 0, 0]}>
            <meshStandardMaterial color="#ef4444" metalness={0.46} roughness={0.34} />
          </mesh>

          {fingerSpecs.map((finger, idx) => {
            const [pLen, mLen, dLen] = finger.lengths;
            return (
              <group
                key={finger.id}
                ref={(node) => {
                  fingerBaseRefs.current[idx] = node;
                }}
                position={finger.base}
              >
                <mesh geometry={jointGeo}>
                  <meshStandardMaterial color="#9ca3af" metalness={0.44} roughness={0.28} />
                </mesh>
                <mesh geometry={ringGeo} rotation={[Math.PI / 2, 0, 0]}>
                  <meshStandardMaterial color="#ef4444" metalness={0.46} roughness={0.34} />
                </mesh>

                <group
                  ref={(node) => {
                    proxRefs.current[idx] = node;
                  }}
                >
                  <mesh geometry={linkGeo} scale={[1, pLen / 0.18, 1]} position={[0, pLen * 0.5, 0]}>
                    <meshStandardMaterial color="#11141a" metalness={0.72} roughness={0.3} />
                  </mesh>
                  <mesh geometry={jointGeo} position={[0, pLen, 0]}>
                    <meshStandardMaterial color="#a3aab6" metalness={0.45} roughness={0.28} />
                  </mesh>

                  <group
                    ref={(node) => {
                      midRefs.current[idx] = node;
                    }}
                    position={[0, pLen, 0]}
                  >
                    <mesh
                      geometry={linkGeo}
                      scale={[0.92, mLen / 0.18, 0.92]}
                      position={[0, mLen * 0.5, 0]}
                    >
                      <meshStandardMaterial color="#141820" metalness={0.7} roughness={0.32} />
                    </mesh>
                    <mesh geometry={jointGeo} scale={[0.92, 0.92, 0.92]} position={[0, mLen, 0]}>
                      <meshStandardMaterial color="#a3aab6" metalness={0.45} roughness={0.28} />
                    </mesh>

                    <group
                      ref={(node) => {
                        distRefs.current[idx] = node;
                      }}
                      position={[0, mLen, 0]}
                    >
                      <mesh
                        geometry={linkGeo}
                        scale={[0.84, dLen / 0.18, 0.84]}
                        position={[0, dLen * 0.5, 0]}
                      >
                        <meshStandardMaterial color="#171b24" metalness={0.68} roughness={0.34} />
                      </mesh>
                      <mesh
                        geometry={ringGeo}
                        scale={[0.86, 0.86, 0.86]}
                        position={[0, dLen, 0]}
                        rotation={[Math.PI / 2, 0, 0]}
                      >
                        <meshStandardMaterial color="#ef4444" metalness={0.46} roughness={0.34} />
                      </mesh>
                    </group>
                  </group>
                </group>
              </group>
            );
          })}
        </group>
      </group>
    </group>
  );
});

export default InteractiveExoskeletonHand;
