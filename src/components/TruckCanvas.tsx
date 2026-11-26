"use client";

import {
  Center,
  ContactShadows,
  Environment,
  useAnimations,
  useGLTF,
} from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useEffect, useRef } from "react";
import type { Group } from "three";

const START_Z = -10.5;
const END_Z = 5.5;
const DRIVE_SPEED = 1.5;
const TARGET_Z = 0;

function TruckModel() {
  const groupRef = useRef<Group>(null);
  const { scene, animations } = useGLTF("/truck.glb");
  const { actions, names } = useAnimations(animations, groupRef);

  useEffect(() => {
    if (names.length > 0) {
      actions[names[0]]?.reset().fadeIn(0.3).play();
    }
  }, [actions, names]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const remaining = TARGET_Z - group.position.z;

    if (remaining > 0.02) {
      // Avanza y desacelera suavemente al acercarse a TARGET_Z
      const step = Math.min(remaining, delta * Math.max(0.2, remaining * 1.4));
      group.position.z += step;
      group.position.y =
        -0.1 + Math.abs(Math.sin(state.clock.elapsedTime * 5.2)) * 0.01;

      // Las ruedas giran proporcionalmente al avance
      group.traverse((obj) => {
        if (obj.name.startsWith("wheels_Circle")) {
          obj.rotation.x += step * 3.1;
        }
      });
    } else {
      group.position.z = TARGET_Z;
      group.position.y = -0.1;
    }
  });

  return (
    <group
      ref={groupRef}
      position={[3.4, -1, -3]}
      scale={0.3}
      rotation={[0, -Math.PI / 8, 0]}
    >
      <Center>
        <primitive object={scene} />
      </Center>
    </group>
  );
}

useGLTF.preload("/truck.glb");

export function TruckCanvas() {
  return (
    <div className="w-full h-full cursor-grab active:cursor-grabbing">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [4, 0, 5], fov: 35 }}
        gl={{ antialias: true, alpha: true }}
      >
        <fog attach="fog" args={["#F7F6F2", 9, 20]} />
        <ambientLight intensity={0.95} />
        <directionalLight position={[6, 9, 5]} intensity={2.0} castShadow />
        <directionalLight
          position={[-6, 3, -4]}
          intensity={0.75}
          color="#B5892E"
        />

        <Suspense fallback={null}>
          <TruckModel />
          <Environment preset="city" />
          <ContactShadows
            position={[1.4, -1.25, 0]}
            opacity={0.55}
            scale={16}
            blur={2.4}
            far={4}
          />
        </Suspense>
        {/*
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          target={[0.7, -0.2, 0]}
          minPolarAngle={Math.PI / 4.5}
          maxPolarAngle={Math.PI / 2.15}
        />*/}
      </Canvas>
    </div>
  );
}
