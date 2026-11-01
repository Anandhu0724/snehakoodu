'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { Float, OrbitControls, Sparkles, Text } from '@react-three/drei'
import { useRef } from 'react'
import * as THREE from 'three'

function Gift({ position, color, rotation = 0 }: { position: [number, number, number]; color: string; rotation?: number }) {
  const ref = useRef<THREE.Group>(null)
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.25
  })
  return (
    <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.8}>
      <group ref={ref} position={position} rotation={[0, rotation, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.8, 0.62, 0.8]} />
          <meshStandardMaterial color={color} metalness={0.15} roughness={0.32} emissive={color} emissiveIntensity={0.12} />
        </mesh>
        <mesh position={[0, 0.34, 0]} castShadow>
          <boxGeometry args={[0.88, 0.1, 0.88]} />
          <meshStandardMaterial color="#f4c982" metalness={0.25} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.07, 0.41]}>
          <boxGeometry args={[0.12, 0.72, 0.04]} />
          <meshStandardMaterial color="#f4c982" />
        </mesh>
        <mesh position={[0, 0.07, -0.41]}>
          <boxGeometry args={[0.12, 0.72, 0.04]} />
          <meshStandardMaterial color="#f4c982" />
        </mesh>
      </group>
    </Float>
  )
}

export function DonationScene() {
  return (
    <div className="scene-shell" aria-label="Floating gifts representing the donation drive">
      <Canvas camera={{ position: [0, 0.25, 6], fov: 38 }} dpr={[1, 1.8]}>
        <ambientLight intensity={1.8} />
        <directionalLight position={[3, 5, 4]} intensity={3} color="#ffe3ac" />
        <pointLight position={[-3, 1, 2]} intensity={12} distance={8} color="#ff8e4d" />
        <Sparkles count={36} scale={[8, 5, 4]} size={2} speed={0.3} color="#f7cd87" />
        <Gift position={[-1.55, 0.4, 0]} color="#115d70" rotation={-0.25} />
        <Gift position={[0, -0.35, 0.2]} color="#bd6b37" rotation={0.25} />
        <Gift position={[1.55, 0.42, -0.15]} color="#643878" rotation={0.12} />
        <Text position={[0, 1.45, -0.3]} fontSize={0.23} color="#f6d79b" anchorX="center" letterSpacing={0.12}>GIVE WITH HEART</Text>
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.45} maxPolarAngle={Math.PI / 1.8} minPolarAngle={Math.PI / 2.2} />
      </Canvas>
    </div>
  )
}
