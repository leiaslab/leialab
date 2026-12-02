"use client";

import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { Pause, Play } from "lucide-react";
import BuildInterface from "./BuildInterface";
import ScenePoster from "./ScenePoster";
import Terminal, { TERMINAL_CODE } from "./Terminal";
import { useStaticExperience } from "./preferences";
import type { DemoMode, SceneMotion } from "./types";

const SceneCanvas = dynamic(() => import("./SceneCanvas"), { ssr: false });
class SceneBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function CinematicExperience() {
  const prefersStatic = useStaticExperience();
  const [paused, setPaused] = useState(false);
  const [failed, setFailed] = useState(false);
  const [visible, setVisible] = useState(true);
  const [buildActive, setBuildActive] = useState(false);
  const root = useRef<HTMLElement>(null);
  const motion = useRef<SceneMotion>({ progress: 0, pointerX: 0, pointerY: 0, variant: "app" });
  const staticMode = prefersStatic || failed;
  const handleModeChange = useCallback((variant: DemoMode) => { motion.current.variant = variant; motion.current.invalidate?.(); }, []);
  const handleFailure = useCallback(() => setFailed(true), []);
  const handleRenderRequest = useCallback((callback?: () => void) => { motion.current.invalidate = callback; }, []);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    let intersecting = true;
    const update = () => setVisible(intersecting && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { intersecting = entry.isIntersecting; update(); });
    observer.observe(node); document.addEventListener("visibilitychange", update);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, []);

  useEffect(() => {
    if (staticMode || !root.current) return;
    let disposed = false;
    let cleanup = () => {};
    async function animate() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      await document.fonts.ready;
      if (disposed || !root.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const element = root.current;
      const context = gsap.context(() => {
        const state = { value: 0 };
        let wasActive = false;
        const timeline = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: element, start: "top top", end: "bottom bottom", scrub: .65, invalidateOnRefresh: true } });
        timeline.to(state, { value: 1, duration: 1, onUpdate: () => {
          motion.current.progress = state.value;
          motion.current.invalidate?.();
          const active = state.value > .6;
          if (active !== wasActive) { wasActive = active; setBuildActive(active); }
        } }, 0)
          .to(".hero-copy-inner", { y: -90, opacity: 0, duration: .2 }, .12)
          .to(".terminal-inner", { y: 40, opacity: 0, duration: .15 }, .12)
          .to(".hero-scroll-cue", { opacity: 0, duration: .1 }, .05)
          .fromTo(".build-copy-inner", { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: .18 }, .42)
          .fromTo(".build-interface", { y: 110, scale: .78, rotateX: 18, opacity: 0 }, { y: 0, scale: 1, rotateX: 0, opacity: 1, duration: .22 }, .5)
          .fromTo(".build-piece", { y: 18, opacity: 0 }, { y: 0, opacity: 1, stagger: .012, duration: .1 }, .62);
        const code = element.querySelector(".typed-code");
        if (code) {
          const typing = { length: 0 };
          gsap.to(typing, { length: TERMINAL_CODE.length, duration: 3.8, delay: .5, ease: "none", onUpdate: () => { code.textContent = TERMINAL_CODE.slice(0, Math.floor(typing.length)); }, onComplete: () => { code.textContent = TERMINAL_CODE; } });
        }
      }, element);
      cleanup = () => { context.revert(); const code = element.querySelector(".typed-code"); if (code) code.textContent = TERMINAL_CODE; };
    }
    void animate().catch(() => { if (!disposed) setFailed(true); });
    return () => { disposed = true; cleanup(); };
  }, [staticMode]);

  return <section ref={root} id="inicio" data-building={buildActive || undefined} className={`cinematic-experience ${staticMode ? "experience-static" : "experience-motion"}`} aria-labelledby="hero-title" onPointerMove={event => {
    if (event.pointerType !== "mouse") return;
    motion.current.pointerX = event.clientX / window.innerWidth * 2 - 1;
    motion.current.pointerY = event.clientY / window.innerHeight * 2 - 1;
    motion.current.invalidate?.();
  }} onPointerLeave={() => { motion.current.pointerX = 0; motion.current.pointerY = 0; motion.current.invalidate?.(); }}>
    {!staticMode && <span id="ia" className="experience-ia-anchor" aria-hidden="true" />}
    <div className="experience-stage">
      <div className="experience-atmosphere" aria-hidden="true"><div className="experience-glow" /><div className="experience-grain" /><div className="experience-rail rail-left" /><div className="experience-rail rail-right" /></div>
      <div className="experience-scene" aria-hidden="true"><ScenePoster />{!staticMode && <SceneBoundary onFailure={handleFailure}><SceneCanvas motion={motion} active={visible} paused={paused} onFailure={handleFailure} onRenderRequest={handleRenderRequest} /></SceneBoundary>}</div>
      {!staticMode && <button type="button" className="scene-control" aria-pressed={paused} onClick={() => setPaused(value => !value)} aria-label={paused ? "Reanudar animación 3D" : "Pausar animación 3D"}>{paused ? <Play size={10} aria-hidden="true" /> : <Pause size={10} aria-hidden="true" />}<span>{paused ? "REANUDAR 3D" : "PAUSAR 3D"}</span></button>}
      <div className="hero-copy"><div className="hero-copy-inner"><p className="experience-eyebrow"><span /> ESTUDIO DE SOFTWARE & IA</p><h1 id="hero-title">Del código<br /><em>a lo real.</em></h1><p className="hero-description">Ideas que toman forma.<br />Software que transforma tu día a día.</p><span className="hero-coordinate" aria-hidden="true">IMAGINAR. CONECTAR. CREAR.</span></div></div>
      <Terminal />
      <div className="hero-scroll-cue" aria-hidden="true"><span className="scroll-line" /><span>DESLIZÁ PARA CONSTRUIR</span><span>↓</span></div>
      <div className="build-layout">
      <div className="build-copy"><div className="build-copy-inner"><p className="experience-eyebrow"><span /> DE LA IDEA A LA EXPERIENCIA</p><h2 id={staticMode ? "ia" : undefined}>Las piezas cambian.<br /><em>Tu visión manda.</em></h2><p>Apps, automatizaciones e inteligencia artificial.<br className="desktop-break" /> Conectadas a lo que tu negocio necesita.</p><span className="build-explore">EXPLORÁ LAS POSIBILIDADES <span aria-hidden="true">↗</span></span></div></div>
      <BuildInterface inert={!staticMode && !buildActive} onModeChange={handleModeChange} />
      </div>
      <div className="experience-signature" aria-hidden="true"><span>LEIA LAB / CREATIVE SYSTEMS</span><span>SOFTWARE CON IDENTIDAD.</span></div>
    </div>
  </section>;
}
