"""Genera placeholders locales con las proporciones definitivas de cada imagen.
Uso: python3 scripts/placeholders.py  (sobrescribe public/imagenes/*.jpg)
Cuando tengas la foto real, guárdala con el MISMO nombre y esto ya no hace falta."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from pathlib import Path

SALIDA = Path(__file__).resolve().parent.parent / "public" / "imagenes"
SALIDA.mkdir(parents=True, exist_ok=True)

TINTA = (15, 38, 48)
PORCELANA = (238, 242, 241)
BRUMA = (216, 232, 228)
CORAL = (238, 122, 100)

# archivo, ancho, alto, forma ("rostro" | "silueta" | "ancho" | "detalle"), etiqueta corta
IMAGENES = [
    ("hero-sonrisa.jpg", 2400, 1350, "rostro", "Hero · 16:9"),
    ("hero-mini.jpg", 900, 600, "detalle", "Mini titular · 3:2"),
    ("nosotros-consultorio.jpg", 1200, 1600, "silueta", "Nosotros · 3:4"),
    ("servicios-franjas.jpg", 2400, 1350, "ancho", "Servicios franjas · 16:9"),
    ("servicio-alineadores.jpg", 800, 800, "detalle", "Alineadores · 1:1"),
    ("servicio-carillas.jpg", 800, 800, "detalle", "Carillas · 1:1"),
    ("servicio-implantes.jpg", 800, 800, "detalle", "Implantes · 1:1"),
    ("servicio-blanqueamiento.jpg", 800, 800, "detalle", "Blanqueamiento · 1:1"),
    ("servicio-higiene.jpg", 800, 800, "detalle", "Higiene · 1:1"),
    ("paso-escaner.jpg", 1400, 1120, "rostro", "Paso 1 · 5:4"),
    ("paso-plan.jpg", 1400, 1120, "detalle", "Paso 2 · 5:4"),
    ("paso-entrega.jpg", 1400, 1120, "rostro", "Paso 3 · 5:4"),
    ("porque-tecnologia.jpg", 1200, 1500, "detalle", "Por qué 1 · 4:5"),
    ("porque-sala.jpg", 1200, 1500, "silueta", "Por qué 2 · 4:5"),
    ("porque-horario.jpg", 1200, 1500, "silueta", "Por qué 3 · 4:5"),
    ("porque-cuotas.jpg", 1200, 1500, "silueta", "Por qué 4 · 4:5"),
    ("antes-sonrisa.jpg", 1200, 1500, "detalle", "Antes · 4:5"),
    ("despues-sonrisa.jpg", 1200, 1500, "detalle", "Después · 4:5"),
    ("equipo-directora.jpg", 900, 1125, "silueta", "Equipo 1 · 4:5"),
    ("equipo-ortodoncista.jpg", 900, 1125, "silueta", "Equipo 2 · 4:5"),
    ("equipo-implantologo.jpg", 900, 1125, "silueta", "Equipo 3 · 4:5"),
    ("equipo-higienista.jpg", 900, 1125, "silueta", "Equipo 4 · 4:5"),
    ("cta-fondo.jpg", 2400, 1030, "ancho", "CTA · 21:9"),
]


def mezcla(a, b, t):
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


def fuente(tam):
    for ruta in ["/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", "/usr/share/fonts/dejavu/DejaVuSans.ttf"]:
        if Path(ruta).exists():
            return ImageFont.truetype(ruta, tam)
    return ImageFont.load_default()


def crear(nombre, w, h, forma, etiqueta):
    img = Image.new("RGB", (w, h))
    d = ImageDraw.Draw(img)
    for y in range(h):  # degradado vertical porcelana -> bruma
        d.line([(0, y), (w, y)], fill=mezcla(PORCELANA, BRUMA, y / h))
    capa = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    c = ImageDraw.Draw(capa)
    tono = (*mezcla(BRUMA, TINTA, 0.22), 255)
    m = min(w, h)
    if forma == "rostro":
        c.ellipse([w * .42, h * .14, w * .42 + m * .42, h * .14 + m * .52], fill=tono)
        c.rounded_rectangle([w * .30, h * .62, w * .80, h * 1.1], radius=int(m * .2), fill=tono)
    elif forma == "silueta":
        c.ellipse([w * .5 - m * .17, h * .18, w * .5 + m * .17, h * .18 + m * .38], fill=tono)
        c.rounded_rectangle([w * .5 - m * .36, h * .55, w * .5 + m * .36, h * 1.2], radius=int(m * .25), fill=tono)
    elif forma == "ancho":
        c.rounded_rectangle([w * .12, h * .40, w * .88, h * .70], radius=int(h * .15), fill=tono)
        c.ellipse([w * .62, h * .30, w * .62 + h * .38, h * .68], fill=tono)
    else:  # detalle: arco de sonrisa
        c.arc([w * .2, h * .25, w * .8, h * .75], 20, 160, fill=(*CORAL, 200), width=max(6, m // 40))
        c.ellipse([w * .5 - m * .08, h * .5 - m * .08, w * .5 + m * .08, h * .5 + m * .08], fill=tono)
    capa = capa.filter(ImageFilter.GaussianBlur(m // 60))
    img.paste(capa, (0, 0), capa)
    d = ImageDraw.Draw(img)
    tam = max(14, m // 28)
    texto = f"{nombre}\n{etiqueta} · {w}×{h}"
    f = fuente(tam)
    caja = d.multiline_textbbox((0, 0), texto, font=f, spacing=6)
    pad = tam // 2
    x, y = int(w * .3), pad * 3  # arriba, a un tercio: no choca con textos ni etiquetas
    d.rounded_rectangle([x - pad, y - pad, x + caja[2] + pad, y + caja[3] + pad], radius=pad, fill=(*PORCELANA,))
    d.multiline_text((x, y), texto, font=f, fill=TINTA, spacing=6)
    img.save(SALIDA / nombre, quality=82)


if __name__ == "__main__":
    for datos in IMAGENES:
        crear(*datos)
    print(f"{len(IMAGENES)} placeholders en {SALIDA}")
