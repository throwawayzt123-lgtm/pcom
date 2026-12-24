"use client";

import { Environment, Lightformer } from "@react-three/drei";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Suspense, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { mergeGeometries, toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { LOGO_C, LOGO_P } from "@/components/ui/logo";

const WALL = "/showcase/wall.webp"; // 5 × 4 pictures in one file, so the whole wall is one download
const COLS = 5;
const ROWS = 4;
const RADIUS = 9;
const PER_RING = 14;
const RINGS = 6;
const RING_GAP = 3;
const CARD = { w: 2.45, h: 1.44 };
const LOGO_HEIGHT = 2.5;

/** One ring of pictures facing the middle, merged so that it costs a single draw call. */
function ringGeometry(ring: number) {
  const cards = Array.from({ length: PER_RING }, (_, i) => {
    const picture = (i + ring * 9) % (COLS * ROWS);
    const col = picture % COLS;
    const row = Math.floor(picture / COLS);
    const card = new THREE.PlaneGeometry(CARD.w, CARD.h);
    const uv = card.attributes.uv;
    for (let v = 0; v < uv.count; v++) {
      uv.setXY(v, (col + uv.getX(v)) / COLS, 1 - (row + 1 - uv.getY(v)) / ROWS);
    }
    card.translate(0, 0, -RADIUS);
    card.rotateY(((i + (ring % 2) / 2) / PER_RING) * Math.PI * 2);
    return card;
  });
  return mergeGeometries(cards);
}

/** Turns a flat logo path into a solid with rounded edges. */
function solid(path: string) {
  const { paths } = new SVGLoader().parse(
    `<svg xmlns="http://www.w3.org/2000/svg"><path d="${path}"/></svg>`,
  );
  const geometry = new THREE.ExtrudeGeometry(SVGLoader.createShapes(paths[0]), {
    depth: 22,
    curveSegments: 40,
    bevelThickness: 3.2,
    bevelSize: 2.2,
    bevelOffset: -2.2,
    bevelSegments: 6,
  });
  // Middle of the 131 × 164 logo grid to the origin; SVG's y axis points down
  geometry.translate(-65.5, -82, -11).rotateX(Math.PI);
  const scale = LOGO_HEIGHT / 164;
  geometry.scale(scale, scale, scale);
  return toCreasedNormals(geometry, 0.55);
}

type Props = { track: RefObject<HTMLElement | null>; onReady: () => void };

function Scene({ track, onReady }: Props) {
  const source = useLoader(THREE.TextureLoader, WALL);
  const wall = useRef<THREE.Group>(null);
  const logo = useRef<THREE.Group>(null);
  const smooth = useRef<number>(null);
  const announced = useRef(false);

  const { rings, picture } = useMemo(() => {
    const map = source.clone();
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 8;
    return {
      rings: Array.from({ length: RINGS }, (_, i) => ringGeometry(i)),
      picture: new THREE.MeshBasicMaterial({ map, transparent: true, toneMapped: false }),
    };
  }, [source]);
  const parts = useMemo(() => {
    const tint = getComputedStyle(document.documentElement).getPropertyValue("--logo-from").trim();
    return [
      { geometry: solid(LOGO_P), color: "white" },
      { geometry: solid(LOGO_C), color: tint },
    ];
  }, []);

  useFrame(({ camera, size, pointer, clock }, delta) => {
    const section = track.current;
    if (!section || !wall.current || !logo.current || !(camera instanceof THREE.PerspectiveCamera)) return;
    const fov = size.width < size.height ? 52 : 36;
    if (camera.fov !== fov) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }

    const { top, height } = section.getBoundingClientRect();
    const target = -top / (height - size.height); // 0 when it pins, 1 when it lets go
    const p = THREE.MathUtils.damp(smooth.current ?? target, target, 6, Math.min(delta, 0.1));
    smooth.current = p;
    const time = clock.elapsedTime;

    // One full turn over the section, plus a gentle sway and a lean towards the pointer
    logo.current.rotation.y = -0.5 + p * (Math.PI * 2 + 0.9) + Math.sin(time * 0.6) * 0.12 + pointer.x * 0.25;
    logo.current.rotation.x = Math.sin(time * 0.45) * 0.05 - pointer.y * 0.15;

    wall.current.position.y = p * RING_GAP * 1.6 - RING_GAP * 0.8;
    wall.current.children.forEach((ring, i) => {
      ring.rotation.y = (i % 2 ? -1 : 1) * (time * 0.025 + p * 0.9);
    });

    if (!announced.current) {
      announced.current = true;
      onReady();
    }
  });

  return (
    <>
      {/* What the chrome reflects: soft studio lights and the pictures around it */}
      <Environment resolution={256} frames={1}>
        <Lightformer intensity={5} position={[0, 6, 2]} rotation-x={Math.PI / 2} scale={[10, 3, 1]} />
        <Lightformer intensity={4} position={[-6, 1, 3]} rotation-y={Math.PI / 2} scale={[1.2, 8, 1]} />
        <Lightformer intensity={3} position={[6, 0, 3]} rotation-y={-Math.PI / 2} scale={[0.8, 8, 1]} />
        <Lightformer intensity={2.5} position={[2, 1, 7]} rotation-y={Math.PI} scale={[1.5, 6, 1]} />
        <Lightformer intensity={0.7} position={[0, -6, 0]} rotation-x={-Math.PI / 2} scale={[10, 4, 1]} />
        {rings.slice(1, 5).map((geometry, i) => (
          <mesh key={i} geometry={geometry} material={picture} position-y={(i - 1.5) * RING_GAP} />
        ))}
      </Environment>
      <group ref={logo}>
        {parts.map(({ geometry, color }) => (
          <mesh key={color} geometry={geometry}>
            <meshPhysicalMaterial color={color} metalness={1} roughness={0.13} envMapIntensity={1.25} />
          </mesh>
        ))}
      </group>
      <group ref={wall}>
        {rings.map((geometry, i) => (
          <mesh
            key={i}
            geometry={geometry}
            material={picture}
            position-y={(i - (RINGS - 1) / 2) * RING_GAP}
          />
        ))}
      </group>
    </>
  );
}

export default function ShowcaseScene({ active, ...props }: Props & { active: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      camera={{ fov: 36, position: [0, 0, 7] }}
      gl={{ alpha: true, antialias: true }}
    >
      <Suspense fallback={null}>
        <Scene {...props} />
      </Suspense>
    </Canvas>
  );
}
