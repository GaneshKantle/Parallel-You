"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useMemo } from "react";
import { useReducedMotion } from "framer-motion";
import { Color, DoubleSide, Vector3 } from "three";
import { BIRTH_ACTIVITY } from "@/lib/data/birth-activity";

const RADIUS = 1.6;

function latLngToVector3(lat: number, lng: number, radius: number): Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
}

function Earth({
  birth,
}: {
  birth: { lat: number; lng: number } | null;
}) {
  const activity = useMemo(
    () =>
      BIRTH_ACTIVITY.map((point) => ({
        position: latLngToVector3(point.lat, point.lng, RADIUS + 0.02),
        scale: 0.012 + point.weight * 0.03,
      })),
    [],
  );

  const birthPos = birth
    ? latLngToVector3(birth.lat, birth.lng, RADIUS + 0.035)
    : null;

  return (
    <group>
      <mesh>
        <sphereGeometry args={[RADIUS, 64, 64]} />
        <meshStandardMaterial
          color={new Color("#0c1218")}
          roughness={0.92}
          metalness={0.08}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[RADIUS + 0.001, 48, 24]} />
        <meshBasicMaterial
          color="#d8c7a3"
          wireframe
          transparent
          opacity={0.07}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[RADIUS * 1.12, 32, 32]} />
        <meshBasicMaterial
          color="#9eb6c9"
          transparent
          opacity={0.06}
          side={DoubleSide}
        />
      </mesh>
      {activity.map((point, index) => (
        <mesh key={index} position={point.position} scale={point.scale}>
          <sphereGeometry args={[1, 8, 8]} />
          <meshBasicMaterial color="#d8c7a3" transparent opacity={0.45} />
        </mesh>
      ))}
      {birthPos ? (
        <mesh position={birthPos}>
          <sphereGeometry args={[0.035, 16, 16]} />
          <meshBasicMaterial color="#f2efe9" />
        </mesh>
      ) : null}
    </group>
  );
}

export function ParallelGlobe({
  birth,
}: {
  birth: { lat: number; lng: number } | null;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <Canvas
      camera={{ position: [0, 0.4, 4.2], fov: 42 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
      aria-label="Interactive globe showing birthplace and statistical birth activity"
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 2, 3]} intensity={1.1} color="#f2efe9" />
      <directionalLight position={[-3, -1, -2]} intensity={0.25} color="#7f93a8" />
      <Earth birth={birth} />
      <OrbitControls
        enablePan={false}
        minDistance={2.8}
        maxDistance={6.5}
        autoRotate={!reduceMotion}
        autoRotateSpeed={0.35}
        rotateSpeed={0.55}
        enableDamping
        dampingFactor={0.06}
      />
    </Canvas>
  );
}
