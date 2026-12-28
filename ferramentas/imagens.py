"""Liga cada carta (verbo, palavra, expressão) a um pictograma do ARASAAC e baixa os desenhos.

Uso:  python ferramentas/imagens.py            (busca e baixa o que falta)
      python ferramentas/imagens.py --refazer   (ignora o que já foi decidido)

Saída:
  dados/<livro>/_imagens.txt   "inglês | id"   (fica só neste PC, como o resto de dados/)
  docs/img/p/<id>.webp          desenho pequeno (192 px) que vai para o site
  ferramentas/imagens-revisao.tsv   palavra, id, palavra-chave achada (para conferir)

Pictogramas: ARASAAC (https://arasaac.org), autor Sergio Palao, Governo de Aragão,
licença CC BY-NC-SA 4.0 (uso não comercial, com crédito). O crédito aparece no app.
"""
import io, json, os, re, sys, time, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
sys.stdout.reconfigure(encoding='utf-8')
AQUI = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DADOS = os.path.join(AQUI, 'dados')
SAIDA = os.path.join(AQUI, 'docs', 'img', 'p')
CACHE = os.path.join(AQUI, 'ferramentas', '.cache-arasaac')
API = 'https://api.arasaac.org/v1/pictograms/en/bestsearch/'
PNG = 'https://static.arasaac.org/pictograms/%d/%d_300.png'
SECS = ['verbos', 'palavras', 'apoio', 'expressoes']
UA = {'User-Agent': 'falo-english-estudo/1.0 (uso pessoal, estudo)'}


def strip(x):
    x = re.sub(r'\{\{([^|}]*)\|[^}]*\}\}', r'\1', x)
    return x.replace('**', '').strip()


def itens(livro):
    pasta = os.path.join(DADOS, livro)
    vistos, out = set(), []
    for f in sorted(os.listdir(pasta)):
        if f.startswith('_') or not f.endswith('.txt'):
            continue
        cs = None
        for raw in open(os.path.join(pasta, f), encoding='utf-8').read().replace('\r\n', '\n').split('\n'):
            l = raw.strip()
            if l.startswith('[') and l.endswith(']'):
                cs = l[1:-1]
                continue
            if l.startswith('=') or l.startswith('#'):
                cs = None
                continue
            if cs in SECS and ' | ' in l and not raw.startswith('  '):
                p = [strip(x) for x in l.split(' | ')]
                k = p[0].lower()
                if k and k not in vistos:
                    vistos.add(k)
                    out.append((p[0], p[1] if len(p) > 1 else '', cs))
    return out


def consultas(en):
    """textos a tentar na busca, do mais exato ao mais solto"""
    t = en.lower().strip().rstrip('.?!')
    q = [t]
    t2 = re.sub(r'^(to|a|an|the) ', '', t)
    if t2 != t:
        q.append(t2)
    t3 = re.sub(r'^(to |a |an |the )?(my|your|his|her|our|their|some|any) ', '', t2)
    if t3 != t2:
        q.append(t3)
    ws = t2.split()
    if len(ws) > 2:
        q.append(' '.join(ws[-2:]))
        q.append(ws[-1])
    if len(ws) == 2:
        q.append(ws[-1])
    return list(dict.fromkeys(q))


def get(url, binario=False, tentativas=2):
    for i in range(tentativas):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=12) as r:
                d = r.read()
                return d if binario else json.loads(d.decode('utf-8'))
        except Exception as e:
            if i == tentativas - 1:
                return None
            time.sleep(1 + i)


def buscar(en):
    os.makedirs(CACHE, exist_ok=True)
    cf = os.path.join(CACHE, re.sub(r'[^a-z0-9]+', '_', en.lower())[:80] + '.json')
    if os.path.exists(cf):
        return json.load(open(cf, encoding='utf-8'))
    achado = None
    for q in consultas(en):
        r = get(API + urllib.parse.quote(q))
        time.sleep(0.05)
        if not isinstance(r, list):
            continue
        r = [x for x in r if not x.get('violence') and not x.get('sex')]
        if r:
            x = r[0]
            kw = [k['keyword'] for k in x.get('keywords', [])][:3]
            achado = {'id': x['_id'], 'q': q, 'kw': kw, 'cat': x.get('categories', [])[:3]}
            break
    json.dump(achado, open(cf, 'w', encoding='utf-8'), ensure_ascii=False)
    return achado


def baixar(i):
    destino = os.path.join(SAIDA, '%d.webp' % i)
    if os.path.exists(destino):
        return True
    from PIL import Image
    b = get(PNG % (i, i), True)
    if not b:
        return False
    im = Image.open(io.BytesIO(b)).convert('RGBA')
    im.thumbnail((192, 192), Image.LANCZOS)
    im.save(destino, 'WEBP', quality=82, method=6)
    return True


def main():
    os.makedirs(SAIDA, exist_ok=True)
    refazer = '--refazer' in sys.argv
    rev = []
    for livro in sorted(os.listdir(DADOS)):
        if not os.path.isdir(os.path.join(DADOS, livro)) or livro.startswith('_'):
            continue
        its = itens(livro)
        print(livro, len(its), 'itens')
        with ThreadPoolExecutor(14) as ex:
            res = list(ex.map(lambda x: buscar(x[0]), its))
        ids = sorted({r['id'] for r in res if r})
        with ThreadPoolExecutor(14) as ex:
            ok = dict(zip(ids, ex.map(baixar, ids)))
        linhas = []
        for (en, pt, cs), r in zip(its, res):
            if r and ok.get(r['id']):
                linhas.append('%s | %d' % (en, r['id']))
                rev.append('\t'.join([livro, cs, en, pt, str(r['id']), '/'.join(r['kw']), r['q']]))
        # o que o autor já corrigiu a mão (linhas começando com "=") é mantido
        arq = os.path.join(DADOS, livro, '_imagens.txt')
        mao = []
        if os.path.exists(arq) and not refazer:
            mao = [l for l in open(arq, encoding='utf-8').read().split('\n') if l.startswith('=')]
        open(arq, 'w', encoding='utf-8', newline='\n').write('\n'.join(linhas + mao) + '\n')
        print('  com desenho: %d de %d; desenhos distintos: %d' % (len(linhas), len(its), len(ids)))
    open(os.path.join(AQUI, 'ferramentas', 'imagens-revisao.tsv'), 'w', encoding='utf-8').write('\n'.join(rev) + '\n')


if __name__ == '__main__':
    main()
