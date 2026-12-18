"use client";

import React from "react";
import type { ArrivalScenePhase } from "@/components/login-3d/types";

export interface Rider3DProps {
  phase: ArrivalScenePhase;
  phaseProgress: number; // 0..1 within current phase
  idleTime: number;
}

export function Rider3D({ phase, phaseProgress, idleTime }: Rider3DProps) {
  // Position & orientation choreography
  let posX = -0.32;
  let posY = 0.0;
  let posZ = 0.0;
  let bodyYaw = 0;
  let torsoLean = 0.16;
  let leftLegSwing = 0;
  let rightLegSwing = 0;
  let rightArmReach = 0;
  let leftArmPose = -0.5;
  let headYaw = 0;
  let headPitch = 0;

  if (phase === "arrival") {
    // Riding posture on the scooter
    posX = -0.34;
    posY = 0.34 + Math.sin(idleTime * 9) * 0.008;
    posZ = 0;
    torsoLean = 0.18;
    leftArmPose = -0.75;
    rightArmReach = -0.75;
    leftLegSwing = 0.35;
    rightLegSwing = 0.35;
  } else if (phase === "parking") {
    // Dismounting smoothly to the camera side (+Z)
    const t = Math.min(1, Math.max(0, phaseProgress));
    const smooth = t * t * (3 - 2 * t);
    posX = -0.34 + smooth * 0.42;
    posY = (1 - smooth) * 0.34;
    posZ = smooth * 0.68;
    torsoLean = 0.18 * (1 - smooth);
    bodyYaw = smooth * 0.35;
    leftArmPose = -0.75 + smooth * 0.65;
    rightArmReach = -0.75 + smooth * 0.65;
    leftLegSwing = Math.sin(smooth * Math.PI) * 0.45;
    rightLegSwing = -Math.sin(smooth * Math.PI) * 0.35;
  } else if (phase === "reveal") {
    // Turns toward scooter side bag & reaches to pull out the floating login panel
    const t = Math.min(1, Math.max(0, phaseProgress));
    const reachCurve = Math.sin(t * Math.PI);
    posX = 0.08;
    posY = 0;
    posZ = 0.68;
    bodyYaw = 0.35 + t * 0.55;
    torsoLean = reachCurve * 0.12;
    rightArmReach = -0.15 - reachCurve * 0.75;
    leftArmPose = -0.12;
    headYaw = -0.25 + t * 0.45;
  } else {
    // Casual standing idle beside the parked scooter
    posX = 0.08;
    posY = Math.sin(idleTime * 2.1) * 0.012;
    posZ = 0.68;
    bodyYaw = 0.9;
    torsoLean = Math.sin(idleTime * 1.4) * 0.025;
    leftArmPose = -0.1 + Math.sin(idleTime * 1.6) * 0.04;
    rightArmReach = -0.14 - Math.sin(idleTime * 1.6) * 0.04;
    headYaw = 0.22 + Math.sin(idleTime * 0.9) * 0.08;
    headPitch = Math.sin(idleTime * 1.2) * 0.03;
  }

  return (
    <group position={[posX, posY, posZ]} rotation={[0, bodyYaw, 0]}>
      {/* Pelvis */}
      <mesh position={[0, 0.88, 0]} castShadow>
        <boxGeometry args={[0.26, 0.14, 0.18]} />
        <meshStandardMaterial color="#0f172a" roughness={0.7} />
      </mesh>

      {/* Left Leg */}
      <group position={[-0.08, 0.84, 0]} rotation={[0, 0, leftLegSwing]}>
        <mesh position={[0, -0.22, 0]} castShadow>
          <cylinderGeometry args={[0.065, 0.055, 0.44, 14]} />
          <meshStandardMaterial color="#0f172a" roughness={0.75} />
        </mesh>
        <mesh position={[0, -0.62, 0]} castShadow>
          <cylinderGeometry args={[0.052, 0.045, 0.4, 14]} />
          <meshStandardMaterial color="#111827" roughness={0.75} />
        </mesh>
        {/* Sneaker */}
        <mesh position={[0.04, -0.82, 0]} castShadow>
          <boxGeometry args={[0.18, 0.08, 0.1]} />
          <meshStandardMaterial color="#D4F0FF" roughness={0.4} />
        </mesh>
      </group>

      {/* Right Leg */}
      <group position={[0.08, 0.84, 0]} rotation={[0, 0, rightLegSwing]}>
        <mesh position={[0, -0.22, 0]} castShadow>
          <cylinderGeometry args={[0.065, 0.055, 0.44, 14]} />
          <meshStandardMaterial color="#0f172a" roughness={0.75} />
        </mesh>
        <mesh position={[0, -0.62, 0]} castShadow>
          <cylinderGeometry args={[0.052, 0.045, 0.4, 14]} />
          <meshStandardMaterial color="#111827" roughness={0.75} />
        </mesh>
        <mesh position={[0.04, -0.82, 0]} castShadow>
          <boxGeometry args={[0.18, 0.08, 0.1]} />
          <meshStandardMaterial color="#D4F0FF" roughness={0.4} />
        </mesh>
      </group>

      {/* Torso (Modern Bomber Jacket) */}
      <group position={[0, 0.94, 0]} rotation={[0, 0, -torsoLean]}>
        <mesh position={[0, 0.25, 0]} castShadow>
          <boxGeometry args={[0.3, 0.48, 0.24]} />
          <meshPhysicalMaterial
            color="#15263a"
            roughness={0.45}
            metalness={0.2}
            clearcoat={0.3}
          />
        </mesh>
        {/* Jacket Stripe Accent */}
        <mesh position={[0.155, 0.26, 0]}>
          <boxGeometry args={[0.012, 0.36, 0.06]} />
          <meshStandardMaterial
            color="#58B0E6"
            emissive="#58B0E6"
            emissiveIntensity={0.65}
          />
        </mesh>

        {/* Left Arm */}
        <group position={[-0.02, 0.44, -0.17]} rotation={[0, 0, -leftArmPose]}>
          <mesh position={[0, -0.18, 0]} castShadow>
            <cylinderGeometry args={[0.048, 0.042, 0.38, 12]} />
            <meshStandardMaterial color="#15263a" roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.39, 0]}>
            <sphereGeometry args={[0.042, 12, 12]} />
            <meshStandardMaterial color="#d8a88a" roughness={0.6} />
          </mesh>
        </group>

        {/* Right Arm */}
        <group position={[0.02, 0.44, 0.17]} rotation={[0, 0, -rightArmReach]}>
          <mesh position={[0, -0.18, 0]} castShadow>
            <cylinderGeometry args={[0.048, 0.042, 0.38, 12]} />
            <meshStandardMaterial color="#15263a" roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.39, 0]}>
            <sphereGeometry args={[0.042, 12, 12]} />
            <meshStandardMaterial color="#d8a88a" roughness={0.6} />
          </mesh>
        </group>

        {/* Head & Stylized Hair + Modern Visor */}
        <group position={[0.02, 0.58, 0]} rotation={[headPitch, headYaw, 0]}>
          <mesh position={[0, 0.06, 0]} castShadow>
            <sphereGeometry args={[0.125, 24, 24]} />
            <meshStandardMaterial color="#ddb092" roughness={0.55} />
          </mesh>
          {/* Stylized Hair */}
          <mesh position={[-0.02, 0.13, 0]} castShadow>
            <sphereGeometry args={[0.13, 20, 20, 0, Math.PI * 2, 0, Math.PI * 0.6]} />
            <meshStandardMaterial color="#0b1118" roughness={0.65} />
          </mesh>
          {/* Modern Sunglasses / Visor */}
          <mesh position={[0.1, 0.08, 0]}>
            <boxGeometry args={[0.04, 0.038, 0.17]} />
            <meshPhysicalMaterial
              color="#08121e"
              metalness={0.9}
              roughness={0.1}
              clearcoat={1}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}
