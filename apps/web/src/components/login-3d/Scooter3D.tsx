"use client";

import React from "react";

export interface Scooter3DProps {
  wheelSpin: number;
  kickstandProgress: number; // 0 = retracted, 1 = deployed
  bagOpenProgress: number; // 0 = closed, 1 = open
  headlightPulse: number;
}

export function Scooter3D({
  wheelSpin,
  kickstandProgress,
  bagOpenProgress,
  headlightPulse,
}: Scooter3DProps) {
  const tiltAngle = kickstandProgress * -0.11;
  const kickstandAngle = -1.2 + kickstandProgress * 0.95;
  const bagLidAngle = bagOpenProgress * -0.95;

  return (
    <group rotation={[tiltAngle, 0, 0]}>
      {/* Rear Wheel */}
      <group position={[-0.68, 0.26, 0]} rotation={[0, 0, -wheelSpin]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[0.21, 0.065, 16, 32]} />
          <meshStandardMaterial color="#0b1016" roughness={0.75} metalness={0.15} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.145, 0.145, 0.08, 20]} />
          <meshStandardMaterial color="#1e293b" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.12, 0.012, 8, 24]} />
          <meshStandardMaterial
            color="#58B0E6"
            emissive="#58B0E6"
            emissiveIntensity={0.6}
          />
        </mesh>
      </group>

      {/* Front Wheel */}
      <group position={[0.72, 0.26, 0]} rotation={[0, 0, -wheelSpin]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[0.21, 0.065, 16, 32]} />
          <meshStandardMaterial color="#0b1016" roughness={0.75} metalness={0.15} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.145, 0.145, 0.08, 20]} />
          <meshStandardMaterial color="#1e293b" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.12, 0.012, 8, 24]} />
          <meshStandardMaterial
            color="#58B0E6"
            emissive="#58B0E6"
            emissiveIntensity={0.6}
          />
        </mesh>
      </group>

      {/* Sculpted Lower Deck */}
      <mesh position={[0.02, 0.3, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.05, 0.1, 0.34]} />
        <meshPhysicalMaterial
          color="#0f1c2b"
          metalness={0.55}
          roughness={0.25}
          clearcoat={0.9}
          clearcoatRoughness={0.15}
        />
      </mesh>

      {/* Side Accent Trim (Pine Green + Ice Blue) */}
      <mesh position={[0.02, 0.28, 0.175]}>
        <boxGeometry args={[0.85, 0.025, 0.01]} />
        <meshStandardMaterial
          color="#4F8F2D"
          emissive="#4F8F2D"
          emissiveIntensity={0.9}
        />
      </mesh>

      {/* Rear Body Fairing */}
      <mesh position={[-0.44, 0.56, 0]} rotation={[0, 0, -0.18]} castShadow>
        <boxGeometry args={[0.68, 0.34, 0.38]} />
        <meshPhysicalMaterial
          color="#132538"
          metalness={0.5}
          roughness={0.2}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Ergonomic Seat */}
      <mesh position={[-0.38, 0.78, 0]} rotation={[0, 0, -0.06]} castShadow>
        <boxGeometry args={[0.56, 0.11, 0.32]} />
        <meshStandardMaterial color="#0b1118" roughness={0.85} metalness={0.1} />
      </mesh>

      {/* Rear Crimson LED Taillight */}
      <mesh position={[-0.8, 0.62, 0]}>
        <boxGeometry args={[0.04, 0.06, 0.26]} />
        <meshStandardMaterial
          color="#E11D48"
          emissive="#E11D48"
          emissiveIntensity={1.8}
        />
      </mesh>

      {/* Front Shield / Apron */}
      <mesh position={[0.52, 0.68, 0]} rotation={[0, 0, 0.28]} castShadow>
        <boxGeometry args={[0.26, 0.76, 0.34]} />
        <meshPhysicalMaterial
          color="#132538"
          metalness={0.5}
          roughness={0.2}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Front Steering Column */}
      <mesh position={[0.46, 0.96, 0]} rotation={[0, 0, 0.24]} castShadow>
        <cylinderGeometry args={[0.04, 0.045, 0.5, 16]} />
        <meshStandardMaterial color="#1e293b" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Handlebars & Grips */}
      <group position={[0.4, 1.16, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.025, 0.025, 0.62, 12]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0, 0.32]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.032, 0.032, 0.14, 12]} />
          <meshStandardMaterial color="#090d14" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0, -0.32]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.032, 0.032, 0.14, 12]} />
          <meshStandardMaterial color="#090d14" roughness={0.9} />
        </mesh>
        {/* Glowing Digital Dash */}
        <mesh position={[0.04, 0.04, 0]} rotation={[0, 0, -0.4]}>
          <boxGeometry args={[0.08, 0.02, 0.16]} />
          <meshStandardMaterial
            color="#58B0E6"
            emissive="#8ED4F7"
            emissiveIntensity={1.2}
          />
        </mesh>
      </group>

      {/* Front LED Headlight + Volumetric Cone */}
      <mesh position={[0.64, 0.88, 0]} rotation={[0, 0, -0.2]}>
        <cylinderGeometry args={[0.075, 0.075, 0.06, 20]} />
        <meshStandardMaterial
          color="#D4F0FF"
          emissive="#8ED4F7"
          emissiveIntensity={1.8 + headlightPulse * 0.7}
        />
      </mesh>
      <spotLight
        position={[0.72, 0.88, 0]}
        angle={0.45}
        penumbra={0.6}
        intensity={4.2}
        distance={8}
        color="#D4F0FF"
      />

      {/* Side Storage Compartment / Bag (facing camera on +Z) */}
      <group position={[-0.45, 0.54, 0.22]}>
        <mesh castShadow>
          <boxGeometry args={[0.38, 0.24, 0.12]} />
          <meshPhysicalMaterial
            color="#101e2e"
            metalness={0.4}
            roughness={0.35}
            clearcoat={0.7}
          />
        </mesh>
        {/* Glowing seam when opened in Scene 3 */}
        <group position={[0, 0.12, 0]} rotation={[bagLidAngle, 0, 0]}>
          <mesh position={[0, 0.015, 0]}>
            <boxGeometry args={[0.39, 0.03, 0.13]} />
            <meshStandardMaterial
              color="#58B0E6"
              emissive="#58B0E6"
              emissiveIntensity={0.4 + bagOpenProgress * 2.2}
            />
          </mesh>
        </group>
        {bagOpenProgress > 0.05 && (
          <pointLight
            position={[0.05, 0.22, 0.15]}
            intensity={bagOpenProgress * 3.5}
            distance={3.2}
            color="#8ED4F7"
          />
        )}
      </group>

      {/* Animated Side Kickstand */}
      <group position={[-0.1, 0.25, 0.16]} rotation={[kickstandAngle, 0, 0.18]}>
        <mesh position={[0, -0.14, 0]} castShadow>
          <cylinderGeometry args={[0.018, 0.015, 0.28, 10]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.25} />
        </mesh>
      </group>
    </group>
  );
}
