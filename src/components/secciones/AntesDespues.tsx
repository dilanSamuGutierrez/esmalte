"use client";
import Image from "next/image";
import { useState } from "react";
import { ChevronsLeftRight } from "lucide-react";
import { imagenes } from "@/datos/imagenes";
import { Lineas, Subir } from "@/components/base/Movimiento";
import { Brillo } from "@/components/base/Piezas";

/* ANTES Y DESPUÉS (Oravix) con control arrastrable + tarjeta de dato */
export default function AntesDespues() {
  const [pos, setPos] = useState(52);

  return (
    <section id="resultados" aria-labelledby="titulo-resultados" className="px-4 py-[clamp(80px,9vw,140px)] sm:px-6">
      <div className="mx-auto grid max-w-[1100px] justify-items-center gap-5 text-center">
        <Lineas id="titulo-resultados" className="titulo max-w-[18ch] text-[clamp(38px,4.6vw,66px)]">
          Se nota la sonrisa, no el tratamiento.
        </Lineas>
      </div>

      <Subir grupo className="mx-auto mt-12 grid max-w-[1320px] gap-4 md:mt-16 md:grid-cols-[1.9fr_1fr]">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[26px] bg-bruma select-none sm:aspect-[6/5]">
          <Image src={imagenes.despues.src} alt={imagenes.despues.alt} fill sizes="(min-width:768px) 62vw, 92vw" className="object-cover" />
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
            <Image src={imagenes.antes.src} alt={imagenes.antes.alt} fill sizes="(min-width:768px) 62vw, 92vw" className="object-cover" />
          </div>
          <span className="absolute left-5 top-5 rounded-[10px] bg-tinta/55 px-3 py-1.5 font-mono text-[12px] uppercase tracking-[.1em] text-papel backdrop-blur">Antes</span>
          <span className="absolute right-5 top-5 rounded-[10px] bg-tinta/55 px-3 py-1.5 font-mono text-[12px] uppercase tracking-[.1em] text-papel backdrop-blur">Después</span>
          <div className="pointer-events-none absolute inset-y-0 w-[2px] -translate-x-1/2 bg-papel" style={{ left: `${pos}%` }} aria-hidden>
            <span className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-papel text-tinta shadow-lg">
              <ChevronsLeftRight size={20} />
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            aria-label="Desliza para comparar antes y después"
            aria-valuetext={`${pos} % antes`}
            className="absolute inset-0 h-full w-full cursor-ew-resize appearance-none opacity-0"
          />
        </div>

        <div className="relative flex flex-col justify-between gap-10 overflow-hidden rounded-[26px] bg-tinta p-7 text-papel md:p-9">
          <Brillo className="pointer-events-none absolute -right-16 -top-16 size-72 text-papel/5" />
          <span className="font-mono text-[12px] uppercase tracking-[.1em] text-papel/70">Ortodoncia invisible</span>
          <div>
            <b className="titulo block text-[clamp(72px,8vw,118px)] font-medium leading-none text-acento">6–18</b>
            <span className="titulo mt-1 block text-[28px] tracking-[-.03em]">meses</span>
            <p className="mt-5 max-w-[30ch] text-[16px] leading-relaxed text-papel/75">
              Es lo que suele durar un tratamiento con alineadores, según la complejidad. En la valoración te damos tu estimado.
            </p>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[.1em] text-papel/50">Imagen ilustrativa · no es un paciente real</span>
        </div>
      </Subir>
    </section>
  );
}
