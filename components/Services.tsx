"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { Code2, Plug, Zap } from "lucide-react";

const services = [
  { Icon: Code2, title: "Apps y sistemas", description: "Ventas, turnos y gestión en una herramienta pensada para tu forma de trabajar." },
  { Icon: Zap, title: "Automatizaciones", description: "Reducí tareas repetitivas y ganá tiempo para dedicarle a tu negocio." },
  { Icon: Plug, title: "Integraciones", description: "Conectá pagos, WhatsApp y las herramientas que ya usás en un mismo flujo." },
];

export default function Services() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = root.current;
    if (!section || !("IntersectionObserver" in window)) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;
    function configure() {
      observer?.disconnect();
      if (!section) return;
      if (media.matches) { delete section.dataset.motion; return; }
      section.dataset.motion = "on";
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.revealed = "true";
            observer?.unobserve(entry.target);
          }
        });
      }, { threshold: .12, rootMargin: "0px 0px -24px 0px" });
      section.querySelectorAll(".service-card").forEach(card => observer?.observe(card));
    }
    configure(); media.addEventListener("change", configure);
    return () => { observer?.disconnect(); media.removeEventListener("change", configure); delete section.dataset.motion; };
  }, []);

  return (
    <section ref={root} id="servicios" aria-labelledby="services-title" className="services-section border-y border-white/10 bg-white/[0.015]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <h2 id="services-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">Qué podemos hacer juntos</h2>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {services.map(({ Icon, title, description }, index) => (
            <article key={title} className="service-card rounded-2xl border border-white/10 bg-[#101019] p-6" style={{ "--service-delay": `${index * 110}ms` } as CSSProperties}>
              <span className="service-card-sheen" aria-hidden="true" />
              <span className="service-icon-shell"><Icon size={24} className="service-symbol" aria-hidden="true" /></span>
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
