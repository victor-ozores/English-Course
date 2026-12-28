"""Baixa os emojis 3D (Fluent Emoji, Microsoft, licenca MIT, pacote @lobehub/fluent-emoji-3d)
de todos os emojis usados em src/exer.js e salva em docs/img/e/<codigo>.webp (sem fe0f).
Uso: python ferramentas/emojis3d.py"""
import io, os, re, sys, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SAIDA = os.path.join(RAIZ, 'docs', 'img', 'e')
BASE = 'https://cdn.jsdelivr.net/npm/@lobehub/fluent-emoji-3d@1.1.0/assets/%s.webp'
os.makedirs(SAIDA, exist_ok=True)

def base(c):
    return (0x1F300 <= c <= 0x1FAFF) or (0x2600 <= c <= 0x27BF) or (0x2B00 <= c <= 0x2BFF) or (0x1F000 <= c <= 0x1F2FF) or c in (0x231A, 0x231B, 0x23E9, 0x23EA, 0x23F0, 0x23F3, 0x2705, 0x2764, 0x2122, 0x2139, 0x00A9, 0x00AE, 0x203C, 0x2049) or (0x2190 <= c <= 0x21FF) or (0x2300 <= c <= 0x23FF)

def graphemes(s):
    cps = [ord(ch) for ch in s]; out = []; i = 0
    while i < len(cps):
        c = cps[i]
        if 0x1F1E6 <= c <= 0x1F1FF and i + 1 < len(cps) and 0x1F1E6 <= cps[i + 1] <= 0x1F1FF:
            out.append(cps[i:i + 2]); i += 2; continue
        if not base(c) or c < 0x2000 and c not in (0xA9, 0xAE): i += 1; continue
        cur = [c]; i += 1
        while i < len(cps):
            d = cps[i]
            if d in (0xFE0F, 0x20E3) or 0x1F3FB <= d <= 0x1F3FF: cur.append(d); i += 1
            elif d == 0x200D and i + 1 < len(cps): cur += [d, cps[i + 1]]; i += 2
            else: break
        out.append(cur)
    return out

def codigo(g): return '-'.join('%x' % c for c in g if c != 0xFE0F)

src = open(os.path.join(RAIZ, 'src', 'exer.js'), encoding='utf-8').read()
codes = sorted({codigo(g) for g in graphemes(src)} | {'%x-20e3' % c for c in list(range(0x30, 0x3A)) + [0x23, 0x2A]} | {'25b6', '1f422'})
print(len(codes), 'emojis distintos')

def baixa(cod):
    destino = os.path.join(SAIDA, cod + '.webp')
    if os.path.exists(destino): return cod, True
    for v in (cod, cod + '-fe0f', cod.replace('-20e3', '-fe0f-20e3'), ('%04x' % int(cod.split('-')[0], 16)) + '-fe0f-20e3'):
        for t in range(3):
            try:
                b = urllib.request.urlopen(urllib.request.Request(BASE % v, headers={'User-Agent': 'falo-english'}), timeout=25).read()
                open(destino, 'wb').write(b); return cod, True
            except urllib.error.HTTPError as e:
                if e.code == 404: break
            except Exception: pass
    return cod, False

with ThreadPoolExecutor(10) as ex: res = list(ex.map(baixa, codes))
falt = [c for c, ok in res if not ok]
print('baixados:', len(res) - len(falt), '| sem arquivo:', len(falt), falt)
