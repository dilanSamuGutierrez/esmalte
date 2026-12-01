"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, reducido } from "@/lib/gsap";
import { imagenes } from "@/datos/imagenes";
import { pasos } from "@/datos/negocio";
import { Letras } from "@/components/base/Movimiento";

function Esquinas() {
  const base = "absolute size-9 border-acento";
  return (
    <span aria-hidden>
      <span className={`${base} left-[5%] top-[6%] rounded-tl-[10px] border-l-2 border-t-2`} />
      <span className={`${base} right-[5%] top-[6%] rounded-tr-[10px] border-r-2 border-t-2`} />
      <span className={`${base} bottom-[6%] left-[5%] rounded-bl-[10px] border-b-2 border-l-2`} />
      <span className={`${base} bottom-[6%] right-[5%] rounded-br-[10px] border-b-2 border-r-2`} />
    </span>
  );
}

/* PRIMERA CITA (Sylora): indicador A–B–C fijo y tarjetas que se apilan al hacer scroll */
export default function PrimeraCita() {
  const ref = useRef<HTMLElement>(null);
  const [activo, setActivo] = useState(0);

  useGSAP(
    () => {
      const tarjetas = gsap.utils.toArray<HTMLElement>(".paso");
      tarjetas.forEach((t, i) => {
        ScrollTrigger.create({
          trigger: t,
          start: "top 60%",
          end: "bottom 40%",
          onToggle: (self) => self.isActive && setActivo(i),
        });
        if (reducido() || i === tarjetas.length - 1) return;
        gsap.to(t.firstElementChild, {
          scale: 0.93,
          y: -18,
          ease: "none",
          scrollTrigger: { trigger: tarjetas[i + 1], start: "top 85%", end: "top 25%", scrub: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="primera-cita" aria-labelledby="titulo-cita" className="px-4 py-[clamp(80px,9vw,140px)] sm:px-6">
      <div className="mx-auto grid max-w-[1100px] justify-items-center gap-5 text-center">
        <Letras id="titulo-cita" className="titulo max-w-[16ch] text-[clamp(38px,4.6vw,66px)]">
          Tres pasos y sales con un plan claro.
        </Letras>
      </div>

      {/* Indicador A – B – C */}
      <ol className="sticky top-[76px] z-10 mx-auto mt-12 flex max-w-[1100px] items-start justify-between gap-2 rounded-[18px] bg-fondo/85 px-2 py-3 backdrop-blur md:top-[84px] md:mt-16 md:px-6">
        {pasos.map((p, i) => (
          <li key={p.letra} className="flex flex-1 items-center gap-2 md:gap-4" aria-current={activo === i ? "step" : undefined}>
            <span
              className={`grid size-10 shrink-0 place-items-center rounded-full font-titulo text-lg transition-all duration-500 md:size-12 ${
                activo === i ? "bg-papel text-tinta shadow-[0_10px_24px_-12px_rgb(15_38_48/.45)]" : "bg-papel/50 text-suave/60"
              }`}
            >
              {p.letra}
            </span>
            <span className={`hidden font-titulo text-[18px] tracking-[-.03em] transition-colors duration-500 md:block ${activo === i ? "text-tinta" : "text-suave/50"}`}>
              {p.titulo}
            </span>
            {i < pasos.length - 1 && <span className="mx-1 hidden h-px flex-1 bg-linea md:block" aria-hidden />}
          </li>
        ))}
      </ol>

      <div className="mx-auto mt-8 grid max-w-[1100px] gap-6 md:mt-10">
        {pasos.map((p, i) => (
          <article key={p.letra} className="paso sticky top-[150px] md:top-[170px]" aria-labelledby={`paso-${i}`}>
            <div className="grid origin-top gap-6 rounded-[26px] bg-papel p-4 shadow-[0_30px_60px_-45px_rgb(15_38_48/.5)] sm:p-6 md:grid-cols-[1fr_1.05fr] md:gap-10 md:p-9">
              <div className="flex flex-col gap-4 md:py-2">
                <span className="titulo text-[clamp(56px,6vw,84px)] leading-none text-acento">0{i + 1}</span>
                <h3 id={`paso-${i}`} className="titulo text-[clamp(28px,2.8vw,40px)] tracking-[-.04em]">
                  {p.titulo}
                </h3>
                <p className="max-w-[40ch] text-[17px] leading-relaxed text-suave">{p.texto}</p>
                <ul className="mt-auto flex flex-wrap gap-2 pt-4">
                  {p.chips.map((c) => (
                    <li key={c} className="rounded-[10px] bg-bruma/70 px-3 py-1.5 text-[14px] text-tinta/80">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative aspect-[5/4] overflow-hidden rounded-[20px]">
                <Image src={imagenes[p.imagen].src} alt={imagenes[p.imagen].alt} fill sizes="(min-width:768px) 520px, 92vw" className="object-cover" />
                <Esquinas />
                {p.etiquetas.map((e) => (
                  <span
                    key={e.texto}
                    className={`absolute ${e.posicion} flex items-center gap-2 rounded-[10px] bg-papel/90 px-3 py-1.5 text-[13px] text-tinta backdrop-blur sm:text-[14px]`}
                  >
                    <span className="size-1.5 rounded-full bg-acento" aria-hidden />
                    {e.texto}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
