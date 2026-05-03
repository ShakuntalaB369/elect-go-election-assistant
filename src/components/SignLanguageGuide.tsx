"use client";

import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, Float, Text, MeshWobbleMaterial } from "@react-three/drei";
import * as THREE from "three";

function InstructionStep({ text, position }: { text: string; position: [number, number, number] }) {
  return (
    <group position={position}>
      <Text
        fontSize={0.3}
        color="white"
        anchorX="center"
        anchorY="middle"
        maxWidth={3}
      >
        {text}
      </Text>
    </group>
  );
}

function HandModel({ phase }: { phase: number }) {
  const group = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (!group.current) return;
    
    // Animation phases
    if (phase === 0) {
      // Resting
      group.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;
      group.current.rotation.x = 0;
    } else if (phase === 1) {
      // Pointing towards EVM
      group.current.position.z = Math.sin(state.clock.elapsedTime * 4) * 0.5 - 1;
      group.current.rotation.x = -Math.PI / 4;
    } else if (phase === 2) {
      // Pressing button
      const s = Math.sin(state.clock.elapsedTime * 8);
      group.current.position.z = s > 0 ? -1.5 : -1.2;
      group.current.scale.setScalar(s > 0 ? 0.9 : 1);
    }
  });

  return (
    <group ref={group}>
      {/* Palm */}
      <mesh castShadow>
        <boxGeometry args={[0.5, 0.6, 0.15]} />
        <meshStandardMaterial color="#fcd34d" roughness={0.3} />
      </mesh>
      
      {/* Fingers */}
      {/* Index Finger (Pointing) */}
      <mesh position={[0.15, 0.45, 0]} castShadow>
        <capsuleGeometry args={[0.07, 0.4, 4, 8]} />
        <meshStandardMaterial color="#fcd34d" roughness={0.3} />
      </mesh>
      
      {/* Middle Finger (Folded slightly) */}
      <mesh position={[0.05, 0.25, 0.05]} rotation={[Math.PI / 2.5, 0, 0]} castShadow>
        <capsuleGeometry args={[0.07, 0.35, 4, 8]} />
        <meshStandardMaterial color="#fcd34d" roughness={0.3} />
      </mesh>
      
      {/* Ring Finger (Folded slightly) */}
      <mesh position={[-0.05, 0.25, 0.05]} rotation={[Math.PI / 2.5, 0, 0]} castShadow>
        <capsuleGeometry args={[0.07, 0.35, 4, 8]} />
        <meshStandardMaterial color="#fcd34d" roughness={0.3} />
      </mesh>
      
      {/* Pinky Finger (Folded slightly) */}
      <mesh position={[-0.15, 0.2, 0.05]} rotation={[Math.PI / 2.5, 0, 0]} castShadow>
        <capsuleGeometry args={[0.06, 0.3, 4, 8]} />
        <meshStandardMaterial color="#fcd34d" roughness={0.3} />
      </mesh>
      
      {/* Thumb */}
      <mesh position={[0.25, 0, 0.05]} rotation={[0, 0, -Math.PI / 4]} castShadow>
        <capsuleGeometry args={[0.08, 0.3, 4, 8]} />
        <meshStandardMaterial color="#fcd34d" roughness={0.3} />
      </mesh>
    </group>
  );
}

function EVMModel() {
  return (
    <group position={[0, 0, -2]}>
      {/* EVM Body */}
      <mesh receiveShadow>
        <boxGeometry args={[2, 3, 0.5]} />
        <meshStandardMaterial color="#3f3f46" />
      </mesh>
      {/* Buttons */}
      {[...Array(5)].map((_, i) => (
        <mesh key={i} position={[0.6, 1.2 - i * 0.6, 0.3]}>
          <boxGeometry args={[0.4, 0.2, 0.1]} />
          <meshStandardMaterial color={i === 2 ? "#3b82f6" : "#27272a"} emissive={i === 2 ? "#3b82f6" : "black"} emissiveIntensity={0.5} />
        </mesh>
      ))}
      {/* Ballot paper representation */}
      <mesh position={[-0.2, 0, 0.26]}>
        <planeGeometry args={[1.2, 2.6]} />
        <meshStandardMaterial color="white" />
      </mesh>
    </group>
  );
}

export default function SignLanguageGuide() {
  const [step, setStep] = useState(0);
  const steps = [
    "Step 1: Look at the candidate symbols on the EVM.",
    "Step 2: Find the BLUE button next to your choice.",
    "Step 3: Press the button once. Wait for the BEEP.",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((s) => (s + 1) % steps.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full aspect-video bg-zinc-950 rounded-3xl relative overflow-hidden border-2 border-zinc-800 shadow-2xl">
      <div className="absolute top-6 left-6 z-10">
        <div className="flex gap-2">
          {steps.map((_, i) => (
            <div 
              key={i} 
              className={`h-1.5 w-12 rounded-full transition-all duration-500 ${i === step ? 'bg-blue-500 w-20' : 'bg-zinc-800'}`}
            />
          ))}
        </div>
        <h3 className="text-xl font-bold mt-4 text-white drop-shadow-lg">{steps[step]}</h3>
      </div>

      <Canvas shadows camera={{ position: [2, 2, 4], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} castShadow />
        <spotLight position={[-5, 5, 5]} angle={0.15} penumbra={1} intensity={1} castShadow />
        
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
          <HandModel phase={step} />
        </Float>
        
        <EVMModel />
        
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]} receiveShadow>
          <planeGeometry args={[20, 20]} />
          <shadowMaterial transparent opacity={0.4} />
        </mesh>

        <Environment preset="night" />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>

      <div className="absolute bottom-6 right-6 bg-blue-600/20 backdrop-blur-md px-4 py-2 rounded-xl border border-blue-500/30">
        <p className="text-xs font-bold text-blue-400 uppercase tracking-widest">Sign Instruction AI</p>
      </div>
    </div>
  );
}
