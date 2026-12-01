"use client";
import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { imagenes } from "@/datos/imagenes";
import { equipo, wa } from "@/datos/negocio";
import { Lineas } from "@/components/base/Movimiento";
import { Boton, Brillo } from "@/components/base/Piezas";

/* EQUIPO (Oravix): scroll horizontal fijado en escritorio; carrusel con snap en móvil */
export default function Equipo() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const pista = ref.current!.querySelector<HTMLElement>(".pista")!;
        const distancia = () => Math.max(0, pista.scrollWidth - pista.clientWidth);
        gsap.to(pista.firstElementChild, {
          x: () => -distancia(),
          ease: "none",
          scrollTrigger: {
            trigger: ".equipo-fijo",
            start: "top top",
            end: () => `+=${distancia() * 1.1}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="equipo" aria-labelledby="titulo-equipo" className="bg-papel">
      <div className="equipo-fijo flex min-h-svh flex-col justify-center gap-10 px-4 py-[clamp(80px,8vw,110px)] sm:px-6 md:gap-12">
        <div className="mx-auto flex w-full max-w-[1320px] flex-wrap items-end justify-between gap-6">
          <div className="grid gap-5">
            <Lineas id="titulo-equipo" className="titulo max-w-[16ch] text-[clamp(38px,4.6vw,66px)]">
              Cuatro especialistas, una sola historia clínica.
            </Lineas>
          </div>
          <Boton href={wa("Hola, Esmalte. Quiero agendar con un especialista en particular.")} externo texto="Elegir especialista" variante="tinta" />
        </div>

        <div className="pista mx-auto w-full max-w-[1320px] snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] md:overflow-visible">
          <ul className="flex w-max gap-4 md:gap-5">
            {equipo.map((m) => (
              <li key={m.nombre} className="w-[78vw] max-w-[340px] snap-start rounded-[24px] bg-fondo p-3 md:w-[clamp(300px,27vw,380px)] md:max-w-none">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[18px]">
                  <Image src={imagenes[m.imagen].src} alt={imagenes[m.imagen].alt} fill sizes="(min-width:768px) 27vw, 78vw" className="object-cover" />
                </div>
                <div className="grid gap-1 px-2 pb-2 pt-4">
                  <h3 className="titulo text-[26px] tracking-[-.035em]">{m.nombre}</h3>
                  <p className="text-[15px] text-suave">{m.rol}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {m.enfoque.map((e) => (
                      <li key={e} className="rounded-[10px] bg-papel px-3 py-1 text-[13px]">
                        {e}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
            <li className="relative flex w-[78vw] max-w-[340px] snap-start flex-col justify-between gap-10 overflow-hidden rounded-[24px] bg-acento p-7 md:w-[clamp(300px,27vw,380px)] md:max-w-none">
              <Brillo className="pointer-events-none absolute -bottom-20 -right-20 size-72 text-papel/25" />
              <span className="font-mono text-[12px] uppercase tracking-[.1em]">¿No sabes con quién?</span>
              <div className="grid gap-6">
                <p className="titulo text-[clamp(32px,3vw,44px)] tracking-[-.04em]">Empieza por la valoración y te asignamos el especialista.</p>
                <Boton href={wa("Hola, Esmalte. No sé con qué especialista agendar, ¿me ayudan?")} externo texto="Escribirnos" variante="tinta" className="w-max" />
              </div>
            </li>
          </ul>
        </div>
        <p className="mx-auto w-full max-w-[1320px] font-mono text-[11px] uppercase tracking-[.1em] text-suave/70">Equipo de ejemplo · negocio conceptual</p>
      </div>
    </section>
  );
}
