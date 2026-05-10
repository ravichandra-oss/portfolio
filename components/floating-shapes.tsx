"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  Torus,
  TorusKnot,
  Dodecahedron,
} from "@react-three/drei";
import * as THREE from "three";

function AnimatedTorusKnot({
  position,
  scale,
}: {
  position: [number, number, number];
  scale: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={1.5}>
      <TorusKnot
        ref={meshRef}
        args={[0.6, 0.2, 128, 32]}
        position={position}
        scale={scale}
      >
        <MeshDistortMaterial
          color="#0d9488"
          distort={0.3}
          speed={2}
          roughness={0.2}
          metalness={0.9}
        />
      </TorusKnot>
    </Float>
  );
}

function AnimatedDodecahedron({
  position,
  scale,
}: {
  position: [number, number, number];
  scale: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.8} floatIntensity={1.2}>
      <Dodecahedron ref={meshRef} args={[0.5]} position={position} scale={scale}>
        <meshStandardMaterial
          color="#14b8a6"
          roughness={0.3}
          metalness={0.7}
          transparent
          opacity={0.8}
        />
      </Dodecahedron>
    </Float>
  );
}

function AnimatedTorus({
  position,
  scale,
}: {
  position: [number, number, number];
  scale: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.4;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <Float speed={1.8} rotationIntensity={1.2} floatIntensity={1}>
      <Torus
        ref={meshRef}
        args={[0.5, 0.2, 32, 64]}
        position={position}
        scale={scale}
      >
        <meshStandardMaterial
          color="#2dd4bf"
          roughness={0.2}
          metalness={0.8}
          wireframe
        />
      </Torus>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={0.8} color="#14b8a6" />
      <pointLight position={[-5, -5, -5]} intensity={0.4} color="#0d9488" />

      <AnimatedTorusKnot position={[-2, 0, 0]} scale={0.8} />
      <AnimatedDodecahedron position={[2, 0, 0]} scale={1} />
      <AnimatedTorus position={[0, 0, -2]} scale={0.9} />
    </>
  );
}

export function FloatingShapes() {
  return (
    <div className="absolute inset-0 -z-10 opacity-60">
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
