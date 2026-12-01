"use client";
import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, reducido } from "@/lib/gsap";
import { imagenes } from "@/datos/imagenes";
import { cifras } from "@/datos/negocio";
import { Contador, Lineas, Subir } from "@/components/base/Movimiento";
import { Boton } from "@/components/base/Piezas";

function Cifra({ valor, sufijo, texto }: { valor: number; sufijo: string; texto: string }) {
  return (
    <div className="border-b border-linea pb-6">
      <b className="titulo block text-[clamp(56px,6vw,92px)] font-medium leading-none text-tinta">
        <Contador valor={valor} sufijo={sufijo} />
      </b>
      <span className="mt-2 block max-w-[24ch] text-[15px] text-suave">{texto}</span>
    </div>
  );
}

// NOSOTROS (Oravix): foto vertical inclinada al centro con cifras a los lados
export default function Nosotros() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (reducido()) return;
      gsap.fromTo(
        ".nosotros-foto",
        { rotate: -9, y: 60 },
        { rotate: -3, y: -40, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } },
      );
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id="nosotros"
      aria-labelledby="titulo-nosotros"
      className="relative z-10 -mt-8 rounded-t-[32px] bg-papel px-4 pb-[clamp(80px,9vw,140px)] pt-[clamp(80px,9vw,130px)] sm:px-6"
    >
      <div className="mx-auto grid max-w-[1320px] items-center gap-12 md:grid-cols-[1fr_minmax(0,.9fr)_1fr] md:gap-10">
        <div className="grid gap-10">
          <div className="grid gap-5">
            <Lineas id="titulo-nosotros" className="titulo text-[clamp(38px,4.2vw,62px)]">
              Odontología de autor, sin afán y con todo en el mismo piso.
            </Lineas>
          </div>
          <Subir>
            <Cifra {...cifras[0]} />
          </Subir>
        </div>

        <div className="mx-auto w-[min(82%,420px)] py-6">
          <div className="nosotros-foto relative aspect-[3/4] -rotate-6 overflow-hidden rounded-[26px] shadow-[0_40px_70px_-40px_rgb(15_38_48/.55)]">
            <Image src={imagenes.nosotros.src} alt={imagenes.nosotros.alt} fill sizes="(min-width:768px) 30vw, 80vw" className="object-cover" />
          </div>
        </div>

        <Subir grupo className="grid gap-8">
          <Cifra {...cifras[1]} />
          <Cifra {...cifras[2]} />
          <p className="max-w-[46ch] text-[17px] leading-relaxed text-suave">
            Somos un estudio pequeño en Usaquén. Cuatro especialistas comparten tu historia clínica, así que nadie te repite el diagnóstico ni te hace la misma radiografía dos veces.
          </p>
          <div>
            <Boton href="#primera-cita" texto="Cómo es la primera cita" variante="tinta" />
          </div>
        </Subir>
      </div>
      <p className="mx-auto mt-10 max-w-[1320px] font-mono text-[11px] uppercase tracking-[.1em] text-suave/70">Datos de ejemplo · negocio conceptual</p>
    </section>
  );
}
