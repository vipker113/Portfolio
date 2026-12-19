"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const COUNT = 9000;

const vertex = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uPixelRatio;
  attribute float aSeed;
  varying float vMix;
  varying float vAlpha;

  // Cheap 3D noise from sines: enough for a soft breathing surface
  float wave(vec3 p) {
    return sin(p.x * 2.1 + uTime * 0.6) * sin(p.y * 2.7 + uTime * 0.45) * sin(p.z * 1.9 + uTime * 0.5);
  }

  void main() {
    vec3 p = position;
    float n = wave(p * 1.4 + aSeed);
    p *= 1.0 + n * 0.18;

    // Push points away from the cursor, projected onto the orb's front face
    vec3 m = vec3(uMouse * 1.6, 1.2);
    float d = distance(p, m);
    p += normalize(p - m) * smoothstep(1.3, 0.0, d) * 0.45;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (2.0 + aSeed * 2.5) * uPixelRatio * (3.0 / -mv.z);

    vMix = clamp(p.x * 0.35 + 0.5, 0.0, 1.0);
    vAlpha = 0.35 + 0.65 * smoothstep(-1.2, 1.2, p.z);
  }
`;

const fragment = /* glsl */ `
  varying float vMix;
  varying float vAlpha;
  void main() {
    float r = length(gl_PointCoord - 0.5);
    if (r > 0.5) discard;
    vec3 mint = vec3(0.22, 0.99, 0.77);
    vec3 blush = vec3(1.0, 0.66, 0.72);
    vec3 color = mix(mint, blush, vMix);
    gl_FragColor = vec4(color, vAlpha * smoothstep(0.5, 0.0, r));
  }
`;

function Orb() {
  const points = useRef<THREE.Points>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  const mouse = useRef(new THREE.Vector2());

  const { positions, seeds } = useMemo(() => {
    const positions = new Float32Array(COUNT * 3);
    const seeds = new Float32Array(COUNT);
    // Fibonacci sphere: even spread with no clumping at the poles
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < COUNT; i++) {
      const y = 1 - (i / (COUNT - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = golden * i;
      const jitter = 1 + (((i * 9301 + 49297) % 233280) / 233280 - 0.5) * 0.08;
      positions[i * 3] = Math.cos(theta) * radius * 1.6 * jitter;
      positions[i * 3 + 1] = y * 1.6 * jitter;
      positions[i * 3 + 2] = Math.sin(theta) * radius * 1.6 * jitter;
      seeds[i] = ((i * 7919) % 1000) / 1000;
    }
    return { positions, seeds };
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2() },
      uPixelRatio: { value: 1 },
    }),
    [],
  );

  useFrame((state, delta) => {
    if (!material.current || !points.current) return;
    const u = material.current.uniforms;
    u.uTime.value += delta;
    u.uPixelRatio.value = state.gl.getPixelRatio();
    mouse.current.lerp(state.pointer, 0.06);
    u.uMouse.value.copy(mouse.current);
    points.current.rotation.y += delta * 0.08;
    points.current.rotation.x = mouse.current.y * 0.25;
    points.current.rotation.z = -mouse.current.x * 0.15;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aSeed" args={[seeds, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={material}
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function ParticleOrb() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      eventSource={typeof document !== "undefined" ? document.body : undefined}
      eventPrefix="client"
    >
      <Orb />
    </Canvas>
  );
}
