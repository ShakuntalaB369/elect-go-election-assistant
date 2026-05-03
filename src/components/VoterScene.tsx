"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows, Center } from "@react-three/drei";
import * as THREE from "three";

function BallotBox() {
  return (
    <group position={[0, -1, 0]}>
      {/* Box Body */}
      <mesh castShadow receiveShadow position={[0, 1, 0]}>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial color="#3f3f46" roughness={0.7} />
      </mesh>

      {/* Box Lid */}
      <mesh castShadow receiveShadow position={[0, 2.05, 0]}>
        <boxGeometry args={[2.2, 0.1, 2.2]} />
        <meshStandardMaterial color="#27272a" roughness={0.8} />
      </mesh>

      {/* Slot Cutout Representation (Black plane on top) */}
      <mesh position={[0, 2.11, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.2, 0.15]} />
        <meshBasicMaterial color="#000000" />
      </mesh>

      {/* Box Label */}
      <mesh position={[0, 1, 1.01]}>
        <planeGeometry args={[1, 0.5]} />
        <meshStandardMaterial color="#10b981" />
      </mesh>
      {/* Simple cross/check on the label to simulate logo */}
      <mesh position={[0, 1, 1.02]}>
        <planeGeometry args={[0.4, 0.1]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0, 1, 1.02]} rotation={[0, 0, Math.PI / 2]}>
        <planeGeometry args={[0.4, 0.1]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}

function AnimatedBallot() {
  const ballotRef = useRef<THREE.Group>(null);

  // Animation state
  const startY = 4;
  const dropSpeed = 2;

  useFrame((state, delta) => {
    if (ballotRef.current) {
      // Loop the animation: slowly drop into the slot, then reset
      ballotRef.current.position.y -= delta * dropSpeed;

      // Slight swaying effect as it drops
      ballotRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 3) * 0.1;

      // If it goes inside the box (below 1.0), reset it to the top
      if (ballotRef.current.position.y < 1.0) {
        ballotRef.current.position.y = startY + 1.5;
      }
    }
  });

  return (
    <group ref={ballotRef} position={[0, 4, 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1, 1.5, 0.05]} />
        <meshStandardMaterial color="#f4f4f5" />
      </mesh>
      {/* Checkmark drawing on ballot */}
      <mesh position={[0, -0.2, 0.03]} rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[0.1, 0.4, 0.01]} />
        <meshBasicMaterial color="#ef4444" />
      </mesh>
      <mesh position={[-0.15, -0.3, 0.03]} rotation={[0, 0, -Math.PI / 4]}>
        <boxGeometry args={[0.1, 0.2, 0.01]} />
        <meshBasicMaterial color="#ef4444" />
      </mesh>
      {/* Text lines on ballot */}
      <mesh position={[0, 0.4, 0.03]}>
        <planeGeometry args={[0.6, 0.05]} />
        <meshBasicMaterial color="#a1a1aa" />
      </mesh>
      <mesh position={[0, 0.2, 0.03]}>
        <planeGeometry args={[0.6, 0.05]} />
        <meshBasicMaterial color="#a1a1aa" />
      </mesh>
    </group>
  );
}

export default function VoterScene() {
  return (
    <>
      <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-4 py-2 rounded-xl text-white z-10 border border-white/10 shadow-lg pointer-events-none">
        <span className="font-bold text-emerald-400">Live 3D Preview</span>
      </div>
      <Canvas shadows camera={{ position: [4, 4, 6], fov: 40 }} className="w-full h-full cursor-grab active:cursor-grabbing">
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 10, 5]} intensity={1.5} castShadow shadow-mapSize={1024} />
        <pointLight position={[-5, 5, -5]} intensity={0.5} />

        <Center>
          <group position={[0, -0.5, 0]}>
            <BallotBox />
            <AnimatedBallot />
          </group>
        </Center>

        <ContactShadows position={[0, -1.5, 0]} opacity={0.7} scale={10} blur={2.5} far={4} />
        <Environment preset="city" />
        <OrbitControls
          enableZoom={false}
          autoRotate
          autoRotateSpeed={0.5}
          maxPolarAngle={Math.PI / 2 + 0.1}
          minPolarAngle={Math.PI / 4}
        />
      </Canvas>
    </>
  );
}
