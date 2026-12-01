import Image from "next/image";
import { Clock, MapPin } from "lucide-react";
import { imagenes } from "@/datos/imagenes";
import { enlacesNav, mapa, mensajeValoracion, negocio, wa } from "@/datos/negocio";
import { Lineas, PalabraGigante } from "@/components/base/Movimiento";
import { Boton, Brillo, Logo } from "@/components/base/Piezas";

// CTA final sobre foto + pie oscuro con la marca gigante (Sylora + Oravix)
export default function Cierre() {
  return (
    <>
      <section aria-labelledby="titulo-cta" className="px-3 pb-3 sm:px-4 sm:pb-4">
        <div className="relative isolate overflow-hidden rounded-[28px] px-5 py-[clamp(90px,12vw,170px)] text-center text-papel">
          <Image src={imagenes.ctaFondo.src} alt="" fill sizes="100vw" className="-z-20 object-cover" />
          <div className="absolute inset-0 -z-10 bg-tinta/60" />
          <div className="mx-auto grid max-w-[900px] justify-items-center gap-7">
            <span className="flex items-center gap-2 rounded-full bg-papel/15 px-3.5 py-2 text-[14px] backdrop-blur">
              <span className="size-2 rounded-full bg-[#5fd68a]" aria-hidden /> Agenda abierta esta semana
            </span>
            <Lineas id="titulo-cta" className="titulo text-[clamp(44px,7vw,104px)]">
              Tu sonrisa, en tu calendario.
            </Lineas>
            <p className="max-w-[46ch] text-[17px] leading-relaxed text-papel/80">
              Escríbenos por WhatsApp, cuéntanos qué te gustaría cambiar y te proponemos dos horarios para la valoración 3D.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Boton href={wa(mensajeValoracion)} externo texto="Agendar por WhatsApp" />
              <Boton href={negocio.telefonoHref} texto="Llamar" variante="claro" flecha={false} />
            </div>
          </div>
        </div>
      </section>

      <footer className="overflow-hidden bg-noche px-4 pt-[clamp(64px,7vw,100px)] text-papel sm:px-6">
        <div className="mx-auto grid max-w-[1320px] gap-12 md:grid-cols-[1.2fr_1fr_1fr] md:gap-10">
          <div className="grid content-start gap-6">
            <Logo claro />
            <p className="titulo max-w-[22ch] text-[clamp(24px,2.2vw,30px)] tracking-[-.03em]">Odontología de autor en el norte de Bogotá.</p>
            <div className="grid gap-1 text-[15px] text-papel/70">
              <a href={negocio.telefonoHref} className="w-max text-[22px] text-papel hover:text-acento">{negocio.telefono}</a>
              <a href={`mailto:${negocio.correo}`} className="w-max underline underline-offset-4 hover:text-papel">{negocio.correo}</a>
            </div>
          </div>
          <div className="grid content-start gap-4">
            <h2 className="font-mono text-[12px] uppercase tracking-[.1em] text-papel/50">Visítanos</h2>
            <a href={mapa} target="_blank" rel="noopener noreferrer" className="flex gap-3 text-[16px] text-papel/85 hover:text-papel">
              <MapPin size={18} className="mt-0.5 shrink-0 text-acento" aria-hidden />
              <span>
                {negocio.direccion}
                <br />
                {negocio.barrio}
              </span>
            </a>
            <div className="flex gap-3 text-[16px] text-papel/85">
              <Clock size={18} className="mt-0.5 shrink-0 text-acento" aria-hidden />
              <ul>
                {negocio.horario.map((h) => (
                  <li key={h.dias}>
                    {h.dias}: {h.horas}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <nav aria-label="Pie de página" className="grid content-start gap-4">
            <h2 className="font-mono text-[12px] uppercase tracking-[.1em] text-papel/50">Navegar</h2>
            <ul className="grid gap-2 text-[16px]">
              {enlacesNav.map((e) => (
                <li key={e.href}>
                  <a href={e.href} className="text-papel/85 hover:text-acento">{e.texto}</a>
                </li>
              ))}
              <li>
                <a href={negocio.instagram} target="_blank" rel="noopener noreferrer" className="text-papel/85 hover:text-acento">Instagram</a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mx-auto mt-14 flex max-w-[1320px] flex-wrap items-center justify-between gap-3 border-t border-papel/10 py-6 text-[13px] text-papel/50">
          <span className="flex items-center gap-2"><Brillo className="size-3 text-acento" /> Demo conceptual · dirección, teléfono, horarios, precios y equipo de ejemplo</span>
          <span>Diseño y desarrollo: DILNIC Studio</span>
        </div>
        <div className="mx-auto -mb-[3%] max-w-[1320px] font-titulo font-semibold">
          <PalabraGigante texto="esmalte" className="marca-agua" />
        </div>
      </footer>
    </>
  );
}
