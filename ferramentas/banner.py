"""Monta docs/img/banner.png (4 celulares sobre cobalto) a partir das fotos de docs/img.
Uso: python ferramentas/banner.py   (rode depois de ferramentas/fotos.mjs)"""
import os
from PIL import Image, ImageDraw

AQUI = os.path.dirname(os.path.abspath(__file__))
IMG = os.path.join(AQUI, '..', 'docs', 'img')
W, H = 1600, 900
fundo = Image.new('RGB', (W, H))
d = ImageDraw.Draw(fundo)
a, b = (124, 92, 255), (60, 44, 180)
for y in range(H):
    t = y / (H - 1)
    d.line([(0, y), (W, y)], fill=tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3)))
fotos = ['inicio', 'verbos', 'falar', 'escrever']
ESC, R, BORDA = 0.84, 38, 7
x = 40
for k, nome in enumerate(fotos):
    im = Image.open(os.path.join(IMG, nome + '.jpg')).convert('RGB')
    im = im.resize((int(im.width * ESC), int(im.height * ESC)), Image.LANCZOS)
    w, h = im.size
    y = 70 if k % 2 == 0 else 120
    moldura = Image.new('RGBA', (w + 2 * BORDA, h + 2 * BORDA), (0, 0, 0, 0))
    m = Image.new('L', moldura.size, 0)
    ImageDraw.Draw(m).rounded_rectangle([0, 0, moldura.width - 1, moldura.height - 1], R + BORDA, fill=255)
    ImageDraw.Draw(moldura).rounded_rectangle([0, 0, moldura.width - 1, moldura.height - 1], R + BORDA, fill=(20, 17, 42, 255))
    mi = Image.new('L', im.size, 0)
    ImageDraw.Draw(mi).rounded_rectangle([0, 0, w - 1, h - 1], R, fill=255)
    moldura.paste(im, (BORDA, BORDA), mi)
    fundo.paste(moldura, (x, y), m)
    x += moldura.width + (1600 - 80 - 4 * moldura.width) // 3
fundo.save(os.path.join(IMG, 'banner.png'), optimize=True)
print('banner pronto')
