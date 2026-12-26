"""Confere as dicas por palavra (toque na palavra = fala e mostra a tradução).
O app junta (1) o vocabulário de cada unidade ([palavras], [apoio], [verbos], [expressoes])
e (2) dados/livroN/_dicas.txt (linhas `palavra | tradução`, que valem mais).
Uso:
  python ferramentas/dicas.py            -> lista as palavras das frases que ainda NÃO têm dica
  python ferramentas/dicas.py livro1     -> só um livro
  python ferramentas/dicas.py --todas    -> mostra também as que já têm
"""
import os, re, sys, collections

AQUI = os.path.dirname(os.path.abspath(__file__))
DADOS = os.path.join(AQUI, '..', 'dados')
VOC = {'palavras', 'apoio', 'verbos', 'expressoes'}
FRA = {'aquecimento', 'frases', 'extras', 'perguntas', 'resumo', 'leitura', 'bate'}


def palavras(t):
    return re.findall(r"[A-Za-zÀ-ÿ]+(?:'[a-z]+)?", t.replace('’', "'"))


def ler_livro(pasta):
    vocab, frases, manual = {}, collections.Counter(), {}
    for f in sorted(os.listdir(pasta)):
        if not f.endswith('.txt'):
            continue
        txt = open(os.path.join(pasta, f), encoding='utf-8').read().replace('\r\n', '\n')
        if f == '_dicas.txt':
            for l in txt.split('\n'):
                if ' | ' in l and not l.startswith('#'):
                    a, b = l.split(' | ', 1)
                    manual[a.strip().lower()] = b.strip()
            continue
        if f.startswith('_'):
            continue
        sec = None
        for l in txt.split('\n'):
            s = l.strip()
            if s.startswith('['):
                sec = s[1:-1]
                continue
            if s.startswith('='):
                sec = None
            if sec in VOC and ' | ' in s:
                en, pt = [x.strip() for x in s.split(' | ')[:2]]
                for e in re.split(r'\s*,\s*', en):
                    e0 = re.sub(r'^to ', '', e.lower())
                    if e0:
                        vocab.setdefault(e0, pt)
                        vocab.setdefault(e.lower(), pt)
            elif sec in FRA and ' | ' in s:
                for w in palavras(s.split(' | ')[0]):
                    frases[w.lower()] += 1
            elif sec == 'dialogo' and s.count(' | ') == 2:
                for w in palavras(s.split(' | ')[1]):
                    frases[w.lower()] += 1
            elif sec == 'modelo' and s.count(' | ') == 3:
                for i in (0, 1):
                    for w in palavras(s.split(' | ')[i]):
                        frases[w.lower()] += 1
            elif s.startswith('ex:') and ' | ' in s:
                for w in palavras(s[3:].split(' | ')[0]):
                    frases[w.lower()] += 1
    return vocab, frases, manual


def main():
    livros = [a for a in sys.argv[1:] if not a.startswith('--')] or sorted(d for d in os.listdir(DADOS) if d.startswith('livro'))
    for livro in livros:
        vocab, frases, manual = ler_livro(os.path.join(DADOS, livro))
        if livro != 'livro1' and os.path.isdir(os.path.join(DADOS, 'livro1')):  # no app as dicas dos livros se juntam
            v1, _f1, m1 = ler_livro(os.path.join(DADOS, 'livro1'))
            for k, x in v1.items(): vocab.setdefault(k, x)
            for k, x in m1.items(): manual.setdefault(k, x)
        faltam = [(w, n) for w, n in frases.most_common() if w not in manual and w not in vocab]
        tem = len(frases) - len(faltam)
        tot = sum(frases.values())
        cob = sum(n for w, n in frases.items() if w in manual or w in vocab)
        print('%s: %d palavras diferentes nas frases, %d com dica, %d faltam (%.1f%% das ocorrências cobertas)' % (livro, len(frases), tem, len(faltam), 100.0 * cob / max(1, tot)))
        if '--todas' in sys.argv:
            for w, n in frases.most_common():
                print('  %-18s %4d  %s' % (w, n, manual.get(w) or vocab.get(w) or '-'))
        else:
            print(' '.join('%s(%d)' % (w, n) for w, n in faltam))


if __name__ == '__main__':
    main()
