'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Html, OrbitControls, Stars, Text } from '@react-three/drei';
import { useRef, useState, Suspense } from 'react';
import * as THREE from 'three';

function FloatingBooks() {
  const groupRef = useRef<THREE.Group>(null);
  const [books] = useState(() => {
    const bookData = [];
    for (let i = 0; i < 15; i++) {
      bookData.push({
        position: [
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 15,
          (Math.random() - 0.5) * 20,
        ] as [number, number, number],
        rotation: [
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI,
        ] as [number, number, number],
        scale: 0.5 + Math.random() * 0.5,
        speed: 0.2 + Math.random() * 0.3,
        color: new THREE.Color().setHSL(Math.random() * 0.1 + 0.55, 0.6, 0.5),
      });
    }
    return bookData;
  });

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.children.forEach((book, index) => {
        const data = books[index];
        book.rotation.y += data.speed * delta;
        book.rotation.x += data.speed * 0.5 * delta;
        book.position.y += Math.sin(state.clock.getElapsedTime() * data.speed + index) * 0.01;
      });
    }
  });

  return (
    <group ref={groupRef}>
      {books.map((book, index) => (
        <mesh key={index} position={book.position} rotation={book.rotation} scale={book.scale}>
          <boxGeometry args={[1.2, 1.8, 0.4]} />
          <meshStandardMaterial color={book.color} roughness={0.7} metalness={0.1} />
        </mesh>
      ))}
    </group>
  );
}

function GraduationCap() {
  const capRef = useRef<THREE.Group>(null);
  const time = useRef(0);

  useFrame((_state, delta) => {
    time.current += delta;
    if (capRef.current) {
      capRef.current.rotation.y += 0.15 * delta;
      capRef.current.position.y = Math.sin(time.current * 0.8) * 0.3;
    }
  });

  return (
    <group ref={capRef} position={[0, 2, 0]}>
      {/* Cap base */}
      <mesh position={[0, 0.1, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.2, 1.2, 0.2, 32]} />
        <meshStandardMaterial color="#1a1a2e" roughness={0.3} metalness={0.2} />
      </mesh>
      {/* Cap top */}
      <mesh position={[0, 0.35, 0]} castShadow receiveShadow>
        <boxGeometry args={[2, 0.15, 2]} />
        <meshStandardMaterial color="#1a1a2e" roughness={0.3} metalness={0.2} />
      </mesh>
      {/* Tassel */}
      <group position={[0.8, 0.3, 0.8]}>
        <mesh castShadow>
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshStandardMaterial color="#f97316" roughness={0.5} metalness={0.1} />
        </mesh>
        <mesh position={[0, -0.3, 0]} castShadow>
          <cylinderGeometry args={[0.03, 0.03, 0.6, 8]} />
          <meshStandardMaterial color="#f97316" roughness={0.5} metalness={0.1} />
        </mesh>
        <mesh position={[0, -0.6, 0]} castShadow>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshStandardMaterial color="#f97316" roughness={0.5} metalness={0.1} />
        </mesh>
      </group>
    </group>
  );
}

function MathSymbols() {
  const symbolsRef = useRef<THREE.Group>(null);
  const [symbols] = useState(() => {
    const symbolData = [];
    const symbolChars = ['∑', '∫', '∂', '∆', 'π', '∞', '√', '≠', '≤', '≥', '±', '÷', '×', 'α', 'β', 'γ', 'θ', 'λ', 'μ', 'σ'];
    for (let i = 0; i < 20; i++) {
      symbolData.push({
        position: [
          (Math.random() - 0.5) * 25,
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 25,
        ] as [number, number, number],
        rotation: [
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI,
        ] as [number, number, number],
        scale: 0.3 + Math.random() * 0.4,
        speed: 0.1 + Math.random() * 0.2,
        symbol: symbolChars[Math.floor(Math.random() * symbolChars.length)],
        color: new THREE.Color().setHSL(Math.random() * 0.1 + 0.55, 0.7, 0.6),
      });
    }
    return symbolData;
  });

  useFrame((state, delta) => {
    if (symbolsRef.current) {
      symbolsRef.current.children.forEach((symbol, index) => {
        const data = symbols[index];
        symbol.rotation.y += data.speed * delta;
        symbol.position.y += Math.sin(state.clock.getElapsedTime() * data.speed + index) * 0.005;
      });
    }
  });

  return (
    <group ref={symbolsRef}>
      {symbols.map((symbol, index) => (
        <mesh key={index} position={symbol.position} rotation={symbol.rotation} scale={symbol.scale}>
          <Text
            children={symbol.symbol}
            fontSize={1}
          />
          <meshStandardMaterial color={symbol.color} roughness={0.3} metalness={0.2} />
        </mesh>
      ))}
    </group>
  );
}

function Particles() {
  const particlesRef = useRef<THREE.Points>(null);
  const [positions] = useState(() => {
    const count = 2000;
    const array = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 3) {
      const radius = 10 + Math.random() * 20;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      array[i] = radius * Math.sin(phi) * Math.cos(theta);
      array[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
      array[i + 2] = radius * Math.cos(phi);
    }
    return array;
  });

  useFrame((_state, delta) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y += 0.02 * delta;
      particlesRef.current.rotation.x += 0.01 * delta;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#0c8ce9"
        size={0.08}
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

function HeroScene() {
  return (
    <>
      <ambientLight intensity={0.6} color="#ffffff" />
      <directionalLight position={[10, 15, 10]} intensity={1.2} color="#ffffff" castShadow />
      <directionalLight position={[-10, 10, -5]} intensity={0.5} color="#36a6ff" />
      <pointLight position={[5, 5, 5]} intensity={0.8} color="#f97316" decay={2} distance={30} />
      
      <FloatingBooks />
      <GraduationCap />
      <MathSymbols />
      <Particles />
      
      <Stars
        radius={50}
        depth={100}
        count={3000}
        factor={4}
        saturation={0}
      />
    </>
  );
}

export function HeroCanvas() {
  return (
    <div className="relative w-full h-full min-h-[600px] lg:min-h-[800px]">
      <Canvas
        camera={{ position: [0, 0, 15], fov: 50 }}
        gl={{ antialias: true, alpha: true, preserveDrawingBuffer: false }}
        shadows
        style={{ width: '100%', height: '100%' }}
      >
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableRotate={true}
          autoRotate={true}
          autoRotateSpeed={0.3}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={0}
        />
        <Html
          wrapperClass="absolute inset-0 pointer-events-none"
          prepend
        >
          <div className="absolute inset-0 bg-gradient-hero/50 dark:bg-gradient-hero-dark/20" />
        </Html>
      </Canvas>
    </div>
  );
}