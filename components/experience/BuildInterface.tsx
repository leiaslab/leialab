"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Activity, Boxes, Braces, CircleCheck, Command, Cpu, Database, Layers3, Link2, MessageSquare, Workflow } from "lucide-react";
import { AI_DEMO_EVENT } from "../navigation";
import type { DemoMode } from "./types";

const modes: { id: DemoMode; label: string }[] = [
  { id: "app", label: "App web" },
  { id: "automation", label: "Automatización" },
  { id: "ai", label: "IA" },
];

export default function BuildInterface({ inert, onModeChange }: { inert: boolean; onModeChange: (mode: DemoMode) => void }) {
  const [mode, setMode] = useState<DemoMode>("app");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  useEffect(() => {
    function showAI() { setMode("ai"); onModeChange("ai"); }
    window.addEventListener(AI_DEMO_EVENT, showAI);
    return () => window.removeEventListener(AI_DEMO_EVENT, showAI);
  }, [onModeChange]);
  function select(value: DemoMode) { setMode(value); onModeChange(value); }
  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    if (event.key === "ArrowRight") next = (index + 1) % modes.length;
    else if (event.key === "ArrowLeft") next = (index + modes.length - 1) % modes.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = modes.length - 1;
    else return;
    event.preventDefault(); select(modes[next].id); tabs.current[next]?.focus();
  }
  return (
    <div className="build-display" inert={inert}>
      <div className="build-interface">
        <div className="demo-tabs" role="tablist" aria-label="Elegí el tipo de interfaz">
          {modes.map((item, index) => <button ref={node => { tabs.current[index] = node; }} key={item.id} type="button" role="tab" id={`${id}-${item.id}-tab`} aria-controls={`${id}-panel`} aria-selected={mode === item.id} tabIndex={mode === item.id ? 0 : -1} onKeyDown={event => navigate(event, index)} onClick={() => select(item.id)}>{item.label}</button>)}
        </div>
        <div className="demo-window" data-demo={mode}>
          <div className="demo-window-bar build-piece"><span className="demo-window-mark"><Command size={15} aria-hidden="true" /> LEIA / STUDIO</span><span className="demo-caption">DEMO INTERACTIVA</span></div>
          <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-${mode}-tab`} tabIndex={0} className="demo-panel">
            {mode === "app" ? <>
              <div className="demo-sidebar" aria-hidden="true"><div className="demo-sidebar-active"><Layers3 size={17} /></div><Activity size={17} /><Boxes size={17} /><Database size={17} /><span className="demo-avatar">L</span></div>
              <div className="demo-app-content">
                <div className="demo-app-heading build-piece"><div><span className="demo-eyebrow">TU PRÓXIMO PRODUCTO</span><h3>Todo toma forma.</h3></div><span className="demo-app-glyph"><Braces size={22} aria-hidden="true" /></span></div>
                <div className="demo-stat-grid build-piece"><div><span>Interfaz</span><strong>Intuitiva.</strong></div><div><span>Datos</span><strong>Conectados.</strong></div><div><span>Experiencia</span><strong>Tuya.</strong></div></div>
                <div className="demo-chart build-piece"><div><span>Actividad del proyecto</span><span className="demo-chart-key">VISTA DE EJEMPLO</span></div><svg viewBox="0 0 400 90" fill="none" aria-hidden="true"><path d="M0 20H400M0 50H400M0 80H400" stroke="#ffffff0d" /><path d="M0 76C30 76 30 44 60 52S100 77 130 44 170 59 200 30 250 47 280 23 340 31 365 10 385 14 400 4" stroke="#bf97ff" strokeWidth="2.5" /><path d="M0 76C30 76 30 44 60 52S100 77 130 44 170 59 200 30 250 47 280 23 340 31 365 10 385 14 400 4V90H0Z" fill="#a078ed0e" /></svg></div>
                <div className="demo-task build-piece"><CircleCheck size={16} aria-hidden="true" /><span>Una idea. Todas sus piezas conectadas.</span><span className="demo-task-end">LISTO</span></div>
              </div>
            </> : mode === "automation" ? <div className="demo-flow-content">
              <div className="demo-app-heading build-piece"><div><span className="demo-eyebrow">MENOS REPETIR. MÁS CREAR.</span><h3>De una tarea a un flujo.</h3></div><Workflow size={24} aria-hidden="true" /></div>
              <div className="demo-flow build-piece"><div><Link2 size={23} aria-hidden="true" /><strong>Recibir</strong><span>Una consulta</span></div><i /><div><Workflow size={23} aria-hidden="true" /><strong>Procesar</strong><span>Tus reglas</span></div><i /><div><MessageSquare size={23} aria-hidden="true" /><strong>Conectar</strong><span>Tu equipo</span></div></div>
              <div className="demo-flow-output build-piece"><CircleCheck size={17} aria-hidden="true" /><div><strong>Cada paso, en su lugar.</strong><span>Ejemplo visual de una automatización.</span></div></div>
            </div> : <div className="demo-ai-content">
              <div className="demo-app-heading build-piece"><div><span className="demo-eyebrow">INTELIGENCIA CON CONTEXTO</span><h3>Tu información. Más posibilidades.</h3></div></div>
              <div className="demo-ai-graph build-piece"><span className="demo-ai-source"><Database size={18} aria-hidden="true" /> Datos</span><span className="demo-ai-core"><Cpu size={36} aria-hidden="true" /></span><span className="demo-ai-result"><Boxes size={18} aria-hidden="true" /> Acciones</span><svg viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true"><path d="M65 50H335" stroke="#b78af0" strokeWidth="1" strokeDasharray="4 6" /></svg></div>
              <div className="demo-ai-bottom build-piece"><span>Contexto</span><span>Conocimiento</span><span>Herramientas</span></div><p className="demo-ai-note">Demostración de interfaz · datos de ejemplo</p>
            </div>}
          </div>
        </div>
        <div className="demo-window-footnote"><span>DISEÑADO PARA TU FORMA DE TRABAJAR</span><span>LEIA LAB ©</span></div>
      </div>
    </div>
  );
}
