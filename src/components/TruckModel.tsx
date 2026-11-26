"use client";

import { Center, useAnimations, useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import type { Group } from "three";

const START_Z = -9.5;
const END_Z = 5.5;
const DRIVE_SPEED = 2.4;

export function TruckModel() {
  const groupRef = useRef<Group>(null);
  const { scene, animations } = useGLTF("/truck.glb");
  const { actions, names } = useAnimations(animations, groupRef);

  useEffect(() => {
    if (names.length > 0) {
      actions[names[0]]?.reset().fadeIn(0.4).play();
    }
  }, [actions, names]);

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group) return;

    group.position.z += delta * DRIVE_SPEED;
    if (group.position.z > END_Z) {
      group.position.z = START_Z;
    }

    // Truck runs along Z in truck.glb, so wheel axles are on the X axis
    group.traverse((obj) => {
      if (obj.name.startsWith("wheels_Circle")) {
        obj.rotation.x += delta * 7.5;
      }
    });
  });

  return (
    <group
      ref={groupRef}
      position={[1.5, -0.25, -2.5]}
      scale={0.42}
      rotation={[0, -Math.PI / 8, 0]}
    >
      <Center>
        <primitive object={scene} />
      </Center>
    </group>
  );
}

useGLTF.preload("/truck.glb");
