"use client";

import React from "react";
import { MeshReflectorMaterial } from "@react-three/drei";

interface BuildingSpec {
  x: number;
  z: number;
  width: number;
  height: number;
  depth: number;
  accent: string;
}

const BUILDINGS: BuildingSpec[] = [
  { x: -9.5, z: -8.5, width: 3.2, height: 8.5, depth: 3.0, accent: "#58B0E6" },
  { x: -5.5, z: -9.5, width: 2.8, height: 11.2, depth: 3.2, accent: "#8ED4F7" },
  { x: -1.8, z: -10.2, width: 3.6, height: 9.4, depth: 3.4, accent: "#E11D48" },
  { x: 2.4, z: -9.6, width: 3.0, height: 12.0, depth: 3.0, accent: "#58B0E6" },
  { x: 6.2, z: -8.8, width: 3.4, height: 8.8, depth: 3.2, accent: "#4F8F2D" },
  { x: 10.0, z: -9.4, width: 3.2, height: 10.5, depth: 3.0, accent: "#8ED4F7" },
];

export function UrbanEnvironment3D() {
  return (
    <group>
      <color attach="background" args={["#060b10"]} />
      <fog attach="fog" args={["#060b10", 8, 24]} />

      {/* Evening ambient & cinematic rim lighting */}
      <ambientLight intensity={0.42} color="#8ED4F7" />
      <hemisphereLight args={["#58B0E6", "#1B4D2E", 0.55]} />

      <directionalLight
        position={[4.5, 7.5, 5.5]}
        intensity={1.65}
        color="#D4F0FF"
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

      {/* Crimson & sky-blue neon rim lights */}
      <pointLight position={[-4.5, 2.8, -2.5]} intensity={4.5} distance={12} color="#58B0E6" />
      <pointLight position={[3.8, 2.4, -2.2]} intensity={3.8} distance={11} color="#E11D48" />
      <pointLight position={[0.0, 2.2, 3.0]} intensity={1.8} distance={9} color="#8ED4F7" />

      {/* Reflective wet-evening street */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 28]} />
        <MeshReflectorMaterial
          blur={[260, 80]}
          resolution={512}
          mixBlur={0.9}
          mixStrength={32}
          roughness={0.35}
          depthScale={1.1}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#081018"
          metalness={0.65}
          mirror={0.45}
        />
      </mesh>

      {/* Subtle glowing lane markings */}
      {[-6, -3, 0, 3, 6].map((x) => (
        <mesh key={x} position={[x, 0.006, 0.8]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.4, 0.06]} />
          <meshStandardMaterial
            color="#8ED4F7"
            emissive="#58B0E6"
            emissiveIntensity={0.45}
            transparent
            opacity={0.45}
          />
        </mesh>
      ))}

      {/* Sidewalk curb */}
      <mesh position={[0, 0.06, -2.6]} receiveShadow>
        <boxGeometry args={[36, 0.12, 2.8]} />
        <meshStandardMaterial color="#0b1520" roughness={0.75} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0.125, -1.21]}>
        <boxGeometry args={[36, 0.015, 0.04]} />
        <meshStandardMaterial
          color="#58B0E6"
          emissive="#58B0E6"
          emissiveIntensity={0.7}
        />
      </mesh>

      {/* Modern architectural skyline silhouettes */}
      {BUILDINGS.map((b, idx) => (
        <group key={idx} position={[b.x, b.height / 2, b.z]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[b.width, b.height, b.depth]} />
            <meshStandardMaterial
              color="#0a131d"
              roughness={0.6}
              metalness={0.35}
            />
          </mesh>
          {/* Glowing vertical architectural strip */}
          <mesh position={[b.width * 0.35, 0, b.depth / 2 + 0.02]}>
            <planeGeometry args={[0.08, b.height * 0.78]} />
            <meshStandardMaterial
              color={b.accent}
              emissive={b.accent}
              emissiveIntensity={1.4}
            />
          </mesh>
          {/* Horizontal window bands */}
          {[-1.5, 0, 1.5, 3].map((wy) => (
            <mesh key={wy} position={[0, wy, b.depth / 2 + 0.015]}>
              <planeGeometry args={[b.width * 0.65, 0.1]} />
              <meshStandardMaterial
                color="#D4F0FF"
                emissive={b.accent}
                emissiveIntensity={0.55}
                transparent
                opacity={0.5}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* Streetlamps */}
      {[-4.2, 2.8].map((lx, idx) => (
        <group key={idx} position={[lx, 0, -1.6]}>
          <mesh position={[0, 1.8, 0]} castShadow>
            <cylinderGeometry args={[0.035, 0.05, 3.6, 12]} />
            <meshStandardMaterial color="#182635" metalness={0.8} roughness={0.25} />
          </mesh>
          <mesh position={[0, 3.6, 0.35]}>
            <boxGeometry args={[0.12, 0.06, 0.8]} />
            <meshStandardMaterial color="#182635" metalness={0.8} roughness={0.25} />
          </mesh>
          <mesh position={[0, 3.55, 0.68]}>
            <boxGeometry args={[0.16, 0.03, 0.24]} />
            <meshStandardMaterial
              color="#D4F0FF"
              emissive={idx === 0 ? "#58B0E6" : "#8ED4F7"}
              emissiveIntensity={2.5}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
