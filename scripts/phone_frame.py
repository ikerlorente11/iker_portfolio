"""Captura de móvil con marco para el portfolio (public/images/<app>/Home_dark.webp), con el mismo marco que La
Estantería: borde fino, bisel oscuro, pantalla con las esquinas redondeadas y la cámara perforada arriba. Si la captura
no trae barra de estado (las de una demo en el navegador), se le pinta una (10:00, wifi y batería).

uso: python scripts/phone_frame.py <captura> <salida.webp> [--barra]
     (--barra: pintarle la barra de estado; necesita Pillow)
"""
import sys
from PIL import Image, ImageDraw, ImageFont

WIDTH = 344          # ancho final, como las demás capturas de móvil del portfolio
K = 4                # se dibuja a 4x y se reduce, para que los bordes salgan suaves
RADIUS = 39          # esquinas de fuera
INSET = 12           # bisel: de fuera a la pantalla
SCREEN_RADIUS = 30   # esquinas de la pantalla
RIM = (70, 69, 72)   # el borde fino de fuera
BEZEL = (28, 28, 30)
CAMERA = (9, 9, 11)
STATUS = 36          # alto de la barra de estado pintada (px a 344 de ancho)


def status_bar(width: int, height: int, bg) -> Image.Image:
    """10:00 a la izquierda; wifi y batería a la derecha, sobre el fondo de la app (en blanco, o en negro si es claro)."""
    bar = Image.new('RGB', (width, height), bg)
    ink = (20, 20, 24) if sum(bg[:3]) / 3 > 140 else (235, 235, 240)
    d = ImageDraw.Draw(bar)
    s = width / 344
    size = round(12.5 * s)
    font = None
    for name in ('C:/Windows/Fonts/seguisb.ttf', 'C:/Windows/Fonts/segoeui.ttf', 'DejaVuSans.ttf'):
        try:
            font = ImageFont.truetype(name, size)
            break
        except OSError:
            pass
    font = font or ImageFont.load_default(size)
    d.text((round(22 * s), height // 2 + round(3 * s)), '10:00', fill=ink, font=font, anchor='lm')
    cy = height // 2 + round(3 * s)
    # batería: un rectángulo lleno con su polo
    bx = width - round(24 * s)
    d.rounded_rectangle((bx, cy - round(6 * s), bx + round(7 * s), cy + round(6 * s)), radius=round(1.5 * s), fill=ink)
    d.rectangle((bx + round(2 * s), cy - round(7.5 * s), bx + round(5 * s), cy - round(6 * s)), fill=ink)
    # wifi: una cuña de círculo
    wx = width - round(44 * s)
    r = round(9 * s)
    d.pieslice((wx - r, cy + round(6 * s) - 2 * r, wx + r, cy + round(6 * s)), start=225, end=315, fill=ink)
    return bar


def frame(src: str, out: str, with_bar: bool) -> None:
    shot = Image.open(src).convert('RGB')
    inner_w = (WIDTH - 2 * INSET) * K
    screen = shot.resize((inner_w, round(shot.height * inner_w / shot.width)), Image.LANCZOS)
    if with_bar:
        bar = status_bar(inner_w, STATUS * K, shot.getpixel((shot.width // 2, 4)))
        full = Image.new('RGB', (inner_w, bar.height + screen.height))
        full.paste(bar, (0, 0))
        full.paste(screen, (0, bar.height))
        screen = full
    W, H = WIDTH * K, screen.height + 2 * INSET * K
    out_img = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(out_img)
    d.rounded_rectangle((0, 0, W - 1, H - 1), radius=RADIUS * K, fill=RIM)
    d.rounded_rectangle((K * 1.5, K * 1.5, W - 1 - K * 1.5, H - 1 - K * 1.5), radius=RADIUS * K - K, fill=BEZEL)
    mask = Image.new('L', screen.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, screen.width - 1, screen.height - 1), radius=SCREEN_RADIUS * K, fill=255)
    out_img.paste(screen, (INSET * K, INSET * K), mask)
    # la cámara perforada, arriba en el centro
    cx, cy, cr = W / 2, (INSET + 13.5) * K, 6 * K
    d.ellipse((cx - cr, cy - cr, cx + cr, cy + cr), fill=CAMERA)
    out_img.resize((WIDTH, round(H / K)), Image.LANCZOS).save(out, quality=88)


if __name__ == '__main__':
    frame(sys.argv[1], sys.argv[2], '--barra' in sys.argv[3:])
