"""Confere os ROTEIROS (história + diálogo de cada unidade) e mostra o contexto para escrevê-los.

Os roteiros ficam em dados/<livro>/_roteiro-<arquivo da unidade>.txt (a pasta dados/livro*/ não sobe para o GitHub).

Uso:
  python ferramentas/roteiro.py ctx   livro1/05-z-m05      # o que a unidade ensina, nível, diálogo do livro
  python ferramentas/roteiro.py check livro1/05-z-m05      # confere um roteiro (aceita vários)
  python ferramentas/roteiro.py check livro1               # confere todos os roteiros do livro
  python ferramentas/roteiro.py check all
  python ferramentas/roteiro.py falta                      # lista as unidades que ainda não têm roteiro
Formato: ver roteiros/LEIA-ME.md
"""
import os, re, sys
sys.stdout.reconfigure(encoding='utf-8')
AQUI = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = os.path.join(AQUI, 'dados')
BOOKS = ['livro1', 'livro2']
SECS = ['palavras', 'apoio', 'verbos', 'expressoes', 'aquecimento', 'frases', 'perguntas', 'extras', 'resumo', 'dialogo', 'leitura', 'bate']
VOCAB = ['palavras', 'apoio', 'verbos', 'expressoes']

def tokens(s):
    return re.findall(r"[a-z]+(?:'[a-z]+)?", s.lower().replace('’', "'"))
def anyw(s):
    return re.findall(r"[A-Za-zÀ-ÿ]+(?:['’-][A-Za-zÀ-ÿ]+)*", s)
def strip_md(x):
    x = re.sub(r'\{\{([^|}]*)\|[^}]*\}\}', r'\1', x)
    return x.replace('**', '')
def norm(s):
    return ' '.join(tokens(strip_md(s)))

def load_unit(book, fname):
    u = {'book': book, 'f': fname, 'title': '', 'tipo': 'modulo', 'num': 0, 'secs': {}, 'raw': {}}
    cs = None; les = False; lastk = None
    for raw in open(os.path.join(D, book, fname + '.txt'), encoding='utf-8').read().replace('\r\n', '\n').split('\n'):
        l = raw.strip()
        if l.startswith('# '):
            p = l[2:].split(' | ')
            u['title'] = p[0]
            m = re.match(r'(\w+)\s*(\d*)', p[1]) if len(p) > 1 else None
            if m:
                u['tipo'] = m.group(1)
                u['num'] = int(m.group(2)) if m.group(2) else 0
            continue
        m = re.match(r'^(objetivo|dica|cena|historia|porque|leitura): ?(.*)$', l)
        if m and cs is None and not les and not raw.startswith('  '):
            u['raw'][m.group(1)] = m.group(2); lastk = m.group(1); continue
        if raw.startswith('  ') and lastk and cs is None and not les and not l.startswith('['):
            u['raw'][lastk] += ' ' + l; continue
        if not raw.startswith('  '): lastk = None if not re.match(r'^(objetivo|dica|cena|historia|porque|leitura):', l) else lastk
        if l.startswith('[') and l.endswith(']'):
            cs = l[1:-1]; u['secs'].setdefault(cs, []); continue
        if l.startswith('='):
            cs = None; les = True; continue
        if cs in SECS and ' | ' in l and not raw.startswith('  '):
            u['secs'][cs].append([x.strip() for x in l.split(' | ')])
    return u

def all_units():
    out = []
    for b in BOOKS:
        p = os.path.join(D, b)
        if not os.path.isdir(p): continue
        for f in sorted(os.listdir(p)):
            if f.startswith('_') or not f.endswith('.txt'): continue
            out.append(load_unit(b, f[:-4]))
    return out

def modnum(u):
    m = re.match(r'(\d+)-', u['f'])
    return int(m.group(1)) if m else 0

def nivel_de(u):
    """Nível sugerido: quanto inglês entra nas falas da abertura (1 = quase tudo em português, 5 = quase tudo em inglês)."""
    if u['book'] != 'livro1': return 5
    n = modnum(u)
    return 1 if n <= 2 else 2 if n <= 6 else 3 if n <= 12 else 4 if n <= 19 else 5
BANDA = {1: (10, 45), 2: (30, 60), 3: (50, 80), 4: (70, 95), 5: (85, 100)}

def taught_upto(units, i):
    T = set()
    for u in units[:i + 1]:
        for s in VOCAB:
            for r in u['secs'].get(s, []):
                for c in (r[:1] + ([r[2]] if s == 'verbos' and len(r) > 2 else [])):
                    for w in tokens(strip_md(c)): T.add(w)
    return T
def appeared_upto(units, i):
    A = set()
    for u in units[:i + 1]:
        for s in SECS:
            if s in ('leitura', 'bate', 'dialogo'):
                for r in u['secs'].get(s, []):
                    if r and r[0] != '---':
                        for w in tokens(strip_md(r[1] if s == 'dialogo' else r[0])): A.add(w)
            else:
                for r in u['secs'].get(s, []):
                    for w in tokens(strip_md(r[0])): A.add(w)
    return A
def stems(w):
    out = {w}
    for suf in ('s', 'es', 'ed', 'd', 'ing', "'s"):
        if w.endswith(suf): out.add(w[:-len(suf)])
    if w.endswith('ies'): out.add(w[:-3] + 'y')
    if w.endswith('ied'): out.add(w[:-3] + 'y')
    if w.endswith('ing'): out.add(w[:-3] + 'e')
    if len(w) > 4 and w[-1] == w[-2]: out.add(w[:-1])
    if w.endswith('ing') and len(w) > 5 and w[-4] == w[-5]: out.add(w[:-4])
    if w.endswith('ed') and len(w) > 4 and w[-3] == w[-4]: out.add(w[:-3])
    return out
ALWAYS = set("a an the".split())

def find(units, ref):
    book, name = ref.split('/')
    for i, u in enumerate(units):
        if u['book'] == book and (u['f'] == name or u['f'].startswith(name)):
            return i
    raise SystemExit('unidade não encontrada: ' + ref)

# ---------------------------------------------------------------- leitura do roteiro
KEYS = {'bu', 'cena', 'elenco', 'repare', 'novo', 'ask', 'sua-vez'}
def parse(text):
    r = {'title': '', 'nivel': None, 'chars': {}, 'livro': {}, 'permitir': set(), 'sec': {}, 'erros': [], 'avisos': []}
    cur = None
    for n, raw in enumerate(text.replace('\r\n', '\n').split('\n'), 1):
        l = raw.strip()
        if not l or l.startswith('//'): continue
        if l.startswith('# '):
            r['title'] = l[2:]; continue
        m = re.match(r'^nivel: ?(\d)$', l)
        if m: r['nivel'] = int(m.group(1)); continue
        if l.startswith('@personagem'):
            p = [x.strip() for x in l[len('@personagem'):].split(' | ')]
            if len(p) != 3 or not re.match(r'^[a-z]+$', p[0]): r['erros'].append((n, '@personagem precisa de: id (letras minúsculas) | Nome | papel')); continue
            r['chars'][p[0]] = {'nome': p[1], 'papel': p[2], 'fala': 0}; continue
        if l.startswith('@livro'):
            for par in l[len('@livro'):].split(';'):
                if '=' in par:
                    a, b = par.split('=', 1); r['livro'][a.strip()] = b.strip()
            continue
        if l.startswith('@permitir'):
            for w in re.split(r'[,;\s]+', l[len('@permitir'):].strip()):
                if w: r['permitir'].add(w.lower())
            continue
        if l[0] == '[' and l[-1] == ']':
            cur = l[1:-1]; r['sec'][cur] = []; continue
        m = re.match(r'^([a-z][a-z-]*):\s*(.*)$', l)
        if not m or cur is None:
            r['erros'].append((n, 'linha sem tipo ou fora de [abertura]/[conversa]: ' + l[:60])); continue
        k, rest = m.group(1), m.group(2)
        if k not in KEYS and k not in r['chars']:
            r['erros'].append((n, 'tipo desconhecido "%s" (personagem não declarado?)' % k)); continue
        r['sec'][cur].append({'n': n, 'k': k, 'f': [x.strip() for x in rest.split(' | ')] if rest else []})
    return r

def en_segments(s):
    return re.findall(r'\[\[(.+?)\]\]', s)
def split_mix(s):
    """devolve (palavras em inglês, palavras fora do [[ ]])"""
    en = sum(len(anyw(x)) for x in en_segments(s))
    out = len(anyw(re.sub(r'\[\[.+?\]\]', ' ', s)))
    return en, out

def check(units, i, text, verbose=True):
    u = units[i]; R = parse(text); E = list(R['erros']); W = list(R['avisos'])
    ok_chars = R['chars']
    niv = R['nivel'] or 0
    esp = nivel_de(u)
    if not niv: E.append((0, 'falta "nivel: N" (1 a 5); sugerido para esta unidade: %d' % esp))
    elif niv != esp: E.append((0, 'nivel %d, mas o sugerido para esta unidade é %d' % (niv, esp)))
    if 'voce' not in ok_chars: E.append((0, 'falta o personagem "voce" (@personagem voce | Você | papel)'))
    elif ok_chars['voce']['nome'] != 'Você': E.append((0, 'o personagem voce deve se chamar "Você"'))
    if not (2 <= len(ok_chars) <= 4): E.append((0, 'use de 2 a 4 personagens (tem %d)' % len(ok_chars)))
    for k, c in ok_chars.items():
        if not c['papel'] or len(c['papel']) > 28: E.append((0, 'papel de %s vazio ou longo demais (até 28 letras)' % k))
    if 'abertura' not in R['sec']: E.append((0, 'falta a seção [abertura]'))
    eh_modulo = u['tipo'] == 'modulo'
    if eh_modulo and 'conversa' not in R['sec']: E.append((0, 'módulo precisa da seção [conversa]'))
    if not eh_modulo and 'conversa' in R['sec']: E.append((0, 'unidade de gramática só tem [abertura]'))
    T = taught_upto(units, i); A = appeared_upto(units, i)
    nomes = set()
    for c in ok_chars.values():
        for w in tokens(c['nome']): nomes.add(w)
    base = set(ALWAYS) | nomes | R['permitir']
    if len(R['permitir']) > 8: E.append((0, '@permitir tem mais de 8 palavras'))
    def ok_word(w):
        return w in base or bool(stems(w) & T) or bool(stems(w) & A)
    en_total = set(); ratio = {}
    stat = {}
    for sname, beats in R['sec'].items():
        if sname not in ('abertura', 'conversa'): E.append((0, 'seção desconhecida [%s]' % sname)); continue
        nint = 0; run = 0; maxrun = 0; en_w = 0; pt_w = 0; nl = 0
        if beats and beats[0]['k'] not in ('bu', 'cena'): E.append((beats[0]['n'], 'comece com bu: ou cena:'))
        seen_elenco = False; seen_char = False
        for b in beats:
            k, f, n = b['k'], b['f'], b['n']
            allt = ' | '.join(f)
            if '[[' in allt and allt.count('[[') != allt.count(']]'): E.append((n, 'colchetes [[ ]] desbalanceados'))
            for seg in en_segments(allt):
                for w in tokens(seg):
                    en_total.add(w)
                    if not ok_word(w): E.append((n, 'palavra em inglês ainda não ensinada: "%s" (em "%s")' % (w, seg[:50])))
            interativo = k in ('ask', 'sua-vez')
            if interativo: nint += 1; run = 0
            else: run += 1; maxrun = max(maxrun, run)
            if k == 'bu' or k == 'cena':
                if len(f) != 1 or not f[0]: E.append((n, '%s: precisa de 1 texto' % k))
                elif len(f[0]) > 240: E.append((n, '%s: texto longo demais (%d letras, máx. 240). Divida em dois balões' % (k, len(f[0]))))
            elif k == 'elenco':
                seen_elenco = True
                if f: E.append((n, 'elenco: não leva texto'))
            elif k == 'repare':
                if len(f) != 2 or not f[0] or not f[1]: E.append((n, 'repare: título | texto'))
                elif len(f[1]) > 260: E.append((n, 'repare: texto longo demais (máx. 260)'))
            elif k == 'novo':
                if len(f) != 1 or not f[0]: E.append((n, 'novo: item1; item2; ...'))
                else:
                    its = [x.strip().lower() for x in f[0].split(';') if x.strip()]
                    voc = set()
                    for s in VOCAB:
                        for r in u['secs'].get(s, []): voc.add(r[0].lower())
                    for it in its:
                        if it not in voc: E.append((n, 'novo: "%s" não está em [palavras]/[apoio]/[verbos]/[expressoes] desta unidade' % it))
                        for w in tokens(it): en_total.add(w)
                    if not (1 <= len(its) <= 4): E.append((n, 'novo: de 1 a 4 itens por vez'))
            elif k == 'ask':
                if len(f) not in (4, 5): E.append((n, 'ask: pergunta | certa | errada | errada [| errada]'))
                elif len(set(x.lower() for x in f[1:])) != len(f[1:]): E.append((n, 'ask: opções repetidas'))
            elif k == 'sua-vez':
                if 'voce' in ok_chars: ok_chars['voce']['fala'] += 1
                if len(f) != 5: E.append((n, 'sua-vez: situação | certa | errada | errada | tradução da certa'))
                else:
                    if '[[' not in f[1]: E.append((n, 'sua-vez: a opção certa precisa ter inglês dentro de [[ ]]'))
                    if len(set(x.lower() for x in f[1:4])) != 3: E.append((n, 'sua-vez: opções repetidas'))
                    if '[[' in f[4]: E.append((n, 'sua-vez: a tradução (5º campo) não leva [[ ]]'))
            else:  # fala de personagem
                ok_chars[k]['fala'] += 1; nl += 1
                if not seen_elenco and sname == 'abertura': E.append((n, 'a 1ª fala só pode vir depois do beat "elenco:"'))
                if not f or not f[0]: E.append((n, '%s: fala vazia' % k)); continue
                if len(f[0]) > 170: E.append((n, '%s: fala longa demais (%d letras, máx. 170)' % (k, len(f[0]))))
                if '[[' in f[0]:
                    if len(f) != 2 or not f[1]: E.append((n, '%s: fala com inglês precisa da tradução inteira em português (2º campo)' % k))
                    elif '[[' in f[1]: E.append((n, '%s: a tradução não leva [[ ]]' % k))
                e, p = split_mix(f[0]); en_w += e; pt_w += p
        if maxrun > 7: E.append((0, '[%s]: mais de 7 beats seguidos sem pergunta (ask/sua-vez)' % sname))
        mn = {'abertura': 2, 'conversa': 3}[sname]
        if nint < mn: E.append((0, '[%s]: precisa de pelo menos %d perguntas/sua-vez (tem %d)' % (sname, mn, nint)))
        lim = {'abertura': (20, 45), 'conversa': (12, 60)}[sname]
        if not (lim[0] <= len(beats) <= lim[1]): E.append((0, '[%s]: %d beats; o certo é entre %d e %d' % (sname, len(beats), lim[0], lim[1])))
        if sname == 'abertura':
            if not seen_elenco: E.append((0, '[abertura]: falta o beat "elenco:" (apresenta quem é quem)'))
            tot = en_w + pt_w
            pc = round(100 * en_w / tot) if tot else 0
            ratio[sname] = pc
            if niv in BANDA and tot:
                a, b = BANDA[niv]
                if not (a <= pc <= b): E.append((0, '[abertura]: %d%% das palavras das falas estão em inglês; para o nível %d o certo é entre %d%% e %d%%' % (pc, niv, a, b)))
        stat[sname] = (len(beats), nint, nl)
    for k, c in ok_chars.items():
        if c['fala'] == 0: E.append((0, 'personagem %s nunca fala' % k))
    # diálogo do livro: todas as falas, na ordem, sem mudar uma letra
    book = u['secs'].get('dialogo', [])
    if book and 'conversa' in R['sec']:
        mp = R['livro']
        spk = sorted(set(r[0] for r in book))
        for s in spk:
            if s not in mp: E.append((0, '@livro precisa mapear "%s" (fala do livro) para um personagem: @livro %s=id' % (s, s)))
            elif mp[s] not in ok_chars: E.append((0, '@livro: personagem "%s" não existe' % mp[s]))
        pos = 0; beats = R['sec']['conversa']
        for r in book:
            idc = mp.get(r[0]); found = False
            while pos < len(beats):
                b = beats[pos]; pos += 1
                sp = b['k'] if b['k'] != 'sua-vez' else 'voce'
                tx = (b['f'][1] if b['k'] == 'sua-vez' and len(b['f']) > 1 else (b['f'][0] if b['f'] else ''))
                if sp == idc and norm(' '.join(en_segments(tx))) == norm(r[1]) and not re.sub(r'\[\[.+?\]\]', '', tx).strip(' .,!?;:'):
                    found = True; break
            if not found:
                E.append((0, 'falta na [conversa], na ordem do livro, a fala inteira em inglês de %s: "%s" (a fala precisa ser só [[...]], igual ao livro)' % (r[0], r[1][:60]))); break
    elif book and 'conversa' not in R['sec']:
        pass
    # vocabulário da unidade que aparece na história (aviso)
    voc = []
    for s in VOCAB:
        for r in u['secs'].get(s, []):
            voc.append(r[0])
    vistos = 0; falt = []
    for v in voc:
        ws = tokens(v)
        if ws and all(w in en_total or any(x in en_total for x in stems(w)) for w in ws): vistos += 1
        else: falt.append(v)
    cob = round(100 * vistos / len(voc)) if voc else 100
    if cob < 40: E.append((0, 'só %d%% do vocabulário da unidade aparece na história (mínimo 40%%). Faltam: %s' % (cob, ', '.join(falt[:25]))))
    elif cob < 60: W.append((0, '%d%% do vocabulário aparece na história. Faltam: %s' % (cob, ', '.join(falt[:25]))))
    return E, W, {'ratio': ratio, 'cob': cob, 'stat': stat, 'faltam': falt, 'niv': niv}

def show(units, ref):
    i = find(units, ref); u = units[i]
    p = os.path.join(D, u['book'], '_roteiro-' + u['f'] + '.txt')
    if not os.path.exists(p):
        print('SEM ROTEIRO  %s/%s' % (u['book'], u['f'])); return 1
    E, W, S = check(units, i, open(p, encoding='utf-8').read())
    print('%s %s/%s  nível %s  inglês nas falas da abertura: %s%%  vocabulário na história: %d%%  beats(abertura/conversa): %s' % (
        'ERRO' if E else 'ok  ', u['book'], u['f'], S['niv'], S['ratio'].get('abertura', '-'), S['cob'], {k: v[0] for k, v in S['stat'].items()}))
    for n, m in E: print('   ERRO linha %s: %s' % (n or '-', m))
    for n, m in W: print('   aviso linha %s: %s' % (n or '-', m))
    return 1 if E else 0

def ctx(units, ref):
    i = find(units, ref); u = units[i]; T = taught_upto(units, i); A = appeared_upto(units, i)
    prev = taught_upto(units, i - 1) if i else set()
    print('=== %s/%s | %s | %s %s' % (u['book'], u['f'], u['title'], u['tipo'], u['num'] or ''))
    print('NÍVEL a usar:', nivel_de(u), ' (banda de inglês nas falas da abertura: %d%% a %d%%)' % BANDA[nivel_de(u)])
    for k in ('objetivo', 'cena', 'historia', 'dica', 'porque'):
        if u['raw'].get(k): print('%s: %s' % (k, u['raw'][k]))
    for s in VOCAB:
        rows = u['secs'].get(s, [])
        if rows: print('[%s] %s' % (s, '; '.join(r[0] + ' = ' + r[1] + (' (passado ' + r[2] + ')' if s == 'verbos' and len(r) > 2 else '') for r in rows)))
    if u['secs'].get('dialogo'):
        print('[dialogo do livro] (vai inteiro e na ordem na [conversa])')
        for r in u['secs']['dialogo']: print('   %s | %s | %s' % (r[0], r[1], r[2] if len(r) > 2 else ''))
    if u['secs'].get('leitura'):
        print('[leitura do livro] (texto que o aluno lê neste módulo; use o assunto)')
        for r in u['secs']['leitura'][:8]:
            if r[0] != '---': print('   ' + r[0])
    print('[aquecimento] ' + ' // '.join(r[0] for r in u['secs'].get('aquecimento', [])[:10]))
    print('[frases] ' + ' // '.join(r[0] for r in u['secs'].get('frases', [])[:6]))
    new = sorted(w for w in A if w not in set(prev))
    print('Palavras de inglês que o aluno JÁ VIU até aqui (podem entrar em [[ ]]): %d no total. Novas nesta unidade: %s' % (len(T | A), ', '.join(sorted((T | A) - appeared_upto(units, i - 1) - prev) if i else sorted(T | A))))
    print('Para ver a lista completa: python ferramentas/roteiro.py permitidas %s/%s' % (u['book'], u['f']))
    lic = [l['kind'] + ': ' + l['titulo'] for l in []]
    return 0

def main():
    units = all_units()
    if len(sys.argv) < 2: print(__doc__); return 0
    cmd = sys.argv[1]
    if cmd == 'ctx':
        for a in sys.argv[2:]: ctx(units, a)
    elif cmd == 'permitidas':
        i = find(units, sys.argv[2]); print(' '.join(sorted(taught_upto(units, i) | appeared_upto(units, i) | ALWAYS)))
    elif cmd == 'check':
        refs = []
        for a in sys.argv[2:]:
            if a == 'all': refs += ['%s/%s' % (u['book'], u['f']) for u in units]
            elif '/' not in a: refs += ['%s/%s' % (u['book'], u['f']) for u in units if u['book'] == a]
            else: refs.append(a)
        bad = 0; falta = 0
        for r in refs:
            p = os.path.join(D, r.split('/')[0], '_roteiro-' + units[find(units, r)]['f'] + '.txt')
            if not os.path.exists(p) and len(refs) > 1 and sys.argv[2] in ('all',) or (not os.path.exists(p) and '/' not in sys.argv[2]):
                falta += 1; continue
            bad += show(units, r)
        print('--- %d com erro; %d sem roteiro' % (bad, falta))
        return 1 if bad else 0
    elif cmd == 'falta':
        for u in units:
            if not os.path.exists(os.path.join(D, u['book'], '_roteiro-' + u['f'] + '.txt')):
                print('%s/%s' % (u['book'], u['f']))
    return 0

if __name__ == '__main__':
    sys.exit(main())
