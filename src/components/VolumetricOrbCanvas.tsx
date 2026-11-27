"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { RefObject } from "react";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

const VERTEX_SHADER = `
  uniform float uTime;
  uniform float uWaveTime;
  uniform float uPixelRatio;
  uniform vec2 uPointer;
  attribute float aLayer;
  varying float vLayer;
  varying float vPulse;

  void main() {
    vLayer = aLayer;
    vec3 pos = position;

    // Gentle orbital breathing per layer
    float wave = sin(uTime * 1.4 + pos.x * 2.4 + pos.y * 2.2 + aLayer * 1.5) * 0.045;
    pos += normal * wave;

    // Click geodesic ripple
    float rippleAge = max(0.0, uTime - uWaveTime);
    float ripple = exp(-rippleAge * 2.2) * sin(rippleAge * 11.0 - pos.y * 4.5) * 0.16;
    vPulse = clamp(abs(ripple) * 4.5, 0.0, 1.0);
    pos += normal * ripple;

    // Pointer repulsion
    vec2 screenOffset = pos.xy - uPointer * 1.35;
    float dist = length(screenOffset);
    float push = smoothstep(0.95, 0.0, dist) * 0.22;
    pos.xy += normalize(screenOffset + vec2(0.0001)) * push;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float baseSize = aLayer < 0.5 ? 4.4 : (aLayer < 1.5 ? 3.4 : 2.6);
    gl_PointSize = baseSize * uPixelRatio * (3.1 / max(0.5, -mvPosition.z));
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FRAGMENT_SHADER = `
  varying float vLayer;
  varying float vPulse;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;

    vec3 innerCol = vec3(0.26, 0.22, 0.79); // #4338CA
    vec3 midCol = vec3(0.06, 0.09, 0.16);   // #0F172A
    vec3 outerCol = vec3(0.39, 0.40, 0.95); // #6366F1

    vec3 col = vLayer < 0.5 ? innerCol : (vLayer < 1.5 ? midCol : outerCol);
    col = mix(col, vec3(0.02, 0.59, 0.41), vPulse * 0.75);

    float alpha = smoothstep(0.5, 0.2, d) * (vLayer < 0.5 ? 0.95 : 0.85);
    gl_FragColor = vec4(col, alpha);
  }
`;

interface OrbPointsProps {
  pointerRef: RefObject<THREE.Vector2>;
  pulseTriggerRef: RefObject<boolean>;
}

function OrbPoints({ pointerRef, pulseTriggerRef }: OrbPointsProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const waveTimeRef = useRef(-10);
  const { gl } = useThree();

  const { geometry, uniforms } = useMemo(() => {
    const layers = [
      { count: 520, radius: 0.72, layerId: 0 },
      { count: 780, radius: 1.02, layerId: 1 },
      { count: 960, radius: 1.32, layerId: 2 },
    ];
    const total = layers.reduce((acc, l) => acc + l.count, 0);
    const positions = new Float32Array(total * 3);
    const normals = new Float32Array(total * 3);
    const layerAttr = new Float32Array(total);

    let idx = 0;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (const layer of layers) {
      for (let i = 0; i < layer.count; i++) {
        const y = 1 - (i / (layer.count - 1)) * 2;
        const r = Math.sqrt(Math.max(0, 1 - y * y));
        const theta = goldenAngle * i + layer.layerId * 1.1;

        const nx = Math.cos(theta) * r;
        const ny = y;
        const nz = Math.sin(theta) * r;

        positions[idx * 3] = nx * layer.radius;
        positions[idx * 3 + 1] = ny * layer.radius;
        positions[idx * 3 + 2] = nz * layer.radius;

        normals[idx * 3] = nx;
        normals[idx * 3 + 1] = ny;
        normals[idx * 3 + 2] = nz;

        layerAttr[idx] = layer.layerId;
        idx++;
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("normal", new THREE.BufferAttribute(normals, 3));
    geo.setAttribute("aLayer", new THREE.BufferAttribute(layerAttr, 1));

    const unif = {
      uTime: { value: 0 },
      uWaveTime: { value: -10 },
      uPixelRatio: { value: gl.getPixelRatio() },
      uPointer: { value: new THREE.Vector2(0, 0) },
    };

    return { geometry: geo, uniforms: unif };
  }, [gl]);

  useFrame((state, delta) => {
    uniforms.uTime.value = state.clock.elapsedTime;
    uniforms.uPixelRatio.value = gl.getPixelRatio();
    if (pulseTriggerRef.current) {
      waveTimeRef.current = state.clock.elapsedTime;
      pulseTriggerRef.current = false;
    }
    uniforms.uWaveTime.value = waveTimeRef.current;
    uniforms.uPointer.value.lerp(pointerRef.current, 0.12);

    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.24;
      pointsRef.current.rotation.x = THREE.MathUtils.lerp(
        pointsRef.current.rotation.x,
        pointerRef.current.y * 0.28,
        0.08,
      );
    }
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <shaderMaterial
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.NormalBlending}
      />
    </points>
  );
}

export function VolumetricOrbCanvas() {
  const pointerRef = useRef(new THREE.Vector2(0, 0));
  const pulseTriggerRef = useRef(false);

  return (
    <button
      type="button"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
        pointerRef.current.set(nx, ny);
      }}
      onPointerLeave={() => {
        pointerRef.current.set(0, 0);
      }}
      onClick={() => {
        pulseTriggerRef.current = true;
      }}
      aria-label="Orbe interactivo de Pactum"
      className="w-[320px] h-[320px] sm:w-[390px] sm:h-[390px] lg:w-[440px] lg:h-[440px] cursor-pointer select-none bg-transparent border-0 p-0"
    >
      <Canvas
        camera={{ position: [0, 0, 3.1], fov: 44 }}
        dpr={[1, 2]}
        gl={{ alpha: true }}
      >
        <Suspense fallback={null}>
          <OrbPoints
            pointerRef={pointerRef}
            pulseTriggerRef={pulseTriggerRef}
          />
        </Suspense>
      </Canvas>
    </button>
  );
}
