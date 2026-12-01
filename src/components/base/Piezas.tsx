import { ArrowUpRight } from "lucide-react";

// Texto que rueda al hover (el padre necesita la clase "group")
export function TextoRoll({ texto }: { texto: string }) {
  return (
    <span className="relative inline-grid h-[1.2em] overflow-hidden leading-[1.2]">
      <span className="[grid-area:1/1] transition-transform duration-500 ease-[cubic-bezier(.65,0,.35,1)] group-hover:-translate-y-full">
        {texto}
      </span>
      <span aria-hidden className="[grid-area:1/1] translate-y-full transition-transform duration-500 ease-[cubic-bezier(.65,0,.35,1)] group-hover:translate-y-0">
        {texto}
      </span>
    </span>
  );
}

const variantes = {
  acento: "bg-acento text-tinta",
  tinta: "bg-tinta text-papel",
  claro: "bg-papel text-tinta",
};

// Botón con texto que rueda y flecha que gira
export function Boton({
  href,
  texto,
  variante = "acento",
  externo = false,
  flecha = true,
  className,
}: {
  href: string;
  texto: string;
  variante?: keyof typeof variantes;
  externo?: boolean;
  flecha?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex h-12 items-center justify-center gap-2.5 rounded-[14px] px-5 font-mono text-[13px] uppercase tracking-[.08em] transition-transform duration-300 active:scale-[.97] ${variantes[variante]} ${className ?? ""}`}
    >
      <TextoRoll texto={texto} />
      {flecha && (
        <ArrowUpRight size={17} strokeWidth={1.8} className="transition-transform duration-500 group-hover:rotate-45" aria-hidden />
      )}
    </a>
  );
}

// Brillo de esmalte: marca gráfica propia (reflejo de luz sobre porcelana)
export function Brillo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M12 1.5c.7 5.6 4.9 9.8 10.5 10.5-5.6.7-9.8 4.9-10.5 10.5-.7-5.6-4.9-9.8-10.5-10.5C7.1 11.3 11.3 7.1 12 1.5Z" fill="currentColor" />
    </svg>
  );
}

// Etiqueta de sección: píldora blanca con brillo coral
export function Etiqueta({ children, oscura = false }: { children: React.ReactNode; oscura?: boolean }) {
  return (
    <span
      className={`inline-flex w-max items-center gap-2 rounded-full px-3.5 py-2 font-mono text-[12px] uppercase tracking-[.1em] ${
        oscura ? "bg-papel/10 text-papel" : "bg-papel text-tinta/80"
      }`}
    >
      <Brillo className="size-3 text-acento" />
      {children}
    </span>
  );
}

// Logotipo tipográfico
export function Logo({ claro = false }: { claro?: boolean }) {
  return (
    <span className={`inline-flex items-baseline gap-0.5 font-titulo text-[26px] font-semibold leading-none tracking-[-.06em] ${claro ? "text-papel" : "text-tinta"}`}>
      esmalte
      <Brillo className="size-[9px] -translate-y-3 text-acento" />
    </span>
  );
}
