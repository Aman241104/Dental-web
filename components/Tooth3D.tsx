"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import ToothModel from "./ToothModel";

// Loaded via next/dynamic from DesktopTooth only, so three.js + the GLB never reach phones.
export default function Tooth3D({ scale = 1, speed = 1.5 }: { scale?: number; speed?: number }) {
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 5], fov: 45 }}>
      <ambientLight intensity={0.6} />
      <spotLight position={[5, 10, 5]} angle={0.15} penumbra={1} intensity={1} castShadow />
      <Environment preset="city" />
      <ToothModel scale={scale} />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={speed} />
    </Canvas>
  );
}
