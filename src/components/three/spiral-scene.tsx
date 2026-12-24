"use client";

import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { Suspense, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { SERVICES } from "@/config/site";

const RADIUS = 3.4; // of the spiral
const ARC = 0.92; // how much of the circle one card covers
const ASPECT = 1.7; // card width / height (matches the artwork)
const TURN = 1.25; // angle between neighbouring cards
const PITCH = 1.5; // height between neighbouring cards
const FOV = 30;
const CARD_H = (RADIUS * ARC) / ASPECT;
const CARD_W = 2 * RADIUS * Math.sin(ARC / 2);
const last = SERVICES.length - 1;

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const fragmentShader = /* glsl */ `
  uniform sampler2D map;
  uniform float light;
  uniform float aspect;
  varying vec2 vUv;
  void main() {
    // Rounded corners
    vec2 size = vec2(aspect, 1.0);
    vec2 q = abs((vUv - 0.5) * size) - size * 0.5 + 0.07;
    float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.07;
    float alpha = 1.0 - smoothstep(-fwidth(d), 0.0, d);
    if (alpha < 0.02) discard;
    // Soft falloff towards the edges makes the curve readable
    float curve = 1.0 - 0.22 * pow(abs(vUv.x - 0.5) * 2.0, 3.0);
    gl_FragColor = vec4(texture2D(map, vUv).rgb * light * curve, alpha);
    #include <colorspace_fragment>
  }
`;

/** Linger on each card, then move briskly to the next. */
const settle = (t: number) => {
  const base = Math.floor(t);
  const f = t - base;
  return base + THREE.MathUtils.lerp(f, f * f * f * (f * (f * 6 - 15) + 10), 0.8);
};

type SceneProps = { track: RefObject<HTMLElement | null>; onCard: (index: number) => void };

function Cards({ track, onCard }: SceneProps) {
  const textures = useLoader(
    THREE.TextureLoader,
    SERVICES.map((s) => s.art),
  );
  const anisotropy = useThree((s) => Math.min(8, s.gl.capabilities.getMaxAnisotropy()));
  const spiral = useRef<THREE.Group>(null);
  const position = useRef<number>(null);
  const shown = useRef(0);

  const geometry = useMemo(
    () => new THREE.CylinderGeometry(RADIUS, RADIUS, CARD_H, 48, 1, true, -ARC / 2, ARC),
    [],
  );
  const materials = useMemo(
    () =>
      textures.map((source) => {
        const map = source.clone();
        map.colorSpace = THREE.SRGBColorSpace;
        map.anisotropy = anisotropy;
        return new THREE.ShaderMaterial({
          uniforms: { map: { value: map }, light: { value: 1 }, aspect: { value: ASPECT } },
          vertexShader,
          fragmentShader,
          side: THREE.DoubleSide,
          transparent: true,
        });
      }),
    [textures, anisotropy],
  );

  useFrame(({ camera, size, pointer }, delta) => {
    const group = spiral.current;
    const section = track.current;
    if (!group || !section) return;

    // Keep the front card a comfortable size on every screen shape
    const ratio = size.width / size.height;
    // Short, wide windows have room beside the card, so it may take more of the height
    const tall = THREE.MathUtils.clamp(THREE.MathUtils.mapLinear(ratio, 1.6, 2.2, 0.56, 0.68), 0.56, 0.68);
    const view = Math.max(CARD_H / tall, CARD_W / ((ratio < 1 ? 0.92 : 0.6) * ratio));
    camera.position.z = view / (2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2)));

    // Before the section pins, the spiral rises from below; after that one card per scroll step
    const { top, height } = section.getBoundingClientRect();
    const target =
      top > 0 ? (-top / size.height) * 1.6 : settle(Math.min(1, -top / (height - size.height)) * last);
    const t = THREE.MathUtils.damp(position.current ?? target, target, 9, Math.min(delta, 0.1));
    position.current = t;

    group.children.forEach((card, i) => {
      const step = i - t;
      const angle = step * TURN;
      card.visible = Math.abs(step) < 4;
      card.rotation.y = angle;
      card.position.y = -step * PITCH;
      const facing = (Math.cos(angle) + 1) / 2;
      materials[i].uniforms.light.value = 0.07 + 0.93 * facing ** 2.4;
      card.renderOrder = facing; // far cards first
    });
    group.rotation.y = THREE.MathUtils.damp(group.rotation.y, pointer.x * 0.07, 4, delta);
    group.rotation.x = THREE.MathUtils.damp(group.rotation.x, -pointer.y * 0.03, 4, delta);

    const index = THREE.MathUtils.clamp(Math.round(t), 0, last);
    if (index !== shown.current) {
      shown.current = index;
      onCard(index);
    }
  });

  return (
    <group ref={spiral} position-z={-RADIUS}>
      {materials.map((material, i) => (
        <mesh key={SERVICES[i].art} geometry={geometry} material={material} />
      ))}
    </group>
  );
}

/** Curved cards on a spiral that turns with the scroll. Loaded only when the section is near. */
export default function SpiralScene({ active, ...props }: SceneProps & { active: boolean }) {
  return (
    <Canvas
      flat
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      camera={{ fov: FOV, position: [0, 0, 6] }}
      gl={{ alpha: true, antialias: true }}
    >
      <Suspense fallback={null}>
        <Cards {...props} />
      </Suspense>
    </Canvas>
  );
}
