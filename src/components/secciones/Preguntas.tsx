"use client";
import { useState } from "react";
import { Plus } from "lucide-react";
import { negocio, preguntas, wa } from "@/datos/negocio";
import { Letras } from "@/components/base/Movimiento";

// PREGUNTAS (Sylora): acordeón en tarjetas blancas, con contacto al lado
export default function Preguntas() {
  const [abierta, setAbierta] = useState<number | null>(0);

  return (
    <section id="preguntas" aria-labelledby="titulo-preguntas" className="bg-papel px-4 py-[clamp(80px,9vw,140px)] sm:px-6">
      <div className="mx-auto grid max-w-[1320px] gap-12 md:grid-cols-[.8fr_1.2fr] md:gap-16">
        <div className="grid content-start gap-6 md:sticky md:top-28">
          <Letras id="titulo-preguntas" className="titulo max-w-[13ch] text-[clamp(38px,4.6vw,66px)]">
            Lo que casi todos preguntan antes de venir.
          </Letras>
          <p className="max-w-[38ch] text-[17px] leading-relaxed text-suave">
            ¿Te quedó otra duda? Escríbenos y te responde alguien del equipo clínico, no un bot.
          </p>
          <a
            href={wa("Hola, Esmalte. Tengo una pregunta antes de agendar:")}
            target="_blank"
            rel="noopener noreferrer"
            className="w-max font-mono text-[13px] uppercase tracking-[.08em] underline decoration-acento decoration-2 underline-offset-[6px]"
          >
            Preguntar por WhatsApp · {negocio.telefono}
          </a>
        </div>

        <ul className="grid content-start gap-3">
          {preguntas.map((q, i) => {
            const abierto = abierta === i;
            return (
              <li key={q.p} className="rounded-[18px] bg-fondo">
                <h3>
                  <button
                    type="button"
                    id={`pregunta-${i}`}
                    aria-expanded={abierto}
                    aria-controls={`respuesta-${i}`}
                    onClick={() => setAbierta(abierto ? null : i)}
                    className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left font-titulo text-[clamp(19px,1.7vw,23px)] tracking-[-.025em]"
                  >
                    {q.p}
                    <span className={`grid size-9 shrink-0 place-items-center rounded-full bg-papel transition-transform duration-500 ${abierto ? "rotate-45" : ""}`}>
                      <Plus size={18} aria-hidden />
                    </span>
                  </button>
                </h3>
                <div
                  id={`respuesta-${i}`}
                  role="region"
                  aria-labelledby={`pregunta-${i}`}
                  className={`grid transition-[grid-template-rows] duration-500 ease-out ${abierto ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden" inert={!abierto}>
                    <p className="max-w-[60ch] px-6 pb-6 text-[16px] leading-relaxed text-suave">{q.r}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
