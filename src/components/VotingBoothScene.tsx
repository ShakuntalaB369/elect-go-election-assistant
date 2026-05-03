"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows, Center } from "@react-three/drei";

function Booth() {
  return (
    <group>
      {/* Base */}
      <mesh position={[0, -1, 0]} castShadow receiveShadow>
        <boxGeometry args={[3, 0.1, 3]} />
        <meshStandardMaterial color="#4ade80" />
      </mesh>
      {/* Side walls */}
      <mesh position={[-1.4, 0.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.2, 3, 3]} />
        <meshStandardMaterial color="#3f3f46" />
      </mesh>
      <mesh position={[1.4, 0.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.2, 3, 3]} />
        <meshStandardMaterial color="#3f3f46" />
      </mesh>
      {/* Back wall */}
      <mesh position={[0, 0.5, -1.4]} castShadow receiveShadow>
        <boxGeometry args={[3, 3, 0.2]} />
        <meshStandardMaterial color="#3f3f46" />
      </mesh>
      {/* Screen/Table */}
      <mesh position={[0, 0, -1]} castShadow receiveShadow>
        <boxGeometry args={[2.6, 0.2, 0.8]} />
        <meshStandardMaterial color="#a1a1aa" />
      </mesh>
      {/* Glowing Screen */}
      <mesh position={[0, 0.5, -1.2]} castShadow receiveShadow>
        <boxGeometry args={[1.5, 1, 0.1]} />
        <meshStandardMaterial color="#0ea5e9" emissive="#0ea5e9" emissiveIntensity={0.6} />
      </mesh>
    </group>
  );
}

export default function VotingBoothScene() {
  return (
    <div className="w-full h-full min-h-[400px] cursor-grab active:cursor-grabbing bg-zinc-900 rounded-[2rem] overflow-hidden border-4 border-zinc-800 shadow-2xl relative">
      <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md px-4 py-2 rounded-xl text-white z-10 border border-white/10">
        <span className="font-bold text-emerald-400">3D Voting Booth</span>
        <span className="block text-sm text-zinc-400">Drag to explore</span>
      </div>
      <Canvas shadows camera={{ position: [0, 2, 5], fov: 50 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 10]} intensity={1.2} castShadow />

        <Center>
          <Booth />
        </Center>

        <ContactShadows position={[0, -1.5, 0]} opacity={0.8} scale={10} blur={2} far={4} />
        <Environment preset="city" />
        <OrbitControls enableZoom={true} autoRotate autoRotateSpeed={0.8} maxPolarAngle={Math.PI / 2} />
      </Canvas>
    </div>
  );
}
