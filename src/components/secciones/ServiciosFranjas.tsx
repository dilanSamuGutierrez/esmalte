"use client";
import Image from "next/image";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { imagenes } from "@/datos/imagenes";
import { servicios, wa } from "@/datos/negocio";
import { Letras } from "@/components/base/Movimiento";
import { Boton, TextoRoll } from "@/components/base/Piezas";

const radioInicial = (i: number, total: number) =>
  i === 0 ? "22px 22px 0px 0px" : i === total - 1 ? "0px 0px 22px 22px" : "0px 0px 0px 0px";

/* SERVICIOS EN FRANJAS (Sylora): una foto ancha que se parte en 5 franjas
   y cada franja se convierte en la fila de un tratamiento. */
export default function ServiciosFranjas() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const filas = gsap.utils.toArray<HTMLElement>(".fila");
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: ".franjas", start: "top 78%", end: "top 12%", scrub: 0.8 },
        });
        filas.forEach((fila, i) => {
          const franja = fila.querySelector(".franja");
          const contenido = fila.querySelector(".contenido");
          tl.fromTo(fila, { marginTop: 0, borderRadius: radioInicial(i, filas.length) }, { marginTop: i === 0 ? 0 : 14, borderRadius: "20px 20px 20px 20px", duration: 0.45, ease: "power1.inOut" }, 0.1)
            .fromTo(franja, { opacity: 1 }, { opacity: 0, duration: 0.3 }, 0.5 + i * 0.06)
            .fromTo(contenido, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.3 }, 0.55 + i * 0.06);
        });
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id="tratamientos"
      aria-labelledby="titulo-tratamientos"
      className="bg-[linear-gradient(180deg,var(--color-bruma),var(--color-fondo)_70%)] px-4 py-[clamp(80px,9vw,140px)] sm:px-6"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-14">
          <div className="grid gap-5">
            <Letras id="titulo-tratamientos" className="titulo max-w-[14ch] text-[clamp(38px,4.6vw,66px)]">
              Cinco tratamientos, cada uno con su especialista.
            </Letras>
          </div>
          <Boton href="#precios" texto="Ver precios" variante="tinta" />
        </div>

        <div className="franjas grid gap-3 md:block">
          {servicios.map((s, i) => (
            <article key={s.nombre} className="fila relative overflow-hidden rounded-[20px] bg-papel md:h-[118px]">
              <div className="contenido grid h-full grid-cols-[64px_1fr] items-center gap-x-4 gap-y-3 p-4 md:grid-cols-[72px_96px_minmax(0,1fr)_minmax(0,1.15fr)_auto] md:gap-6 md:px-6 md:py-0">
                <span className="hidden font-mono text-[12px] text-suave md:block">( 0{i + 1} )</span>
                <div className="relative aspect-square w-16 overflow-hidden rounded-[14px] md:w-[88px]">
                  <Image src={imagenes[s.imagen].src} alt={imagenes[s.imagen].alt} fill sizes="96px" className="object-cover" />
                </div>
                <h3 className="titulo text-[clamp(24px,2.3vw,34px)] font-medium tracking-[-.035em]">{s.nombre}</h3>
                <div className="col-span-2 grid gap-1 md:col-span-1">
                  <p className="text-[15px] leading-snug text-suave">{s.texto}</p>
                  <span className="font-mono text-[12px] uppercase tracking-[.08em]">Desde {s.desde}</span>
                </div>
                <a
                  href={wa(`Hola, Esmalte. Quiero información sobre ${s.nombre.toLowerCase()}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group col-span-2 flex h-11 items-center justify-between gap-3 rounded-[12px] bg-fondo pl-4 pr-1.5 font-mono text-[12px] uppercase tracking-[.08em] md:col-span-1 md:justify-start"
                  aria-label={`Agendar ${s.nombre} por WhatsApp`}
                >
                  <TextoRoll texto="Agendar" />
                  <span className="grid size-8 place-items-center rounded-[9px] bg-tinta text-papel transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUpRight size={15} />
                  </span>
                </a>
              </div>
              {/* Franja de la foto grande (solo escritorio) */}
              <div className="franja pointer-events-none absolute inset-0 hidden opacity-0 md:block" aria-hidden>
                <div className="absolute inset-x-0" style={{ height: `${servicios.length * 100}%`, top: `-${i * 100}%` }}>
                  <Image src={imagenes.serviciosFranjas.src} alt="" fill sizes="(min-width:1320px) 1320px, 100vw" className="object-cover" />
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 font-mono text-[11px] uppercase tracking-[.1em] text-suave/70">Precios de ejemplo en COP · el valor final se define en la valoración</p>
      </div>
    </section>
  );
}
