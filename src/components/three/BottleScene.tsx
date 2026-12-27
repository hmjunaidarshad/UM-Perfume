import { Environment, Float, Lightformer, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import type { MutableRefObject, PointerEvent as ReactPointerEvent } from "react";
import * as THREE from "three";

import type { BottleStyle } from "@/data/types";

// Feel constants
const SPIN_SPEED = 0.28; // radians per second of idle rotation
const POINTER_YAW = 0.55; // how far the bottle turns toward the cursor
const POINTER_PITCH = 0.16;
const DRAG_YAW = 0.011; // radians per dragged pixel
const DRAG_PITCH = 0.006;
const MAX_PITCH = 0.45;
const FOLLOW = 5; // damping factor, higher follows faster
const GOLD = "#D4AF37";
// Matches the page's deep black. The canvas is opaque: glass transmission on a
// see-through canvas turns the glass into a pale, washed-out slab.
const BACKDROP = "#080808";
// Widest share of the canvas the bottle body may take, per mode.
const MAX_WIDTH_SHARE = { hero: 0.36, inspect: 0.62 } as const;
const BODY_WIDTH = 1.5;

interface InputState {
  spin: number;
  pointerX: number;
  pointerY: number;
  dragYaw: number;
  dragPitch: number;
  dragging: boolean;
}

export interface BottleSceneProps {
  bottle: BottleStyle;
  /** hero: follows the cursor, with gold dust. inspect: drag to rotate. */
  mode: "hero" | "inspect";
  onReady?: () => void;
}

function glassProps(glass: BottleStyle["glass"]) {
  switch (glass) {
    case "black":
      return { color: "#060606", transmission: 0, roughness: 0.08, metalness: 0.35, clearcoat: 1 };
    case "frost":
      return { color: "#f3efe6", transmission: 0.55, roughness: 0.55, metalness: 0, clearcoat: 0 };
    case "smoke":
      return { color: "#77716a", transmission: 0.92, roughness: 0.04, metalness: 0, clearcoat: 1 };
    default:
      return { color: "#ffffff", transmission: 1, roughness: 0.03, metalness: 0, clearcoat: 1 };
  }
}

function Bottle({
  bottle,
  input,
  scale,
  mode,
}: {
  bottle: BottleStyle;
  input: MutableRefObject<InputState>;
  scale: number;
  mode: "hero" | "inspect";
}) {
  const group = useRef<THREE.Group>(null);
  const width = useThree((state) => state.viewport.width);
  const fit = Math.min(1, (width * MAX_WIDTH_SHARE[mode]) / (BODY_WIDTH * scale)) * scale;
  const glass = glassProps(bottle.glass);
  const metalCap = bottle.cap.toLowerCase() === GOLD.toLowerCase();

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    const dt = Math.min(delta, 0.05);
    const s = input.current;
    if (!s.dragging) s.spin += dt * SPIN_SPEED;
    const yaw = s.spin + s.dragYaw + s.pointerX * POINTER_YAW;
    const pitch = s.dragPitch + s.pointerY * POINTER_PITCH;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, yaw, FOLLOW, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, pitch, FOLLOW, dt);
  });

  return (
    <group ref={group} scale={fit}>
      {/* Glass body */}
      <RoundedBox args={[1.5, 2.1, 0.78]} radius={0.11} smoothness={5} position={[0, -0.4, 0]}>
        <meshPhysicalMaterial
          {...glass}
          thickness={0.08}
          ior={1.5}
          envMapIntensity={1.4}
          attenuationColor={bottle.liquid}
          attenuationDistance={3}
        />
      </RoundedBox>

      {/* Fragrance */}
      {bottle.glass !== "black" && (
        <RoundedBox args={[1.26, 1.62, 0.54]} radius={0.07} smoothness={4} position={[0, -0.52, 0]}>
          <meshPhysicalMaterial
            color={bottle.liquid}
            emissive={bottle.liquid}
            emissiveIntensity={0.22}
            roughness={0.12}
            clearcoat={1}
            envMapIntensity={0.9}
          />
        </RoundedBox>
      )}

      {/* Emblem plate */}
      <mesh position={[0, -0.45, 0.397]}>
        <boxGeometry args={[0.52, 0.34, 0.012]} />
        <meshStandardMaterial color={GOLD} metalness={1} roughness={0.22} />
      </mesh>
      <mesh position={[0, -0.45, 0.402]}>
        <boxGeometry args={[0.45, 0.27, 0.012]} />
        <meshStandardMaterial color="#0a0a0a" metalness={0.4} roughness={0.35} />
      </mesh>

      {/* Neck and collar */}
      <mesh position={[0, 0.74, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.2, 40]} />
        <meshStandardMaterial color={GOLD} metalness={1} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.87, 0]}>
        <cylinderGeometry args={[0.29, 0.29, 0.07, 48]} />
        <meshStandardMaterial color={GOLD} metalness={1} roughness={0.16} />
      </mesh>

      {/* Cap */}
      <mesh position={[0, 1.215, 0]}>
        <cylinderGeometry args={[0.34, 0.34, 0.62, 56]} />
        <meshStandardMaterial
          color={bottle.cap}
          metalness={metalCap ? 1 : 0.1}
          roughness={metalCap ? 0.18 : 0.62}
        />
      </mesh>
      <mesh position={[0, 1.535, 0]}>
        <cylinderGeometry args={[0.3, 0.34, 0.03, 56]} />
        <meshStandardMaterial color={GOLD} metalness={1} roughness={0.2} />
      </mesh>
    </group>
  );
}

function GoldDust({ count = 220 }: { count?: number }) {
  const points = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const array = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      array[i * 3] = (Math.random() - 0.5) * 11;
      array[i * 3 + 1] = (Math.random() - 0.5) * 6;
      array[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
    }
    return array;
  }, [count]);

  const sprite = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 64;
    const context = canvas.getContext("2d");
    if (context) {
      const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
      gradient.addColorStop(0, "rgba(255,236,170,1)");
      gradient.addColorStop(0.35, "rgba(212,175,55,0.55)");
      gradient.addColorStop(1, "rgba(212,175,55,0)");
      context.fillStyle = gradient;
      context.fillRect(0, 0, 64, 64);
    }
    return new THREE.CanvasTexture(canvas);
  }, []);

  useEffect(() => () => sprite.dispose(), [sprite]);

  useFrame((state, delta) => {
    const p = points.current;
    if (!p) return;
    p.rotation.y += Math.min(delta, 0.05) * 0.025;
    p.position.y = Math.sin(state.clock.elapsedTime * 0.18) * 0.18;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={sprite}
        size={0.07}
        sizeAttenuation
        transparent
        opacity={0.85}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function ReadySignal({ onReady }: { onReady: () => void }) {
  const frames = useRef(0);
  useFrame(() => {
    frames.current += 1;
    if (frames.current === 2) onReady();
  });
  return null;
}

export default function BottleScene({ bottle, mode, onReady }: BottleSceneProps) {
  const wrapper = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const input = useRef<InputState>({
    spin: 0.5,
    pointerX: 0,
    pointerY: 0,
    dragYaw: 0,
    dragPitch: 0,
    dragging: false,
  });
  const last = useRef({ x: 0, y: 0 });

  // Pause rendering while the scene is off screen.
  useEffect(() => {
    const element = wrapper.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry?.isIntersecting ?? true),
      {
        rootMargin: "120px",
      },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // The hero bottle leans toward the cursor wherever it is on the page.
  useEffect(() => {
    if (mode !== "hero") return;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      input.current.pointerX = (event.clientX / window.innerWidth) * 2 - 1;
      input.current.pointerY = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mode]);

  const inspect = mode === "inspect";

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!inspect) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    input.current.dragging = true;
    last.current = { x: event.clientX, y: event.clientY };
  };
  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const s = input.current;
    if (!inspect || !s.dragging) return;
    s.dragYaw += (event.clientX - last.current.x) * DRAG_YAW;
    s.dragPitch = THREE.MathUtils.clamp(
      s.dragPitch + (event.clientY - last.current.y) * DRAG_PITCH,
      -MAX_PITCH,
      MAX_PITCH,
    );
    last.current = { x: event.clientX, y: event.clientY };
  };
  const onPointerUp = () => {
    input.current.dragging = false;
  };

  return (
    <div
      ref={wrapper}
      className={
        inspect ? "h-full w-full cursor-grab touch-pan-y active:cursor-grabbing" : "h-full w-full"
      }
      data-scene-ready={ready ? "" : undefined}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop={visible ? "always" : "never"}
        camera={{ fov: 30, position: [0, 0.1, 7.5], near: 1, far: 40 }}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        onCreated={({ gl }) => gl.setClearColor(BACKDROP, 1)}
      >
        <directionalLight position={[3, 4, 5]} intensity={1.6} color="#fff1cf" />
        <pointLight position={[-3.5, 1.5, -3]} intensity={45} color={GOLD} />
        <pointLight position={[3.5, -1, -2.5]} intensity={18} color="#ffd98a" />

        <Float speed={1.4} rotationIntensity={0} floatIntensity={0.5} floatingRange={[-0.06, 0.06]}>
          <Bottle bottle={bottle} input={input} mode={mode} scale={inspect ? 0.98 : 0.86} />
        </Float>

        {mode === "hero" && <GoldDust />}

        <Environment resolution={256} frames={1}>
          <color attach="background" args={["#040404"]} />
          <Lightformer
            form="rect"
            intensity={8}
            color="#ffe2a0"
            position={[-4, 2, 3]}
            scale={[0.7, 7, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={5}
            color="#fff0cc"
            position={[4.5, 1, 2]}
            scale={[0.3, 6, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={2}
            color="#b8892a"
            position={[-5, 0, -3]}
            scale={[2.5, 6, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={2}
            color="#b8892a"
            position={[5, 0, -3]}
            scale={[2.5, 6, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={3}
            color={GOLD}
            position={[0, 5, -1]}
            scale={[7, 1.4, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="ring"
            intensity={2.5}
            color="#ffd98a"
            position={[0, -0.5, -6]}
            scale={4}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.2}
            color="#8a6a1c"
            position={[0, -5, 1]}
            scale={[8, 2, 1]}
            target={[0, 0, 0]}
          />
        </Environment>

        <ReadySignal
          onReady={() => {
            setReady(true);
            onReady?.();
          }}
        />
      </Canvas>
    </div>
  );
}
