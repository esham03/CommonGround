"use client";

import React from "react";
import { ContactShadows, MeshReflectorMaterial } from "@react-three/drei";

interface PlazaBuilding {
  x: number;
  z: number;
  width: number;
  height: number;
  depth: number;
  glow: string;
}

const BUILDINGS: PlazaBuilding[] = [
  { x: -8.5, z: -7.5, width: 3.4, height: 7.5, depth: 3.0, glow: "#58B0E6" },
  { x: -4.4, z: -8.5, width: 3.2, height: 10.5, depth: 3.4, glow: "#8ED4F7" },
  { x: -0.4, z: -9.2, width: 3.8, height: 8.8, depth: 3.2, glow: "#E11D48" },
  { x: 3.8, z: -8.4, width: 3.2, height: 11.2, depth: 3.2, glow: "#58B0E6" },
  { x: 7.6, z: -7.8, width: 3.6, height: 8.2, depth: 3.0, glow: "#4F8F2D" },
];

export function UrbanEnvironment3D() {
  return (
    <group>
      {/* Rich twilight sky & soft horizon fog */}
      <color attach="background" args={["#0b1624"]} />
      <fog attach="fog" args={["#0b1624", 9, 25]} />

      {/* Studio-grade 3-point + twilight hemisphere lighting */}
      <ambientLight intensity={0.85} color="#D4F0FF" />
      <hemisphereLight args={["#8ED4F7", "#1B4D2E", 1.1]} />

      {/* Warm-cool key light from front-left so scooter & rider pop clearly */}
      <directionalLight
        position={[-3.5, 6.5, 6.5]}
        intensity={2.4}
        color="#ffffff"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={22}
        shadow-camera-left={-7}
        shadow-camera-right={7}
        shadow-camera-top={6}
        shadow-camera-bottom={-3}
      />

      {/* Rim / back lights for cinematic edge separation */}
      <directionalLight position={[4.0, 4.0, -4.0]} intensity={1.6} color="#58B0E6" />
      <pointLight position={[-2.2, 2.6, 2.8]} intensity={3.2} distance={10} color="#D4F0FF" />
      <pointLight position={[2.8, 2.2, -1.8]} intensity={3.5} distance={11} color="#E11D48" />

      {/* Soft horizon glow backdrop */}
      <mesh position={[0, 2.6, -12]}>
        <planeGeometry args={[36, 10]} />
        <meshBasicMaterial color="#10253a" transparent opacity={0.65} />
      </mesh>

      {/* Reflective wet-asphalt street */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[42, 28]} />
        <MeshReflectorMaterial
          blur={[300, 90]}
          resolution={512}
          mixBlur={0.95}
          mixStrength={24}
          roughness={0.42}
          depthScale={1.0}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#101b28"
          metalness={0.55}
          mirror={0.4}
        />
      </mesh>

      {/* Soft ground contact shadows */}
      <ContactShadows
        position={[0, 0.005, 0]}
        opacity={0.55}
        scale={16}
        blur={2.2}
        far={3}
        color="#04080e"
      />

      {/* Subtle street lane dashes */}
      {[-5.5, -2.5, 0.5, 3.5].map((x) => (
        <mesh key={x} position={[x, 0.007, 0.95]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.2, 0.05]} />
          <meshStandardMaterial
            color="#D4F0FF"
            emissive="#58B0E6"
            emissiveIntensity={0.35}
            transparent
            opacity={0.35}
          />
        </mesh>
      ))}

      {/* Raised stone sidewalk */}
      <mesh position={[0, 0.07, -2.5]} receiveShadow>
        <boxGeometry args={[36, 0.14, 2.8]} />
        <meshStandardMaterial color="#162434" roughness={0.8} metalness={0.15} />
      </mesh>

      {/* Modern glass-and-concrete buildings */}
      {BUILDINGS.map((b, idx) => (
        <group key={idx} position={[b.x, b.height / 2, b.z]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[b.width, b.height, b.depth]} />
            <meshStandardMaterial color="#132131" roughness={0.55} metalness={0.35} />
          </mesh>
          {/* Soft architectural glass facade */}
          <mesh position={[0, 0.2, b.depth / 2 + 0.02]}>
            <planeGeometry args={[b.width * 0.78, b.height * 0.82]} />
            <meshPhysicalMaterial
              color="#1b3248"
              emissive={b.glow}
              emissiveIntensity={0.16}
              roughness={0.2}
              metalness={0.6}
              transparent
              opacity={0.85}
            />
          </mesh>
        </group>
      ))}

      {/* Modern curved streetlamps with warm-ice light pools */}
      {[-3.6, 2.2].map((lx, idx) => (
        <group key={idx} position={[lx, 0, -1.5]}>
          <mesh position={[0, 1.9, 0]} castShadow>
            <cylinderGeometry args={[0.04, 0.055, 3.8, 16]} />
            <meshStandardMaterial color="#334155" metalness={0.85} roughness={0.25} />
          </mesh>
          <mesh position={[0, 3.8, 0.35]} rotation={[0.15, 0, 0]}>
            <capsuleGeometry args={[0.04, 0.65, 8, 12]} />
            <meshStandardMaterial color="#334155" metalness={0.85} roughness={0.25} />
          </mesh>
          <mesh position={[0, 3.74, 0.68]}>
            <sphereGeometry args={[0.09, 16, 16]} />
            <meshStandardMaterial
              color="#D4F0FF"
              emissive="#8ED4F7"
              emissiveIntensity={2.6}
            />
          </mesh>
          <pointLight
            position={[0, 3.4, 0.7]}
            intensity={4.5}
            distance={8}
            color="#D4F0FF"
          />
        </group>
      ))}
    </group>
  );
}
