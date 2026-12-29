"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function seedVortex(count: number, arms: number) {
  const positions = new Float32Array(count * 3);
  const radii = new Float32Array(count);
  const radius = 6;
  for (let i = 0; i < count; i++) {
    const r = Math.pow(Math.random(), 0.6) * radius;
    const arm = i % arms;
    const branch = (arm / arms) * Math.PI * 2;
    const spin = r * 0.5;
    const scatter = (Math.random() - 0.5) * (0.6 + r * 0.08);
    const angle = branch + spin;
    positions[i * 3] = Math.cos(angle) * r + scatter;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 0.6;
    positions[i * 3 + 2] = Math.sin(angle) * r + scatter;
    radii[i] = r / radius;
  }
  return { positions, radii };
}

function readColors(): { core: THREE.Color; rim: THREE.Color } {
  const style = getComputedStyle(document.documentElement);
  const core = new THREE.Color(style.getPropertyValue("--accent").trim() || "#a8322c");
  const rim = new THREE.Color(style.getPropertyValue("--faint").trim() || "#71717a");
  return { core, rim };
}

export type VortexProps = {
  count?: number;
  speed?: number;
  arms?: number;
  className?: string;
};

/**
 * Adapted from ln-dev7/threecn Vortex (MIT): a spiral galaxy of points fading
 * from --accent at the core to --faint at the rim. Uses our own token bridge
 * and skips OrbitControls/HDRIs so it stays an inert background.
 */
export function Vortex({ count = 2200, speed = 1, arms = 3, className = "" }: VortexProps) {
  const [mounted, setMounted] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [colors, setColors] = useState(() => ({ core: "#a8322c", rim: "#71717a" }));

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncReduce = () => setReduced(mq.matches);
    const syncColors = () => {
      const { core, rim } = readColors();
      setColors({ core: `#${core.getHexString()}`, rim: `#${rim.getHexString()}` });
    };
    syncReduce();
    syncColors();
    setMounted(true);
    mq.addEventListener("change", syncReduce);
    const observer = new MutationObserver(syncColors);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      mq.removeEventListener("change", syncReduce);
      observer.disconnect();
    };
  }, []);

  if (!mounted) return null;

  return (
    <div aria-hidden="true" className={`pointer-events-none ${className}`}>
      <Canvas
        camera={{ position: [0, 3, 8], fov: 45 }}
        dpr={[1, 1.5]}
        frameloop={reduced ? "demand" : "always"}
        gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
      >
        <Spiral count={count} speed={speed} arms={arms} core={colors.core} rim={colors.rim} reduced={reduced} />
      </Canvas>
    </div>
  );
}

function Spiral({
  count,
  speed,
  arms,
  core,
  rim,
  reduced,
}: {
  count: number;
  speed: number;
  arms: number;
  core: string;
  rim: string;
  reduced: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const { positions, radii } = useMemo(() => seedVortex(count, arms), [count, arms]);

  const colors = useMemo(() => {
    const arr = new Float32Array(count * 3);
    const primary = new THREE.Color(core);
    const muted = new THREE.Color(rim);
    const c = new THREE.Color();
    for (let i = 0; i < count; i++) {
      c.copy(primary).lerp(muted, radii[i]);
      arr[i * 3] = c.r;
      arr[i * 3 + 1] = c.g;
      arr[i * 3 + 2] = c.b;
    }
    return arr;
  }, [count, radii, core, rim]);

  useFrame((_, delta) => {
    if (!reduced && pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.12 * speed;
    }
  });

  return (
    <points ref={pointsRef} rotation={[0.5, 0, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        vertexColors
        size={0.05}
        sizeAttenuation
        transparent
        opacity={0.55}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default Vortex;
