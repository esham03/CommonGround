"use client";

import React from "react";

export interface Scooter3DProps {
  wheelSpin: number;
  kickstandProgress: number;
  bagOpenProgress: number;
  headlightPulse: number;
}

export function Scooter3D({
  wheelSpin,
  kickstandProgress,
  bagOpenProgress,
  headlightPulse,
}: Scooter3DProps) {
  const tiltAngle = kickstandProgress * -0.09;
  const kickstandAngle = -1.2 + kickstandProgress * 0.95;
  const bagLidAngle = bagOpenProgress * -0.85;

  return (
    <group rotation={[tiltAngle, 0, 0]}>
      {/* Rear Wheel (Alloy rim + tire) */}
      <group position={[-0.72, 0.27, 0]} rotation={[0, 0, -wheelSpin]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[0.21, 0.068, 20, 36]} />
          <meshStandardMaterial color="#181f29" roughness={0.7} metalness={0.2} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.15, 0.15, 0.08, 24]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.125, 0.012, 10, 28]} />
          <meshStandardMaterial
            color="#58B0E6"
            emissive="#58B0E6"
            emissiveIntensity={0.8}
          />
        </mesh>
      </group>

      {/* Front Wheel (Alloy rim + tire) */}
      <group position={[0.74, 0.27, 0]} rotation={[0, 0, -wheelSpin]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[0.21, 0.068, 20, 36]} />
          <meshStandardMaterial color="#181f29" roughness={0.7} metalness={0.2} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.15, 0.15, 0.08, 24]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.125, 0.012, 10, 28]} />
          <meshStandardMaterial
            color="#58B0E6"
            emissive="#58B0E6"
            emissiveIntensity={0.8}
          />
        </mesh>
      </group>

      {/* Smooth Rounded Lower Deck */}
      <mesh position={[0.02, 0.31, 0]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <capsuleGeometry args={[0.13, 0.88, 12, 24]} />
        <meshPhysicalMaterial
          color="#243b55"
          metalness={0.45}
          roughness={0.2}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Sculpted Glossy Sky-Blue Rear Cowling */}
      <mesh position={[-0.45, 0.56, 0]} rotation={[0, 0, 1.32]} castShadow>
        <capsuleGeometry args={[0.21, 0.44, 16, 28]} />
        <meshPhysicalMaterial
          color="#58B0E6"
          metalness={0.35}
          roughness={0.14}
          clearcoat={1}
          clearcoatRoughness={0.08}
        />
      </mesh>

      {/* Cushioned Rounded Seat */}
      <mesh position={[-0.38, 0.81, 0]} rotation={[0, 0, 1.48]} castShadow>
        <capsuleGeometry args={[0.12, 0.42, 12, 24]} />
        <meshStandardMaterial color="#1e293b" roughness={0.8} metalness={0.1} />
      </mesh>

      {/* Rear Crimson Taillight */}
      <mesh position={[-0.82, 0.62, 0]}>
        <capsuleGeometry args={[0.032, 0.14, 8, 16]} />
        <meshStandardMaterial
          color="#E11D48"
          emissive="#E11D48"
          emissiveIntensity={2.0}
        />
      </mesh>

      {/* Sculpted Front Apron / Leg Shield */}
      <mesh position={[0.52, 0.72, 0]} rotation={[0, 0, 0.28]} castShadow>
        <capsuleGeometry args={[0.17, 0.56, 16, 28]} />
        <meshPhysicalMaterial
          color="#58B0E6"
          metalness={0.35}
          roughness={0.14}
          clearcoat={1}
          clearcoatRoughness={0.08}
        />
      </mesh>

      {/* Chrome Front Fork */}
      <mesh position={[0.63, 0.52, 0]} rotation={[0, 0, 0.28]} castShadow>
        <cylinderGeometry args={[0.035, 0.035, 0.54, 16]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.92} roughness={0.15} />
      </mesh>

      {/* Steering Stem & Tinted Glass Windscreen */}
      <mesh position={[0.45, 1.04, 0]} rotation={[0, 0, 0.24]} castShadow>
        <cylinderGeometry args={[0.04, 0.045, 0.38, 16]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.2} />
      </mesh>
      <mesh position={[0.52, 1.24, 0]} rotation={[0, 0, 0.35]}>
        <cylinderGeometry args={[0.16, 0.18, 0.26, 20, 1, true, -Math.PI * 0.4, Math.PI * 0.8]} />
        <meshPhysicalMaterial
          color="#D4F0FF"
          transparent
          opacity={0.35}
          roughness={0.08}
          metalness={0.1}
        />
      </mesh>

      {/* Handlebars & Grips */}
      <group position={[0.4, 1.18, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.024, 0.024, 0.62, 16]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.18} />
        </mesh>
        <mesh position={[0, 0, 0.32]} rotation={[Math.PI / 2, 0, 0]}>
          <capsuleGeometry args={[0.03, 0.11, 8, 12]} />
          <meshStandardMaterial color="#0f172a" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0, -0.32]} rotation={[Math.PI / 2, 0, 0]}>
          <capsuleGeometry args={[0.03, 0.11, 8, 12]} />
          <meshStandardMaterial color="#0f172a" roughness={0.85} />
        </mesh>
      </group>

      {/* Bright LED Headlight Halo */}
      <mesh position={[0.66, 0.92, 0]} rotation={[0, 0, -0.25]}>
        <cylinderGeometry args={[0.085, 0.085, 0.05, 24]} />
        <meshStandardMaterial
          color="#D4F0FF"
          emissive="#D4F0FF"
          emissiveIntensity={2.0 + headlightPulse * 0.6}
        />
      </mesh>
      <spotLight
        position={[0.74, 0.92, 0]}
        angle={0.5}
        penumbra={0.65}
        intensity={5.5}
        distance={9}
        color="#D4F0FF"
      />

      {/* Rounded Side Storage Bag (+Z side facing camera) */}
      <group position={[-0.45, 0.56, 0.24]}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <capsuleGeometry args={[0.11, 0.22, 10, 20]} />
          <meshPhysicalMaterial
            color="#1e293b"
            metalness={0.3}
            roughness={0.35}
            clearcoat={0.6}
          />
        </mesh>
        <group position={[0, 0.1, 0]} rotation={[bagLidAngle, 0, 0]}>
          <mesh position={[0, 0.015, 0]} rotation={[0, 0, Math.PI / 2]}>
            <capsuleGeometry args={[0.025, 0.24, 8, 16]} />
            <meshStandardMaterial
              color="#8ED4F7"
              emissive="#58B0E6"
              emissiveIntensity={0.6 + bagOpenProgress * 2.4}
            />
          </mesh>
        </group>
        {bagOpenProgress > 0.05 && (
          <pointLight
            position={[0.08, 0.25, 0.2]}
            intensity={bagOpenProgress * 4.5}
            distance={3.5}
            color="#8ED4F7"
          />
        )}
      </group>

      {/* Animated Chrome Kickstand */}
      <group position={[-0.1, 0.25, 0.16]} rotation={[kickstandAngle, 0, 0.18]}>
        <mesh position={[0, -0.14, 0]} castShadow>
          <cylinderGeometry args={[0.018, 0.015, 0.28, 12]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
}
