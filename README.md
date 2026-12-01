# Esmalte · estudio dental (demo DILNIC Studio)

Landing conceptual de una clínica odontológica en Usaquén, Bogotá. Referencias: Oravix (hero que se expande, foto inclinada con cifras, lista con foto que cambia, antes y después, equipo horizontal, precios) y Sylora (nav en píldoras, titular con foto dentro, servicios en franjas, pasos A–B–C apilados, FAQ).

## Ejecutar
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Dónde cambiar cosas
- **Imágenes:** `public/imagenes/`. Sobrescribe cada placeholder con tu foto usando el mismo nombre. Los prompts de cada una están en `IMAGENES.md`, y los textos alternativos en `src/datos/imagenes.ts`.
- **Datos del negocio** (teléfono, WhatsApp, dirección, horarios, precios, equipo, FAQ): `src/datos/negocio.ts`. Todos son **de ejemplo**.
- **Colores y fuentes:** `src/app/globals.css` (tokens) y `src/app/layout.tsx` (Familjen Grotesk, Figtree y DM Mono, servidas localmente desde `src/fuentes/`).
- **Secciones:** `src/components/secciones/`. **Piezas base y animación:** `src/components/base/`.
- **Regenerar los placeholders:** `python3 scripts/placeholders.py` (requiere Pillow).

## Stack
Next.js 16 (App Router), TypeScript, Tailwind CSS v4, GSAP (ScrollTrigger y SplitText) y lucide-react. Respeta `prefers-reduced-motion`.
