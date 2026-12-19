"use client";

import React from "react";
import type { ArrivalScenePhase } from "@/components/login-3d/types";

export interface Rider3DProps {
  phase: ArrivalScenePhase;
  phaseProgress: number;
  idleTime: number;
}

export function Rider3D({ phase, phaseProgress, idleTime }: Rider3DProps) {
  let posX = -0.32;
  let posY = 0.0;
  let posZ = 0.0;
  let bodyYaw = 0;
  let torsoLean = 0.14;
  let leftLegSwing = 0;
  let rightLegSwing = 0;
  let rightArmReach = 0;
  let leftArmPose = -0.5;
  let headYaw = 0;
  let headPitch = 0;

  if (phase === "arrival") {
    posX = -0.34;
    posY = 0.34 + Math.sin(idleTime * 9) * 0.008;
    posZ = 0;
    torsoLean = 0.16;
    leftArmPose = -0.78;
    rightArmReach = -0.78;
    leftLegSwing = 0.35;
    rightLegSwing = 0.35;
  } else if (phase === "parking") {
    const t = Math.min(1, Math.max(0, phaseProgress));
    const smooth = t * t * (3 - 2 * t);
    posX = -0.34 + smooth * 0.44;
    posY = (1 - smooth) * 0.34;
    posZ = smooth * 0.72;
    torsoLean = 0.16 * (1 - smooth);
    bodyYaw = smooth * 0.35;
    leftArmPose = -0.78 + smooth * 0.65;
    rightArmReach = -0.78 + smooth * 0.65;
    leftLegSwing = Math.sin(smooth * Math.PI) * 0.45;
    rightLegSwing = -Math.sin(smooth * Math.PI) * 0.35;
  } else if (phase === "reveal") {
    const t = Math.min(1, Math.max(0, phaseProgress));
    const reachCurve = Math.sin(t * Math.PI);
    posX = 0.1;
    posY = 0;
    posZ = 0.72;
    bodyYaw = 0.35 + t * 0.5;
    torsoLean = reachCurve * 0.12;
    rightArmReach = -0.15 - reachCurve * 0.85;
    leftArmPose = -0.12;
    headYaw = -0.2 + t * 0.4;
  } else {
    posX = 0.1;
    posY = Math.sin(idleTime * 2.1) * 0.012;
    posZ = 0.72;
    bodyYaw = 0.85;
    torsoLean = Math.sin(idleTime * 1.4) * 0.025;
    leftArmPose = -0.1 + Math.sin(idleTime * 1.6) * 0.04;
    rightArmReach = -0.14 - Math.sin(idleTime * 1.6) * 0.04;
    headYaw = 0.25 + Math.sin(idleTime * 0.9) * 0.08;
    headPitch = Math.sin(idleTime * 1.2) * 0.03;
  }

  return (
    <group position={[posX, posY, posZ]} rotation={[0, bodyYaw, 0]}>
      {/* Pelvis */}
      <mesh position={[0, 0.9, 0]} castShadow>
        <capsuleGeometry args={[0.1, 0.1, 10, 16]} />
        <meshStandardMaterial color="#1e293b" roughness={0.65} />
      </mesh>

      {/* Left Leg */}
      <group position={[-0.085, 0.85, 0]} rotation={[0, 0, leftLegSwing]}>
        <mesh position={[0, -0.22, 0]} castShadow>
          <capsuleGeometry args={[0.058, 0.32, 10, 16]} />
          <meshStandardMaterial color="#1e293b" roughness={0.7} />
        </mesh>
        <mesh position={[0, -0.6, 0]} castShadow>
          <capsuleGeometry args={[0.048, 0.3, 10, 16]} />
          <meshStandardMaterial color="#273449" roughness={0.7} />
        </mesh>
        <mesh position={[0.04, -0.81, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <capsuleGeometry args={[0.045, 0.1, 8, 12]} />
          <meshStandardMaterial color="#D4F0FF" roughness={0.35} />
        </mesh>
      </group>

      {/* Right Leg */}
      <group position={[0.085, 0.85, 0]} rotation={[0, 0, rightLegSwing]}>
        <mesh position={[0, -0.22, 0]} castShadow>
          <capsuleGeometry args={[0.058, 0.32, 10, 16]} />
          <meshStandardMaterial color="#1e293b" roughness={0.7} />
        </mesh>
        <mesh position={[0, -0.6, 0]} castShadow>
          <capsuleGeometry args={[0.048, 0.3, 10, 16]} />
          <meshStandardMaterial color="#273449" roughness={0.7} />
        </mesh>
        <mesh position={[0.04, -0.81, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <capsuleGeometry args={[0.045, 0.1, 8, 12]} />
          <meshStandardMaterial color="#D4F0FF" roughness={0.35} />
        </mesh>
      </group>

      {/* Sculpted Jacket Torso */}
      <group position={[0, 0.94, 0]} rotation={[0, 0, -torsoLean]}>
        <mesh position={[0, 0.25, 0]} castShadow>
          <capsuleGeometry args={[0.145, 0.28, 14, 24]} />
          <meshPhysicalMaterial
            color="#2b4c70"
            roughness={0.38}
            metalness={0.18}
            clearcoat={0.35}
          />
        </mesh>
        {/* Collar & Ice-Blue Zip Accent */}
        <mesh position={[0.135, 0.25, 0]}>
          <capsuleGeometry args={[0.015, 0.28, 8, 12]} />
          <meshStandardMaterial
            color="#8ED4F7"
            emissive="#58B0E6"
            emissiveIntensity={0.6}
          />
        </mesh>

        {/* Left Arm */}
        <group position={[-0.02, 0.44, -0.17]} rotation={[0, 0, -leftArmPose]}>
          <mesh position={[0, -0.18, 0]} castShadow>
            <capsuleGeometry args={[0.046, 0.28, 10, 16]} />
            <meshStandardMaterial color="#2b4c70" roughness={0.45} />
          </mesh>
          <mesh position={[0, -0.38, 0]}>
            <sphereGeometry args={[0.042, 14, 14]} />
            <meshStandardMaterial color="#e0b294" roughness={0.55} />
          </mesh>
        </group>

        {/* Right Arm */}
        <group position={[0.02, 0.44, 0.17]} rotation={[0, 0, -rightArmReach]}>
          <mesh position={[0, -0.18, 0]} castShadow>
            <capsuleGeometry args={[0.046, 0.28, 10, 16]} />
            <meshStandardMaterial color="#2b4c70" roughness={0.45} />
          </mesh>
          <mesh position={[0, -0.38, 0]}>
            <sphereGeometry args={[0.042, 14, 14]} />
            <meshStandardMaterial color="#e0b294" roughness={0.55} />
          </mesh>
        </group>

        {/* Head, Hair & Modern Sunglasses */}
        <group position={[0.02, 0.58, 0]} rotation={[headPitch, headYaw, 0]}>
          <mesh position={[0, 0.06, 0]} castShadow>
            <sphereGeometry args={[0.125, 24, 24]} />
            <meshStandardMaterial color="#e4b79a" roughness={0.5} />
          </mesh>
          <mesh position={[-0.02, 0.13, 0]} castShadow>
            <sphereGeometry args={[0.132, 20, 20, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
            <meshStandardMaterial color="#111827" roughness={0.6} />
          </mesh>
          <mesh position={[0.105, 0.08, 0]}>
            <capsuleGeometry args={[0.022, 0.12, 8, 12]} />
            <meshPhysicalMaterial
              color="#0b1522"
              metalness={0.9}
              roughness={0.08}
              clearcoat={1}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}
