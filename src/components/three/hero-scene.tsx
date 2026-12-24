"use client";

import { Environment, Float, Lightformer } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useEffect, useState } from "react";

/** Glossy brand-coloured shapes behind the phone. Desktop only, loaded after the page is idle. */
export default function HeroScene({ active }: { active: boolean }) {
  const [color, setColor] = useState<string>();

  // Read the token so --brand-primary recolours the 3D objects too
  useEffect(() => {
    const value = getComputedStyle(document.documentElement).getPropertyValue("--brand-primary").trim();
    const id = requestAnimationFrame(() => setColor(value));
    return () => cancelAnimationFrame(id);
  }, []);

  if (!color) return null;
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 7], fov: 40 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
    >
      <Environment resolution={128} frames={1}>
        <Lightformer intensity={3} position={[0, 4, 3]} scale={[8, 2, 1]} />
        <Lightformer intensity={2} position={[-5, 0, 2]} scale={[2, 6, 1]} color={color} />
        <Lightformer intensity={1.5} position={[5, -2, 2]} scale={[2, 6, 1]} />
      </Environment>
      <Float speed={1.4} rotationIntensity={1.1} floatIntensity={0.9}>
        <mesh position={[1.55, 1.45, -1]} rotation={[0.7, 0.4, 0]}>
          <torusGeometry args={[0.95, 0.34, 48, 96]} />
          <meshPhysicalMaterial color={color} metalness={0.75} roughness={0.16} clearcoat={1} />
        </mesh>
      </Float>
      <Float speed={1.8} rotationIntensity={0.4} floatIntensity={1.4}>
        <mesh position={[-1.75, -1.7, -0.6]}>
          <sphereGeometry args={[0.62, 48, 48]} />
          <meshPhysicalMaterial color={color} metalness={0.9} roughness={0.12} clearcoat={1} />
        </mesh>
      </Float>
    </Canvas>
  );
}
