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
    h('div', { class: 'swlab' }, 'significa'),
    h('div', { class: 'swpt' }, ptEl(c.pt, c.en, { whole: true })),
    c.past ? h('button', { type: 'button', class: 'swpast', onclick: function () { speak(c.past); } }, 'no passado: ', h('b', null, c.past), ico('spk', 16)) : null,
    ex ? h('div', { class: 'swex' }, h('div', { class: 'swex1' }, sentEl(ex[0])), h('div', { class: 'swex2' }, ptEl(ex[1], ex[0]))) : null);
  setTimeout(function () { if (n.isConnected) { speak(c.en); hop(pic); } }, 450);
  return n;
}
function overviewNode(b) {
  var box = h('div', { class: 'sover in' }, h('div', { class: 'sik' }, b.title)), g = h('div', { class: 'sovg' });
  b.items.forEach(function (c, i) {
    g.append(h('button', { type: 'button', class: 'sovi', style: 'animation-delay:' + (i * 0.15) + 's', onclick: function () { speak(c.en); } }, smallPic(c) || castFor(c.en, 40, 'happy'), h('span', { class: 'sovw' }, c.en)));
  });
  box.append(g); return box;
}
/* ---------- roteiro: personagens, fala mista português/inglês ---------- */
function hasEn(x) { return /\[\[/.test(x || ''); }
function plainEn(x) { return String(x || '').replace(/\[\[(.+?)\]\]/g, '$1'); }
function mixEl(s) {
  var e = h('span', { class: 'mix' });
  String(s).split(/(\[\[.+?\]\])/).forEach(function (part) {
    var m = part.match(/^\[\[(.+?)\]\]$/);
    if (m) e.append(h('span', { class: 'men' }, sentEl(m[1]))); else if (part) e.append(rich(part));
  });
  return e;
}
function charOf(u, cid) { var c = u.rot && u.rot.chars[cid]; return c || { id: cid, nome: cid, papel: '' }; }
function charAv(u, cid, size) { return castFor(u.id + ':' + cid, size || 40, 'happy'); }
function falaNode(b) {
  var u = b.u, c = charOf(u, b.cid), me = b.cid === 'voce';
  var role = h('span', { class: 'srole' + (me ? ' me' : '') }, c.papel);
  var line = h('div', { class: 'cen' }, mixEl(b.text), h('button', { type: 'button', class: 'cspk', 'aria-label': 'Ouvir', onclick: function () { speakMix(b.text); } }, ico('spk', 18)));
  var bub = h('div', { class: 'bub2 en' + (me ? ' me' : '') }, line);
  if (b.pt && hasEn(b.text)) {
    var tr = h('div', { class: 'cpt hid' }, rich(b.pt)), bt = h('button', { type: 'button', class: 'ctrad' }, 'Ver tradução');
    bt.onclick = function () { tr.classList.toggle('hid'); bt.textContent = tr.classList.contains('hid') ? 'Ver tradução' : 'Esconder tradução'; };
    bub.append(tr, bt);
  }
  var n = h('div', { class: 'sb ' + (me ? 'r' : 'l') }, h('span', { class: 'sav' }, charAv(u, b.cid, 38)), h('div', { class: 'sbx' }, h('div', { class: 'sname' }, h('b', null, c.nome), role), bub));
  if (b.speakText === undefined) b.speakText = b.text;
  return n;
}
function bumixNode(b) { return h('div', { class: 'sb l' }, h('span', { class: 'sav' }, mascot(38, 'happy')), h('div', { class: 'bub2' }, mixEl(b.x))); }
function cenaNode(b) { return h('div', { class: 'scena' }, h('span', { class: 'sck' }, 'Cena'), h('div', { class: 'sct' }, rich(b.x))); }
function repareNode(b) { return h('div', { class: 'sidea srep' }, h('div', { class: 'sik' }, ico('bulb', 18), 'Repare: ' + b.title), h('div', { class: 'sit' }, mixEl(b.x))); }
function elencoNode(b) {
  var u = b.u, R = u.rot, box = h('div', { class: 'selenco' }, h('div', { class: 'sik' }, 'Quem é quem'));
  Object.keys(R.chars).forEach(function (id, i) {
    var c = R.chars[id], me = id === 'voce';
    box.append(h('div', { class: 'sec' + (me ? ' me' : ''), style: 'animation-delay:' + (i * 0.18) + 's' }, charAv(u, id, 50), h('div', { class: 'secx' }, h('b', null, c.nome), h('span', { class: 'srole' + (me ? ' me' : '') }, c.papel)), me ? h('span', { class: 'secme' }, 'é você!') : null));
  });
  return box;
}
function cardByEn(u, en) {
  var key = String(en).trim().toLowerCase(), hit = null;
  CATS.forEach(function (k) { deckOf(u, k).forEach(function (c) { if (!hit && c.en.toLowerCase() === key) hit = c; }); });
  if (hit) return hit;
  ['palavras', 'apoio', 'verbos', 'expressoes'].forEach(function (s) { sec(u, s).forEach(function (r) { if (!hit && r[0].toLowerCase() === key) hit = { en: r[0], pt: r[1], past: s === 'verbos' && r[2] && r[2] !== r[0].replace(/^to /, '') ? r[2] : '', u: u.id, verb: /^to /i.test(r[0]), cat: s === 'expressoes' ? 'expressoes' : s === 'verbos' ? 'verbos' : 'palavras' }; }); });
  return hit;
}
function novoNode(b) {
  var box = h('div', { class: 'snovo' }, h('div', { class: 'sik' }, b.items.length > 1 ? 'Palavras novas' : 'Palavra nova'));
  b.items.forEach(function (c, i) {
    var pic = smallPic(c) || castFor(c.en, 42, 'happy');
    box.append(h('button', { type: 'button', class: 'snw', style: 'animation-delay:' + (i * 0.2) + 's', onclick: function () { speak(c.en); } },
      pic, h('span', { class: 'snt' }, h('b', null, c.en), h('span', null, c.pt)), ico('spk', 18)));
  });
  setTimeout(function () { if (box.isConnected) speakSeq(b.items.map(function (c) { return c.en; }), 0, ++seq); }, 420);
  return box;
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
  var beats = o.beats, i = 0, busy = false, needAns = false, fin = false, streak = 0;
  var list = h('div', { class: 'story' }), prog = bar(0, 1), lab = h('span', { class: 'small' }, o.sub || 'Toque em Continuar quando quiser');
  var cont = h('button', { type: 'button', class: 'scont' }, h('span', null, 'Continuar'), ico('chevR', 18));
  var ctx = {
    beats: beats,
    insertNext: function (bs) { beats.splice.apply(beats, [i, 0].concat(bs)); paint(); },
    insertBefore: function (mark, bs) { var k = beats.indexOf(mark); if (k < 0) k = i; beats.splice.apply(beats, [k, 0].concat(bs)); paint(); },
    append: function (bs) { [].push.apply(beats, bs); paint(); },
    clear: function () { list.replaceChildren(); window.scrollTo(0, 0); },
    chain: false,
    add: function (n) { list.append(n); }
  };
  function paint() { prog.firstChild.style.width = Math.round(100 * Math.min(i, beats.length) / Math.max(1, beats.length)) + '%'; }
  function typing() { return h('div', { class: 'sb l typing in' }, h('span', { class: 'sav' }, mascot(38, 'think')), h('div', { class: 'bub2' }, h('i'), h('i'), h('i'))); }
  function goOn() { setTimeout(function () { window.scrollTo({ top: document.documentElement.scrollHeight, behavior: reduced() ? 'auto' : 'smooth' }); }, 30); }
  function block() { needAns = true; cont.style.display = 'none'; }
  function unblock() { needAns = false; cont.style.display = ''; cont.disabled = false; goOn(); }
  var GOOD = ['Isso aí!', 'Perfeito!', 'Mandou bem!', 'Exato!', 'É isso!', 'Muito bem!'];
  function addAsk(b) {
    var gh = mascot(44, 'think'), res = h('div', { class: 'sres' }), opts = h('div', { class: 'sopts' + (b.grid ? ' grid' : '') }), n = 0;
    var box = h('div', { class: 'sask in' }, h('div', { class: 'saskh' }, gh, h('div', { class: 'sik' }, b.kicker || 'Sua vez!')), b.prompt ? (typeof b.prompt === 'string' ? h('div', { class: 'sqq' }, rich(b.prompt)) : b.prompt) : null);
    block();
    shuffle(b.opts).forEach(function (op) {
      var bt = h('button', { type: 'button', class: 'sopt' + (op.node && !op.mix ? ' simg' : '') }, op.node || op.label);
      bt.onclick = function () {
        if (n++) return;
        [].forEach.call(opts.children, function (x) { x.disabled = true; });
        [].forEach.call(opts.children, function (x) { if (x._ok) x.classList.add('right'); });
        if (!op.ok) bt.classList.add('wrong');
        setMood(gh, op.ok ? 'cheer' : 'sad'); hop(gh); sfx(op.ok ? 'ok' : 'bad'); if (op.ok) buzz(15);
        streak = op.ok ? streak + 1 : 0; if (op.ok && streak % 3 === 0) boom({ particleCount: 36, spread: 70, origin: { y: 0.75 } });
        var ans = b.answerText || '';
        res.replaceChildren(h('div', { class: 'sfb ' + (op.ok ? 'ok' : 'bad') }, ico(op.ok ? 'check' : 'x', 18), h('span', null, op.ok ? pickN(GOOD, list.children.length) : (ans ? 'Quase! Resposta: ' : 'Quase!'), ans && !op.ok ? h('b', null, ans) : null)));
        if (b.speakMix) speakMix(b.speakMix); else if (b.speakRight) speak(b.speakRight);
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
    if (b.t === 'fn') { n = b.fn(ctx); if (n) { n.classList.add('in'); list.append(n); } return; }
    if (b.t === 'part') { if (b.clear) ctx.clear(); list.append(partNode(b)); return; }
    if (b.t === 'hero') n = heroNode(b);
    else if (b.t === 'word') n = wordNode(b.c);
    else if (b.t === 'chips') n = chipsNode(b);
    else if (b.t === 'overview') n = overviewNode(b);
    else if (b.t === 'fala') n = falaNode(b);
    else if (b.t === 'bumix') n = bumixNode(b);
    else if (b.t === 'elenco') n = elencoNode(b);
    else if (b.t === 'cena') n = cenaNode(b);
    else if (b.t === 'repare') n = repareNode(b);
    else if (b.t === 'novo') n = novoNode(b);
    else n = storyNode(b);
    if (n) { n.classList.add('in'); list.append(n); if (b.speak && b.en) setTimeout(function () { if (n.isConnected) speak(b.en); }, 350); if (b.speakText) setTimeout(function () { if (n.isConnected) speakMix(b.speakText); }, 350); }
  }
  function next(fast) {
    if (busy || needAns || fin) return;
    if (i >= beats.length) { end(); return; }
    var grp = [beats[i++]];
    var plain = { say: 1, title: 1, idea: 1, formula: 1, chat: 1 };
    while (grp.length < 3 && beats[i] && plain[grp[0].t] && beats[i].t !== 'quiz') {
      var a = grp[grp.length - 1], b2 = beats[i], ok = false;
      if (a.t === 'title') ok = !!plain[b2.t];
      else if (a.t === 'idea') ok = b2.t === 'formula';
      else if (a.t === 'formula') ok = b2.t === 'chat' && b2.seed === 'prof';
      else if (a.t === 'chat' && a.seed === 'prof') ok = b2.t === 'chat' && b2.seed === 'prof' && grp.length < 2;
      else if (a.t === 'say') ok = b2.t === 'say' && grp.length < 2 && (a.x + b2.x).length < 170;
      if (!ok) break; grp.push(beats[i++]);
    }
    var needType = !fast && !reduced() && (grp[0].t === 'say' || grp[0].t === 'bumix' || grp[0].t === 'fala' || (grp[0].t === 'chat' && !grp[0].speak));
    busy = true; cont.disabled = true;
    var tp = null; if (needType) { tp = typing(); list.append(tp); goOn(); }
    setTimeout(function () {
      if (tp) tp.remove();
      cont.firstChild.textContent = 'Continuar';
      grp.forEach(show1); busy = false; if (!needAns) cont.disabled = false; paint();
      if (i >= beats.length && !grp.some(function (x) { return x.cta; })) cont.firstChild.textContent = o.last || 'Terminar';
      goOn();
      if (ctx.chain) { ctx.chain = false; next(true); }
    }, needType ? 520 : 0);
  }
  function end() {
    fin = true; cont.remove();
    var fim = o.end ? o.end(ctx) : null;
    if (fim) { fim.classList.add('in'); list.append(fim); }
    prog.firstChild.style.width = '100%';
    setTimeout(function () { window.scrollTo({ top: document.documentElement.scrollHeight, behavior: reduced() ? 'auto' : 'smooth' }); }, 30);
  }
  cont.onclick = function () { next(true); };
  show(o.title, o.back, h('div', { class: 'sprog' }, prog, h('div', { class: 'srow' }, lab)), list, h('div', { class: 'sfoot' }, cont));
  if (!beats.length) { end(); return; }
  next(true);
}

/* ---------- abertura do módulo (curta, no ritmo da pessoa) ---------- */
function dlgOf(u) { return sec(u, 'dialogo').filter(function (r) { return r[1] && r[2]; }); }
function isMe(w) { return /^(voc[eê]|you)$/i.test(w); }
function dlgBeat(r, hide) { return { t: 'chat', en: r[1], pt: r[2], side: isMe(r[0]) ? 'r' : 'l', seed: isMe(r[0]) ? 'voce-' + r[0] : r[0], name: r[0], speak: true, hidePt: !!hide }; }
/* roteiro (história escrita para cada unidade) -> beats da história */
function roteiroBeats(u, name) {
  var R = u.rot, out = [], voceC = R && R.chars.voce;
  if (!R || !R.sec[name]) return out;
  R.sec[name].forEach(function (b) {
    var k = b.k, f = b.f;
    if (k === 'cena' && f[0]) out.push({ t: 'cena', x: f[0] });
    else if (k === 'bu' && f[0]) out.push({ t: 'bumix', x: f[0] });
    else if (k === 'elenco') out.push({ t: 'elenco', u: u });
    else if (k === 'repare' && f.length >= 2) out.push({ t: 'repare', title: f[0], x: f[1] });
    else if (k === 'novo' && f[0]) {
      var cs = f[0].split(';').map(function (x) { return cardByEn(u, x); }).filter(function (c) { return c; });
      if (cs.length) out.push({ t: 'novo', items: cs });
    } else if (k === 'ask' && f.length >= 3) {
      out.push({ t: 'ask', kicker: 'Você entendeu?', prompt: h('div', { class: 'sqq' }, mixEl(f[0])),
        opts: f.slice(1).map(function (x, i) { return { node: mixEl(x), mix: true, ok: i === 0 }; }), answerText: plainEn(f[1]), speakMix: hasEn(f[1]) ? f[1] : null });
    } else if (k === 'sua-vez' && f.length === 5) {
      out.push({ t: 'ask', kicker: 'Sua vez' + (voceC ? ' · ' + voceC.papel : ''), prompt: h('div', { class: 'sqq' }, rich(f[0])),
        opts: [f[1], f[2], f[3]].map(function (x, i) { return { node: mixEl(x), mix: true, ok: i === 0 }; }), answerText: plainEn(f[1]),
        onAnswer: function (ok, ctx) {
          var nb = { t: 'fala', u: u, cid: 'voce', text: f[1], pt: f[4] }, nd = falaNode(nb); nd.classList.add('in'); ctx.add(nd);
          setTimeout(function () { if (nd.isConnected) speakMix(f[1]); }, 450);
          window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
        } });
    } else if (R.chars[k] && f[0]) out.push({ t: 'fala', u: u, cid: k, text: f[0], pt: f[1] || '' });
  });
  return out;
}
function introBeats(u) {
  if (u.rot && u.rot.sec.abertura && u.rot.sec.abertura.length) return introRoteiro(u);
  var B = [{ t: 'hero', u: u, cta: 'Começar' }], isG = u.tipo === 'gramatica';
  function sayT(t) { splitBubbles(t).forEach(function (x) { B.push({ t: 'say', x: x }); }); }
  if (u.objetivo) sayT(u.objetivo);
  if (u.cena) sayT('Imagine a cena: ' + u.cena.charAt(0).toLowerCase() + u.cena.slice(1));
  if (isG || u.porque || u.historia) storyBeats(u, 'intro').forEach(function (b) { B.push(b); });
  var dl = dlgOf(u);
  if (!isG && dl.length >= 4) {
    B.push({ t: 'say', x: 'No fim do módulo você vai conversar assim. Veja o começo:' });
    dl.slice(0, 2).forEach(function (r) { B.push(dlgBeat(r)); });
    B.push({ t: 'say', x: 'Por enquanto é só para ouvir. Vamos aprender o que precisa para entrar nessa conversa!' });
  }
  if (u.dica) { var dk = splitBubbles(u.dica); dk.forEach(function (x, k) { B.push({ t: 'say', x: (k === 0 ? '**Dica do Bu:** ' : '') + x }); }); }
  var cp = catPlan(u), items = [];
  cp.have.forEach(function (k) { var n = cp.items[k].length; items.push([String(n), k === 'verbos' ? (n === 1 ? 'verbo' : 'verbos') : k === 'palavras' ? (n === 1 ? 'palavra' : 'palavras') : (n === 1 ? 'expressão' : 'expressões')]); });
  if (u.lessons.length) items.push(['✓', 'regras']);
  var ss = stepsOf(u);
  if (ss.indexOf('frases') >= 0) items.push(['✓', 'frases']);
  if (ss.indexOf('leitura') >= 0) items.push(['✓', 'leitura']);
  if (ss.indexOf('dialogo') >= 0) items.push(['✓', 'conversa']);
  items.push(['✓', 'revisão']);
  B.push({ t: 'say', x: 'A ordem é sempre esta, passo a passo:' });
  B.push({ t: 'chips', items: items, title: 'Neste módulo', cta: 'Terminar' });
  return B;
}
function introRoteiro(u) {
  var B = [{ t: 'hero', u: u, cta: 'Começar' }].concat(roteiroBeats(u, 'abertura'));
  if (u.objetivo) B.push({ t: 'say', x: '**Neste módulo você vai aprender a:** ' + u.objetivo.charAt(0).toLowerCase() + u.objetivo.slice(1) });
  if (u.dica) { var dk = splitBubbles(u.dica); dk.forEach(function (x, k) { B.push({ t: 'say', x: (k === 0 ? '**Dica do Bu:** ' : '') + x }); }); }
  B.push({ t: 'chips', items: planChips(u), title: 'Neste módulo', cta: 'Terminar' });
  return B;
}
function planChips(u) {
  var cp = catPlan(u), items = [];
  cp.have.forEach(function (k) { var n = cp.items[k].length; items.push([String(n), k === 'verbos' ? (n === 1 ? 'verbo' : 'verbos') : k === 'palavras' ? (n === 1 ? 'palavra' : 'palavras') : (n === 1 ? 'expressão' : 'expressões')]); });
  if (u.lessons.length) items.push(['✓', 'regras']);
  var ss = stepsOf(u);
  if (ss.indexOf('frases') >= 0) items.push(['✓', 'frases']);
  if (ss.indexOf('leitura') >= 0) items.push(['✓', 'leitura']);
  if (ss.indexOf('dialogo') >= 0) items.push(['✓', 'conversa']);
  items.push(['✓', 'revisão']);
  return items;
}
function viewAula(u) {
  S.intro = S.intro || {}; S.intro[u.id] = 1; save();
  var back = '#u/' + enc(u.id), first = stepsOf(u)[0];
  runStory({ title: uLabel(u), back: back, sub: 'Toque em Continuar quando quiser seguir.', beats: introBeats(u),
    end: function () {
      return h('div', { class: 'sfim' }, mascot(92, 'cheer'), h('h2', null, 'Bora começar?'), h('p', { class: 'small' }, 'Você aprende um pouquinho e já responde.'),
        h('div', { class: 'actions stack' }, btn('Começar: ' + INFO[first][0], function () { go(stepHash(u, first)); }, 'primary'), btn('Ver a abertura de novo', function () { viewAula(u); }), btn('Ver o módulo', function () { go(back); })));
    } });
}
function autoIntro(u) { return !(S.intro && S.intro[u.id]) && progOf(u)[0] === 0; }

/* ---------- lição de Verbos / Palavras / Expressões ----------
   Padrão em 4 tempos, igual em todo módulo:
   1) APRESENTAR: visão geral do grupo e cada item, um por vez (figura, voz, significado, exemplo do livro, passado)
   2) RECONHECER: uma pergunta por item (significado, figura, ouvir, passado)
   3) USAR: completar uma frase do livro com a palavra
   4) REVISAR: no fim da aula, uma rodada rápida misturando tudo (primeiro o que errou) */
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
function spkBtn(en) { return h('button', { type: 'button', class: 'swsp', 'aria-label': 'Ouvir', onclick: function () { speak(en); } }, ico('spk', 20)); }
/* frase do livro com a palavra em branco: escolher a palavra certa */
function ctxAsk(u, c, all) {
  var ex = exampleFor(c); if (!ex) return null;
  var w = c.en.replace(/^to /i, '').replace(/[.?!]+$/, '').trim();
  var re; try { re = new RegExp('(^|[^A-Za-z])(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?=[^A-Za-z]|$)', 'i'); } catch (e) { return null; }
  var m = ex[0].match(re); if (!m) return null;
  var blanked = ex[0].replace(re, '$1_____');
  var cnt = words(c.en.replace(/^to /i, '')).length;
  var seen = {}; seen[norm(w)] = 1;
  var others = shuffle(all.filter(function (x) { return x.en !== c.en && x.verb === c.verb && words(x.en.replace(/^to /i, '')).length === cnt && !related([c.en, c.pt], [x.en, x.pt]); })), outs = [];
  others.forEach(function (x) { var t = x.en.replace(/^to /i, ''); if (outs.length < 2 && !seen[norm(t)] && ex[0].toLowerCase().indexOf(t.toLowerCase()) < 0) { seen[norm(t)] = 1; outs.push(t); } });
  if (outs.length < 2) return null;
  var given = m[2], right = given;
  return { t: 'ask', kicker: 'Complete a frase', prompt: h('div', { class: 'sprm' }, h('div', { class: 'sctx' }, blanked), h('div', { class: 'sprt' }, ex[1])),
    opts: [{ label: right, ok: true }].concat(outs.map(function (x) { return { label: x, ok: false }; })), answerText: right, speakRight: ex[0], type: 'ctx' };
}
function askFor(u, c, type, all) { var b = askFor0(u, c, type, all); if (b && !b.type) b.type = type; return b; }
function askFor0(u, c, type, all) {
  if (type === 'ctx') return ctxAsk(u, c, all);
  if (type === 'past') {
    var po = pastOpts(c, all); if (!po) return null;
    return { t: 'ask', kicker: 'Passado', prompt: h('div', { class: 'sprm' }, h('div', { class: 'sprt' }, 'Qual é o passado de'), h('div', { class: 'spre' }, c.en, spkBtn(c.en))),
      opts: [{ label: c.past, ok: true }].concat(po.map(function (x) { return { label: x, ok: false }; })), answerText: c.past, speakRight: c.past, speakOnShow: c.en };
  }
  if (type === 'img') {
    /* só figuras concretas (EMO) e todas diferentes entre si */
    var me = emoKey(c.en) ? cardEmo(c.en) : '', used = {}; used[me] = 1;
    if (!me || !smallPic(c)) return null;
    var others = [];
    shuffle(all.filter(function (x) { return x.en !== c.en && !related([c.en, c.pt], [x.en, x.pt]) && emoKey(x.en) && smallPic(x); })).forEach(function (x) { var e = cardEmo(x.en); if (others.length < 2 && !used[e] && picOf(x.en) !== picOf(c.en)) { used[e] = 1; others.push(x); } });
    if (others.length < 2) return null;
    return { t: 'ask', kicker: 'Qual é a figura?', grid: true, prompt: h('div', { class: 'sprm' }, h('div', { class: 'spre' }, c.en, spkBtn(c.en))),
      opts: [{ node: smallPic(c), ok: true }].concat(others.map(function (x) { return { node: smallPic(x), ok: false }; })), answerText: c.en, speakRight: c.en, speakOnShow: c.en };
  }
  if (type === 'ear') {
    var eo = textOpts(c, 'en', all); if (!eo) return null;
    return { t: 'ask', kicker: 'Ouça e escolha', prompt: h('div', { class: 'sprm' }, h('button', { type: 'button', class: 'sbigspk', 'aria-label': 'Ouvir', onclick: function () { speak(c.en); } }, ico('spk', 40)), h('div', { class: 'sprt' }, 'O que você ouviu?')),
      opts: [{ label: c.en, ok: true }].concat(eo.map(function (x) { return { label: x, ok: false }; })), answerText: c.en, speakRight: c.en, speakOnShow: c.en };
  }
  if (type === 'pt') {
    var po2 = textOpts(c, 'pt', all); if (!po2) return null;
    return { t: 'ask', kicker: 'O que significa?', prompt: h('div', { class: 'sprm' }, smallPic(c), h('div', { class: 'spre' }, c.en, spkBtn(c.en))),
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
    T = ['pt', 'img', 'ear', 'en']; if (c.past) T.push('past');
    if (c.en.length < 3) T = T.filter(function (x) { return x !== 'ear'; });
    if (TINY.test(c.en)) T = ['pt', 'en'];
  }
  var s = [];
  for (var k = 0; k < T.length; k++) s.push(T[(j + bi + k) % T.length]);
  return s;
}
var HOSTL = {
  verbos: ['Vamos aos **verbos**! Primeiro vou mostrar cada um e o que significa.', 'Mais verbos! Veja cada um com calma.', 'Últimos verbos desta aula!'],
  palavras: ['Agora as **palavras** do módulo! Veja cada uma e o que significa.', 'Mais palavras! Sem pressa.', 'Últimas palavras desta aula!'],
  expressoes: ['Agora as **expressões**: frases prontas. Guarde cada uma como um bloco.', 'Mais expressões!', 'Últimas expressões desta aula!']
};
function explainBeats(u, s, first) {
  if (!first) return [];
  if (s === 'verbos') return [{ t: 'say', x: 'Primeiro os **verbos**. Verbo é a palavra de **ação**: comer, beber, falar, ir.' },
    { t: 'say', x: 'Na lista do livro o verbo vem com **to** na frente: **' + first.en + '** = ' + first.pt + '.' }];
  if (s === 'palavras') return [{ t: 'say', x: 'Agora as **palavras**: elas são os tijolos das frases (coisas, lugares, jeitos de ser).' },
    { t: 'say', x: 'Por exemplo: **' + first.en + '** = ' + first.pt + '.' }];
  return [{ t: 'say', x: 'Agora as **expressões**: frases prontas do dia a dia. Decore cada uma como um bloco, sem traduzir palavra por palavra.' },
    { t: 'say', x: 'Por exemplo: **' + first.en + '** = ' + first.pt + '.' }];
}
function startLesson(u, s, back) {
  var items = lessonItems(u, s), all = lessonPoolOf(u), batches = chunkBalanced(items, 4), beats = [], res = {}, ok1 = 0, total = items.length, N = batches.length, retried = {};
  var total0 = deckOf(u, s).length, fix = {};
  var lab = s === 'verbos' ? ['verbo', 'verbos'] : s === 'expressoes' ? ['expressão', 'expressões'] : ['palavra', 'palavras'];
  beats.push({ t: 'hero', u: u, sub: INFO[s][0], count: items.length + (items.length < total0 ? ' de ' + total0 : '') + ' ' + (items.length === 1 ? lab[0] : lab[1]), cta: 'Começar' });
  S.intro = S.intro || {};
  if (!S.intro['?' + s] && !u.notas[s]) { explainBeats(u, s, items[0]).forEach(function (b) { beats.push(b); }); S.intro['?' + s] = 1; save(); }
  if (u.notas[s]) narrateSimple(u.notas[s]).forEach(function (b) { beats.push(b); });
  function record(c, ok, ctx, ts, b, mark) {
    var key = c.en;
    if (res[key] === undefined) {
      res[key] = ok;
      if (ok) { ok1++; setBox(u.id, c.en, boxOf(u.id, c.en) + 1); hardOk(c.en); gain(3, true); }
      else { setBox(u.id, c.en, boxOf(u.id, c.en) >= 1 ? 1 : 0); hardAdd(c.en); gain(1, false); }
      if (mark) mark(ok);
    }
    if (!ok && !retried[key]) {
      retried[key] = 1;
      var rt = null, ti = ts.indexOf(b.type);
      for (var k = 1; k <= ts.length && !rt; k++) rt = askFor(u, c, ts[(ti + k) % ts.length], all);
      if (rt) { rt.kicker = 'Tente de novo'; ctx.insertBefore(b.sumB, [{ t: 'say', x: 'Vamos de novo com essa: **' + c.en + '**.' }, rt]); }
    }
  }
  batches.forEach(function (bt, bi) {
    var n = bt.length, nm = n === 1 ? lab[0] : lab[1];
    if (N > 1) beats.push({ t: 'part', i: bi, n: N, clear: bi > 0 });
    var npc = null; if (u.rot) Object.keys(u.rot.chars).forEach(function (k) { if (!npc && k !== 'voce') npc = u.rot.chars[k]; });
    if (bi === 0 && npc && !u.notas[s]) beats.push({ t: 'say', x: 'Para conversar com **' + npc.nome + '** (' + npc.papel + '), você vai precisar ' + (s === 'verbos' ? 'destes **verbos**.' : s === 'expressoes' ? 'destas **expressões**.' : 'destas **palavras**.') });
    else beats.push({ t: 'say', x: pickN(HOSTL[s] || HOSTL.palavras, bi === N - 1 && N > 1 ? 2 : bi) });
    beats.push({ t: 'overview', title: n + ' ' + nm + ' neste grupo', items: bt });
    bt.forEach(function (c, j) { beats.push({ t: 'word', c: c, cta: j < n - 1 ? 'Próximo' : 'Já vi todos' }); });
    beats.push({ t: 'say', x: 'Agora vamos ver se ficou. Responda no seu ritmo.' });
    var okB = 0, sumB = { t: 'fn', cta: bi < N - 1 ? 'Próximo grupo' : (total > 4 ? 'Revisão rápida' : 'Ver resultado'), fn: function (ctx) {
      var mood = okB >= n - 1 ? 'cheer' : 'happy', m = mascot(54, mood);
      setTimeout(function () { hop(m); }, 300); if (okB === n) boom({ particleCount: 40, spread: 70, origin: { y: 0.6 } });
      return h('div', { class: 'ssum' }, m, h('div', null, h('b', null, okB + ' de ' + n + ' de primeira'), h('div', { class: 'small' }, okB === n ? 'Perfeito!' : 'O que errou volta na revisão e nas próximas aulas.')));
    } };
    shuffle(bt).forEach(function (c, j) {
      var b = null, ts = askTypesFor(c, bi, j);
      for (var k = 0; k < ts.length && !b; k++) b = askFor(u, c, ts[k], all);
      if (!b) return;
      b.sumB = sumB;
      b.onAnswer = function (ok, ctx) { record(c, ok, ctx, ts, b, function (r) { if (r) okB++; }); };
      beats.push(b);
    });
    var cx = shuffle(bt).map(function (c) { return [c, ctxAsk(u, c, all)]; }).filter(function (p) { return p[1]; }).slice(0, 2);
    if (cx.length) {
      beats.push({ t: 'say', x: 'Agora veja a palavra **dentro de uma frase do livro**:' });
      cx.forEach(function (p) { p[1].onAnswer = function (ok) { if (!ok) hardAdd(p[0].en); }; beats.push(p[1]); });
    }
    beats.push(sumB);
  });
  if (total > 4) {
    beats.push({ t: 'fn', fn: function (ctx) {
      var wrong = items.filter(function (c) { return res[c.en] === false; }), rest = shuffle(items.filter(function (c) { return res[c.en] !== false; }));
      var rev = wrong.concat(rest).slice(0, 6), out = [], sumR = { t: 'fn', cta: 'Ver resultado', fn: function () { return null; } };
      out.push({ t: 'part', i: N, n: N + 1, label: 'Revisão rápida', clear: true });
      out.push({ t: 'say', x: 'Revisão rápida: ' + (wrong.length ? 'primeiro o que você errou, depois um pouco do resto.' : 'um pouco de tudo que você viu hoje.') });
      rev.forEach(function (c, j) {
        var ts = askTypesFor(c, 1, j + 2), b = null;
        for (var k = 0; k < ts.length && !b; k++) b = askFor(u, c, ts[k], all);
        if (!b) return;
        b.kicker = 'Revisão';
        b.onAnswer = function (ok) {
          if (!ok) { hardAdd(c.en); setBox(u.id, c.en, Math.max(0, boxOf(u.id, c.en) - 1)); }
          else if (res[c.en] === false && !fix[c.en]) { fix[c.en] = 1; setBox(u.id, c.en, boxOf(u.id, c.en) + 1); hardOk(c.en); }
        };
        out.push(b);
      });
      out[out.length - 1].cta = 'Ver resultado';
      ctx.insertNext(out); ctx.chain = true; return null;
    } });
  }
  runStory({ title: INFO[s][0], back: back, beats: beats, last: 'Ver resultado', sub: 'Vá no seu ritmo. Toque em Continuar quando quiser.',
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

/* ---------- Conversa do livro, animada ---------- */
function dialogBeats(u, lines) {
  if (u.rot && u.rot.sec.conversa && u.rot.sec.conversa.length) return [{ t: 'hero', u: u, sub: 'Conversa', cta: 'Começar' }].concat(roteiroBeats(u, 'conversa'));
  var B = [{ t: 'hero', u: u, sub: 'Conversa', cta: 'Começar' }];
  if (u.cena) splitBubbles(u.cena).forEach(function (x) { B.push({ t: 'say', x: x }); });
  B.push({ t: 'say', x: 'Ouça a conversa, uma fala de cada vez. Tente entender o inglês; se precisar, toque em **Ver tradução**.' });
  for (var i = 0; i < lines.length; i++) {
    B.push(dlgBeat(lines[i], lines.length >= 4));
    var last = i === lines.length - 1, pairEnd = i % 2 === 1 || last;
    if (pairEnd && lines.length >= 4) {
      var tgt = lines[i - (i % 2 === 1 ? 1 : 0)];
      var others = shuffle(lines.filter(function (r) { return norm(r[2]) !== norm(tgt[2]) && r[2].length < 90; })).slice(0, 2);
      if (others.length === 2) B.push({ t: 'ask', kicker: 'Você entendeu?', prompt: h('div', { class: 'sprm' }, h('div', { class: 'sprt' }, (isMe(tgt[0]) ? 'Você disse' : tgt[0] + ' disse') + ':'), h('div', { class: 'sctx' }, '“' + tgt[1] + '”'), h('div', { class: 'sprt' }, 'O que isso significa?')), speakRight: tgt[1], answerText: tgt[2],
        opts: [{ label: tgt[2], ok: true }].concat(others.map(function (r) { return { label: r[2], ok: false }; })), onAnswer: function () { document.querySelectorAll('.story .cpt.hid').forEach(function (e) { e.classList.remove('hid'); }); document.querySelectorAll('.story .ctrad').forEach(function (e) { e.remove(); }); } });
    }
  }
  return B;
}
function stepDialog(u, s, back) {
  var lines = sec(u, 'dialogo').filter(function (r) { return r[1] && r[2]; });
  function completar() {
    var qs = [], seenA = {}; for (var i = 0; i < 30 && qs.length < 6; i++) { var d = mkDlg(u); if (d && !seenA[d.answer]) { seenA[d.answer] = 1; qs.push(d); } }
    play(qs, { rid: u.id + ':dlgcompletar', title: 'Complete a conversa', back: back, again: completar, thr: 0.7, fim: function (ok) { if (ok) mark(u, s); } });
  }
  function falar() {
    var qs = [];
    lines.forEach(function (r, i) { if (isMe(r[0])) qs.push({ t: 'speak', en: r[1], pt: r[2], ctx: i > 0 ? lines[i - 1] : null }); });
    play(qs, { rid: u.id + ':dialogo', title: 'Sua parte na conversa', back: back, again: falar, thr: 0.5, ordem: true, fim: function (ok) { if (ok) mark(u, s); } });
  }
  var mine = lines.some(function (r) { return isMe(r[0]); });
  runStory({ title: INFO.dialogo[0], back: back, beats: dialogBeats(u, lines), last: 'Terminar', sub: 'Uma fala por vez. Toque em Continuar.',
    end: function () {
      if (lines.length < 2) {
        var first = !done(u, s); mark(u, s); var nx = nextStep(u), acts = h('div', { class: 'actions stack' });
        if (nx) acts.append(btn('Seguir: ' + INFO[nx][0], function () { go(stepHash(u, nx)); }, 'primary'));
        acts.append(btn('Ver a conversa de novo', function () { stepDialog(u, s, back); }), btn('Voltar ao módulo', function () { go(back); }));
        if (first) { boom({ particleCount: 70, origin: { y: 0.5 } }); sfx('win'); }
        return h('div', { class: 'sfim' }, mascot(92, 'cheer'), h('h2', null, 'Conversa concluída!'), h('p', { class: 'small' }, 'Você acompanhou a conversa e respondeu às perguntas.'), acts);
      }
      var act = h('div', { class: 'actions stack' }, btn(done(u, s) ? 'Completar de novo' : 'Completar a conversa', completar, 'primary'));
      if (mine) act.append(btn('Falar a minha parte (opcional)', falar, '', 'mic'));
      act.append(btn('Ouvir a conversa toda', function () { var tok = ++seq; speakSeq(lines.map(function (r) { return r[1]; }), 0, tok); }, '', 'spk'), btn('Ver a conversa de novo', function () { stepDialog(u, s, back); }), btn('Voltar ao módulo', function () { go(back); }));
      return h('div', { class: 'sfim' }, mascot(86, 'cheer'), h('h2', null, 'Agora é com você!'), h('p', { class: 'small' }, 'Complete as falas que faltam para concluir a etapa.'), act);
    } });
}
