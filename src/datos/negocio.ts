import type { ClaveImagen } from "./imagenes";

// ⚠️ NEGOCIO CONCEPTUAL (demo DILNIC): teléfono, dirección, horarios, precios y equipo son DE EJEMPLO.
export const negocio = {
  nombre: "Esmalte",
  descriptor: "Estudio dental",
  barrio: "Usaquén, Bogotá",
  direccion: "Cra. 7 # 119-14, consultorio 302", // ejemplo
  telefono: "+57 310 555 0123", // ejemplo
  telefonoHref: "tel:+573105550123",
  whatsapp: "573105550123", // ejemplo
  correo: "hola@esmalte.co", // ejemplo
  instagram: "https://www.instagram.com/",
  horario: [
    { dias: "Lunes a viernes", horas: "7:00 a. m. – 8:00 p. m." },
    { dias: "Sábados", horas: "8:00 a. m. – 2:00 p. m." },
  ], // ejemplo
};

export const wa = (mensaje: string) =>
  `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(mensaje)}`;

export const mapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${negocio.direccion}, ${negocio.barrio}`,
)}`;

export const mensajeValoracion = "Hola, Esmalte. Quiero agendar una valoración con escáner 3D. ¿Qué horarios tienen esta semana?";

export const enlacesNav = [
  { texto: "Tratamientos", href: "#tratamientos" },
  { texto: "Primera cita", href: "#primera-cita" },
  { texto: "Equipo", href: "#equipo" },
  { texto: "Precios", href: "#precios" },
  { texto: "Preguntas", href: "#preguntas" },
];

export const palabrasHero = ["Ortodoncia invisible", "Diseño de sonrisa", "Pagos por etapas"];

export const cifras = [
  { valor: 4, sufijo: "", texto: "especialistas bajo una sola historia clínica" },
  { valor: 48, sufijo: " h", texto: "para recibir tu plan con simulación" },
  { valor: 4, sufijo: " min", texto: "de escaneo 3D, sin moldes de pasta" },
]; // ejemplo

export type Servicio = {
  nombre: string;
  texto: string;
  desde: string;
  imagen: ClaveImagen;
};

export const servicios: Servicio[] = [
  { nombre: "Ortodoncia invisible", texto: "Alineadores transparentes planeados en 3D, con controles cada 6 a 8 semanas.", desde: "$6.800.000", imagen: "servicioAlineadores" },
  { nombre: "Diseño de sonrisa", texto: "Carillas de porcelana o resina que ves simuladas antes de tocar un diente.", desde: "$1.200.000 c/u", imagen: "servicioCarillas" },
  { nombre: "Implantes", texto: "Implante de titanio y corona de porcelana, ubicados con guía quirúrgica digital.", desde: "$4.500.000", imagen: "servicioImplantes" },
  { nombre: "Blanqueamiento", texto: "Una sesión de 60 minutos en consultorio, con protección de encías.", desde: "$650.000", imagen: "servicioBlanqueamiento" },
  { nombre: "Limpieza y prevención", texto: "Profilaxis, detartraje y revisión con radiografía digital de baja dosis.", desde: "$180.000", imagen: "servicioHigiene" },
]; // precios de ejemplo en COP

export type Paso = {
  letra: string;
  titulo: string;
  texto: string;
  etiquetas: { texto: string; posicion: string }[]; // posición en clases de Tailwind (ver IMAGENES.md)
  chips: string[];
  imagen: ClaveImagen;
};

export const pasos: Paso[] = [
  {
    letra: "A",
    titulo: "Valoración con escáner 3D",
    texto: "Escaneamos tu boca en cuatro minutos, sin moldes de pasta, y revisamos encías, mordida y articulación.",
    etiquetas: [
      { texto: "Escaneo 3D · 4 min", posicion: "right-[7%] top-[9%]" },
      { texto: "Sin moldes de pasta", posicion: "bottom-[9%] left-[7%]" },
    ],
    chips: ["Escáner intraoral", "Radiografía digital", "45 min"],
    imagen: "pasoEscaner",
  },
  {
    letra: "B",
    titulo: "Plan con simulación",
    texto: "En 48 horas te mostramos cómo quedaría tu sonrisa y un presupuesto cerrado, dividido por etapas.",
    etiquetas: [
      { texto: "Simulación de sonrisa", posicion: "right-[7%] top-[9%]" },
      { texto: "Presupuesto por etapas", posicion: "bottom-[9%] left-[7%]" },
    ],
    chips: ["Simulación", "Presupuesto cerrado", "Cuotas"],
    imagen: "pasoPlan",
  },
  {
    letra: "C",
    titulo: "Tratamiento y control",
    texto: "Empiezas cuando decides. Cada control queda en tu historial y te recordamos la próxima cita por WhatsApp.",
    etiquetas: [
      { texto: "Control cada 6 semanas", posicion: "right-[7%] top-[9%]" },
      { texto: "Recordatorio por WhatsApp", posicion: "bottom-[9%] left-[7%]" },
    ],
    chips: ["Historial digital", "Retenedores", "Seguimiento"],
    imagen: "pasoEntrega",
  },
];

export const razones: { titulo: string; texto: string; imagen: ClaveImagen }[] = [
  { titulo: "Diagnóstico digital", texto: "Escáner intraoral y radiografía de baja dosis en la misma sala, sin desplazarte a otro laboratorio.", imagen: "porqueTecnologia" },
  { titulo: "Una sala que no parece clínica", texto: "Luz natural, café de origen y cero olor a consultorio mientras esperas.", imagen: "porqueSala" },
  { titulo: "Citas hasta las 8 p. m.", texto: "De lunes a viernes desde las 7 a. m. y los sábados hasta las 2 p. m., para no pedir permiso en el trabajo.", imagen: "porqueHorario" },
  { titulo: "Pagos por etapas", texto: "Conoces el total desde el primer día y lo divides en cuotas mensuales según cada fase.", imagen: "porqueCuotas" },
];

export const equipo: { nombre: string; rol: string; enfoque: string[]; imagen: ClaveImagen }[] = [
  { nombre: "Dra. Valentina Rojas", rol: "Directora clínica · Rehabilitación oral", enfoque: ["Carillas", "Coronas"], imagen: "equipoDirectora" },
  { nombre: "Dr. Andrés Mejía", rol: "Ortodoncia", enfoque: ["Alineadores", "Brackets estéticos"], imagen: "equipoOrtodoncista" },
  { nombre: "Dr. Germán Castaño", rol: "Implantología", enfoque: ["Implantes", "Cirugía guiada"], imagen: "equipoImplantologo" },
  { nombre: "Laura Ospina", rol: "Higienista oral", enfoque: ["Limpieza", "Blanqueamiento"], imagen: "equipoHigienista" },
]; // equipo de ejemplo

export const planes = [
  {
    nombre: "Valoración 3D",
    para: "Para saber exactamente qué necesitas",
    precio: "$120.000",
    unidad: "/ cita",
    incluye: ["Escaneo intraoral 3D", "Radiografía digital", "Revisión de encías y mordida", "Plan escrito en 48 h"],
    mensaje: "Hola, Esmalte. Quiero agendar la Valoración 3D.",
  },
  {
    nombre: "Sonrisa completa",
    para: "Ortodoncia invisible de principio a fin",
    precio: "$6.800.000",
    unidad: "/ tratamiento",
    incluye: ["Alineadores y controles", "Simulación antes de empezar", "Retenedores al terminar", "Blanqueamiento de cierre", "Cuotas hasta 18 meses"],
    destacado: true,
    mensaje: "Hola, Esmalte. Me interesa el plan Sonrisa completa con alineadores.",
  },
  {
    nombre: "Prevención anual",
    para: "Para mantener lo que ya está bien",
    precio: "$340.000",
    unidad: "/ año",
    incluye: ["2 limpiezas profesionales", "2 revisiones", "1 radiografía digital", "10 % en tratamientos"],
    mensaje: "Hola, Esmalte. Quiero el plan de Prevención anual.",
  },
]; // precios de ejemplo en COP

export const preguntas = [
  { p: "¿Cuánto dura la primera valoración?", r: "Unos 45 minutos. Incluye el escaneo 3D, la radiografía digital y una conversación sobre lo que quieres cambiar. El plan escrito llega a tu WhatsApp en 48 horas." },
  { p: "¿Los alineadores sirven para casos complejos?", r: "Sirven para la mayoría de casos leves y moderados. Si en la valoración vemos que tu caso responde mejor a brackets estéticos, te lo decimos con la simulación de ambas opciones." },
  { p: "¿El blanqueamiento genera sensibilidad?", r: "Puede aparecer una sensibilidad leve durante 24 a 48 horas. Protegemos las encías y usamos un gel desensibilizante al terminar la sesión." },
  { p: "¿Puedo pagar a cuotas?", r: "Sí. El presupuesto se divide por etapas del tratamiento y cada etapa se puede pagar en cuotas mensuales. Conoces el total desde el primer día." },
  { p: "¿Atienden urgencias?", r: "Sí, dentro del horario de atención reservamos espacios para dolor agudo, fracturas o pérdida de una restauración. Escríbenos por WhatsApp y te damos la primera hora disponible." },
];
