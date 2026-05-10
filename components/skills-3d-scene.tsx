"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Text,
  MeshTransmissionMaterial,
  Icosahedron,
  Environment,
} from "@react-three/drei";
import * as THREE from "three";

const techStack = [
  { name: "React", position: [0, 0, 0] as [number, number, number] },
  { name: "TypeScript", position: [2, 1, -1] as [number, number, number] },
  { name: "Next.js", position: [-2, 1, -1] as [number, number, number] },
  { name: "Node.js", position: [1.5, -1, 0.5] as [number, number, number] },
  { name: "Python", position: [-1.5, -1, 0.5] as [number, number, number] },
  { name: "PostgreSQL", position: [0, 2, -0.5] as [number, number, number] },
];

function TechOrb({
  name,
  position,
  index,
}: {
  name: string;
  position: [number, number, number];
  index: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const textRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x =
        Math.sin(state.clock.elapsedTime * 0.3 + index) * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2 + index;
    }
    if (textRef.current) {
      textRef.current.lookAt(state.camera.position);
    }
  });

  return (
    <Float speed={1.5 + index * 0.2} rotationIntensity={0.5} floatIntensity={1}>
      <group position={position}>
        <Icosahedron ref={meshRef} args={[0.4, 1]}>
          <MeshTransmissionMaterial
            backside
            samples={4}
            thickness={0.5}
            chromaticAberration={0.1}
            anisotropy={0.3}
            distortion={0.3}
            distortionScale={0.5}
            temporalDistortion={0.1}
            color="#14b8a6"
            transmission={0.9}
            roughness={0.1}
            metalness={0.1}
          />
        </Icosahedron>
        <Text
          ref={textRef}
          position={[0, -0.7, 0]}
          fontSize={0.15}
          color="#5eead4"
          anchorX="center"
          anchorY="middle"
          font="/fonts/Geist-Bold.ttf"
        >
          {name}
        </Text>
      </group>
    </Float>
  );
}

function CentralOrb() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.1;
      meshRef.current.scale.setScalar(
        1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.05
      );
    }
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[0.8, 3]} />
      <meshStandardMaterial
        color="#0d9488"
        roughness={0.2}
        metalness={0.8}
        wireframe
      />
    </mesh>
  );
}

function ConnectionLines() {
  const linesRef = useRef<THREE.Group>(null);

  const lines = useMemo(() => {
    return techStack.map((tech, i) => {
      const points = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(...tech.position)];
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      return { geometry, index: i };
    });
  }, []);

  useFrame((state) => {
    if (linesRef.current) {
      linesRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return (
    <group ref={linesRef}>
      {lines.map(({ geometry, index }) => (
        <line key={index} geometry={geometry}>
          <lineBasicMaterial
            color="#14b8a6"
            transparent
            opacity={0.3}
            linewidth={1}
          />
        </line>
      ))}
    </group>
  );
}

function Scene() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#14b8a6" />
      <pointLight position={[-5, -5, -5]} intensity={0.5} color="#0d9488" />

      <group ref={groupRef}>
        <CentralOrb />
        <ConnectionLines />
        {techStack.map((tech, index) => (
          <TechOrb
            key={tech.name}
            name={tech.name}
            position={tech.position}
            index={index}
          />
        ))}
      </group>

      <Environment preset="night" />
    </>
  );
}

export function Skills3DScene() {
  return (
    <div className="w-full h-[400px] lg:h-[500px]">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
