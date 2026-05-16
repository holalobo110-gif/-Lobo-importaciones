// @ts-nocheck
"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, Box, Torus } from "@react-three/drei";
import { useRef, useMemo } from "react";

interface ObjConfig {
  position: [number, number, number];
  scale: number;
  type: string;
  color: string;
}

function FloatingObjects() {
  const groupRef = useRef(null);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      (groupRef.current as any).rotation.y = clock.getElapsedTime() * 0.05;
      (groupRef.current as any).rotation.x = Math.sin(clock.getElapsedTime() * 0.03) * 0.05;
    }
  });

  const objects: ObjConfig[] = useMemo(() => {
    const items: ObjConfig[] = [];
    const colors = ["#6366f1", "#4f46e5", "#818cf8", "#22c55e", "#a5b4fc"];
    for (let i = 0; i < 12; i++) {
      items.push({
        position: [
          (Math.random() - 0.5) * 12,
          (Math.random() - 0.5) * 8,
          (Math.random() - 0.5) * 6 - 2,
        ] as [number, number, number],
        scale: Math.random() * 0.8 + 0.3,
        type: ["sphere", "box", "torus"][Math.floor(Math.random() * 3)],
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
    return items;
  }, []);

  return (
    <group ref={groupRef}>
      {objects.map((obj, i) => (
        <group key={i} position={obj.position}>
          <Float speed={1.5 * obj.scale} rotationIntensity={0.5} floatIntensity={1.5}>
            {obj.type === "sphere" && (
              <Sphere args={[1, 32, 32]} scale={obj.scale}>
                <MeshDistortMaterial
                  color={obj.color}
                  transparent
                  opacity={0.15}
                  wireframe
                  distort={0.3}
                  speed={2}
                />
              </Sphere>
            )}
            {obj.type === "box" && (
              <Box args={[1, 1, 1]} scale={obj.scale}>
                <MeshDistortMaterial
                  color={obj.color}
                  transparent
                  opacity={0.12}
                  wireframe
                  distort={0.2}
                  speed={2}
                />
              </Box>
            )}
            {obj.type === "torus" && (
              <Torus args={[1, 0.3, 16, 32]} scale={obj.scale}>
                <MeshDistortMaterial
                  color={obj.color}
                  transparent
                  opacity={0.12}
                  wireframe
                  distort={0.2}
                  speed={2}
                />
              </Torus>
            )}
          </Float>
        </group>
      ))}
    </group>
  );
}

function Particles() {
  const count = 500;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15;
    }
    return pos;
  }, []);

  const ref = useRef(null);
  useFrame(({ clock }) => {
    if (ref.current) {
      (ref.current as any).rotation.y = clock.getElapsedTime() * 0.02;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#818cf8"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <directionalLight position={[5, 5, 5]} intensity={0.5} color="#6366f1" />
      <directionalLight position={[-5, -5, 5]} intensity={0.3} color="#22c55e" />
      <pointLight position={[0, 3, 2]} intensity={0.8} color="#818cf8" />
    </>
  );
}

export default function Scene3D() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 6], fov: 60 }}>
        <Lights />
        <FloatingObjects />
        <Particles />
      </Canvas>
    </div>
  );
}
