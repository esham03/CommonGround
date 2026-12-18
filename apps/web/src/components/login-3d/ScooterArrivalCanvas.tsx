"use client";

import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Rider3D } from "@/components/login-3d/Rider3D";
import { Scooter3D } from "@/components/login-3d/Scooter3D";
import { UrbanEnvironment3D } from "@/components/login-3d/UrbanEnvironment3D";
import {
  getPhaseFromTime,
  SCENE_DURATIONS,
  type ArrivalScenePhase,
} from "@/components/login-3d/types";

interface SceneContentProps {
  timelineEpoch: number;
  onPhaseChange: (phase: ArrivalScenePhase) => void;
  onRevealProgress: (progress: number) => void;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function SceneContent({
  timelineEpoch,
  onPhaseChange,
  onRevealProgress,
}: SceneContentProps) {
  const actorGroupRef = useRef<THREE.Group>(null);
  const portalRingRef = useRef<THREE.Mesh>(null);
  const elapsedRef = useRef(0);
  const lastEpochRef = useRef(timelineEpoch);
  const lastPhaseRef = useRef<ArrivalScenePhase>("arrival");

  const [wheelSpin, setWheelSpin] = useState(0);
  const [kickstandProgress, setKickstandProgress] = useState(0);
  const [bagOpenProgress, setBagOpenProgress] = useState(0);
  const [phase, setPhase] = useState<ArrivalScenePhase>("arrival");
  const [phaseProgress, setPhaseProgress] = useState(0);
  const [idleTime, setIdleTime] = useState(0);

  useFrame((state, delta) => {
    if (lastEpochRef.current !== timelineEpoch) {
      lastEpochRef.current = timelineEpoch;
      elapsedRef.current = 0;
      lastPhaseRef.current = "arrival";
      onRevealProgress(0);
    }

    const dt = Math.min(delta, 0.05);
    elapsedRef.current += dt;
    const t = elapsedRef.current;

    const currentPhase = getPhaseFromTime(t);
    if (currentPhase !== lastPhaseRef.current) {
      lastPhaseRef.current = currentPhase;
      onPhaseChange(currentPhase);
    }

    let scooterX = -1.25;
    let currentWheelSpin = 0;
    let currentKickstand = 0;
    let currentBagOpen = 0;
    let currentPhaseProgress = 1;

    if (t < SCENE_DURATIONS.ARRIVAL_END) {
      const p = easeOutCubic(t / SCENE_DURATIONS.ARRIVAL_END);
      scooterX = -6.8 + p * 5.55;
      currentWheelSpin = p * 18;
      currentPhaseProgress = p;
    } else if (t < SCENE_DURATIONS.PARKING_END) {
      const p =
        (t - SCENE_DURATIONS.ARRIVAL_END) /
        (SCENE_DURATIONS.PARKING_END - SCENE_DURATIONS.ARRIVAL_END);
      scooterX = -1.25;
      currentWheelSpin = 18;
      currentKickstand = Math.min(1, p * 1.35);
      currentPhaseProgress = p;
    } else if (t < SCENE_DURATIONS.REVEAL_END) {
      const p =
        (t - SCENE_DURATIONS.PARKING_END) /
        (SCENE_DURATIONS.REVEAL_END - SCENE_DURATIONS.PARKING_END);
      scooterX = -1.25;
      currentWheelSpin = 18;
      currentKickstand = 1;
      currentBagOpen = Math.sin(Math.min(1, p * 1.2) * Math.PI * 0.5);
      currentPhaseProgress = p;
      onRevealProgress(easeOutCubic(p));
    } else {
      scooterX = -1.25;
      currentWheelSpin = 18;
      currentKickstand = 1;
      currentBagOpen = 1;
      currentPhaseProgress = 1;
      onRevealProgress(1);
    }

    if (actorGroupRef.current) {
      actorGroupRef.current.position.x = scooterX;
    }

    // Subtle glowing energy ring pulse during Scene 3 reveal (no flat grey box)
    if (portalRingRef.current) {
      if (t >= SCENE_DURATIONS.PARKING_END && t < SCENE_DURATIONS.REVEAL_END) {
        const p = easeOutCubic(
          (t - SCENE_DURATIONS.PARKING_END) /
            (SCENE_DURATIONS.REVEAL_END - SCENE_DURATIONS.PARKING_END)
        );
        portalRingRef.current.visible = true;
        portalRingRef.current.position.set(-1.55 + p * 2.2, 0.72 + Math.sin(p * Math.PI) * 0.45, 0.35);
        portalRingRef.current.scale.setScalar(0.25 + Math.sin(p * Math.PI) * 0.75);
      } else {
        portalRingRef.current.visible = false;
      }
    }

    // Mouse-responsive camera parallax framed tightly on scooter + rider + right panel
    const targetCamX = 0.25 + state.pointer.x * 0.28;
    const targetCamY = 1.48 + state.pointer.y * 0.14;
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      targetCamX,
      0.04
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      targetCamY,
      0.04
    );
    state.camera.lookAt(0.15, 0.88, 0);

    setWheelSpin(currentWheelSpin);
    setKickstandProgress(currentKickstand);
    setBagOpenProgress(currentBagOpen);
    setPhase(currentPhase);
    setPhaseProgress(currentPhaseProgress);
    setIdleTime(t);
  });

  return (
    <>
      <UrbanEnvironment3D />

      <group ref={actorGroupRef} position={[-6.8, 0, 0]} rotation={[0, 0.16, 0]}>
        <Scooter3D
          wheelSpin={wheelSpin}
          kickstandProgress={kickstandProgress}
          bagOpenProgress={bagOpenProgress}
          headlightPulse={Math.sin(idleTime * 3) * 0.5 + 0.5}
        />
        <Rider3D
          phase={phase}
          phaseProgress={phaseProgress}
          idleTime={idleTime}
        />
      </group>

      {/* Soft glowing energy ring during Scene 3 reveal */}
      <mesh ref={portalRingRef} visible={false}>
        <torusGeometry args={[0.35, 0.02, 16, 48]} />
        <meshStandardMaterial
          color="#D4F0FF"
          emissive="#58B0E6"
          emissiveIntensity={2.2}
          transparent
          opacity={0.75}
        />
      </mesh>
    </>
  );
}

export interface ScooterArrivalCanvasProps {
  timelineEpoch: number;
  onPhaseChange: (phase: ArrivalScenePhase) => void;
  onRevealProgress: (progress: number) => void;
}

export function ScooterArrivalCanvas({
  timelineEpoch,
  onPhaseChange,
  onRevealProgress,
}: ScooterArrivalCanvasProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0.25, 1.48, 5.1], fov: 37 }}
      className="h-full w-full"
    >
      <SceneContent
        timelineEpoch={timelineEpoch}
        onPhaseChange={onPhaseChange}
        onRevealProgress={onRevealProgress}
      />
    </Canvas>
  );
}
