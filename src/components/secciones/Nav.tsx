"use client";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { enlacesNav, mensajeValoracion, negocio, wa } from "@/datos/negocio";
import { Logo, TextoRoll } from "@/components/base/Piezas";

// Nav en dos píldoras blancas separadas (Sylora) con panel de menú
export default function Nav() {
  const [abierto, setAbierto] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!abierto) return;
    panel.current?.querySelector("a")?.focus();
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAbierto(false);
        boton.current?.focus();
      }
    };
    addEventListener("keydown", tecla);
    return () => removeEventListener("keydown", tecla);
  }, [abierto]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-start justify-between gap-3 p-3 sm:p-4">
      <div className="pointer-events-auto relative">
        <div className="flex items-center gap-4 rounded-[16px] bg-papel py-2 pl-4 pr-2 shadow-[0_10px_30px_-18px_rgb(15_38_48/.4)]">
          <a href="#inicio" aria-label="Esmalte, ir al inicio">
            <Logo />
          </a>
          <button
            ref={boton}
            type="button"
            aria-expanded={abierto}
            aria-controls="menu-principal"
            onClick={() => setAbierto((v) => !v)}
            className="group h-9 rounded-[10px] bg-acento px-3.5 font-mono text-[12px] uppercase tracking-[.1em] text-tinta"
          >
            <TextoRoll texto={abierto ? "Cerrar" : "Menú"} />
          </button>
        </div>
        <div
          id="menu-principal"
          ref={panel}
          hidden={!abierto}
          className="absolute left-0 top-[calc(100%+8px)] w-[min(320px,calc(100vw-24px))] rounded-[18px] bg-papel p-2 shadow-[0_24px_50px_-24px_rgb(15_38_48/.45)]"
        >
          <nav aria-label="Principal">
            <ul>
              {enlacesNav.map((e, i) => (
                <li key={e.href}>
                  <a
                    href={e.href}
                    onClick={() => setAbierto(false)}
                    className="group flex items-baseline justify-between rounded-[12px] px-4 py-3 font-titulo text-[26px] font-medium tracking-[-.04em] transition-colors hover:bg-fondo"
                  >
                    <TextoRoll texto={e.texto} />
                    <span className="font-mono text-[11px] text-suave">0{i + 1}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-2 flex items-center justify-between rounded-[12px] bg-fondo px-4 py-3 text-sm">
            <span className="text-suave">{negocio.barrio}</span>
            <button type="button" onClick={() => setAbierto(false)} className="grid size-8 place-items-center rounded-full bg-papel" aria-label="Cerrar menú">
              <X size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="pointer-events-auto flex items-center gap-1 rounded-[16px] bg-papel p-2 shadow-[0_10px_30px_-18px_rgb(15_38_48/.4)]">
        <a href={negocio.telefonoHref} className="group hidden h-9 items-center px-3 font-mono text-[12px] uppercase tracking-[.1em] md:flex">
          <TextoRoll texto="Llamar" />
        </a>
        <a
          href={wa(mensajeValoracion)}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex h-9 items-center rounded-[10px] bg-tinta px-3.5 font-mono text-[12px] uppercase tracking-[.1em] text-papel"
        >
          <span className="sm:hidden"><TextoRoll texto="Agendar" /></span>
          <span className="hidden sm:inline"><TextoRoll texto="Agendar valoración" /></span>
        </a>
      </div>
    </header>
  );
}
