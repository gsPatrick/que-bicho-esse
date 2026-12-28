"""Desenha e toca os temas Cores e Números, e o toque do celular: /fotos/cor-*.svg, /fotos/num-*.svg e os /sons de mesmo nome.

Uso: python scripts/gerar_cores_numeros.py Andika-Bold.ttf   (precisa de numpy, fonttools e ffmpeg)
A fonte Andika é da SIL (licença OFL): https://fonts.google.com/specimen/Andika
"""
import math, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

PUBLIC = Path(__file__).resolve().parent.parent / "public"
RATE = 44100
C, D, E, F, G, A, B, C2 = 261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 493.88, 523.25
# cor: (tinta, notas). As sete primeiras seguem os tubos musicais coloridos usados em escolas.
COLORS = {
    "vermelho": ("#d8322f", [C, C]), "laranja": ("#f0842a", [D, D]), "amarelo": ("#f7cf2e", [E, E]), "verde": ("#2f9d4a", [G, G]),
    "azul": ("#2268c4", [A, F]), "roxo": ("#7a3fa6", [A, A]), "rosa": ("#f07ba8", [B, B]), "marrom": ("#7b4a2a", [C, E]),
    "preto": ("#1d1d1f", [C, G]), "branco": ("#ffffff", [C2, C2]), "cinza": ("#8d9196", [D, F]),
    "azulclaro": ("#86c6ef", [A, C2]), "azulescuro": ("#16306e", [A, D]), "verdeclaro": ("#9bd86a", [G, C2]), "verdeescuro": ("#17502f", [G, D]),
    "turquesa": ("#25bdb5", [F, A]), "lilas": ("#c4a3e0", [B, G]), "bege": ("#e3cda4", [E, G]), "vinho": ("#6d1530", [C, D]),
    "dourado": ("gold", [E, G, C2]), "prateado": ("silver", [D, G, B]),
}
SHINE = {"gold": ("#fbe68e", "#d9a520", "#a8740e"), "silver": ("#f7f9fb", "#b9c0c8", "#858d97")}


def color_svg(ink):
    """Uma mancha de tinta com três pingos. O contorno escuro discreto deixa o branco visível."""
    points = [(300 + (205 + 26 * math.sin(7 * a) + 12 * math.sin(3 * a + 1)) * math.cos(a), 300 + (195 + 26 * math.sin(7 * a) + 12 * math.sin(3 * a + 1)) * math.sin(a)) for a in np.linspace(0, 2 * math.pi, 85)[:-1]]
    mid = lambda p, q: ((p[0] + q[0]) / 2, (p[1] + q[1]) / 2)
    start = mid(points[-1], points[0])
    path = f"M{start[0]:.0f} {start[1]:.0f}" + "".join(f"Q{p[0]:.0f} {p[1]:.0f} {mid(p, points[(i + 1) % 84])[0]:.0f} {mid(p, points[(i + 1) % 84])[1]:.0f}" for i, p in enumerate(points)) + "z"
    defs, fill = "", ink
    if ink in SHINE:
        light, base, dark = SHINE[ink]
        defs = f'<linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{base}"/><stop offset=".3" stop-color="{light}"/><stop offset=".6" stop-color="{base}"/><stop offset="1" stop-color="{dark}"/></linearGradient>'
        fill = "url(#g)"
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><defs>{defs}</defs><path fill="#ece7da" d="M0 0h600v600H0z"/><g fill="{fill}" stroke="#1b3a2a" stroke-opacity=".28" stroke-width="5"><path d="{path}"/><circle cx="82" cy="92" r="32"/><circle cx="530" cy="98" r="22"/><circle cx="522" cy="522" r="36"/></g></svg>'


FONT = TTFont(sys.argv[1])
GLYPHS, CMAP = FONT.getGlyphSet(), FONT.getBestCmap()


def digits_path(text, box):
    """O número em curvas, centralizado e do maior tamanho que cabe em box (x, y, largura, altura)."""
    def draw(pen, scale, dx, dy):
        x = 0
        for ch in text:
            glyph = GLYPHS[CMAP[ord(ch)]]
            glyph.draw(TransformPen(pen, (scale, 0, 0, -scale, dx + x * scale, dy)))
            x += glyph.width
    bounds = BoundsPen(GLYPHS)
    draw(bounds, 1, 0, 0)
    x0, y0, x1, y1 = bounds.bounds
    x, y, w, h = box
    scale = min(w / (x1 - x0), h / (y1 - y0))
    pen = SVGPathPen(GLYPHS, ntos=lambda v: f"{v:.1f}")
    draw(pen, scale, x + w / 2 - scale * (x0 + x1) / 2, y + h / 2 - scale * (y0 + y1) / 2)
    return pen.getCommands()


def number_svg(n):
    """O número e a quantidade: quadros de dez, com bolinhas cheias até n."""
    frames = max(1, math.ceil(n / 10))
    cols = {1: 1, 2: 2, 3: 3, 4: 2}.get(frames, 5 if frames == 10 else 3 if frames <= 6 or frames == 9 else 4)
    rows = math.ceil(frames / cols)
    top, gap = 370, 16
    cell = min((540 - gap * (cols - 1)) / (cols * 5), (205 - gap * (rows - 1)) / (rows * 2), 72)
    height = rows * 2 * cell + gap * (rows - 1)
    parts = []
    for f in range(frames):
        r, c = divmod(f, cols)
        in_row = min(cols, frames - r * cols)
        x = 300 - (in_row * 5 * cell + gap * (in_row - 1)) / 2 + c * (5 * cell + gap)
        y = top + (205 - height) / 2 + r * (2 * cell + gap)
        parts.append(f'<rect x="{x:.1f}" y="{y:.1f}" width="{5 * cell:.1f}" height="{2 * cell:.1f}" rx="{cell * .3:.1f}" fill="#fffdf7" stroke="#a9cb8f" stroke-width="3"/>')
        for i in range(10):
            on = f * 10 + i < n
            parts.append(f'<circle cx="{x + (i % 5 + .5) * cell:.1f}" cy="{y + (i // 5 + .5) * cell:.1f}" r="{cell * .36:.1f}" fill="{"#e0702c" if on else "#e8ecd9"}"/>')
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><path fill="#fdf3c9" d="M0 0h600v600H0z"/><path fill="#23693f" d="{digits_path(str(n), (60, 40, 480, 300))}"/>{"".join(parts)}</svg>'


def note(freq, seconds=0.9):
    """Marimba macia: ataque de 8 ms, para nunca dar susto."""
    t = np.arange(int(RATE * seconds)) / RATE
    tone = np.sin(2 * np.pi * freq * t) * np.exp(-5 * t) + 0.18 * np.sin(2 * np.pi * freq * 4 * t) * np.exp(-14 * t)
    return tone * np.minimum(1, t / 0.008) * np.minimum(1, (seconds - t) / 0.08)


def melody(notes):
    """notes: [(segundo em que começa, frequência)]"""
    out = np.zeros(int(RATE * (notes[-1][0] + 1.1)))
    for at, freq in notes:
        sound = note(freq)
        start = int(at * RATE)
        out[start:start + len(sound)] += sound
    return out / np.abs(out).max() * 0.5


def number_notes(n):
    """Até 10, uma nota por bolinha. Depois, uma nota grave por dezena e uma aguda por unidade."""
    if n <= 10:
        return [(i * 0.45, G) for i in range(n)]
    tens, units = divmod(n, 10)
    return [(i * 0.45, C) for i in range(tens)] + [(tens * 0.45 + 0.3 + i * 0.35, C2) for i in range(units)]


def save(job):
    name, notes = job
    pcm = (melody(notes) * 32767).astype("<i2").tobytes()
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "s16le", "-ar", str(RATE), "-ac", "1", "-i", "-", "-b:a", "96k", str(PUBLIC / "sons" / f"{name}.mp3")], input=pcm, check=True)


# toque de celular, melodia própria
RING = [(0, E * 2), (0.16, G * 2), (0.32, C2 * 2), (0.64, G * 2), (0.8, C2 * 2)]
jobs = [("obj-celular", [(turn * 1.5 + at, freq) for turn in range(3) for at, freq in RING])]
for name, (ink, notes) in COLORS.items():
    (PUBLIC / "fotos" / f"cor-{name}.svg").write_text(color_svg(ink))
    jobs.append((f"cor-{name}", [(i * 0.45, f) for i, f in enumerate(notes)]))
for n in [*range(31), *range(40, 101, 10)]:
    (PUBLIC / "fotos" / f"num-{n}.svg").write_text(number_svg(n))
    if n:
        jobs.append((f"num-{n}", number_notes(n)))
with ThreadPoolExecutor(4) as pool:
    list(pool.map(save, jobs))
print(len(jobs), "sons")
