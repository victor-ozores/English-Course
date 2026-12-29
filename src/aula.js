/* ===== AULA ANIMADA (29/12/2026) =====
   Motor único de "conversa que aparece aos poucos" (runStory). Serve para:
   - a abertura de cada módulo (entra sozinha na primeira vez): cena, diálogo com as frases do livro e perguntas;
   - as etapas Verbos / Palavras / Expressões: a palavra entra animada, depois a pessoa responde (ensina 4, pergunta 4);
   - as Regras (storyBeats em app.js).
   Nenhum item do livro some: as aulas usam deckOf/catPlan (os mesmos itens das cartas antigas). */
function pickN(a, n) { return a[Math.abs(n) % a.length]; }
function narrateSimple(text) {
  var out = [];
  String(text || '').replace(/\n/g, ' ').split(/(\{\{.+?\}\})/).forEach(function (part) {
    var m = part.match(/^\{\{(.+?)\|(.+?)\}\}$/);
    if (m) { out.push({ t: 'chat', en: cleanMd(m[1]), pt: cleanMd(m[2]), side: 'r', seed: 'prof' }); return; }
    var tx = part.replace(/^[\s,.;:]+/, '').trim();
    if (words(tx.replace(/[^A-Za-zÀ-ÿ' ]/g, ' ')).length < 3) return;
    splitBubbles(tx).forEach(function (x) { out.push({ t: 'say', x: x }); });
  });
  return out;
}

/* ---------- peças visuais ---------- */
function heroNode(b) {
  var u = b.u, sc = sceneImg(u), m = mascot(70, 'cheer');
  var n = h('div', { class: 'shero in' }, sc, h('div', { class: 'shrow' }, m, h('div', { style: 'min-width:0' }, h('span', { class: 'shk' }, uLabel(u) + (b.sub ? ' · ' + b.sub : '')), h('h1', null, u.titulo))), b.count ? h('div', { class: 'shcount' }, b.count) : null);
  setTimeout(function () { hop(m); }, 400);
  return n;
}
function smallPic(c, size) {
  var pic = picOf(c.en), img = cardEmo(c.en);
  if (pic) { var im = h('img', { src: pic, alt: '', draggable: 'false' }); var w = h('span', { class: 'spic' }, im); im.onerror = function () { w.replaceChildren(img && nPict(img) === 1 ? emoNode(img) : ''); }; return w; }
  if (img && nPict(img) === 1) return h('span', { class: 'spic' }, emoNode(img));
  return null;
}
function bigPic(c) {
  var pic = picOf(c.en), img = cardEmo(c.en), n;
  if (pic) { var im = h('img', { src: pic, alt: '', draggable: 'false' }); n = h('div', { class: 'swimg pic' }, im); im.onerror = function () { n.replaceChildren(img ? emoNode(img) : mascot(86, 'think')); }; return n; }
  if (img && nPict(img) > 1) return h('div', { class: 'swimg duo' }, castFor(c.en, 78, 'happy'), h('span', { class: 'fbub', 'aria-hidden': 'true' }, emoNode(img)));
  if (img) return h('div', { class: 'swimg' }, emoNode(img));
  return h('div', { class: 'swimg noimg' }, mascot(86, 'think'));
}
function wordNode(c) {
  var kind = c.verb ? 'verbo' : c.cat === 'expressoes' ? 'expressão' : 'palavra', ex = exampleFor(c);
  var sp = h('button', { type: 'button', class: 'swsp', 'aria-label': 'Ouvir', onclick: function () { speak(c.en); } }, ico('spk', 24));
  var slow = h('button', { type: 'button', class: 'swsp slow', 'aria-label': 'Ouvir devagar', onclick: function () { speak(c.en, 0.5); } }, emoNode('🐢'));
  var pic = bigPic(c);
  var n = h('div', { class: 'sword in' }, h('div', { class: 'swk' }, kind), pic,
    h('div', { class: 'swrow' }, h('div', { class: 'swen' }, sentEl(c.en)), sp, slow),
    h('div', { class: 'swpt' }, ptEl(c.pt, c.en, { whole: true })),
    c.past ? h('button', { type: 'button', class: 'swpast', onclick: function () { speak(c.past); } }, 'passado: ', h('b', null, c.past), ico('spk', 16)) : null,
    ex ? h('div', { class: 'swex' }, h('div', { class: 'swex1' }, sentEl(ex[0])), h('div', { class: 'swex2' }, ptEl(ex[1], ex[0]))) : null);
  setTimeout(function () { if (n.isConnected) { speak(c.en); hop(pic); } }, 450);
  return n;
}
function chipsNode(b) {
  var box = h('div', { class: 'schipsbox in' }, h('div', { class: 'sik' }, b.title || 'No caminho de hoje'), h('div', { class: 'schips2' }));
  b.items.forEach(function (it, i) { var c = h('span', { class: 'schip2 c' + (i % 5), style: 'animation-delay:' + (i * 0.12) + 's' }, h('b', null, it[0]), ' ' + it[1]); box.lastChild.append(c); });
  return box;
}
function partNode(b) {
  var d = h('div', { class: 'spart in' });
  for (var k = 0; k < b.n; k++) d.append(h('i', { class: k < b.i ? 'on' : k === b.i ? 'cur' : '' }));
  d.append(h('span', null, b.label || ('Parte ' + (b.i + 1) + ' de ' + b.n)));
  return d;
}

/* ---------- motor ---------- */
function runStory(o) {
  var beats = o.beats, i = 0, busy = false, needAns = false, fin = false, lockUntil = 0, lastY = window.scrollY || 0, timer = null, paused = false, streak = 0;
  var list = h('div', { class: 'story' }), prog = bar(0, 1), lab = h('span', { class: 'small' }, o.sub || 'Role ou toque em Continuar');
  var cont = h('button', { type: 'button', class: 'scont' }, h('span', null, 'Continuar'), ico('chevR', 18));
  var pbtn = o.auto ? h('button', { type: 'button', class: 'spause' }, 'Pausar') : null;
  var ctx = {
    beats: beats,
    insertNext: function (bs) { beats.splice.apply(beats, [i, 0].concat(bs)); paint(); },
    insertBefore: function (mark, bs) { var k = beats.indexOf(mark); if (k < 0) k = i; beats.splice.apply(beats, [k, 0].concat(bs)); paint(); },
    append: function (bs) { [].push.apply(beats, bs); paint(); },
    clear: function () { list.replaceChildren(); window.scrollTo(0, 0); },
    add: function (n) { list.append(n); }
  };
  function paint() { prog.firstChild.style.width = Math.round(100 * Math.min(i, beats.length) / Math.max(1, beats.length)) + '%'; }
  function typing() { return h('div', { class: 'sb l typing in' }, h('span', { class: 'sav' }, mascot(38, 'think')), h('div', { class: 'bub2' }, h('i'), h('i'), h('i'))); }
  function goOn() { lockUntil = Date.now() + 1000; setTimeout(function () { window.scrollTo({ top: document.documentElement.scrollHeight, behavior: reduced() ? 'auto' : 'smooth' }); }, 30); }
  function delayOf(grp) { var n = 600; grp.forEach(function (b) { n += b.t === 'say' ? 700 + String(b.x || '').length * 34 : b.t === 'chat' ? 1700 : b.t === 'hero' ? 2400 : b.t === 'chips' ? 2600 : 800; }); return Math.min(5200, n); }
  function sched(ms) { clearTimeout(timer); if (o.auto && !paused && !needAns && !fin) timer = setTimeout(function () { next(false); }, ms); }
  function block() { needAns = true; cont.style.display = 'none'; clearTimeout(timer); }
  function unblock() { needAns = false; cont.style.display = ''; cont.disabled = false; goOn(); sched(1300); }
  var GOOD = ['Isso aí!', 'Perfeito!', 'Mandou bem!', 'Exato!', 'É isso!', 'Muito bem!'];
  function addAsk(b) {
    var gh = mascot(44, 'think'), res = h('div', { class: 'sres' }), opts = h('div', { class: 'sopts' + (b.grid ? ' grid' : '') }), n = 0;
    var box = h('div', { class: 'sask in' }, h('div', { class: 'saskh' }, gh, h('div', { class: 'sik' }, b.kicker || 'Sua vez!')), b.prompt ? (typeof b.prompt === 'string' ? h('div', { class: 'sqq' }, rich(b.prompt)) : b.prompt) : null);
    block();
    shuffle(b.opts).forEach(function (op) {
      var bt = h('button', { type: 'button', class: 'sopt' + (op.node ? ' simg' : '') }, op.node || op.label);
      bt.onclick = function () {
        if (n++) return;
        [].forEach.call(opts.children, function (x) { x.disabled = true; });
        [].forEach.call(opts.children, function (x) { if (x._ok) x.classList.add('right'); });
        if (!op.ok) bt.classList.add('wrong');
        setMood(gh, op.ok ? 'cheer' : 'sad'); hop(gh); sfx(op.ok ? 'ok' : 'bad'); if (op.ok) buzz(15);
        streak = op.ok ? streak + 1 : 0; if (op.ok && streak % 3 === 0) boom({ particleCount: 36, spread: 70, origin: { y: 0.75 } });
        var ans = b.answerText || '';
        res.replaceChildren(h('div', { class: 'sfb ' + (op.ok ? 'ok' : 'bad') }, ico(op.ok ? 'check' : 'x', 18), h('span', null, op.ok ? pickN(GOOD, list.children.length) : (ans ? 'Quase! Resposta: ' : 'Quase!'), ans && !op.ok ? h('b', null, ans) : null)));
        if (b.speakRight) speak(b.speakRight);
        if (b.onAnswer) b.onAnswer(!!op.ok, ctx);
        setTimeout(unblock, op.ok ? 500 : 900);
      };
      bt._ok = !!op.ok; opts.append(bt);
    });
    box.append(opts, res); list.append(box);
    if (b.speakOnShow) setTimeout(function () { if (box.isConnected) speak(b.speakOnShow); }, 400);
  }
  function askFromQuiz(b) {
    var q = b.q, fill = String(q.q).replace(/___/g, q.a).replace(/^[^:]*:\s*/, '');
    addAsk({ kicker: 'Teste rápido', prompt: q.q, opts: q.opts.map(function (x) { return { label: x, ok: x === q.a }; }), answerText: q.a, speakRight: fill });
  }
  function show1(b) {
    var n = null;
    if (b.cta) cont.firstChild.textContent = b.cta;
    if (b.t === 'quiz') return askFromQuiz(b);
    if (b.t === 'ask') return addAsk(b);
    if (b.t === 'fn') { n = b.fn(ctx); if (n) list.append(n); return; }
    if (b.t === 'part') { if (b.clear) ctx.clear(); list.append(partNode(b)); return; }
    if (b.t === 'hero') n = heroNode(b);
    else if (b.t === 'word') n = wordNode(b.c);
    else if (b.t === 'chips') n = chipsNode(b);
    else n = storyNode(b);
    if (n) { n.classList.add('in'); list.append(n); }
  }
  function next(fast) {
    if (busy || needAns || fin) return;
    clearTimeout(timer);
    if (i >= beats.length) { end(); return; }
    var grp = [beats[i++]];
    var plain = { say: 1, title: 1, idea: 1, formula: 1, chat: 1 };
    while (grp.length < 3 && beats[i] && plain[grp[0].t] && beats[i].t !== 'quiz') {
      var a = grp[grp.length - 1], b2 = beats[i], ok = false;
      if (a.t === 'title') ok = !!plain[b2.t];
      else if (a.t === 'idea') ok = b2.t === 'formula';
      else if (a.t === 'formula') ok = b2.t === 'chat' && b2.seed === 'prof';
      else if (a.t === 'chat' && a.seed === 'prof') ok = b2.t === 'chat' && b2.seed === 'prof' && grp.length < 2;
      else if (a.t === 'say') ok = b2.t === 'say' && (a.x + b2.x).length < 230;
      if (!ok) break; grp.push(beats[i++]);
    }
    var needType = !fast && !reduced() && (grp[0].t === 'say' || grp[0].t === 'chat');
    busy = true; cont.disabled = true;
    var tp = null; if (needType) { tp = typing(); list.append(tp); goOn(); }
    setTimeout(function () {
      if (tp) tp.remove();
      cont.firstChild.textContent = 'Continuar';
      grp.forEach(show1); busy = false; if (!needAns) cont.disabled = false; paint();
      if (i >= beats.length && !grp.some(function (x) { return x.cta; })) cont.firstChild.textContent = o.last || 'Terminar';
      goOn(); sched(delayOf(grp));
    }, needType ? 650 : 0);
  }
  function end() {
    fin = true; cont.remove(); clearTimeout(timer); if (pbtn) pbtn.remove();
    var fim = o.end ? o.end(ctx) : null;
    if (fim) { fim.classList.add('in'); list.append(fim); }
    prog.firstChild.style.width = '100%';
    setTimeout(function () { window.scrollTo({ top: document.documentElement.scrollHeight, behavior: reduced() ? 'auto' : 'smooth' }); }, 30);
  }
  cont.onclick = function () { next(true); };
  if (pbtn) pbtn.onclick = function () { paused = !paused; pbtn.textContent = paused ? 'Seguir' : 'Pausar'; if (paused) clearTimeout(timer); else sched(300); };
  function onScroll() {
    if (!document.body.contains(list)) { window.removeEventListener('scroll', onScroll); clearTimeout(timer); return; }
    var y = window.scrollY || 0, down = y > lastY + 4; lastY = y;
    if (!down || Date.now() < lockUntil || busy || needAns || fin || o.auto) return;
    if (window.innerHeight + y >= document.documentElement.scrollHeight - 170) next(false);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  show(o.title, o.back, h('div', { class: 'sprog' }, prog, h('div', { class: 'srow' }, lab, pbtn)), list, h('div', { class: 'sfoot' }, cont));
  if (!beats.length) { end(); return; }
  next(true); if (!o.auto) setTimeout(function () { next(false); }, 250);
}

/* ---------- abertura do módulo ---------- */
function introBeats(u) {
  var B = [{ t: 'hero', u: u }], isG = u.tipo === 'gramatica';
  function sayT(t) { splitBubbles(t).forEach(function (x) { B.push({ t: 'say', x: x }); }); }
  if (u.objetivo) sayT(u.objetivo);
  if (u.cena) sayT('Imagine a cena: ' + u.cena.charAt(0).toLowerCase() + u.cena.slice(1));
  if (isG || u.porque || u.historia) storyBeats(u, 'intro').forEach(function (b) { B.push(b); });
  var aq = uniq(sec(u, 'aquecimento').filter(function (p) { return p[0] && p[1]; })).slice(0, isG ? 6 : 9);
  if (aq.length >= 3) {
    B.push({ t: 'say', x: 'Ouça a conversa. Toque em uma frase para ver a tradução.' });
    var sa = u.id + 'a', sb = u.id + 'b', grp = [];
    aq.forEach(function (p, k) {
      B.push({ t: 'chat', en: p[0], pt: p[1], side: k % 2 ? 'r' : 'l', seed: k % 2 ? sb : sa });
      grp.push(p);
      if (grp.length === 3 || (k === aq.length - 1 && grp.length >= 2)) {
        var tgt = grp[(k + grp.length) % grp.length], others = shuffle(aq.filter(function (x) { return norm(x[1]) !== norm(tgt[1]); })).slice(0, 2);
        if (others.length === 2) B.push({ t: 'ask', kicker: 'Você entendeu?', prompt: h('div', { class: 'sqq' }, 'O que quer dizer: ', h('b', null, tgt[0].replace(/[.!?]+$/, '')), '?'), speakOnShow: tgt[0], speakRight: tgt[0], answerText: tgt[1],
          opts: [{ label: tgt[1], ok: true }].concat(others.map(function (x) { return { label: x[1], ok: false }; })) });
        grp = [];
      }
    });
  }
  if (u.dica) { B.push({ t: 'say', x: '**Dica do Bu:**' }); sayT(u.dica); }
  var cp = catPlan(u), items = [];
  cp.have.forEach(function (k) { var n = cp.items[k].length; items.push([String(n), k === 'verbos' ? (n === 1 ? 'verbo' : 'verbos') : k === 'palavras' ? (n === 1 ? 'palavra' : 'palavras') : (n === 1 ? 'expressão' : 'expressões')]); });
  if (u.lessons.length) items.push(['✓', 'regras']);
  var ss = stepsOf(u);
  if (ss.indexOf('frases') >= 0) items.push(['✓', 'frases']);
  if (ss.indexOf('leitura') >= 0) items.push(['✓', 'leitura']);
  if (ss.indexOf('dialogo') >= 0) items.push(['✓', 'conversa']);
  items.push(['✓', 'revisão']);
  B.push({ t: 'say', x: 'Hoje, neste módulo, você vai ver:' });
  B.push({ t: 'chips', items: items, cta: 'Terminar' });
  return B;
}
function viewAula(u) {
  S.intro = S.intro || {}; S.intro[u.id] = 1; save();
  var back = '#u/' + enc(u.id), first = stepsOf(u)[0];
  runStory({ title: uLabel(u), back: back, auto: true, sub: 'Vai passando sozinho. Toque em Continuar para ir mais rápido.', beats: introBeats(u),
    end: function () {
      return h('div', { class: 'sfim' }, mascot(92, 'cheer'), h('h2', null, 'Bora começar?'), h('p', { class: 'small' }, 'Você aprende um pouquinho e já responde.'),
        h('div', { class: 'actions stack' }, btn('Começar: ' + INFO[first][0], function () { go(stepHash(u, first)); }, 'primary'), btn('Ver a abertura de novo', function () { viewAula(u); }), btn('Ver o módulo', function () { go(back); })));
    } });
  boom({ particleCount: 24, spread: 60, origin: { y: 0.3 } });
}
function autoIntro(u) { return !(S.intro && S.intro[u.id]) && progOf(u)[0] === 0; }

/* ---------- lição de cartas: ensina um grupo e já pergunta ---------- */
function lessonItems(u, s) {
  var d = deckOf(u, s);
  if (d.length <= 14) return d;
  var d2 = d.map(function (c, i) { return [c, boxOf(u.id, c.en), i]; });
  d2.sort(function (a, b) { return a[1] - b[1] || a[2] - b[2]; });
  return d2.slice(0, 12).sort(function (a, b) { return a[2] - b[2]; }).map(function (x) { return x[0]; });
}
function chunkBalanced(a, max) {
  var n = Math.ceil(a.length / max), out = [], k = 0;
  for (var i = 0; i < n; i++) { var sz = Math.ceil((a.length - k) / (n - i)); out.push(a.slice(k, k + sz)); k += sz; }
  return out;
}
function lessonPoolOf(u) { var out = []; CATS.forEach(function (k) { deckOf(u, k).forEach(function (c) { out.push(c); }); }); return out; }
function textOpts(c, key, all) {
  var seen = {}; seen[norm(c[key])] = 1;
  var pool = shuffle(all.filter(function (x) { return x.en !== c.en && norm(x.pt) !== norm(c.pt) && !related([c.en, c.pt], [x.en, x.pt]); }));
  pool.sort(function (a, b) { return (b.cat === c.cat ? 1 : 0) + (b.verb === c.verb ? 1 : 0) - (a.cat === c.cat ? 1 : 0) - (a.verb === c.verb ? 1 : 0); });
  var out = [];
  pool.forEach(function (x) { if (out.length < 2 && !seen[norm(x[key])]) { seen[norm(x[key])] = 1; out.push(x[key]); } });
  if (out.length < 2) { var d = distract([c.en, c.pt], key === 'pt' ? 'en2pt' : 'pt2en', true) || []; d.forEach(function (x) { if (out.length < 2 && !seen[norm(x)]) { seen[norm(x)] = 1; out.push(x); } }); }
  return out.length >= 2 ? out : null;
}
function pastOpts(c, all) {
  var base = c.en.replace(/^to /i, '').toLowerCase(), reg = /e$/.test(base) ? base + 'd' : /[^aeiou]y$/.test(base) ? base.slice(0, -1) + 'ied' : base + 'ed', out = [], seen = {};
  seen[c.past.toLowerCase()] = 1;
  function add(x) { x = String(x || '').toLowerCase(); if (x && !seen[x] && out.length < 2) { seen[x] = 1; out.push(x); } }
  if (c.past.toLowerCase() !== reg) add(reg); else add(base);
  shuffle(all.filter(function (x) { return x.verb && x.past && x.en !== c.en; })).forEach(function (x) { add(x.past); });
  if (out.length < 2) add(base);
  return out.length >= 2 ? out : null;
}
function askFor(u, c, type, all) { var b = askFor0(u, c, type, all); if (b) b.type = type; return b; }
function askFor0(u, c, type, all) {
  if (type === 'past') {
    var po = pastOpts(c, all); if (!po) return null;
    return { t: 'ask', kicker: 'Passado', prompt: h('div', { class: 'sprm' }, h('div', { class: 'sprt' }, 'Qual é o passado de'), h('div', { class: 'spre' }, c.en, h('button', { type: 'button', class: 'swsp', 'aria-label': 'Ouvir', onclick: function () { speak(c.en); } }, ico('spk', 20)))),
      opts: [{ label: c.past, ok: true }].concat(po.map(function (x) { return { label: x, ok: false }; })), answerText: c.past, speakRight: c.past, speakOnShow: c.en };
  }
  if (type === 'img') {
    /* só figuras concretas (EMO) e todas diferentes entre si */
    var me = emoKey(c.en) ? cardEmo(c.en) : '', used = {}; used[me] = 1;
    if (!me || !smallPic(c)) return null;
    var others = [];
    shuffle(all.filter(function (x) { return x.en !== c.en && !related([c.en, c.pt], [x.en, x.pt]) && emoKey(x.en) && smallPic(x); })).forEach(function (x) { var e = cardEmo(x.en); if (others.length < 2 && !used[e] && picOf(x.en) !== picOf(c.en)) { used[e] = 1; others.push(x); } });
    if (others.length < 2) return null;
    return { t: 'ask', kicker: 'Qual é a figura?', grid: true, prompt: h('div', { class: 'sprm' }, h('div', { class: 'spre' }, c.en, h('button', { type: 'button', class: 'swsp', 'aria-label': 'Ouvir', onclick: function () { speak(c.en); } }, ico('spk', 20)))),
      opts: [{ node: smallPic(c), ok: true }].concat(others.map(function (x) { return { node: smallPic(x), ok: false }; })), answerText: c.en, speakRight: c.en, speakOnShow: c.en };
  }
  if (type === 'ear') {
    var eo = textOpts(c, 'en', all); if (!eo) return null;
    return { t: 'ask', kicker: 'Ouça e escolha', prompt: h('div', { class: 'sprm' }, h('button', { type: 'button', class: 'sbigspk', 'aria-label': 'Ouvir', onclick: function () { speak(c.en); } }, ico('spk', 40)), h('div', { class: 'sprt' }, 'O que você ouviu?')),
      opts: [{ label: c.en, ok: true }].concat(eo.map(function (x) { return { label: x, ok: false }; })), answerText: c.en, speakRight: c.en, speakOnShow: c.en };
  }
  if (type === 'pt') {
    var po2 = textOpts(c, 'pt', all); if (!po2) return null;
    return { t: 'ask', kicker: 'O que significa?', prompt: h('div', { class: 'sprm' }, smallPic(c), h('div', { class: 'spre' }, c.en, h('button', { type: 'button', class: 'swsp', 'aria-label': 'Ouvir', onclick: function () { speak(c.en); } }, ico('spk', 20)))),
      opts: [{ label: c.pt, ok: true }].concat(po2.map(function (x) { return { label: x, ok: false }; })), answerText: c.pt, speakRight: c.en, speakOnShow: c.en };
  }
  var eo2 = textOpts(c, 'en', all); if (!eo2) return null;
  return { t: 'ask', kicker: 'Como se diz em inglês?', prompt: h('div', { class: 'sprm' }, smallPic(c), h('div', { class: 'sprt big' }, c.pt)),
    opts: [{ label: c.en, ok: true }].concat(eo2.map(function (x) { return { label: x, ok: false }; })), answerText: c.en, speakRight: c.en };
}
function askTypesFor(c, bi, j) {
  var T = [];
  var multi = words(c.en).length >= 3 || c.cat === 'expressoes';
  if (multi) T = ['pt', 'ear', 'en'];
  else {
    T = ['en', 'img', 'ear', 'pt']; if (c.past) T.push('past');
    if (c.en.length < 3) T = T.filter(function (x) { return x !== 'ear'; });
    if (TINY.test(c.en)) T = ['pt', 'en'];
  }
  var s = [];
  for (var k = 0; k < T.length; k++) s.push(T[(j + bi + k) % T.length]);
  return s;
}
var HOSTL = {
  verbos: ['Vamos aos verbos! Eles dizem o que a gente faz.', 'Mais verbos chegando!', 'Última leva de verbos!'],
  palavras: ['Agora as palavras deste módulo!', 'Mais palavras!', 'Últimas palavras!'],
  expressoes: ['Frases prontas! Decore cada uma como um bloco.', 'Mais expressões!', 'Últimas expressões!']
};
function startLesson(u, s, back) {
  var items = lessonItems(u, s), all = lessonPoolOf(u), batches = chunkBalanced(items, 4), beats = [], res = {}, ok1 = 0, total = items.length, N = batches.length;
  var total0 = deckOf(u, s).length;
  beats.push({ t: 'hero', u: u, sub: INFO[s][0], count: items.length + (items.length < total0 ? ' de ' + total0 : '') + (s === 'verbos' ? ' verbos' : s === 'expressoes' ? ' expressões' : ' palavras') });
  if (u.notas[s]) narrateSimple(u.notas[s]).forEach(function (b) { beats.push(b); });
  batches.forEach(function (bt, bi) {
    if (N > 1) beats.push({ t: 'part', i: bi, n: N, clear: bi > 0 });
    beats.push({ t: 'say', x: pickN(HOSTL[s] || HOSTL.palavras, bi) });
    bt.forEach(function (c, j) { beats.push({ t: 'word', c: c, cta: j < bt.length - 1 ? 'Próxima' : 'Bora brincar!' }); });
    beats.push({ t: 'say', x: bt.length > 1 ? 'Agora é com você! Responda sem medo.' : 'Agora é com você!' });
    var okB = 0, sumB = { t: 'fn', cta: bi < N - 1 ? 'Próxima parte' : 'Ver resultado', fn: function (ctx) {
      var mood = okB >= bt.length - 1 ? 'cheer' : 'happy', m = mascot(54, mood);
      setTimeout(function () { hop(m); }, 300); if (okB === bt.length) boom({ particleCount: 40, spread: 70, origin: { y: 0.6 } });
      return h('div', { class: 'ssum' }, m, h('div', null, h('b', null, okB + ' de ' + bt.length + ' de primeira'), h('div', { class: 'small' }, okB === bt.length ? 'Perfeito!' : 'As que você errou voltam nas próximas aulas.')));
    } };
    var retried = {};
    shuffle(bt).forEach(function (c, j) {
      var b = null, ts = askTypesFor(c, bi, j);
      for (var k = 0; k < ts.length && !b; k++) b = askFor(u, c, ts[k], all);
      if (!b) return;
      b.onAnswer = function (ok, ctx) {
        var key = c.en;
        if (res[key] === undefined) {
          res[key] = ok;
          if (ok) { okB++; ok1++; setBox(u.id, c.en, boxOf(u.id, c.en) + 1); hardOk(c.en); gain(3, true); }
          else { setBox(u.id, c.en, boxOf(u.id, c.en) >= 1 ? 1 : 0); hardAdd(c.en); gain(1, false); }
        }
        if (!ok && !retried[key]) {
          retried[key] = 1;
          var rt = askFor(u, c, ts[(ts.indexOf(b.type || ts[0]) + 1) % ts.length] || 'pt', all) || askFor(u, c, 'pt', all) || askFor(u, c, 'en', all);
          if (rt) { rt.kicker = 'Tente de novo'; ctx.insertBefore(sumB, [{ t: 'say', x: 'Vamos de novo com essa: **' + c.en + '**.' }, rt]); }
        }
      };
      beats.push(b);
    });
    beats.push(sumB);
  });
  runStory({ title: INFO[s][0], back: back, beats: beats, last: 'Ver resultado', sub: 'Toque em Continuar. Responda quando aparecer a pergunta.',
    end: function () {
      var known = deckOf(u, s).filter(function (c) { return boxOf(u.id, c.en) >= 1; }).length, need = deckNeed(deckOf(u, s)), fin0 = done(u, s);
      if (cardsEnough(u, s) && !fin0) mark(u, s);
      var fin = done(u, s), nx = nextStep(u), m = mascot(92, fin ? 'cheer' : 'happy'), act = h('div', { class: 'actions stack' });
      if (fin && nx) act.append(btn('Seguir: ' + INFO[nx][0], function () { go(stepHash(u, nx)); }, 'primary'));
      if (!fin) act.append(btn('Continuar a aula', function () { startLesson(u, s, back); }, 'primary'));
      else act.append(btn('Rever de novo', function () { startLesson(u, s, back); }));
      act.append(btn('Voltar ao módulo', function () { go(back); }));
      if (fin) { boom({ particleCount: 90, origin: { y: 0.5 } }); sfx('win'); }
      return h('div', { class: 'sfim' }, m, h('h2', null, fin ? 'Etapa concluída!' : 'Boa! Falta pouco'), h('p', { class: 'small' }, ok1 + ' de ' + total + ' de primeira nesta aula. Você já sabe ' + known + ' de ' + deckOf(u, s).length + (fin ? '.' : '. Para concluir, precisa saber ' + need + '.')), bar(Math.min(known, need), need, fin), act);
    } });
}
function stepCards(u, s, back) { startLesson(u, s, back); }
