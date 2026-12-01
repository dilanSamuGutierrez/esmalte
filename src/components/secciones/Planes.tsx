import { Check } from "lucide-react";
import { planes, wa } from "@/datos/negocio";
import { Lineas, Subir } from "@/components/base/Movimiento";
import { Boton } from "@/components/base/Piezas";

// PRECIOS (Oravix): tres planes, el destacado en petróleo
export default function Planes() {
  return (
    <section id="precios" aria-labelledby="titulo-precios" className="px-4 py-[clamp(80px,9vw,140px)] sm:px-6">
      <div className="mx-auto grid max-w-[1100px] justify-items-center gap-5 text-center">
        <Lineas id="titulo-precios" className="titulo max-w-[16ch] text-[clamp(38px,4.6vw,66px)]">
          Precios claros desde la primera conversación.
        </Lineas>
      </div>

      <Subir grupo className="mx-auto mt-12 grid max-w-[1320px] items-stretch gap-4 md:mt-16 md:grid-cols-3">
        {planes.map((p) => (
          <article
            key={p.nombre}
            className={`flex flex-col gap-7 rounded-[26px] p-7 md:p-8 ${p.destacado ? "bg-tinta text-papel md:-translate-y-4" : "bg-papel"}`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="titulo text-[30px] tracking-[-.035em]">{p.nombre}</h3>
                <p className={`mt-1 text-[15px] ${p.destacado ? "text-papel/70" : "text-suave"}`}>{p.para}</p>
              </div>
              {p.destacado && <span className="shrink-0 rounded-[10px] bg-acento px-2.5 py-1 font-mono text-[11px] uppercase tracking-[.08em] text-tinta">Más elegido</span>}
            </div>
            <ul className={`grid gap-3 border-y py-6 text-[15px] ${p.destacado ? "border-papel/15" : "border-linea"}`}>
              {p.incluye.map((i) => (
                <li key={i} className="flex items-center gap-3">
                  <Check size={16} strokeWidth={2.2} className={p.destacado ? "text-acento" : "text-tinta"} aria-hidden />
                  {i}
                </li>
              ))}
            </ul>
            <div className="mt-auto grid gap-6">
              <p className="flex items-baseline gap-2">
                <span className="titulo text-[clamp(40px,3.6vw,54px)] tracking-[-.05em] tabular-nums">{p.precio}</span>
                <span className={`text-[15px] ${p.destacado ? "text-papel/70" : "text-suave"}`}>{p.unidad}</span>
              </p>
              <Boton href={wa(p.mensaje)} externo texto="Agendar este plan" variante={p.destacado ? "acento" : "tinta"} className="w-full" />
            </div>
          </article>
        ))}
      </Subir>
      <p className="mx-auto mt-8 max-w-[1320px] text-center font-mono text-[11px] uppercase tracking-[.1em] text-suave/70">Precios de ejemplo en COP · el valor final se confirma en la valoración</p>
    </section>
  );
}
