// Rutas centralizadas. Para cambiar una foto, sobrescribe el archivo en public/imagenes con el mismo nombre.
// Prompts de cada imagen: IMAGENES.md
export const imagenes = {
  heroSonrisa: { src: "/imagenes/hero-sonrisa.jpg", alt: "Paciente riendo en el sillón dental mientras conversa con su odontóloga" },
  heroMini: { src: "/imagenes/hero-mini.jpg", alt: "Guía de colores de esmalte dental en porcelana" },
  nosotros: { src: "/imagenes/nosotros-consultorio.jpg", alt: "Odontóloga explicando el tratamiento a un paciente en el consultorio" },
  serviciosFranjas: { src: "/imagenes/servicios-franjas.jpg", alt: "Paciente relajada recostada en el sillón dental" },
  servicioAlineadores: { src: "/imagenes/servicio-alineadores.jpg", alt: "Alineador dental transparente junto a su estuche" },
  servicioCarillas: { src: "/imagenes/servicio-carillas.jpg", alt: "Carilla de porcelana sostenida con una pinza" },
  servicioImplantes: { src: "/imagenes/servicio-implantes.jpg", alt: "Modelo de implante dental con corona de porcelana" },
  servicioBlanqueamiento: { src: "/imagenes/servicio-blanqueamiento.jpg", alt: "Sonrisa con dientes de tono natural luminoso" },
  servicioHigiene: { src: "/imagenes/servicio-higiene.jpg", alt: "Cepillo de bambú, cepillos interdentales e hilo dental" },
  pasoEscaner: { src: "/imagenes/paso-escaner.jpg", alt: "Odontóloga escaneando la boca de un paciente con un escáner intraoral" },
  pasoPlan: { src: "/imagenes/paso-plan.jpg", alt: "Monitor con el modelo 3D de una arcada dental" },
  pasoEntrega: { src: "/imagenes/paso-entrega.jpg", alt: "Paciente sonriendo frente a un espejo de mano" },
  porqueTecnologia: { src: "/imagenes/porque-tecnologia.jpg", alt: "Equipo de radiografía panorámica digital" },
  porqueSala: { src: "/imagenes/porque-sala.jpg", alt: "Sala de espera con sillón, plantas y luz natural" },
  porqueHorario: { src: "/imagenes/porque-horario.jpg", alt: "Consultorio iluminado al anochecer con la ciudad de fondo" },
  porqueCuotas: { src: "/imagenes/porque-cuotas.jpg", alt: "Coordinadora y paciente revisando un plan de pagos en una tablet" },
  antes: { src: "/imagenes/antes-sonrisa.jpg", alt: "Sonrisa antes del tratamiento, con dientes apiñados (imagen ilustrativa)" },
  despues: { src: "/imagenes/despues-sonrisa.jpg", alt: "La misma sonrisa después del tratamiento, con dientes alineados (imagen ilustrativa)" },
  equipoDirectora: { src: "/imagenes/equipo-directora.jpg", alt: "Retrato de la directora clínica" },
  equipoOrtodoncista: { src: "/imagenes/equipo-ortodoncista.jpg", alt: "Retrato del ortodoncista sosteniendo un alineador" },
  equipoImplantologo: { src: "/imagenes/equipo-implantologo.jpg", alt: "Retrato del implantólogo" },
  equipoHigienista: { src: "/imagenes/equipo-higienista.jpg", alt: "Retrato de la higienista oral" },
  ctaFondo: { src: "/imagenes/cta-fondo.jpg", alt: "" },
} as const;

export type ClaveImagen = keyof typeof imagenes;
