"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { Check } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { imagenes } from "@/datos/imagenes";
import { razones } from "@/datos/negocio";
import { Lineas } from "@/components/base/Movimiento";

/* POR QUÉ ESMALTE (Oravix): lista fija; la foto cambia según el punto activo.
   En escritorio el scroll recorre los puntos; en móvil se eligen con clic o teclado. */
export default function PorQue() {
  const ref = useRef<HTMLElement>(null);
  const disparador = useRef<ScrollTrigger | null>(null);
  const [activo, setActivo] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        disparador.current = ScrollTrigger.create({
          trigger: ref.current,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => setActivo(Math.min(razones.length - 1, Math.floor(self.progress * razones.length))),
        });
        return () => {
          disparador.current = null;
        };
      });
    },
    { scope: ref },
  );

  const elegir = (i: number) => {
    const st = disparador.current;
    if (st) {
      const destino = st.start + ((i + 0.5) / razones.length) * (st.end - st.start);
      const suave = !matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: destino, behavior: suave ? "smooth" : "auto" });
    }
    setActivo(i);
  };

  const actual = razones[activo];

  return (
    <section ref={ref} id="por-que" aria-labelledby="titulo-porque" className="bg-papel px-4 py-[clamp(80px,9vw,120px)] sm:px-6 md:h-[300vh] md:py-0">
      <div className="mx-auto grid max-w-[1320px] items-center gap-10 md:sticky md:top-0 md:h-screen md:grid-cols-[1fr_minmax(0,.8fr)] md:gap-16">
        <div className="grid gap-8">
          <div className="grid gap-5">
            <Lineas id="titulo-porque" className="titulo max-w-[15ch] text-[clamp(38px,4.6vw,66px)]">
              Lo que cambia cuando el consultorio piensa en ti.
            </Lineas>
          </div>
          <ul className="grid gap-1.5" role="list">
            {razones.map((r, i) => (
              <li key={r.titulo}>
                <button
                  type="button"
                  aria-pressed={activo === i}
                  onClick={() => elegir(i)}
                  className={`flex w-full max-w-[520px] items-center gap-4 rounded-[16px] px-5 py-4 text-left font-titulo text-[clamp(20px,1.8vw,25px)] tracking-[-.03em] transition-all duration-500 ${
                    activo === i ? "bg-fondo text-tinta shadow-[0_14px_30px_-24px_rgb(15_38_48/.5)]" : "text-suave hover:text-tinta"
                  }`}
                >
                  <span className={`grid size-7 shrink-0 place-items-center rounded-full transition-colors duration-500 ${activo === i ? "bg-acento text-tinta" : "bg-fondo text-suave"}`}>
                    <Check size={15} strokeWidth={2.4} />
                  </span>
                  {r.titulo}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto aspect-[4/5] w-full max-w-[480px] overflow-hidden rounded-[26px] bg-bruma md:h-[min(78vh,700px)] md:w-auto md:max-w-none md:justify-self-center">
          {razones.map((r, i) => (
            <Image
              key={r.imagen}
              src={imagenes[r.imagen].src}
              alt={i === activo ? imagenes[r.imagen].alt : ""}
              fill
              sizes="(min-width:768px) 40vw, 92vw"
              className={`object-cover transition-[opacity,transform] duration-700 ease-out ${i === activo ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"}`}
            />
          ))}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-tinta/85 via-tinta/40 to-transparent p-6 pt-20 text-papel" aria-live="polite">
            <p className="font-mono text-[11px] uppercase tracking-[.1em] text-papel/70">0{activo + 1} / 0{razones.length}</p>
            <p className="mt-2 max-w-[34ch] text-[16px] leading-relaxed">{actual.texto}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
