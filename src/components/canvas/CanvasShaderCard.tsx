"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { useLoader } from "@react-three/fiber";

const vertexShader = [
  "varying vec2 vUv;",
  "void main() {",
  "  vUv = uv;",
  "  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);",
  "}",
].join("\n");

const fragmentShader = [
  "uniform sampler2D uMap;",
  "uniform float uTime;",
  "varying vec2 vUv;",
  "void main() {",
  "  vec4 base = texture2D(uMap, vUv);",
  "  float warp = sin(vUv.x * 900.0 + uTime * 0.08) * sin(vUv.y * 900.0) * 0.014;",
  "  float sheen = pow(max(0.0, sin((vUv.x + vUv.y) * 4.6)), 12.0) * 0.035;",
  "  gl_FragColor = vec4(base.rgb * (0.985 + warp) + sheen, base.a);",
  "}",
].join("\n");

export function CanvasShaderCard({
  image,
  position = [0, 0, 0],
  size = [2.12, 2.85],
  time = 0,
}: {
  image: string;
  position?: [number, number, number];
  size?: [number, number];
  time?: number;
}) {
  const source = useLoader(THREE.TextureLoader, image);
  const map = useMemo(() => {
    const texture = source.clone();
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.needsUpdate = true;
    return texture;
  }, [source]);
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uMap: { value: map }, uTime: { value: time } },
        vertexShader,
        fragmentShader,
        transparent: false,
      }),
    [map, time],
  );
  useEffect(() => () => {
    material.dispose();
    map.dispose();
  }, [map, material]);
  return (
    <group position={position}>
      <mesh position={[0, 0, -0.035]}>
        <boxGeometry args={[size[0] + 0.16, size[1] + 0.16, 0.06]} />
        <meshStandardMaterial color="#151514" metalness={0.42} roughness={0.28} />
      </mesh>
      <mesh>
        <planeGeometry args={size} />
        <primitive object={material} attach="material" />
      </mesh>
    </group>
  );
}
