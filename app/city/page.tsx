"use client";

import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Text,
  Stars,
  Float,
} from "@react-three/drei";
import * as THREE from "three";

// Reusable Building Component
function Building({
  position,
  scale,
  color,
  title,
  repoUrl,
}: {
  position: [number, number, number];
  scale: [number, number, number];
  color: string;
  title: string;
  repoUrl: string;
}) {
  const [hovered, setHover] = useState(false);

  return (
    <group position={position}>
      <mesh
        onPointerOver={() => setHover(true)}
        onPointerOut={() => setHover(false)}
        onClick={() => window.open(repoUrl, "_blank")}
        scale={scale}
        position={[0, scale[1] / 2, 0]}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color={color}
          emissive={hovered ? color : "#000000"}
          emissiveIntensity={hovered ? 0.8 : 0.2}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      {/* Wireframe edges for that futuristic look */}
      <mesh scale={scale} position={[0, scale[1] / 2, 0]}>
        <boxGeometry args={[1.01, 1.01, 1.01]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.3} />
      </mesh>

      {/* Title / Label above building */}
      <Float speed={2} rotationIntensity={0} floatIntensity={0.5}>
        <Text
          position={[0, scale[1] + 2, 0]}
          fontSize={1.5}
          color={hovered ? "#ffffff" : color}
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.05}
          outlineColor="#000000"
        >
          {title}
        </Text>
      </Float>
    </group>
  );
}

// Background Flying Drones / Cars
function Drones() {
  const group = useRef<THREE.Group>(null);
  const [dronesData, setDronesData] = useState<{ position: THREE.Vector3; speed: number; color: THREE.Color }[]>([]);

  React.useEffect(() => {
    const arr = [];
    for (let i = 0; i < 20; i++) {
      arr.push({
        position: new THREE.Vector3(
          (Math.random() - 0.5) * 100,
          Math.random() * 20 + 5,
          (Math.random() - 0.5) * 100
        ),
        speed: Math.random() * 0.2 + 0.1,
        color: new THREE.Color().setHSL(Math.random(), 1, 0.5),
      });
    }
    setDronesData(arr);
  }, []);

  useFrame(() => {
    if (group.current) {
      group.current.children.forEach((drone, i) => {
        drone.position.x += dronesData[i].speed;
        if (drone.position.x > 50) drone.position.x = -50;
      });
    }
  });

  return (
    <group ref={group}>
      {dronesData.map((data, i) => (
        <mesh key={i} position={data.position}>
          <sphereGeometry args={[0.2, 8, 8]} />
          <meshBasicMaterial color={data.color} />
        </mesh>
      ))}
    </group>
  );
}

function BackgroundBuildings() {
  const [buildings, setBuildings] = useState<{ position: [number, number, number]; scale: [number, number, number] }[]>([]);

  React.useEffect(() => {
    setBuildings(
      Array.from({ length: 30 }).map(() => ({
        position: [
          (Math.random() - 0.5) * 150,
          Math.random() * 10,
          (Math.random() - 0.5) * 150,
        ] as [number, number, number],
        scale: [
          Math.random() * 5 + 2,
          Math.random() * 15 + 5,
          Math.random() * 5 + 2,
        ] as [number, number, number],
      }))
    );
  }, []);

  return (
    <>
      {buildings.map((b, i) => (
        <mesh key={i} position={b.position}>
          <boxGeometry args={b.scale} />
          <meshStandardMaterial color="#111122" roughness={0.8} />
          <meshBasicMaterial color="#333344" wireframe transparent opacity={0.1} />
        </mesh>
      ))}
    </>
  );
}

export default function CityPage() {
  return (
    <div className="w-full h-screen bg-[#050510]">
      {/* UI Overlay */}
      <div className="absolute top-0 left-0 w-full p-8 z-10 pointer-events-none">
        <h1 className="text-4xl font-bold text-cyan-400 font-mono tracking-widest" style={{ textShadow: "0 0 10px rgba(0, 255, 255, 0.5)" }}>
          RAHUL TECH CITY
        </h1>
        <p className="text-gray-400 font-sans mt-2 tracking-widest text-sm uppercase">
          Drag to explore. Click a building to enter the repository.
        </p>
      </div>

      <Canvas camera={{ position: [0, 20, 50], fov: 45 }}>
        {/* Environment / Atmosphere */}
        <color attach="background" args={["#050510"]} />
        <fog attach="fog" args={["#050510", 30, 100]} />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

        <ambientLight intensity={0.2} />
        <pointLight position={[0, 50, 0]} intensity={0.5} color="#00ffff" />
        <spotLight position={[0, 100, 0]} angle={0.5} penumbra={1} intensity={1} color="#bc13fe" />

        {/* Floor Grid (Tron style) */}
        <gridHelper args={[200, 200, "#00ffff", "#002222"]} position={[0, 0, 0]} />

        {/* Buildings Mapping */}
        {/* Core Portfolio */}
        <Building position={[0, 0, 0]} scale={[10, 30, 10]} color="#00ffff" title="CORE (PORTFOLIO)" repoUrl="https://github.com/rahul1172005/portfolio" />

        {/* Web Dev */}
        <Building position={[-20, 0, -10]} scale={[8, 15, 8]} color="#00ff80" title="WEB DEV TOWER" repoUrl="https://github.com/rahul1172005/Amor_Motis" />

        {/* AI District */}
        <Building position={[20, 0, -15]} scale={[8, 20, 8]} color="#bc13fe" title="AI LAB" repoUrl="https://github.com/rahul1172005/llm-framework" />

        {/* Cyber Sec */}
        <Building position={[-15, 0, 15]} scale={[6, 12, 6]} color="#ff3232" title="SEC-OPS" repoUrl="https://github.com/rahul1172005/pentest-tools" />

        {/* Zapsters */}
        <Building position={[15, 0, 15]} scale={[7, 18, 7]} color="#ff00ff" title="ZAPSTERS HQ" repoUrl="https://github.com/rahul1172005/zapsters" />

        {/* Hardware Lab */}
        <Building position={[30, 0, 5]} scale={[6, 10, 6]} color="#ffd700" title="HW LAB" repoUrl="https://github.com/rahul1172005/ultrasonic-project" />

        {/* Decorative background buildings */}
        <BackgroundBuildings />

        <Drones />

        {/* Controls */}
        <OrbitControls
          enablePan={false}
          maxPolarAngle={Math.PI / 2 - 0.05} // Don't go below ground
          minDistance={20}
          maxDistance={100}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
}
