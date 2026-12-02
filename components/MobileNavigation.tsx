"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { BrainCircuit, House, Layers3, MessageCircle, PanelsTopLeft } from "lucide-react";
import { AI_DEMO_EVENT } from "./navigation";

const items = [
  { id: "inicio", label: "Inicio", Icon: House },
  { id: "servicios", label: "Servicios", Icon: Layers3 },
  { id: "proyectos", label: "Proyectos", Icon: PanelsTopLeft },
  { id: "ia", label: "IA", Icon: BrainCircuit },
  { id: "contacto", label: "Contacto", Icon: MessageCircle },
];

export default function MobileNavigation() {
  const [active, setActive] = useState("inicio");

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 767px)");
    let frame = 0;
    function update() {
      frame = 0;
      if (!mobile.matches) return;
      const cutoff = window.innerHeight * .4;
      const visible = items.flatMap(({ id }) => {
        const node = document.getElementById(id);
        return node ? [{ id, top: node.getBoundingClientRect().top }] : [];
      }).filter(item => item.top <= cutoff).sort((a, b) => b.top - a.top);
      setActive(visible[0]?.id ?? "inicio");
    }
    function requestUpdate() { if (!mobile.matches) return; if (!frame) frame = requestAnimationFrame(update); }
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    window.addEventListener("hashchange", requestUpdate);
    mobile.addEventListener("change", requestUpdate);
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      window.removeEventListener("hashchange", requestUpdate);
      mobile.removeEventListener("change", requestUpdate);
    };
  }, []);

  return <nav className="mobile-neon-nav" aria-label="Navegación móvil" style={{ "--nav-index": items.findIndex(item => item.id === active) } as CSSProperties}>
    <div className="mobile-neon-track">
      <span className="mobile-neon-wave" aria-hidden="true" />
      <ul>{items.map(({ id, label, Icon }) => <li key={id}>
        <a href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={() => {
          if (id === "ia") window.dispatchEvent(new Event(AI_DEMO_EVENT));
        }}><Icon size={22} strokeWidth={1.7} aria-hidden="true" /><span>{label}</span></a>
      </li>)}</ul>
    </div>
  </nav>;
}
