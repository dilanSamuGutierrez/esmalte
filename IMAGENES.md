# Imágenes · ESMALTE estudio dental

23 imágenes. Todas viven en `public/imagenes/` y se registran en `src/datos/imagenes.ts`.
Para reemplazar una, guarda tu foto **con el mismo nombre de archivo** (sobrescribe el placeholder). Si cambias la extensión (por ejemplo, a `.png` o `.webp`), actualiza la ruta en `src/datos/imagenes.ts`.

## Inventario

| # | Archivo | Sección | Función | Proporción | Resolución |
|---|---|---|---|---|---|
| 1 | hero-sonrisa.jpg | Hero | Foto que empieza como tarjeta y se expande a pantalla completa | 16:9 | 2400×1350 |
| 2 | hero-mini.jpg | Hero | Mini foto dentro del titular | 3:2 | 900×600 |
| 3 | nosotros-consultorio.jpg | Nosotros | Tarjeta vertical inclinada entre cifras | 3:4 | 1200×1600 |
| 4 | servicios-franjas.jpg | Servicios | Foto ancha que se parte en 5 franjas | 16:9 | 2400×1350 |
| 5 | servicio-alineadores.jpg | Servicios | Miniatura de fila | 1:1 | 800×800 |
| 6 | servicio-carillas.jpg | Servicios | Miniatura de fila | 1:1 | 800×800 |
| 7 | servicio-implantes.jpg | Servicios | Miniatura de fila | 1:1 | 800×800 |
| 8 | servicio-blanqueamiento.jpg | Servicios | Miniatura de fila | 1:1 | 800×800 |
| 9 | servicio-higiene.jpg | Servicios | Miniatura de fila | 1:1 | 800×800 |
| 10 | paso-escaner.jpg | Primera cita · paso 1 | Foto de tarjeta con etiquetas encima | 5:4 | 1400×1120 |
| 11 | paso-plan.jpg | Primera cita · paso 2 | Foto de tarjeta con etiquetas encima | 5:4 | 1400×1120 |
| 12 | paso-entrega.jpg | Primera cita · paso 3 | Foto de tarjeta con etiquetas encima | 5:4 | 1400×1120 |
| 13 | porque-tecnologia.jpg | Por qué Esmalte | Foto fija que cambia con la lista | 4:5 | 1200×1500 |
| 14 | porque-sala.jpg | Por qué Esmalte | Ídem | 4:5 | 1200×1500 |
| 15 | porque-horario.jpg | Por qué Esmalte | Ídem | 4:5 | 1200×1500 |
| 16 | porque-cuotas.jpg | Por qué Esmalte | Ídem | 4:5 | 1200×1500 |
| 17 | antes-sonrisa.jpg | Antes y después | Lado "antes" del control arrastrable | 4:5 | 1200×1500 |
| 18 | despues-sonrisa.jpg | Antes y después | Lado "después" (mismo encuadre exacto) | 4:5 | 1200×1500 |
| 19 | equipo-directora.jpg | Equipo | Retrato en tarjeta horizontal | 4:5 | 900×1125 |
| 20 | equipo-ortodoncista.jpg | Equipo | Retrato | 4:5 | 900×1125 |
| 21 | equipo-implantologo.jpg | Equipo | Retrato | 4:5 | 900×1125 |
| 22 | equipo-higienista.jpg | Equipo | Retrato | 4:5 | 900×1125 |
| 23 | cta-fondo.jpg | CTA final | Fondo a sangre con velo oscuro | 21:9 | 2400×1030 |

## Dirección visual común (aplica a todas)

- **Luz:** natural de día, lateral y suave, como entrando por ventanales grandes. Sombras suaves y piel con textura real; nada de piel de plástico.
- **Paleta del proyecto:** petróleo noche `#0F2630`, porcelana fría `#EEF2F1`, bruma menta `#D8E8E4` y coral encía `#EE7A64` (este solo en pequeños detalles: un cojín, una prenda, un objeto).
- **Ambiente:** consultorio boutique contemporáneo del norte de Bogotá. Paredes porcelana, madera clara, plantas discretas, sillón dental tapizado en petróleo y uniformes (scrubs) color petróleo `#0F2630`.
- **Personas:** pacientes y profesionales colombianos de 25 a 55 años, con sonrisas naturales y nada exageradas.
- **Estilo:** fotografía editorial de salud premium, tipo revista de diseño. Óptica de 50–85 mm, profundidad de campo moderada, grano fino, color natural y contraste medio.
- **Evitar siempre:** texto, logos, marcas, guantes azul eléctrico, luz fría de hospital, sangre o tejidos, instrumentos metálicos dentro de la boca en primer plano, dientes blanco nuclear, dientes de caricatura, verde saturado, filtros, aspecto de stock genérico y personas mirando a cámara con pose forzada (salvo los retratos del equipo).

---

## Prompts

### 1 · hero-sonrisa.jpg · Hero (tarjeta que se expande a pantalla completa)
**Proporción:** 16:9 · 2400×1350 · JPG
Primero se ve recortada como tarjeta vertical a la derecha (zona central del 45 % del ancho). Al hacer scroll crece a pantalla completa con un velo oscuro del 35 % y palabras blancas grandes centradas en el tercio inferior.
```
Fotografía editorial de una mujer colombiana de unos 32 años, cabello oscuro recogido, sentada en un sillón dental tapizado en color petróleo (#0F2630), riendo de forma natural con la cabeza levemente inclinada hacia arriba mientras habla con su odontóloga; de la odontóloga solo se ve el hombro y el brazo con scrubs petróleo, desenfocados en el borde derecho del encuadre. El rostro de la paciente se ubica en el centro, ligeramente a la derecha (aprox. 55 % horizontal, 38 % vertical), de modo que también funcione recortado como retrato vertical central. El tercio inferior de la imagen debe ser tranquilo y sin detalles importantes (babero claro, tapizado, fondo desenfocado) porque ahí irán palabras grandes encima. Fondo: consultorio luminoso con pared porcelana (#EEF2F1), una planta verde apagada y ventanal grande desenfocado. Luz natural lateral suave desde la izquierda, sombras suaves, piel con textura real. Paleta armónica con #0F2630, #EEF2F1 y #D8E8E4, un pequeño acento coral (#EE7A64) en un arete o prenda. Óptica 50 mm, f/2.8, contraste medio, color natural. Sin instrumentos en la boca, sin texto, sin logos, sin guantes azules, sin luz fría.
```

### 2 · hero-mini.jpg · Mini foto dentro del titular
**Proporción:** 3:2 · 900×600 · JPG
Se verá muy pequeña (unos 150×100 px) entre las palabras del titular, así que debe leerse como una sola forma simple.
```
Bodegón macro de una guía de colores dental (shade guide) de porcelana, con 5 o 6 piezas en tonos naturales de esmalte alineadas en diagonal, sobre una superficie lisa color petróleo profundo (#0F2630). Composición centrada y limpia, con el objeto ocupando el 70 % del encuadre. Luz de ventana suave desde arriba a la izquierda que genera un brillo perlado en la porcelana. Fondo uniforme sin textura, profundidad de campo corta. Paleta: petróleo #0F2630, porcelana #EEF2F1 y un leve reflejo coral #EE7A64. Sin texto, sin números visibles en la guía, sin logos, sin manos.
```

### 3 · nosotros-consultorio.jpg · Nosotros (tarjeta vertical inclinada -6°)
**Proporción:** 3:4 · 1200×1600 · JPG
Se muestra rotada y con esquinas redondeadas: deja un 8 % de margen sin elementos clave en todos los bordes.
```
Fotografía editorial vertical de una odontóloga colombiana de unos 40 años, con scrubs color petróleo (#0F2630) y guantes blancos, explicando algo con calma a un paciente adulto sentado en el sillón dental; la odontóloga en el tercio izquierdo, de perfil a 3/4, y el paciente en el tercio derecho, sonriendo levemente, sin instrumentos en la boca. Consultorio boutique con pared porcelana (#EEF2F1), mueble de madera clara y una lámpara dental moderna en la parte superior. Luz natural suave desde un ventanal lateral. Elementos importantes dentro del 84 % central. Paleta armónica con #0F2630, #EEF2F1 y #D8E8E4. Óptica 50 mm, color natural. Sin texto, sin logos, sin guantes azules.
```

### 4 · servicios-franjas.jpg · Servicios (la foto se parte en 5 franjas horizontales)
**Proporción:** 16:9 · 2400×1350 · JPG
Se divide en 5 franjas iguales del 20 % de alto. Cada franja se separa y se convierte en la fila de un servicio. El sujeto debe atravesar varias franjas en horizontal para que el corte se vea intencional.
```
Fotografía editorial horizontal y cenital-oblicua de una paciente recostada en un sillón dental, con el rostro de perfil en el centro y el cuerpo extendiéndose en horizontal hacia la derecha, ojos cerrados y expresión relajada, cabello oscuro abierto sobre el cabecero. El rostro debe ocupar la franja central de la imagen (entre el 35 % y el 65 % de la altura). En el borde izquierdo, la mano enguantada en blanco de la odontóloga sostiene suavemente un espejo dental, sin tocar la boca. Fondo y tapizado en petróleo profundo (#0F2630) con zonas porcelana (#EEF2F1). Luz suave cenital y lateral, ambiente sereno, casi de spa. Paleta: petróleo, porcelana, bruma menta #D8E8E4, piel cálida. Óptica 35 mm, f/4. Sin texto, sin logos, sin sangre, sin instrumentos dentro de la boca.
```

### 5 · servicio-alineadores.jpg · Servicios · Ortodoncia invisible
**Proporción:** 1:1 · 800×800 · JPG (se ve a ~96 px en la fila y a ~320 px en móvil)
```
Bodegón minimalista de un alineador dental transparente apoyado sobre una superficie color bruma menta (#D8E8E4), con su estuche abierto color petróleo (#0F2630) desenfocado detrás. Objeto centrado ocupando el 60 % del encuadre, vista 3/4 desde arriba. Luz de ventana suave que crea un brillo cristalino en el plástico. Sin texto, sin logos, sin manos.
```

### 6 · servicio-carillas.jpg · Servicios · Diseño de sonrisa / carillas
**Proporción:** 1:1 · 800×800 · JPG
```
Macro de una carilla de porcelana sostenida por una pinza fina de punta blanca sobre fondo porcelana (#EEF2F1), con un modelo de arcada dental de yeso desenfocado al fondo. Carilla en el centro, nítida, con translucidez natural en el borde incisal. Luz suave lateral, acento mínimo coral (#EE7A64) en un objeto al fondo. Sin texto, sin logos.
```

### 7 · servicio-implantes.jpg · Servicios · Implantes
**Proporción:** 1:1 · 800×800 · JPG
```
Bodegón técnico-elegante de un modelo didáctico de implante dental (tornillo de titanio con pilar y corona de porcelana) de pie sobre una superficie petróleo (#0F2630), vista frontal ligeramente baja. Objeto centrado ocupando el 55 % del encuadre, con un reflejo suave en la superficie. Luz de estudio suave con borde luminoso. Sin texto, sin logos, sin sangre ni encías reales.
```

### 8 · servicio-blanqueamiento.jpg · Servicios · Blanqueamiento
**Proporción:** 1:1 · 800×800 · JPG
```
Primer plano de la parte inferior del rostro de una persona sonriendo con naturalidad (de la nariz a la barbilla), con dientes de tono natural luminoso, no blanco nuclear. Labios sin maquillaje fuerte y piel con textura real. Fondo bruma menta (#D8E8E4) liso. Sonrisa centrada. Luz suave frontal-lateral. Sin texto, sin instrumentos, sin efectos de brillo artificiales.
```

### 9 · servicio-higiene.jpg · Servicios · Limpieza y prevención
**Proporción:** 1:1 · 800×800 · JPG
```
Bodegón ordenado de higiene oral: un cepillo de bambú, cepillos interdentales y un rollo de hilo dental en un recipiente cerámico porcelana, sobre superficie de madera clara con sombra de ventana. Composición centrada en diagonal ocupando el 60 % del encuadre. Paleta porcelana #EEF2F1, bruma #D8E8E4 y un detalle coral #EE7A64 en el hilo. Sin texto, sin logos, sin marcas.
```

### 10 · paso-escaner.jpg · Primera cita · Paso 1 "Valoración con escáner 3D"
**Proporción:** 5:4 · 1400×1120 · JPG
Lleva encima esquinas de encuadre coral y dos etiquetas: una **arriba a la derecha** ("Escaneo 3D · 4 min", zona del 30 % de ancho y 18 % de alto) y otra **abajo a la izquierda** ("Sin moldes de pasta", zona del 35 % × 18 %). Mantén esas zonas sin detalles clave. Las posiciones se ajustan en `src/datos/negocio.ts` → `pasos[].etiquetas`.
```
Fotografía editorial de una odontóloga con scrubs petróleo (#0F2630) y guantes blancos usando un escáner intraoral inalámbrico (un mango blanco delgado) junto a la boca de un paciente joven recostado, visto a 3/4, con la boca apenas entreabierta y la expresión tranquila. Los rostros en la zona central. Esquinas superior derecha e inferior izquierda limpias (pared porcelana y tapizado). Luz natural suave, paleta #0F2630, #EEF2F1 y #D8E8E4. Óptica 50 mm, f/2.8. Sin texto, sin pantallas legibles, sin guantes azules, sin sangre.
```

### 11 · paso-plan.jpg · Primera cita · Paso 2 "Plan con simulación"
**Proporción:** 5:4 · 1400×1120 · JPG · etiquetas en las mismas zonas que el paso 1
```
Monitor moderno en un consultorio luminoso que muestra un modelo 3D de una arcada dental en tonos porcelana sobre fondo petróleo oscuro, ligeramente desenfocado; en primer plano, desenfocados, el hombro de una paciente y la mano de la odontóloga señalando la pantalla. Pantalla en la zona central derecha. Esquinas superior derecha e inferior izquierda tranquilas. Luz natural, paleta #0F2630, #EEF2F1 y #D8E8E4 con un detalle coral #EE7A64. Sin texto ni interfaz legible, sin logos.
```

### 12 · paso-entrega.jpg · Primera cita · Paso 3 "Tratamiento y control"
**Proporción:** 5:4 · 1400×1120 · JPG · etiquetas en las mismas zonas que el paso 1
```
Fotografía editorial de un hombre colombiano de unos 38 años sentado en el sillón dental petróleo (#0F2630) mirándose en un espejo de mano redondo y sonriendo con satisfacción genuina; detrás, desenfocada, la odontóloga con scrubs petróleo sonríe. Rostro del paciente en el centro izquierdo. Esquinas superior derecha e inferior izquierda limpias. Luz de ventana cálida y suave, paleta #EEF2F1, #D8E8E4 y #0F2630. Sin texto, sin logos.
```

### 13 · porque-tecnologia.jpg · Por qué Esmalte · "Diagnóstico digital"
**Proporción:** 4:5 · 1200×1500 · JPG
El 22 % inferior lleva un degradado con texto blanco encima: debe ser una zona oscura o tranquila.
```
Fotografía vertical de un equipo de radiografía panorámica digital moderno, blanco, en una sala porcelana (#EEF2F1), con una odontóloga de scrubs petróleo (#0F2630) ajustándolo de espaldas a 3/4. Equipo en la mitad superior y zona inferior en sombra suave (piso y mueble petróleo). Luz natural lateral. Sin texto, sin pantallas legibles, sin logos.
```

### 14 · porque-sala.jpg · Por qué Esmalte · "Una sala que no parece clínica"
**Proporción:** 4:5 · 1200×1500 · JPG · 22 % inferior tranquilo
```
Sala de espera boutique vista en vertical: sillón curvo tapizado en bruma menta (#D8E8E4), mesa de madera clara con una taza de café y un libro cerrado sin título visible, planta grande y pared porcelana con luz de ventana dibujando sombras de persianas. Un cojín coral (#EE7A64) como único acento. Zona inferior con alfombra petróleo (#0F2630) lisa. Sin personas, sin texto, sin logos.
```

### 15 · porque-horario.jpg · Por qué Esmalte · "Citas hasta las 8 p. m. y sábados"
**Proporción:** 4:5 · 1200×1500 · JPG · 22 % inferior tranquilo
```
Consultorio dental vacío al anochecer (hora azul), con el sillón petróleo (#0F2630) iluminado por luz cálida interior y un ventanal al fondo que muestra luces de ciudad desenfocadas y cerros andinos oscuros apenas sugeridos. Atmósfera serena y acogedora. Sillón en el tercio medio y piso oscuro en la parte inferior. Sin texto, sin logos, sin personas.
```

### 16 · porque-cuotas.jpg · Por qué Esmalte · "Planes a cuotas sin sorpresas"
**Proporción:** 4:5 · 1200×1500 · JPG · 22 % inferior tranquilo
```
Vista cenital-oblicua vertical de un escritorio de madera clara donde una coordinadora (manos y antebrazo con manga petróleo #0F2630) y una paciente (manos con un anillo sencillo) revisan juntas una tablet cuya pantalla se ve en tonos neutros, sin texto legible. Taza de cerámica porcelana y una libreta cerrada. Las manos en la mitad superior y el borde inferior de madera en sombra. Luz de ventana suave. Sin texto, sin logos, sin billetes ni tarjetas.
```

### 17 · antes-sonrisa.jpg · Antes y después · lado "antes"
**Proporción:** 4:5 · 1200×1500 · JPG
Se marca como "imagen ilustrativa". Debe tener **exactamente el mismo encuadre, la misma persona, la misma luz y el mismo fondo** que la n.º 18: genera ambas en la misma sesión o con la misma semilla.
```
Primer plano frontal de la parte inferior del rostro de una mujer (de la punta de la nariz a la barbilla), sonriendo abiertamente, con dientes ligeramente apiñados en el frente inferior, un incisivo lateral algo rotado y un tono ligeramente amarillento, natural y realista. Sonrisa centrada con la línea de los labios al 50 % de la altura. Fondo liso bruma menta (#D8E8E4). Luz frontal suave de estudio. Piel con textura real. Sin texto, sin flechas, sin instrumentos.
```

### 18 · despues-sonrisa.jpg · Antes y después · lado "después"
**Proporción:** 4:5 · 1200×1500 · JPG · mismo encuadre exacto que la n.º 17
```
La misma mujer, el mismo encuadre, la misma luz y el mismo fondo bruma menta (#D8E8E4) que en la imagen "antes": primer plano frontal de la nariz a la barbilla, sonriendo abiertamente, ahora con dientes bien alineados y un tono natural luminoso (no blanco nuclear), resultado creíble de ortodoncia invisible y blanqueamiento. Línea de los labios al 50 % de la altura. Sin texto, sin flechas, sin brillos artificiales.
```

### 19 · equipo-directora.jpg · Equipo · Directora clínica (rehabilitación oral)
**Proporción:** 4:5 · 900×1125 · JPG
Serie de 4 retratos coherentes: mismo fondo, luz y uniforme. Nombre y cargo van debajo de la foto, fuera de la imagen.
```
Retrato editorial de medio cuerpo de una odontóloga colombiana de unos 45 años, cabello oscuro corto, bata blanca abierta sobre scrubs petróleo (#0F2630), brazos relajados y sonrisa serena mirando a cámara. Fondo de consultorio porcelana (#EEF2F1) desenfocado con un toque de bruma menta (#D8E8E4). Rostro en el tercio superior, centrado. Luz de ventana suave desde la izquierda. Óptica 85 mm, f/2.2. Sin texto, sin logos, sin estetoscopio.
```

### 20 · equipo-ortodoncista.jpg · Equipo · Ortodoncista
**Proporción:** 4:5 · 900×1125 · JPG
```
Retrato editorial de medio cuerpo de un ortodoncista colombiano de unos 38 años, barba corta cuidada, bata blanca sobre scrubs petróleo (#0F2630), sosteniendo con naturalidad un alineador transparente a la altura del pecho y sonriendo a cámara. Mismo fondo de consultorio porcelana desenfocado, la misma luz de ventana desde la izquierda y el mismo encuadre que la serie del equipo. Óptica 85 mm. Sin texto, sin logos.
```

### 21 · equipo-implantologo.jpg · Equipo · Implantólogo
**Proporción:** 4:5 · 900×1125 · JPG
```
Retrato editorial de medio cuerpo de un implantólogo colombiano de unos 50 años, canas en las sienes, gafas de montura fina, bata blanca sobre scrubs petróleo (#0F2630), brazos cruzados de forma relajada y sonrisa cálida a cámara. Mismo fondo porcelana desenfocado, la misma luz y el mismo encuadre que la serie. Sin texto, sin logos.
```

### 22 · equipo-higienista.jpg · Equipo · Higienista oral
**Proporción:** 4:5 · 900×1125 · JPG
```
Retrato editorial de medio cuerpo de una higienista oral colombiana de unos 29 años, cabello rizado recogido, scrubs petróleo (#0F2630) sin bata y un pequeño arete coral (#EE7A64), sonriendo de forma natural a cámara. Mismo fondo porcelana desenfocado, la misma luz y el mismo encuadre que la serie del equipo. Sin texto, sin logos.
```

### 23 · cta-fondo.jpg · CTA final (fondo a sangre con velo petróleo del 55 %)
**Proporción:** 21:9 · 2400×1030 · JPG
El texto y el botón van centrados encima: el 60 % central debe ser calmado.
```
Fotografía panorámica de un consultorio dental boutique vacío a primera hora de la mañana: sillón dental tapizado en petróleo (#0F2630) en el tercio derecho, lámpara dental moderna, pared porcelana (#EEF2F1) y un ventanal grande a la izquierda por el que entra luz dorada suave que dibuja sombras largas en el piso. Centro de la imagen despejado (pared y luz). Planta discreta y un detalle coral (#EE7A64). Atmósfera serena, limpia y cálida. Sin personas, sin texto, sin logos.
```
