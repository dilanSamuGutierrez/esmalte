"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { gsap, SplitText, useGSAP, reducido } from "@/lib/gsap";

type ConTag = { as?: React.ElementType; className?: string; children: React.ReactNode; id?: string };

// Titular que entra por líneas desde una máscara (Oravix)
export function Lineas({ as = "h2", alCargar = false, className, children, id }: ConTag & { alCargar?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as;
  useGSAP(
    () => {
      if (reducido() || !ref.current) return;
      SplitText.create(ref.current, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        onSplit: (s) =>
          gsap.from(s.lines, {
            yPercent: 110,
            duration: 1.1,
            ease: "power4.out",
            stagger: 0.09,
            delay: alCargar ? 0.15 : 0,
            scrollTrigger: alCargar ? undefined : { trigger: ref.current, start: "top 88%", once: true },
          }),
      });
    },
    { scope: ref },
  );
  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  );
}

// Titular que se "escribe" letra por letra al entrar (Sylora)
export function Letras({ as = "h2", className, children, id }: ConTag) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as;
  useGSAP(
    () => {
      if (reducido() || !ref.current) return;
      SplitText.create(ref.current, {
        type: "words,chars",
        autoSplit: true,
        onSplit: (s) =>
          gsap.fromTo(
            s.chars,
            { opacity: 0.12 },
            {
              opacity: 1,
              duration: 0.5,
              ease: "power1.out",
              stagger: 0.018,
              scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
            },
          ),
      });
    },
    { scope: ref },
  );
  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  );
}

// Aparece subiendo; con grupo anima a los hijos en cascada
export function Subir({ grupo = false, className, children }: { grupo?: boolean; className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (reducido() || !ref.current) return;
      const objetivos = grupo ? Array.from(ref.current.children) : ref.current;
      gsap.fromTo(
        objetivos,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          stagger: grupo ? 0.08 : 0,
          scrollTrigger: { trigger: ref.current, start: "top 90%", once: true },
        },
      );
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

// Número que sube al entrar en pantalla
export function Contador({ valor, sufijo = "", className }: { valor: number; sufijo?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const formato = (v: number) => Math.round(v).toLocaleString("es-CO") + sufijo;
  useGSAP(() => {
    if (!ref.current || reducido() || valor === 0) return;
    const o = { v: 0 };
    ref.current.textContent = formato(0);
    gsap.to(o, {
      v: valor,
      duration: 1.8,
      ease: "power2.out",
      onUpdate: () => {
        if (ref.current) ref.current.textContent = formato(o.v);
      },
      scrollTrigger: { trigger: ref.current, start: "top 90%", once: true },
    });
  });
  return (
    <span ref={ref} className={`tabular-nums ${className ?? ""}`}>
      {formato(valor)}
    </span>
  );
}

// Palabra que llena exactamente el ancho de su contenedor
export function PalabraGigante({ texto, className }: { texto: string; className?: string }) {
  const caja = useRef<HTMLDivElement>(null);
  const palabra = useRef<HTMLSpanElement>(null);
  const [tam, setTam] = useState(100);
  useLayoutEffect(() => {
    const medir = () => {
      if (!caja.current || !palabra.current) return;
      palabra.current.style.fontSize = "100px";
      const nuevo = Math.floor(((100 * caja.current.clientWidth) / palabra.current.scrollWidth) * 0.99);
      palabra.current.style.fontSize = `${nuevo}px`; // si el estado no cambia, React no re-renderiza
      setTam(nuevo);
    };
    medir();
    document.fonts?.ready.then(medir);
    const ro = new ResizeObserver(medir);
    if (caja.current) ro.observe(caja.current);
    return () => ro.disconnect();
  }, [texto]);
  return (
    <div ref={caja} className="w-full" aria-hidden>
      <span
        ref={palabra}
        style={{ fontSize: tam }}
        className={`block w-max whitespace-nowrap leading-[.8] tracking-[-.06em] ${className ?? ""}`}
      >
        {texto}
      </span>
    </div>
  );
}
