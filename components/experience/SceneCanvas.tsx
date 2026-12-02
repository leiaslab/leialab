"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { MotionRef } from "./types";
import { CUBE_PALETTE } from "./palette";

const ease = (a: number, b: number, value: number) => THREE.MathUtils.smoothstep(value, a, b);
const mix = THREE.MathUtils.lerp;
const colors = Object.values(CUBE_PALETTE);

function makeCodeTexture(index: number) {
  const canvas = document.createElement("canvas");
  canvas.width = 768; canvas.height = 384;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#0e0c20"; ctx.fillRect(0, 0, 768, 384);
    ctx.fillStyle = "#17132b"; ctx.fillRect(0, 0, 768, 62);
    ["#c789f0", "#72619b", "#6ccab9"].forEach((color, i) => { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(30 + i * 22, 31, 5, 0, Math.PI * 2); ctx.fill(); });
    ctx.font = "17px monospace"; ctx.fillStyle = "#b4a7cd"; ctx.fillText(["leia.core.ts", "intelligence.ts", "experience.ts"][index], 425, 38);
    const lines = [
      ["const idea = imaginar();", "", "await crear({", "  identidad: 'única',", "  posibilidades: Infinity", "});"],
      ["import { futuro } from 'leia';", "", "const inteligencia = {", "  contexto: tuNegocio,", "  respuesta: transformar()", "};"],
      ["function construir(idea) {", "  const piezas = conectar();", "", "  return nuevaExperiencia({", "    ...idea, ...piezas", "  });", "}"],
    ][index];
    ctx.font = "23px monospace";
    lines.forEach((line, i) => { ctx.fillStyle = "#514563"; ctx.fillText(String(i + 1).padStart(2, "0"), 25, 111 + i * 36); ctx.fillStyle = ["#e7a9e9", "#c2bbdc", "#b99cf4", "#8ae0d3", "#d9c3f6", "#c2bbdc", "#c2bbdc"][i]; ctx.fillText(line, 82, 111 + i * 36); });
  }
  const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function CodeShard({ index, motion, paused }: { index: number; motion: MotionRef; paused: boolean }) {
  const time = useRef(0);
  const ref = useRef<THREE.Group>(null);
  const texture = useMemo(() => makeCodeTexture(index), [index]);
  useEffect(() => () => texture.dispose(), [texture]);
  useFrame(({ size }, delta) => {
    if (!paused) time.current += Math.min(delta, .05);
    if (!ref.current) return;
    const mobile = size.width < 768;
    const p = motion.current.progress;
    const fade = 1 - ease(.27, .57, p);
    const t = time.current;
    const positions = mobile ? [[-1.2, -.9, -1.4], [1.3, -2.3, -1.8], [0, 0, -6]] : size.width < 1100 ? [[1.4, 2.0, -.8], [1.6, -1.8, -.8], [4.8, 1.45, -2]] : [[.3, 1.9, -.8], [3.8, -1.75, -.2], [4.8, 1.45, -2]];
    const [x, y, z] = positions[index];
    ref.current.visible = fade > .01 && (size.width >= 1100 || index < 2);
    ref.current.position.set(x + Math.sin(t * .17 + index) * .12, y + Math.sin(t * .3 + index) * .12 + p * 3, z - p * 3);
    ref.current.rotation.set(.05 + Math.sin(t * .2) * .02, [-.3, -.4, -.6][index] + p, [-.11, .12, .07][index]);
    ref.current.scale.setScalar((mobile ? .6 : size.width < 1100 ? .65 : .9) * fade);
  });
  return <group ref={ref}>
    <mesh><boxGeometry args={[2.7, 1.38, .035]} /><meshStandardMaterial color="#443453" metalness={.6} roughness={.35} /></mesh>
    <mesh position={[0, 0, .023]}><planeGeometry args={[2.66, 1.33]} /><meshBasicMaterial map={texture} toneMapped={false} /></mesh>
  </group>;
}

function Core({ motion, paused }: { motion: MotionRef; paused: boolean }) {
  const time = useRef(0);
  const ref = useRef<THREE.InstancedMesh>(null);
  const group = useRef<THREE.Group>(null);
  const orbit = useRef<THREE.Group>(null);
  const resources = useMemo(() => {
    const geometry = new RoundedBoxGeometry(.6, .6, .6, 3, .045);
    const dummy = new THREE.Object3D();
    const shades = colors.map(color => new THREE.Color(color));
    return { geometry, dummy, shades, accents: { ai: new THREE.Color(CUBE_PALETTE.electricViolet), automation: new THREE.Color(CUBE_PALETTE.fuchsia), app: new THREE.Color(CUBE_PALETTE.violet) } };
  }, []);
  useEffect(() => {
    if (ref.current) { for (let i = 0; i < 27; i++) ref.current.setColorAt(i, resources.shades[i % resources.shades.length]); if (ref.current.instanceColor) ref.current.instanceColor.needsUpdate = true; }
    return () => resources.geometry.dispose();
  }, [resources]);
  useFrame(({ viewport, size }, delta) => {
    if (!paused) time.current += Math.min(delta, .05);
    if (!ref.current || !group.current) return;
    const { progress: p, pointerX, pointerY, variant } = motion.current;
    const mobile = size.width < 768;
    const open = ease(.14, .48, p);
    const flatten = ease(.38, .72, p);
    const disappear = ease(.63, .84, p);
    const t = time.current;
    group.current.position.set(mix(viewport.width * (mobile ? 0 : .235), 0, flatten), mix(mobile ? -viewport.height * (size.height < 740 ? .17 : .15) : -.08, .1, flatten), 0);
    group.current.rotation.x = mix(.3 + pointerY * .06, 0, flatten);
    group.current.rotation.y = mix(-.5 + t * .095 + pointerX * .08, 0, flatten);
    group.current.rotation.z = mix(-.13, 0, flatten);
    group.current.scale.setScalar((mobile ? (size.height < 740 ? .63 : .7) : Math.min(1.3, .9 + (size.width - 768) / 1500)) * (1 - disappear * .45));
    ref.current.visible = disappear < .999;
    for (let i = 0; i < 27; i++) {
      const x = i % 3 - 1, y = Math.floor(i / 9) - 1, z = Math.floor(i / 3) % 3 - 1;
      const separation = .66 + open * .62;
      const theta = i * 2.399;
      const tx = Math.cos(theta) * (2 + (i % 3) * .6), ty = Math.sin(theta) * 1.7;
      const obj = resources.dummy;
      obj.position.set(mix(x * separation, tx, flatten), mix(y * separation, ty, flatten), mix(z * separation, -.4, flatten));
      obj.rotation.set(open * (i % 2 ? .5 : -.5) * (1 - flatten), open * z * .5 * (1 - flatten), flatten * theta * .05);
      const tile = 1 - disappear * .97;
      obj.scale.set(tile, tile, mix(1, .18, flatten)); obj.updateMatrix(); ref.current.setMatrixAt(i, obj.matrix);
    }
    ref.current.instanceMatrix.needsUpdate = true;
    const material = ref.current.material as THREE.MeshPhysicalMaterial;
    material.opacity = 1 - disappear;
    const target = resources.accents[variant];
    material.emissive.lerp(target, Math.min(delta * 2, 1));
    if (orbit.current) { orbit.current.rotation.set(1.15, .2 + t * .025, -.2); orbit.current.visible = p < .6; orbit.current.scale.setScalar(1 + open * .4); }
  });
  return <group ref={group}>
    <instancedMesh ref={ref} args={[resources.geometry, undefined, 27]} frustumCulled={false}>
      <meshPhysicalMaterial roughness={.25} metalness={.38} clearcoat={.9} clearcoatRoughness={.16} emissive={CUBE_PALETTE.violet} emissiveIntensity={.12} transparent />
    </instancedMesh>
    <group ref={orbit}><mesh><torusGeometry args={[2.1, .006, 6, 120]} /><meshBasicMaterial color={CUBE_PALETTE.fuchsia} transparent opacity={.45} /></mesh><mesh rotation={[.08, 0, 0]}><torusGeometry args={[2.2, .003, 6, 120]} /><meshBasicMaterial color={CUBE_PALETTE.electricViolet} transparent opacity={.3} /></mesh></group>
  </group>;
}

function Dust({ paused }: { paused: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const geometry = useMemo(() => {
    const points = new Float32Array(210 * 3);
    for (let i = 0; i < points.length; i++) points[i] = (Math.sin(i * 127.1 + 311.7) * 43758.5453 % 1) * (i % 3 === 2 ? 7 : 14);
    const value = new THREE.BufferGeometry(); value.setAttribute("position", new THREE.BufferAttribute(points, 3)); return value;
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  useFrame((_, delta) => { if (ref.current && !paused) ref.current.rotation.y += Math.min(delta, .05) * .012; });
  return <points ref={ref} geometry={geometry}><pointsMaterial size={.013} color="#bca5eb" transparent opacity={.6} sizeAttenuation depthWrite={false} /></points>;
}

function RenderBridge({ onRenderRequest, onFailure }: { onRenderRequest: (callback?: () => void) => void; onFailure: () => void }) {
  const gl = useThree(state => state.gl);
  const invalidate = useThree(state => state.invalidate);
  useEffect(() => { onRenderRequest(invalidate); return () => onRenderRequest(undefined); }, [invalidate, onRenderRequest]);
  useEffect(() => {
    const canvas = gl.domElement;
    canvas.addEventListener("webglcontextlost", onFailure);
    return () => canvas.removeEventListener("webglcontextlost", onFailure);
  }, [gl, onFailure]);
  return null;
}

export default function SceneCanvas({ motion, active, paused, onFailure, onRenderRequest }: { motion: MotionRef; active: boolean; paused: boolean; onFailure: () => void; onRenderRequest: (callback?: () => void) => void }) {
  return <Canvas aria-hidden="true" camera={{ position: [0, 0, 9], fov: 42 }} dpr={[1, 1.25]} frameloop={active ? (paused ? "demand" : "always") : "never"} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }} fallback={null}>
    <ambientLight intensity={1.7} /><directionalLight position={[-4, 6, 5]} intensity={5} color="#eee2ff" /><pointLight position={[5, 1, 4]} intensity={35} color="#bf73ff" /><pointLight position={[-3, -3, 3]} intensity={20} color="#66cde4" />
    <RenderBridge onRenderRequest={onRenderRequest} onFailure={onFailure} /><Core motion={motion} paused={paused} />{[0, 1, 2].map(index => <CodeShard key={index} index={index} motion={motion} paused={paused} />)}<Dust paused={paused} />
  </Canvas>;
}
