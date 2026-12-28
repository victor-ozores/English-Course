"""Baixa uma foto de cenário (licença livre) para cada módulo, pelo Openverse.

Uso:  python ferramentas/cenarios.py                 (busca e baixa o que falta)
      python ferramentas/cenarios.py livro1 m05 2     (refaz o módulo m05 usando o 3º resultado)

Só entram fotos CC0, domínio público, CC BY ou CC BY-SA (sem NC e sem ND), com autor e link guardados.
Saída:  docs/img/c/<livro>-<módulo>.webp (640 px de largura) e dados/<livro>/_cenarios.txt
        (módulo | arquivo | título | autor | licença | link) , que o app mostra na tela de créditos.
"""
import io, json, os, re, sys, time, urllib.parse, urllib.request
sys.stdout.reconfigure(encoding='utf-8')
AQUI = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SAIDA = os.path.join(AQUI, 'docs', 'img', 'c')
UA = {'User-Agent': 'falo-english-estudo/1.0 (uso pessoal, estudo)'}
Q = {
    'livro1': {
        'm01': 'restaurant table dinner', 'm02': 'language class conversation', 'm03': 'college campus students',
        'm04': 'friends city after work', 'm05': 'smartphone app hands', 'm06': 'hotel lobby reception',
        'm07': 'friends laughing park', 'm08': 'cleaning house chores', 'm09': 'birthday party cake',
        'm10': 'hobbies guitar painting', 'm11': 'family portrait home', 'm12': 'gym exercise training',
        'm13': 'city street map tourist', 'm14': 'wedding couple', 'm15': 'airport suitcase traveler',
        'm16': 'fast food drive thru', 'm17': 'cinema popcorn movie night', 'm18': 'healthy food vegetables fruit',
        'm19': 'shoe store shopping', 'm20': 'puppy dog', 'm21': 'stand up comedy stage',
        'm22': 'travel landmark world', 'm23': 'brazil culture festival', 'm24': 'vintage old photograph family',
        'm25': 'church temple religion',
    },
    'livro2': {
        'm01': 'esports gaming tournament', 'm02': 'comedian stage microphone', 'm03': 'library books reading',
        'm04': 'food market dishes', 'm05': 'movie theater screen', 'm06': 'carnival parade costumes',
        'm07': 'futuristic city skyline', 'm08': 'technology laptop', 'm09': 'office business career',
        'm10': 'airport travel abroad', 'm11': 'couple dinner date', 'm12': 'film set camera',
        'm13': 'children playground', 'm14': 'school notebook grammar', 'm15': 'cat and dog pets',
        'm16': 'election voting ballot', 'm17': 'no smoking sign', 'm18': 'wild animals safari',
        'm19': 'school classroom', 'm20': 'cars road', 'm21': 'price tag shopping',
        'm22': 'family dinner table', 'm23': 'dark forest night', 'm24': 'galaxy stars space',
        'm25': 'christmas holiday decoration',
    },
}


def get(url, binario=False):
    for i in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40) as r:
                d = r.read()
                return d if binario else json.loads(d.decode('utf-8'))
        except Exception:
            time.sleep(2 + i)


OK_LIC = ('cc by', 'cc0', 'public domain', 'pd', 'cc-by')
BAD_LIC = ('nc', 'nd')


def candidatos(q):
    """Wikimedia Commons: fotos (jpg) largas, com licença aberta (sem NC e sem ND)."""
    p = urllib.parse.urlencode({
        'action': 'query', 'format': 'json', 'generator': 'search', 'gsrnamespace': 6, 'gsrlimit': 30,
        'gsrsearch': q + ' filetype:bitmap', 'prop': 'imageinfo', 'iiprop': 'url|size|extmetadata|mime',
        'iiurlwidth': 800, 'iiextmetadatafilter': 'LicenseShortName|Artist|ObjectName'})
    r = None
    for _ in range(5):
        r = get('https://commons.wikimedia.org/w/api.php?' + p)
        if r and 'query' in r:
            break
        time.sleep(6)
    out = []
    if not r or 'query' not in r:
        return out
    for pg in sorted(r['query']['pages'].values(), key=lambda x: x.get('index', 0)):
        ii = (pg.get('imageinfo') or [None])[0]
        if not ii or ii.get('mime') != 'image/jpeg' or ii['width'] < 900 or ii['width'] < ii['height'] * 1.15:
            continue
        md = ii.get('extmetadata', {})
        lic = (md.get('LicenseShortName', {}).get('value') or '').strip()
        l = lic.lower()
        if not lic or any(x in l.replace('-', ' ').split() for x in BAD_LIC) or not any(x in l for x in OK_LIC):
            continue
        art = re.sub(r'<[^>]+>', '', md.get('Artist', {}).get('value') or '').strip()
        out.append({'titulo': pg['title'].replace('File:', ''), 'autor': art, 'lic': lic, 'thumb': ii['thumburl'],
                    'url': ii['descriptionurl']})
    return out


def limpa(t):
    return ' '.join(str(t or '').replace('|', '/').split())[:90]


def main():
    """python ferramentas/cenarios.py            -> lista os candidatos de cada módulo (cenarios-candidatos.json)
       python ferramentas/cenarios.py baixar     -> baixa o escolhido de cada módulo (cenarios-escolha.json: {"livro1:m01": 0, ...})"""
    from PIL import Image
    os.makedirs(SAIDA, exist_ok=True)
    cj = os.path.join(AQUI, 'ferramentas', 'cenarios-candidatos.json')
    ej = os.path.join(AQUI, 'ferramentas', 'cenarios-escolha.json')
    if 'baixar' not in sys.argv:
        tudo = {}
        for livro, mods in Q.items():
            for m, q in mods.items():
                cs, vistos = [], set()
                for qq in [q, ' '.join(q.split()[:2]), q.split()[0]]:
                    for x in candidatos(qq):
                        if x['url'] not in vistos:
                            vistos.add(x['url'])
                            cs.append(x)
                    if len(cs) >= 8:
                        break
                tudo['%s:%s' % (livro, m)] = cs[:12]
                print(livro, m, q, len(tudo['%s:%s' % (livro, m)]))
        json.dump(tudo, open(cj, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        return
    tudo = json.load(open(cj, encoding='utf-8'))
    esc = json.load(open(ej, encoding='utf-8')) if os.path.exists(ej) else {}
    por = {}
    for k, v in tudo.items():
        i = esc.get(k, 0)
        if i is None or i >= len(v):
            continue
        livro, m = k.split(':')
        x = v[i]
        nome = '%s-%s.webp' % (livro, m)
        b = get(x['thumb'], True)
        if not b:
            print('falhou', k)
            continue
        im = Image.open(io.BytesIO(b)).convert('RGB')
        w = 640
        im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        if im.height > 400:
            t = (im.height - 400) // 2
            im = im.crop((0, t, w, t + 400))
        im.save(os.path.join(SAIDA, nome), 'WEBP', quality=76, method=6)
        por.setdefault(livro, []).append(' | '.join([m, nome, limpa(re.sub(r'\.jpe?g$', '', x['titulo'], flags=re.I)), limpa(x['autor']) or '(autor não informado)', x['lic'], x['url']]))
        time.sleep(0.5)
    for livro, ls in por.items():
        open(os.path.join(AQUI, 'dados', livro, '_cenarios.txt'), 'w', encoding='utf-8', newline='\n').write('\n'.join(sorted(ls)) + '\n')


if __name__ == '__main__':
    main()
