"""
Fabrique les images du ciel (`src/core/assets/`) depuis leurs sources publiques.

À relancer seulement pour changer leur taille ou leur traitement. Demande Python 3, numpy,
Pillow et ffmpeg. Télécharger d'abord dans un même dossier, passé en argument :
  lroc_color_2k.jpg, ldem_3_8bit.jpg   https://svs.gsfc.nasa.gov/4720  (NASA, CGI Moon Kit)
  milkyway_2020_4k.exr                 https://svs.gsfc.nasa.gov/4851  (NASA, Deep Star Maps 2020)
  bsc5.dat                             http://tdc-www.harvard.edu/catalogs/bsc5.html (Yale, étoiles)
"""

import base64
import subprocess
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

SRC = Path(sys.argv[1])
OUT = Path(__file__).resolve().parent.parent / 'src/core/assets'

# --- Lune : face visible, vue de face. À gauche la couleur, à droite la pente du relief.
MOON = 384
DISC = 0.97  # rayon du disque dans sa tuile : marge pour le filtrage au bord
SLOPE = 60.0  # pente exagérée, sinon invisible à cette taille


def sample(img, lon, lat):
    h, w = img.shape[:2]
    x = (lon / (2 * np.pi) + 0.5) * w - 0.5
    y = (0.5 - lat / np.pi) * h - 0.5
    x0, y0 = np.floor(x).astype(int), np.clip(np.floor(y).astype(int), 0, h - 2)
    fx, fy = (x - x0)[..., None], np.clip(y - y0, 0, 1)[..., None]
    px = lambda i, j: img[j, i % w]
    return (px(x0, y0) * (1 - fx) + px(x0 + 1, y0) * fx) * (1 - fy) + (px(x0, y0 + 1) * (1 - fx) + px(x0 + 1, y0 + 1) * fx) * fy


def moon():
    color = np.asarray(Image.open(SRC / 'lroc_color_2k.jpg').convert('RGB')).astype(float)
    relief = np.asarray(Image.open(SRC / 'ldem_3_8bit.jpg').convert('L').filter(ImageFilter.GaussianBlur(0.9))).astype(float)
    big = MOON * 2
    v, u = np.mgrid[0:big, 0:big]
    x = ((u + 0.5) / big * 2 - 1) / DISC
    y = (1 - (v + 0.5) / big * 2) / DISC
    r = np.hypot(x, y)
    k = np.where(r > 0.999, 0.999 / np.maximum(r, 1e-6), 1)  # déborde le bord : pas de liseré
    x, y = x * k, y * k
    lon, lat = np.arctan2(x, np.sqrt(np.maximum(0, 1 - x * x - y * y))), np.arcsin(y)
    face = sample(color, lon, lat)
    height = sample(relief[..., None], lon, lat)[..., 0] / 255
    gy, gx = np.gradient(height, 2 / big)
    edge = np.clip((1 - np.hypot(x, y)) * 12, 0, 1)
    tone = lambda g: np.clip(127.5 + g * edge * SLOPE, 0, 255)
    slope = np.stack([tone(gx), tone(-gy), np.full_like(gx, 127.5)], -1)
    return Image.fromarray(np.hstack([face, slope]).clip(0, 255).astype('u1')).resize((MOON * 2, MOON), Image.LANCZOS)


# --- Voie lactée : l'ascension droite croît vers la GAUCHE, 0 h au centre.
def milky_way():
    raw = subprocess.run(
        ['ffmpeg', '-v', 'error', '-i', str(SRC / 'milkyway_2020_4k.exr'), '-f', 'rawvideo', '-pix_fmt', 'gbrpf32le', '-'],
        capture_output=True,
        check=True,
    ).stdout
    a = np.frombuffer(raw, '<f4').reshape(3, 2048, 4096)[[2, 0, 1]].transpose(1, 2, 0)
    a = a.reshape(1024, 2, 2048, 2, 3).mean((1, 3))
    # Près des pôles, une ligne de l'image couvre un tout petit cercle : son grain y dessinait des
    # rayons. Chaque ligne est lissée sur la même distance RÉELLE.
    for row in range(1024):
        width = min(1024, int(3 / max(1e-3, np.cos((0.5 - (row + 0.5) / 1024) * np.pi))))
        if width > 4:
            ring = np.cumsum(np.concatenate([a[row], a[row][:width]]), axis=0)
            a[row] = np.roll((ring[width:] - ring[:-width]) / width, width // 2, axis=0)
    # Fond diffus retiré : hors du bandeau, le ciel doit rester noir (et l'image légère).
    a = np.clip(a - np.percentile(a, 55, axis=(0, 1)), 0, None) / np.percentile(a, 99.8)
    img = Image.fromarray((np.clip(a, 0, 1) ** (1 / 2.2) * 255).astype('u1'))
    return img.filter(ImageFilter.GaussianBlur(1))


# --- Étoiles visibles à l'œil nu : 6 octets chacune (ascension droite, déclinaison, éclat, couleur).
def stars():
    rows = []
    for line in (SRC / 'bsc5.dat').read_text('latin-1').splitlines():
        try:
            ra = (int(line[75:77]) + int(line[77:79]) / 60 + float(line[79:83]) / 3600) * 15
            dec = int(line[84:86]) + int(line[86:88]) / 60 + int(line[88:90]) / 3600
            mag = float(line[102:107])
        except ValueError:
            continue  # nova ou amas : pas de position
        if mag > 6.2:
            continue
        bv = float(line[109:114]) if line[109:114].strip() else 0.6
        rows.append((mag, ra, -dec if line[83] == '-' else dec, bv))
    rows.sort()
    out = np.zeros(len(rows), np.dtype([('ra', '<u2'), ('dec', '<i2'), ('mag', 'u1'), ('bv', 'u1')]))
    m, ra, dec, bv = np.array(rows).T
    out['ra'] = np.round(ra / 360 * 65536) % 65536
    out['dec'] = np.round(dec / 90 * 32767)
    out['mag'] = np.round((m + 2) * 30)
    out['bv'] = np.round((np.clip(bv, -0.4, 2) + 0.4) * 100)
    print(len(rows), 'étoiles')
    return out.tobytes()


OUT.mkdir(parents=True, exist_ok=True)
moon().save(OUT / 'moon.webp', quality=66, method=6)
milky_way().save(OUT / 'milky-way.webp', quality=40, method=6)
(OUT / 'stars.ts').write_text("// Généré par scripts/make-sky-assets.py\nexport default '%s'\n" % base64.b64encode(stars()).decode())
for f in sorted(OUT.iterdir()):
    print(f.name, f.stat().st_size)
