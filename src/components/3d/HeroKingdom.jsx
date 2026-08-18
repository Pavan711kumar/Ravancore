import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Points, PointMaterial, Line, MeshWobbleMaterial } from '@react-three/drei';
import * as THREE from 'three';

// A simple particle system for ambient "data dust"
function Particles({ count = 500 }) {
  const positions = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 20;
      p[i * 3 + 1] = (Math.random() - 0.5) * 20;
      p[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return p;
  }, [count]);

  const ref = useRef();
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y -= delta * 0.05;
      ref.current.rotation.x -= delta * 0.02;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial transparent color="#ffbf00" size={0.05} sizeAttenuation={true} depthWrite={false} opacity={0.6} />
    </Points>
  );
}

// Abstract "Ravana" Core - Right aligned
function AbstractKing() {
  const groupRef = useRef();
  
  useFrame((state, delta) => {
    if (groupRef.current) {
      // Gentle floating and rotation
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.2;
      groupRef.current.rotation.y += delta * 0.1;
      
      // Mouse Parallax - gentle response
      const targetX = (state.pointer.x * 2);
      const targetY = (state.pointer.y * 2);
      
      groupRef.current.rotation.z += (targetX * 0.05 - groupRef.current.rotation.z) * 0.1;
      groupRef.current.rotation.x += (-targetY * 0.05 - groupRef.current.rotation.x) * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={[4, 0, -2]}>
      {/* Central Core */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh>
          <octahedronGeometry args={[1.5, 0]} />
          <meshStandardMaterial color="#0a0a0c" metalness={0.9} roughness={0.1} />
        </mesh>
        
        {/* Glowing inner core */}
        <mesh scale={0.8}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial color="#dc143c" wireframe transparent opacity={0.5} />
        </mesh>

        {/* Floating elements representing "10 minds/dimensions" */}
        {Array.from({ length: 10 }).map((_, i) => (
          <mesh key={i} position={[
            Math.cos((i / 10) * Math.PI * 2) * 2.5,
            Math.sin((i / 10) * Math.PI * 4) * 1,
            Math.sin((i / 10) * Math.PI * 2) * 2.5
          ]}>
            <boxGeometry args={[0.2, 0.4, 0.2]} />
            <meshStandardMaterial color="#d4af37" metalness={1} roughness={0.2} emissive="#d4af37" emissiveIntensity={0.5} />
          </mesh>
        ))}
        
        {/* Holographic rings */}
        <mesh rotation-x={Math.PI / 2}>
          <torusGeometry args={[3, 0.02, 16, 100]} />
          <meshBasicMaterial color="#ffbf00" transparent opacity={0.3} />
        </mesh>
        <mesh rotation-x={Math.PI / 2} rotation-y={Math.PI / 4} scale={1.2}>
          <torusGeometry args={[3, 0.01, 16, 100]} />
          <meshBasicMaterial color="#dc143c" transparent opacity={0.2} />
        </mesh>
      </Float>
    </group>
  );
}

// Background structures (Futuristic towers / data structures)
function BackgroundStructures() {
  return (
    <group position={[0, -5, -10]}>
      {Array.from({ length: 20 }).map((_, i) => (
        <mesh key={i} position={[
          (Math.random() - 0.5) * 30,
          Math.random() * 10,
          -Math.random() * 20
        ]}>
          <boxGeometry args={[0.5, Math.random() * 10 + 2, 0.5]} />
          <meshStandardMaterial color="#111" metalness={0.8} roughness={0.2} />
        </mesh>
      ))}
    </group>
  );
}

export function HeroKingdom() {
  const cameraGroupRef = useRef();

  useFrame((state) => {
    if (cameraGroupRef.current) {
      // Camera parallax based on mouse
      const targetX = state.pointer.x * 0.5;
      const targetY = state.pointer.y * 0.5;
      
      cameraGroupRef.current.position.x += (targetX - cameraGroupRef.current.position.x) * 0.05;
      cameraGroupRef.current.position.y += (targetY - cameraGroupRef.current.position.y) * 0.05;
    }
  });

  return (
    <group ref={cameraGroupRef}>
      <Particles count={1000} />
      <BackgroundStructures />
      <AbstractKing />
      
      {/* Network lines could be added here */}
    </group>
  );
}
