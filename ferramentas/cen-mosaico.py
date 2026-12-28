import json, io, os, re, sys, time, urllib.request
from PIL import Image, ImageDraw
sys.stdout.reconfigure(encoding='utf-8')
d = json.load(open('ferramentas/cenarios-candidatos.json', encoding='utf-8'))
UA = {'User-Agent': 'falo-english-estudo/1.0 (uso pessoal, estudo)'}
out = os.environ.get('SAIDA', '.')
keys = list(d)
W, H = 260, 170
def baixa(u):
    u = re.sub(r'/\d+px-', '/330px-', u)
    for i in range(3):
        try:
            return Image.open(io.BytesIO(urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=30).read())).convert('RGB')
        except Exception:
            time.sleep(2 + i)
cache = {}
for g in range(0, len(keys), 10):
    ks = keys[g:g + 10]
    sheet = Image.new('RGB', (70 + 6 * (W + 4), len(ks) * (H + 4)), (30, 30, 30))
    dr = ImageDraw.Draw(sheet)
    for r, k in enumerate(ks):
        dr.text((4, r * (H + 4) + H // 2), k.replace('livro', 'L'), fill=(255, 255, 255))
        for c, x in enumerate(d[k][:6]):
            im = cache.get(x['thumb']) or baixa(x['thumb'])
            cache[x['thumb']] = im
            if im is None:
                continue
            im = im.copy(); im.thumbnail((W, H))
            sheet.paste(im, (70 + c * (W + 4), r * (H + 4)))
            dr.rectangle((70 + c * (W + 4), r * (H + 4), 70 + c * (W + 4) + 16, r * (H + 4) + 14), fill=(0, 0, 0))
            dr.text((74 + c * (W + 4), r * (H + 4) + 1), str(c), fill=(255, 255, 0))
            time.sleep(0.15)
    sheet.save(os.path.join(out, 'mosaico-%d.jpg' % (g // 10)), quality=80)
    print('mosaico', g // 10)
