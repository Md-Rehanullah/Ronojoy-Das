"use client";

import { Suspense, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CanvasShaderCard } from "@/components/canvas/CanvasShaderCard";

const posters = [
  { image: "/artwork/muzik-craze-poster.jpg", x: 0.1, y: 0.05, z: 0, scale: 1 },
  { image: "/artwork/cafe-craveza-new-year.jpg", x: -1.38, y: -0.1, z: -1.4, scale: 0.56 },
  { image: "/artwork/craftiq-bureau-social.jpg", x: 1.45, y: 0.25, z: -1.8, scale: 0.53 },
];

function GalleryPlanes() {
  const [root, setRoot] = useState<THREE.Group | null>(null);
  useFrame(({ pointer, clock }) => {
    if (!root) return;
    root.rotation.y = THREE.MathUtils.lerp(root.rotation.y, pointer.x * 0.16, 0.035);
    root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, -pointer.y * 0.09, 0.035);
    root.children.forEach((child) => {
      const index = child.userData.floatIndex as number | undefined;
      if (index !== undefined) child.position.y = posters[index].y + Math.sin(clock.elapsedTime * 0.45 + index) * 0.035;
    });
  });

  return (
    <group ref={setRoot} rotation={[0, -0.08, 0]}>
      <ambientLight intensity={1.4} />
      <directionalLight position={[-3, 4, 5]} intensity={2.4} color="#fff3dc" />
      <pointLight position={[3, 2, 2]} intensity={28} color="#e05a47" distance={10} />
      {posters.map((poster, index) => (
        <group key={poster.image} userData={{ floatIndex: index }} position={[poster.x, poster.y, poster.z]} scale={poster.scale}>
          <CanvasShaderCard
            image={poster.image}
            size={index === 0 ? [2.12, 2.82] : [1.92, 2.56]}
            time={index * 0.3}
          />
        </group>
      ))}
      <mesh position={[0, -0.1, -2.8]} rotation={[0, 0, -0.2]}>
        <planeGeometry args={[6.8, 4.6]} />
        <meshBasicMaterial color="#101010" transparent opacity={0.5} />
      </mesh>
    </group>
  );
}

function FallbackStage() {
  return (
    <div className="hero-stage-fallback">
      <div className="hero-fallback-frame"><img src="/artwork/muzik-craze-poster.jpg" alt="Regalia 2025 poster for Muzik Craze" /></div>
      <div className="hero-orbit hero-orbit-a" />
      <div className="hero-orbit hero-orbit-b" />
    </div>
  );
}

function ThreeStage() {
  const [supported, setSupported] = useState(false);
  useEffect(() => {
    const lowMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const compact = window.matchMedia("(max-width: 700px)").matches;
    const canvas = document.createElement("canvas");
    const webgl = !!(window.WebGLRenderingContext && (canvas.getContext("webgl") || canvas.getContext("experimental-webgl")));
    setSupported(webgl && !lowMotion && !compact);
  }, []);

  if (!supported) return <FallbackStage />;
  return (
    <div className="hero-stage">
      <Canvas
        camera={{ position: [0, 0, 6.5], fov: 38 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      >
        <Suspense fallback={null}>
          <GalleryPlanes />
        </Suspense>
      </Canvas>
      <span className="stage-index">OBJECT / 01</span>
      <span className="stage-caption">Muzik Craze · Live poster</span>
      <span className="stage-coordinate">22°34’N&nbsp; 88°22’E</span>
    </div>
  );
}

export const HeroGallery3D = dynamic(() => Promise.resolve(ThreeStage), {
  ssr: false,
  loading: () => <FallbackStage />,
});
