"use client";
import Image from "next/image";
import { useRef } from "react";
import { ScanLine, Sparkles, WalletCards, type LucideIcon } from "lucide-react";
import { gsap, useGSAP, reducido } from "@/lib/gsap";
import { imagenes } from "@/datos/imagenes";
import { mensajeValoracion, negocio, palabrasHero, wa } from "@/datos/negocio";
import { Lineas } from "@/components/base/Movimiento";
import { Boton, Etiqueta } from "@/components/base/Piezas";

const iconos: LucideIcon[] = [ScanLine, Sparkles, WalletCards];

// Geometría inicial de la tarjeta (debe coincidir con las clases de abajo)
const geometria = () => {
  const movil = innerWidth < 768;
  return movil
    ? { top: Math.max(innerHeight * 0.62, 500), left: 12, right: 12, bottom: 12, borderRadius: 24 }
    : { top: 92, left: innerWidth * 0.55, right: 16, bottom: 16, borderRadius: 28 };
};

/* HERO QUE SE EXPANDE (Oravix) + titular con foto dentro de la frase (Sylora).
   La foto empieza como tarjeta, crece a pantalla completa y sobre ella rotan palabras. */
export default function HeroExpande() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducido()) return;
      gsap.fromTo(".hero-entra", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.1, delay: 0.35 });
      gsap.fromTo(".hero-tarjeta", { clipPath: "inset(12% 0% 0% 0% round 28px)", opacity: 0 }, { clipPath: "inset(0% 0% 0% 0% round 0px)", opacity: 1, duration: 1.3, ease: "power4.out", delay: 0.2 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true },
      });
      tl.fromTo(".hero-tarjeta", { ...geometria() }, { top: 0, left: 0, right: 0, bottom: 0, borderRadius: 0, duration: 0.3, ease: "power2.inOut" }, 0)
        .fromTo(".hero-foto", { scale: 1.12 }, { scale: 1, duration: 0.3 }, 0)
        .to(".hero-texto", { y: -90, opacity: 0, filter: "blur(8px)", duration: 0.22 }, 0)
        .fromTo(".hero-velo", { opacity: 0 }, { opacity: 0.42, duration: 0.25 }, 0.05);

      gsap.utils.toArray<HTMLElement>(".hero-palabra").forEach((p, i, todas) => {
        const inicio = 0.34 + i * 0.22;
        tl.fromTo(p, { opacity: 0, yPercent: 60, filter: "blur(10px)" }, { opacity: 1, yPercent: 0, filter: "blur(0px)", duration: 0.09 }, inicio);
        if (i < todas.length - 1) tl.to(p, { opacity: 0, yPercent: -60, filter: "blur(10px)", duration: 0.09 }, inicio + 0.14);
      });
      tl.to({}, { duration: 0.08 });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="inicio" className="relative h-[290vh] motion-reduce:h-auto" aria-labelledby="titulo-hero">
      <div className="sticky top-0 h-svh min-h-[700px] overflow-hidden md:min-h-[620px]">
        {/* Texto */}
        <div className="hero-texto relative z-10 flex h-full flex-col px-4 pb-8 pt-24 sm:px-6 md:w-[56%] md:justify-end md:pb-10 md:pr-0">
          <div className="hero-entra mb-5 md:mb-7">
            <Etiqueta>Estudio dental · {negocio.barrio}</Etiqueta>
          </div>
          <Lineas as="h1" alCargar id="titulo-hero" className="titulo text-[clamp(46px,7.3vw,112px)] text-tinta">
            Sonrisas que
            <br />
            <span className="relative mr-[.18em] inline-block h-[.78em] w-[1.3em] translate-y-[.04em] overflow-hidden rounded-[.2em] align-baseline">
              <Image src={imagenes.heroMini.src} alt={imagenes.heroMini.alt} fill sizes="160px" className="object-cover" preload />
            </span>
            se sienten
            <br />
            tuyas.
          </Lineas>
          <div className="hero-entra mt-6 grid max-w-[520px] gap-6 md:mt-8 md:grid-cols-[1fr_auto] md:items-end">
            <p className="text-[16px] leading-relaxed text-suave md:text-[18px]">
              Ortodoncia invisible, carillas e implantes con diagnóstico 3D. Sales de la primera cita con un plan claro y un precio cerrado.
            </p>
          </div>
          <div className="hero-entra mt-6 flex flex-wrap items-center gap-3">
            <Boton href={wa(mensajeValoracion)} externo texto="Agendar valoración" />
            <span className="hidden sm:block">
              <Boton href="#tratamientos" texto="Ver tratamientos" variante="claro" flecha={false} />
            </span>
          </div>
        </div>

        {/* Tarjeta que se expande */}
        <div className="hero-tarjeta absolute inset-x-3 bottom-3 top-[max(62%,500px)] z-20 overflow-hidden rounded-[24px] bg-bruma md:bottom-4 md:left-[55%] md:right-4 md:top-[92px] md:rounded-[28px]">
          <Image
            src={imagenes.heroSonrisa.src}
            alt={imagenes.heroSonrisa.alt}
            fill
            preload
            sizes="100vw"
            className="hero-foto object-cover object-[55%_38%]"
          />
          <div className="hero-velo absolute inset-0 bg-tinta opacity-0" />
          <div className="pointer-events-none absolute inset-x-4 bottom-[13%] hidden place-items-center in-[.js]:grid" aria-hidden>
            {palabrasHero.map((p, i) => {
              const Icono = iconos[i];
              return (
                <span
                  key={p}
                  className="hero-palabra titulo flex items-center gap-[.25em] whitespace-nowrap text-center text-[clamp(34px,7.2vw,116px)] text-papel opacity-0 [grid-area:1/1]"
                >
                  <span className="grid size-[.78em] shrink-0 place-items-center rounded-[.24em] bg-papel/90 text-tinta">
                    <Icono className="size-[.42em]" strokeWidth={1.6} />
                  </span>
                  {p}
                </span>
              );
            })}
          </div>
        </div>
        <p className="sr-only">Tratamientos: {palabrasHero.join(", ")}.</p>
      </div>
    </section>
  );
}
