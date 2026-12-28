/* ===== exercícios no estilo Duolingo, com tema fantasma =====
   Este arquivo é colado dentro do app.js pelo montar.py (no lugar do marcador EXER). Tudo aqui usa as funções do app.js.
   Cada exercício é QV.tipo(q, c): c.box = conteúdo, c.arm(fn) = o que o botão VERIFICAR faz, c.enable(bool), c.done(ok, fb, sayEn, soft, opt). */

/* figurinhas (emoji do aparelho) para as perguntas "qual destas imagens é...?" */
var EMO = {
  bread: '🍞', ham: '🍖', cheese: '🧀', meat: '🥩', chicken: '🍗', fish: '🐟', rice: '🍚', beans: '🫘', potato: '🥔', water: '💧', juice: '🧃', tea: '🍵', soda: '🥤', coffee: '☕', milk: '🥛', orange: '🍊',
  book: '📕', newspaper: '📰', pizza: '🍕', letter: '✉️', tomato: '🍅', box: '📦', bus: '🚌', glass: '🥛', city: '🏙️', family: '👨‍👩‍👧', boy: '👦', child: '🧒', man: '👨', woman: '👩', 'comic book': '📚',
  father: '👨', mother: '👩', brother: '👦', sister: '👧', restaurant: '🍽️', car: '🚗', school: '🏫', church: '⛪', bank: '🏦', store: '🏪', office: '🏢', airport: '✈️', street: '🛣️', table: '🪑', bed: '🛏️',
  wall: '🧱', lunch: '🍛', dinner: '🍲', summer: '☀️', winter: '❄️', notebook: '📓', pencil: '✏️', pen: '🖊️', wife: '👩', husband: '👨', son: '👦', daughter: '👧', apple: '🍎', park: '🌳', motorcycle: '🏍️',
  guitar: '🎸', piano: '🎹', drums: '🥁', violin: '🎻', keyboard: '⌨️', computer: '💻', laptop: '💻', mall: '🏬', movies: '🎬', 'french fries': '🍟', 'gas station': '⛽', volleyball: '🏐', doctor: '🧑‍⚕️',
  tired: '😴', hungry: '🍽️', cold: '🥶', smartphone: '📱', phone: '📱', umbrella: '☂️', sun: '☀️', tablet: '📱', picture: '🖼️', film: '🎞️', hospital: '🏥', dog: '🐶', cat: '🐱', hotel: '🏨', ticket: '🎫',
  taxi: '🚕', cab: '🚕', subway: '🚇', bicycle: '🚲', bike: '🚲', postcard: '💌', black: '⚫', house: '🏠', home: '🏠', lasagna: '🍝', pasta: '🍝', hot: '🔥', fruit: '🍓', 'ice cream': '🍨', popsicle: '🍦',
  'hot chocolate': '☕', candy: '🍬', food: '🍲', 'living room': '🛋️', bathroom: '🚿', kitchen: '🍳', room: '🛏️', couch: '🛋️', chair: '🪑', door: '🚪', window: '🪟', cake: '🍰', birthday: '🎂', hamburger: '🍔',
  coke: '🥤', christmas: '🎄', party: '🎉', music: '🎵', football: '🏈', basketball: '🏀', tennis: '🎾', swimming: '🏊', farm: '🚜', horse: '🐴', cow: '🐮', bird: '🐦', monkey: '🐒', gym: '🏋️', mountain: '⛰️',
  boxing: '🥊', key: '🔑', ring: '💍', wedding: '💒', groom: '🤵', bride: '👰', baby: '👶', sandwich: '🥪', snack: '🥨', onion: '🧅', lettuce: '🥬', milkshake: '🥤', clown: '🤡', king: '👑', bakery: '🥖',
  singer: '🎤', band: '🎸', wallet: '👛', gift: '🎁', ball: '⚽', beach: '🏖️', money: '💵', cash: '💵', 'credit card': '💳', dress: '👗', shirt: '👕', skirt: '👗', shoes: '👟', boots: '🥾', zoo: '🦁',
  sea: '🌊', cloud: '☁️', bag: '👜', heart: '❤️', toy: '🧸', doll: '🪆', skateboard: '🛹', cd: '💿', bible: '📖', globe: '🌎', clock: '🕐', hour: '🕐', moon: '🌙', star: '⭐', tree: '🌳', flower: '🌸',
  rain: '🌧️', snow: '❄️', fire: '🔥', camera: '📷', television: '📺', tv: '📺', radio: '📻', lamp: '💡', shower: '🚿', soccer: '⚽', game: '🎮', virus: '🦠', internet: '🌐', password: '🔑', email: '📧',
  uncle: '👨', aunt: '👩', dad: '👨', mom: '👩', grandma: '👵', grandpa: '👴', teacher: '🧑‍🏫', student: '🧑‍🎓', engineer: '👷', dentist: '🦷', salesman: '🧑‍💼', cow_: '🐄', supermarket: '🛒', hair: '💇', eyes: '👀',
  apple_: '🍎', onion_: '🧅', sauce: '🥫', cheeseburger: '🍔', 'fried chicken': '🍗', vegetables: '🥦', cat_: '🐈', pet: '🐾', sleep: '😴', sick: '🤒', happy: '😀', hot_: '🥵', menu: '📋', passport: '🛂'
};
var EMOBAN = /_$/;
function emoKey(w) { var k = String(w || '').toLowerCase().replace(/^(a|an|the) /, '').replace(/^to /, '').trim(); return EMO[k] && !EMOBAN.test(k) ? k : ''; }

/* toque na palavra: fala em inglês e mostra a tradução embaixo (traço pontilhado) */
var tipEl = null;
function clearTip() { if (tipEl) { tipEl.remove(); tipEl = null; } }
function tipOn(el, text) {
  clearTip(); if (!text) return;
  var t = h('span', { class: 'tip', role: 'status' }, text); tipEl = t; el.append(t);
  var r = t.getBoundingClientRect(), W = document.documentElement.clientWidth, dx = 0;
  if (r.left < 6) dx = 6 - r.left; else if (r.right > W - 6) dx = W - 6 - r.right;
  if (dx) t.style.marginLeft = dx + 'px';
  setTimeout(function () { if (tipEl === t) clearTip(); }, 3200);
}
document.addEventListener('click', function (e) { if (!e.target.closest || !e.target.closest('.w')) clearTip(); });
function sentEl(text) {
  var box = h('span', { class: 'sent' });
  hintSegs(text).forEach(function (s) {
    if (!s.word) { box.append(s.w); return; }
    var sp = h('span', { class: 'w' + (s.hint ? '' : ' nohint'), role: 'button', tabindex: '0' }, s.w);
    function tap(e) { e.stopPropagation(); speak(s.w); if (s.hint) tipOn(sp, s.hint); else clearTip(); }
    sp.addEventListener('click', tap);
    sp.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(e); } });
    box.append(sp);
  });
  return box;
}
/* texto em PORTUGUÊS com traço pontilhado por palavra; toque mostra o inglês (como no Duolingo) */
function nrm(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\u2019/g, "'").trim(); }
function ptAlts(h) { return String(h || '').replace(/\([^)]*\)/g, ' ').split(/\s*[,;\/]\s*|\s+ou\s+/).map(nrm).filter(Boolean); }
var RHINT = null;
function rhint() {
  if (RHINT) return RHINT; RHINT = {};
  Object.keys(HINT).forEach(function (k) { ptAlts(HINT[k]).forEach(function (a) { var b = k.replace(/^to /, ''); var l = (RHINT[a] = RHINT[a] || {}); l[b] = k; }); });
  return RHINT;
}
function ptSegs(pt, en) {
  var toks = String(pt).match(/[A-Za-zÀ-ÿ]+(?:['\u2019-][A-Za-zÀ-ÿ]+)*|[^A-Za-zÀ-ÿ]+/g) || [], out = [], i = 0;
  var es = en ? hintSegs(en).filter(function (x) { return x.word && x.hint; }) : [];
  es.forEach(function (x) { x.alts = ptAlts(x.hint); });
  function isW(t) { return /^[A-Za-zÀ-ÿ]/.test(t); }
  function find(key) { for (var q = 0; q < es.length; q++) if (es[q].alts.indexOf(key) >= 0) return es[q].w; return ''; }
  function stem(wd) {
    for (var q = 0; q < es.length; q++) for (var a = 0; a < es[q].alts.length; a++) {
      var al = es[q].alts[a]; if (al.indexOf(' ') < 0 && /r$/.test(al) && al.length >= 4 && wd.length > al.length - 2 && wd.indexOf(al.slice(0, -2)) === 0 && wd !== al.slice(0, -2)) return es[q].w;
    } return '';
  }
  while (i < toks.length) {
    var t = toks[i]; if (!isW(t)) { out.push({ w: t, hint: '', word: false }); i++; continue; }
    var done = false;
    for (var n = 3; n >= 1 && !done; n--) {
      var parts = [t], j = i + 1;
      while (parts.length < n && toks[j] === ' ' && toks[j + 1] && isW(toks[j + 1])) { parts.push(toks[j + 1]); j += 2; }
      if (parts.length !== n) continue;
      var key = nrm(parts.join(' ')), hnt = find(key);
      if (!hnt && n === 1) hnt = stem(key);
      if (!hnt) { var r = rhint()[key], ks = r ? Object.keys(r) : []; if (ks.length === 1) hnt = r[ks[0]]; }
      if (hnt) { out.push({ w: parts.join(' '), hint: hnt, word: true }); i = j; done = true; }
    }
    if (!done) { out.push({ w: t, hint: '', word: true }); i++; }
  }
  return out;
}
function ptEl(pt, en, o) {
  o = o || {}; var box = h('span', { class: 'sent ptx' }), segs = ptSegs(pt, en);
  var withHint = segs.filter(function (x) { return x.hint; }).length;
  var wc = words(pt).length;
  if (en && ((o.whole && wc <= 2) || (!withHint && wc <= 6))) segs = [{ w: String(pt), hint: en, word: true }];
  segs.forEach(function (sg) {
    if (!sg.word) { box.append(sg.w); return; }
    var sp = h('span', { class: 'w' + (sg.hint ? '' : ' nohint'), role: 'button', tabindex: '0' }, sg.w);
    function tap(e) { e.stopPropagation(); if (sg.hint) tipOn(sp, sg.hint); else clearTip(); }
    sp.addEventListener('click', tap);
    sp.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(e); } });
    box.append(sp);
  });
  return box;
}
/* cena: fantasminha + balão (com 🔊 e palavras tocáveis, ou texto simples em português) */
var sceneG = null;
function scene(text, o) {
  o = o || {};
  var g = castFor(o.seed || text, 66, o.mood || 'idle', o.shift || 0); if (!sceneG) sceneG = g;
  g.addEventListener('click', function () { hop(g); sfx('tap'); });
  var bub = h('div', { class: 'bub' + (text === '' ? ' empty' : '') });
  if (o.spk) bub.append(h('button', { type: 'button', class: 'spk', 'aria-label': 'Ouvir a frase', onclick: function () { speak(text); } }, ico('spk', 24)));
  if (o.node) bub.append(o.node); else bub.append(o.plain ? h('span', { class: 'pt' }, ptEl(text, o.seed)) : sentEl(text));
  return h('div', { class: 'scene' + (o.side === 'r' ? ' r' : '') }, g, bub);
}
function xq(t, sub) { return h('h2', { class: 'xq' }, t, sub ? h('small', null, sub) : null); }

/* lista de opções numeradas (teclas 1, 2, 3...) */
function optList(c, opts, o) {
  o = o || {};
  var sel = null, bs = [], wrap = h('div', { class: 'opts' });
  opts.forEach(function (t, i) {
    var b = h('button', { type: 'button', class: 'optn', 'data-k': String(i + 1), style: '--i:' + i }, h('span', { class: 'kb' }, String(i + 1)), h('span', { class: 'tx' }, t));
    b.onclick = function () { if (b.disabled) return; sel = t; bs.forEach(function (x) { x.classList.toggle('sel', x === b); }); c.enable(true); if (o.speak) speak(t); if (o.pick) o.pick(t); };
    bs.push(b); wrap.append(b);
  });
  return { el: wrap, get: function () { return sel; }, lock: function (right) {
    bs.forEach(function (b, i) { b.disabled = true; b.classList.remove('sel'); if (opts[i] === right) b.classList.add('right'); else if (opts[i] === sel) b.classList.add('wrong'); });
  } };
}
function ansLine(t) { return h('div', { class: 'ln' }, h('strong', null, t)); }

QV.choose = function (q, c) {
  var en2 = q.dir === 'en2pt';
  if (!en2 && Math.random() < 0.3) { var im = imgOpts(q); if (im) return imgChoice(q, c, im); }
  else if (bankOk(q) && Math.random() < 0.6) return bankPt(q, c);
  c.box.append(xq(en2 ? 'Selecione o significado correto:' : 'Como se diz em inglês?'));
  c.box.append(en2 ? scene(q.en, { spk: true }) : scene(q.prompt, { plain: true, seed: q.en }), en2 ? document.createDocumentFragment() : ctxChip(q));
  var L = optList(c, q.options, { speak: !en2 });
  c.box.append(L.el);
  if (en2) speak(q.en);
  c.arm(function () { var ok = L.get() === q.answer; L.lock(q.answer); c.done(ok, ok ? h('div', null, q.en + ' = ' + q.pt) : [ansLine(q.answer), h('div', { class: 'ln' }, q.en + ' = ' + q.pt)], q.en); });
};
QV.quiz = function (q, c) {
  c.box.append(xq('Escolha a certa:'), h('p', { class: 'big' }, q.prompt));
  var L = optList(c, q.options); c.box.append(L.el);
  c.arm(function () { var ok = L.get() === q.answer; L.lock(q.answer); c.done(ok, ok ? null : ansLine(q.answer)); });
};
QV.fix = function (q, c) {
  c.box.append(xq('Qual frase está certa?'), scene(q.pt, { plain: true, seed: q.right }));
  var L = optList(c, shuffle([q.wrong, q.right]), { speak: true }); c.box.append(L.el);
  c.arm(function () { var ok = L.get() === q.right; L.lock(q.right); c.done(ok, ok ? rich(q.why) : [ansLine(q.right), h('div', { class: 'ln' }, rich(q.why))], q.right); });
};
/* "Qual destas imagens é ...?": 3 cartas com figurinha e a palavra em inglês */
function imgOpts(q) {
  var ans = String(q.answer || '').toLowerCase().trim(), pa = picOf(q.answer);
  if (pa && q.options && q.options.length >= 3) {
    var seenI = {}, okAll = q.options.every(function (o) { var pp = picOf(o); if (!pp || seenI[pp]) return false; seenI[pp] = 1; return true; });
    if (okAll) return shuffle([q.answer].concat(q.options.filter(function (o) { return o !== q.answer; }).slice(0, 2)).map(function (o) { return { k: String(o).toLowerCase().trim(), pic: picOf(o), ans: o === q.answer }; }));
  }
  var k = emoKey(q.answer); if (!k) return null;
  var ws = wordSet(), pool = Object.keys(EMO).filter(function (w) { return !EMOBAN.test(w) && w !== k && EMO[w] !== EMO[k] && ws.indexOf(w) >= 0; });
  if (pool.length < 2) pool = Object.keys(EMO).filter(function (w) { return !EMOBAN.test(w) && w !== k && EMO[w] !== EMO[k]; });
  var two = shuffle(pool).slice(0, 2); if (two.length < 2) return null;
  return shuffle([k].concat(two)).map(function (w) { return { k: w, em: EMO[w], ans: w === k }; });
}
function imgChoice(q, c, im) {
  var right = im.filter(function (o) { return o.ans; })[0].k, sel = null, bs = [], grid = h('div', { class: 'icards' });
  c.box.append(xq('Qual destas imagens é “' + q.prompt + '”?'));
  im.forEach(function (o, i) {
    var b = h('button', { type: 'button', class: 'icard', 'data-k': String(i + 1), style: '--i:' + i }, h('span', { class: 'em', 'aria-hidden': 'true' }, o.pic ? h('img', { src: o.pic, alt: '', draggable: 'false' }) : emoNode(o.em)), h('span', { class: 'lb' }, h('span', null, o.k), h('span', { class: 'kb' }, String(i + 1))));
    b.onclick = function () { if (b.disabled) return; sel = o.k; bs.forEach(function (x) { x.classList.toggle('sel', x === b); }); c.enable(true); speak(o.k); };
    bs.push(b); grid.append(b);
  });
  c.box.append(grid, ctxChip(q));
  c.arm(function () {
    var ok = sel === right;
    bs.forEach(function (b, i) { b.disabled = true; b.classList.remove('sel'); if (im[i].k === right) b.classList.add('right'); else if (im[i].k === sel) b.classList.add('wrong'); });
    c.done(ok, ok ? h('div', null, q.en + ' = ' + q.pt) : [ansLine(q.answer), h('div', { class: 'ln' }, q.en + ' = ' + q.pt)], q.en);
  });
}

/* ajuda para quem não lembra como se escreve */
function pattern(ans, lvl) {
  return ans.split(/\s+/).map(function (w) {
    var Lt = w.split('');
    return Lt.map(function (ch, i) {
      if (!/[A-Za-z]/.test(ch)) return ch;
      if (lvl >= 3 && Lt.length > 2 && (i === 0 || i === Lt.length - 1)) return ch;
      if (lvl >= 2 && i === 0) return ch;
      return '_';
    }).join(' ');
  });
}
var WORDSET = null;
function wordSet() {
  if (!WORDSET) {
    var o = {};
    GL.w.concat(GL.v).forEach(function (p) { var w = p[0].toLowerCase(); if (/^[a-z']{2,}$/.test(w)) o[w] = 1; });
    GL.s.forEach(function (p) { words(p[0]).forEach(function (w) { if (w.length > 1) o[w] = 1; }); });
    WORDSET = Object.keys(o);
  }
  return WORDSET;
}
function suggest(prefix, mine) {
  var p = prefix.toLowerCase().replace(/[^a-z']/g, ''); if (!p) return [];
  var out = mine.filter(function (w) { return w.indexOf(p) === 0; }).slice(0, 3);
  shuffle(wordSet().filter(function (w) { return w.indexOf(p) === 0; })).forEach(function (w) { if (out.length < 6 && out.indexOf(w) < 0) out.push(w); });
  return out.sort();
}
/* escrever (modo 'write'), ouvir e escrever ('listen') e autocompletar ('auto') */
function writeLike(q, c, mode) {
  var listenOnly = mode === 'listen', auto = mode === 'auto', targets = targetsOf(q), lvl = auto ? 1 : 0, sugOn = auto, helped = false, isVerb = /^to [A-Za-z]+$/i.test(q.answer);
  var input = h('textarea', { class: 'xtext', rows: '3', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', enterkeyhint: 'done', placeholder: 'Escreva em inglês', 'aria-label': 'Escreva em inglês' });
  c.box.append(xq(listenOnly ? 'O que você ouviu?' : auto ? 'Autocompletar: escreva em inglês' : isVerb ? 'Escreva o verbo em inglês:' : 'Escreva em inglês:', auto ? 'Digite as primeiras letras e toque na palavra certa.' : isVerb ? 'Pode ser com ou sem “to”.' : ''));
  if (listenOnly) {
    var gh = ghost(92, { c: 'sky', acc: 'phones', mood: 'happy' });
    c.box.append(h('div', { class: 'listenrow' }, gh, h('div', { class: 'lbtns' },
      h('button', { type: 'button', class: 'lb1', onclick: function () { hop(gh); speak(q.en); } }, ico('spk', 26), 'Ouvir'),
      h('button', { type: 'button', class: 'lb2', onclick: function () { hop(gh); speak(q.en, 0.55); } }, emoNode('🐢'), 'Ouvir devagar'))));
  }
  else c.box.append(scene(q.prompt, { plain: true, seed: q.en }), ctxChip(q));
  function grow() { input.style.height = 'auto'; input.style.height = Math.max(input.scrollHeight + 4, 0) + 'px'; }
  input.addEventListener('input', grow); setTimeout(grow, 0);
  var liveEl = h('div', { class: 'wm live', 'aria-live': 'polite' }), capEl = h('div', { class: 'pcap' }), hintEl = h('div', { class: 'patt', 'aria-live': 'polite' }), sugEl = h('div', { class: 'sug' }), note = h('p', { class: 'livehint' });
  var tw = []; targets.forEach(function (t) { words(t).forEach(function (w) { if (tw.indexOf(w) < 0) tw.push(w); }); });
  var HB = ['Dica: tamanho das palavras', 'Mais uma dica: 1ª letra', 'Mais uma dica: última letra', 'Dica: ouvir a frase', 'Ouvir de novo'];
  var hbtn = btn(HB[lvl], function () {
    if (lvl >= 3) { speak(q.en); helped = true; lvl = 4; } else { lvl++; if (lvl >= 2) helped = true; }
    paintHint(); input.focus();
  });
  var sbtn = auto ? null : btn('Autocompletar', function () { sugOn = !sugOn; if (sugOn) helped = true; paintHint(); updSug(); input.focus(); }, '', 'pencil');
  function paintHint() {
    var t = lvl >= 1 ? pattern(q.answer, Math.min(lvl, 3)) : [];
    hintEl.replaceChildren.apply(hintEl, t.map(function (w) { return h('span', { class: 'pw' }, w); })); hintEl.style.display = t.length ? '' : 'none';
    capEl.textContent = lvl >= 3 ? 'Dica: mostrando a 1ª e a última letra de cada palavra. Cada traço é uma letra que falta.' : lvl === 2 ? 'Dica: mostrando a 1ª letra de cada palavra. Cada traço é uma letra que falta.' : lvl === 1 ? 'Dica: cada grupo de traços é uma palavra e cada traço é uma letra.' : ''; capEl.style.display = lvl >= 1 ? '' : 'none';
    hbtn.textContent = HB[Math.min(lvl, 4)];
    note.replaceChildren.apply(note, helped ? [document.createTextNode('Com dica, a frase volta no fim da rodada para você treinar de novo.')] : [h('span', { class: 'lg ok' }, '✓ verde = certa'), h('span', { class: 'lg bad' }, '✗ vermelha = errada')]);
    if (sbtn) sbtn.classList.toggle('on', sugOn);
  }
  function updSug() {
    sugEl.replaceChildren(); sugEl.style.display = sugOn && !input.readOnly ? '' : 'none';
    if (!sugOn || input.readOnly) return;
    var m = /(\S*)$/.exec(input.value), pre = m ? m[1] : '';
    if (!pre) { sugEl.append(h('span', { class: 'small' }, 'Digite a primeira letra da palavra e as sugestões aparecem aqui.')); return; }
    var list = suggest(pre, tw);
    if (!list.length) { sugEl.append(h('span', { class: 'small' }, 'Nenhuma palavra conhecida começa com "' + pre + '". Confira as letras.')); return; }
    list.forEach(function (w) {
      sugEl.append(h('button', { type: 'button', class: 'chip2', onclick: function () { input.value = input.value.slice(0, input.value.length - pre.length) + w + ' '; input.dispatchEvent(new Event('input')); input.focus(); } }, w));
    });
  }
  c.box.append(input, liveEl, capEl, hintEl, sugEl, note);
  if (!listenOnly) c.box.append(h('div', { class: 'xtools' }, hbtn, sbtn));
  input.addEventListener('input', function () {
    if (input.readOnly) return;
    var r = bestLive(input.value, targets); liveEl.replaceChildren();
    r.marks.forEach(function (m) { liveEl.append(h('span', { class: m.s === 'ok' ? 'y' : m.s === 'bad' ? 'n' : 'p' }, m.w)); });
    input.classList.toggle('good', r.full);
    c.enable(words(input.value).length > 0);
    updSug();
  });
  c.arm(function () {
    if (!words(input.value).length) return;
    var k = sameAny(input.value, targets), ok = k >= 0;
    input.readOnly = true; input.blur(); updSug();
    var soft = helped && !listenOnly;
    if (ok) return c.done(true, [h('div', null, k === 0 ? q.answer : [h('span', { class: 'small' }, 'Também se diz: '), h('strong', null, q.answer)]), k === 0 ? altNote(q) : null], q.en, soft);
    var a = words(input.value), tt = targets[0], bl = -1;
    targets.forEach(function (t) { var l = diff(a, words(t)).lcs; if (l > bl) { bl = l; tt = t; } });
    var t = words(tt), d = diff(a, t);
    var mine = h('div', { class: 'ln' }, 'Você escreveu: ');
    a.forEach(function (w, i) { mine.append(h('span', { style: d.ma[i] ? '' : 'text-decoration:line-through;font-weight:700' }, w), ' '); });
    var miss = t.filter(function (w, i) { return !d.mb[i]; });
    c.done(false, [ansLine(tt), mine, miss.length ? h('div', { class: 'ln' }, 'Faltou ou mudou: ', h('strong', null, miss.join(', '))) : null, altNote(q), h('div', { class: 'small' }, q.pt)], q.en);
  });
  paintHint(); updSug();
  if (listenOnly) speak(q.en);
  setTimeout(function () { if (!listenOnly) try { input.focus({ preventScroll: true }); } catch (e) {} }, 80);
}
QV.write = function (q, c) { writeLike(q, c, 'write'); };
QV.auto = function (q, c) { writeLike(q, c, 'auto'); };
QV.listen = function (q, c) { writeLike(q, c, 'listen'); };
/* animação de deslizar: as peças saem da posição antiga e vão para a nova */
function flip(boxes, fn) {
  var first = {};
  boxes.forEach(function (bx) { [].forEach.call(bx.children, function (k) { if (k.dataset.ix != null) first[k.dataset.ix] = k.getBoundingClientRect(); }); });
  fn();
  if (!document.body.animate || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  boxes.forEach(function (bx) {
    [].forEach.call(bx.children, function (k) {
      var f = first[k.dataset.ix]; if (!f) return;
      var l = k.getBoundingClientRect(), dx = f.left - l.left, dy = f.top - l.top;
      if (Math.abs(dx) + Math.abs(dy) < 2) return;
      k.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'none' }], { duration: 280, easing: 'cubic-bezier(.2,.9,.25,1.12)' });
    });
  });
}
/* banco de palavras: linhas em cima, palavras embaixo (as que subiram deixam um vazio cinza) */
function bankUI(c, toks, extra, o) {
  o = o || {};
  var all = toks.concat(extra), order = shuffle(all.map(function (_, i) { return i; })), placed = [], fin = false;
  var lines = h('div', { class: 'lines' }), bank = h('div', { class: 'bank' });
  function drop(ix, x, y) {
    var was = placed.indexOf(ix); if (was >= 0) placed.splice(was, 1);
    if (inside(lines, x, y, 18)) {
      var kids = [].slice.call(lines.children).filter(function (k) { return +k.dataset.ix !== ix; }), pos = kids.length;
      for (var i = 0; i < kids.length; i++) { var r = kids[i].getBoundingClientRect(); if (y < r.top - 4 || (y <= r.bottom + 4 && x < r.left + r.width / 2)) { pos = i; break; } }
      placed.splice(pos, 0, ix);
    }
    draw();
  }
  function tile(ix) {
    var b = h('button', { type: 'button', class: 'wt', 'data-ix': ix }, all[ix]);
    dragify(b, {
      tap: function () { if (fin) return; var w = placed.indexOf(ix); if (o.say && w < 0) speak(all[ix]); flip([lines, bank], function () { if (w >= 0) placed.splice(w, 1); else placed.push(ix); draw(); }); },
      drop: function (x, y) { if (!fin) flip([lines, bank], function () { drop(ix, x, y); }); },
      over: function (x, y) { lines.classList.toggle('over', x >= 0 && inside(lines, x, y, 18)); }
    });
    return b;
  }
  function draw() {
    lines.replaceChildren(); bank.replaceChildren();
    placed.forEach(function (ix) { lines.append(tile(ix)); });
    order.forEach(function (ix) { bank.append(placed.indexOf(ix) < 0 ? tile(ix) : h('span', { class: 'wt ghosted', 'aria-hidden': 'true' }, all[ix])); });
    c.enable(placed.length > 0);
  }
  draw();
  return { el: [lines, bank], get: function () { return placed.map(function (i) { return all[i]; }); }, lock: function () { fin = true; } };
}
function extraWords(toks, n) {
  var have = {}; toks.forEach(function (t) { have[t.toLowerCase().replace(/[^a-z']/g, '')] = 1; });
  var pool = shuffle(wordSet().filter(function (w) { return !have[w] && w.length > 1 && !TINY.test(w); })), out = [];
  pool.forEach(function (w) { if (out.length < n) out.push(w); });
  return out;
}
QV.tiles = function (q, c) {
  var toks = q.answer.split(/\s+/);
  c.box.append(xq('Escreva em inglês:'), scene(q.prompt, { plain: true, seed: q.en }), ctxChip(q));
  var B = bankUI(c, toks, extraWords(toks, toks.length >= 5 ? 2 : 1), { say: true });
  c.box.append.apply(c.box, B.el);
  c.arm(function () {
    B.lock(); var mine = B.get().join(' '), ok = sameAny(mine, targetsOf(q)) >= 0;
    c.done(ok, ok ? h('div', null, q.answer) : [ansLine(q.answer), h('div', { class: 'ln' }, 'Você montou: ' + mine)], q.en);
  });
  c.tools(h('button', { type: 'button', onclick: function () { speak(q.en); } }, ico('spk', 18), 'Dica: ouvir a frase'));
};
/* "Escreva em português": frase em inglês, monta a tradução com palavras soltas (mais palavras que o necessário) */
function ptToks(pt) { return String(pt).replace(/[.!?¿¡,;:…]+/g, ' ').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean); }
function bankOk(q) {
  if (!q.en || !q.pt || words(q.en).length < 3 || /[()\/]/.test(q.pt)) return false;
  var t = ptToks(q.pt); return t.length >= 3 && t.length <= 9;
}
function bankPt(q, c) {
  var toks = ptToks(q.pt), have = {}; toks.forEach(function (t) { have[t.toLowerCase()] = 1; });
  var ex = []; shuffle(GL.s).forEach(function (p) { if (/[()\/]/.test(p[1])) return; ptToks(p[1]).forEach(function (t) { var k = t.toLowerCase(); if (ex.length < 3 && !have[k] && t.length > 1 && ex.indexOf(k) < 0) ex.push(k); }); });
  c.box.append(xq('Escreva em português:'), scene(q.en, { spk: true }), ctxChip(q));
  var B = bankUI(c, toks, ex.slice(0, 3), { say: false });
  c.box.append.apply(c.box, B.el);
  speak(q.en);
  c.arm(function () {
    B.lock(); var mine = B.get().join(' '), ok = mine.toLowerCase() === toks.join(' ').toLowerCase();
    c.done(ok, ok ? h('div', null, q.en + ' = ' + q.pt) : [ansLine(q.pt), h('div', { class: 'ln' }, 'Você montou: ' + mine)], q.en);
  });
}
QV.gap = function (q, c) {
  var typed = /^[A-Za-z']{2,}$/.test(q.answer) && Math.random() < 0.4;
  if (typed) {
    var inp = h('input', { type: 'text', class: 'gi', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', 'aria-label': 'Palavra que falta', style: 'width:calc(' + (q.answer.length + 1) + 'ch + 1.6rem)' }), line = h('p', { class: 'gapline' });
    q.ws.forEach(function (w, i) { if (i === q.ix) line.append(q.pre, inp, q.post, ' '); else line.append(w + ' '); });
    c.box.append(xq('Escreva a palavra que falta:'), scene(q.pt, { plain: true, seed: q.en }), line, ctxChip(q));
    inp.addEventListener('input', function () { c.enable(inp.value.trim().length > 0); inp.style.width = 'calc(' + (Math.max(inp.value.length, q.answer.length) + 1) + 'ch + 1.6rem)'; });
    c.arm(function () {
      var v = inp.value.trim(); if (!v) return; inp.readOnly = true; inp.blur();
      var ok = v.toLowerCase() === q.answer.toLowerCase();
      c.done(ok, ok ? h('div', null, q.en) : [ansLine(q.answer), h('div', { class: 'ln' }, q.en)], q.en);
    });
    setTimeout(function () { try { inp.focus({ preventScroll: true }); } catch (e) {} }, 80);
    return;
  }
  var blank = h('span', { class: 'blank', role: 'button', tabindex: '0', 'aria-label': 'Espaço vazio' }, ' '), line2 = h('span', { class: 'sent' });
  q.ws.forEach(function (w, i) { if (i === q.ix) line2.append(q.pre, blank, q.post, ' '); else line2.append(sentEl(w), ' '); });
  c.box.append(xq('Complete o espaço vazio:'), scene('', { node: line2, spk: false, seed: q.en }), h('p', { class: 'mut', style: 'margin:0 0 1rem' }, q.pt), ctxChip(q));
  var L = optList(c, q.options, { speak: true, pick: function (t) { blank.textContent = t; blank.classList.add('fill'); } }); c.box.append(L.el);
  c.arm(function () {
    var ok = String(L.get()).toLowerCase() === q.answer.toLowerCase(); L.lock(q.options.filter(function (o) { return o.toLowerCase() === q.answer.toLowerCase(); })[0]);
    blank.classList.remove('fill'); blank.textContent = q.answer;
    c.done(ok, ok ? h('div', null, q.en) : [ansLine(q.answer), h('div', { class: 'ln' }, q.en)], q.en);
  });
};
/* "Complete a conversa": duas falas, a segunda com espaço vazio, opções são frases inteiras */
QV.dlg = function (q, c) {
  var fill = h('span', { class: 'pt' }, ' ');
  c.box.append(xq('Complete a conversa:'), scene(q.a.en, { spk: true, seed: q.a.sp }), scene('', { node: fill, side: 'r', seed: q.b.sp, shift: 3 }));
  var L = optList(c, q.options, { speak: true, pick: function (t) { fill.textContent = t; fill.parentNode.classList.remove('empty'); } }); c.box.append(L.el);
  speak(q.a.en);
  c.arm(function () { var ok = L.get() === q.answer; L.lock(q.answer); c.done(ok, ok ? h('div', null, q.b.en + ' = ' + q.b.pt) : [ansLine(q.answer), h('div', { class: 'ln' }, q.b.pt)], q.answer); });
};
/* combinar pares: português à esquerda (1-5), inglês à direita (6-0); tocar no inglês fala a palavra */
var LK = ['1', '2', '3', '4', '5'], RK = ['6', '7', '8', '9', '0'];
QV.pairs = function (q, c) {
  c.noFoot(); c.box.append(xq('Combine os pares:'));
  var left = shuffle(q.items), right = shuffle(q.items), selL = -1, selR = -1, miss = 0, hit = 0, wrong = {}, busy = false, L = [], Rg = [], grid = h('div', { class: 'pgrid' });
  function clear() { L.concat(Rg).forEach(function (b) { b.classList.remove('sel', 'miss'); }); selL = selR = -1; busy = false; }
  function tryMatch() {
    if (selL < 0 || selR < 0) return;
    var a = left[selL], b = right[selR], bl = L[selL], br = Rg[selR];
    if (a[0] === b[0]) {
      bl.classList.remove('sel'); br.classList.remove('sel'); bl.classList.add('hit'); br.classList.add('hit'); bl.disabled = br.disabled = true; hit++; selL = selR = -1; sfx('tap');
      if (hit === q.items.length) {
        Object.keys(wrong).forEach(hardAdd);
        var bad = q.items.filter(function (i) { return wrong[i[0]]; });
        setTimeout(function () {
          c.done(miss === 0, miss ? [h('div', null, 'Você errou ' + miss + (miss === 1 ? ' ligação' : ' ligações') + '. Estas você confundiu:')].concat(bad.map(function (i) { return h('div', { class: 'ln' }, h('strong', null, i[0]), ' = ' + i[1]); })) : null, null, false, { paid: true });
        }, 420);
      }
    } else {
      miss++; wrong[a[0]] = 1; wrong[b[0]] = 1; busy = true; bl.classList.add('miss'); br.classList.add('miss'); sfx('bad'); buzz(25); setTimeout(clear, 520);
    }
  }
  left.forEach(function (p, i) {
    var b = h('button', { type: 'button', class: 'pbtn', 'data-k': LK[i] }, h('span', { class: 'kb' }, LK[i]), h('span', { class: 'tx' }, p[1]));
    b.onclick = function () { if (busy || b.disabled) return; if (selL >= 0) L[selL].classList.remove('sel'); selL = i; b.classList.add('sel'); tryMatch(); }; L.push(b);
  });
  right.forEach(function (p, i) {
    var b = h('button', { type: 'button', class: 'pbtn', 'data-k': RK[i] }, h('span', { class: 'kb' }, RK[i]), h('span', { class: 'tx' }, p[0]));
    b.onclick = function () { if (busy || b.disabled) return; speak(p[0]); if (selR >= 0) Rg[selR].classList.remove('sel'); selR = i; b.classList.add('sel'); tryMatch(); }; Rg.push(b);
  });
  for (var i = 0; i < left.length; i++) grid.append(L[i], Rg[i]);
  c.box.append(grid);
};
/* montar a palavra letra por letra: cada letra fica verde ou vermelha na hora */
QV.spell = function (q, c) {
  var w = q.answer, Lt = w.split(''), order = shuffle(Lt.map(function (_, i) { return i; })), placed = [], fin = false, helped = false;
  var slot = h('div', { class: 'letters slot' }), bank = h('div', { class: 'letters bank' });
  function tile(ix, on) {
    var cls = 'wt lt'; if (on) { var pos = placed.indexOf(ix); cls += Lt[ix].toLowerCase() === w.charAt(pos).toLowerCase() ? ' okl' : ' badl'; }
    return h('button', { type: 'button', class: cls, 'data-ix': ix, onclick: function () { if (!fin) press(ix); } }, Lt[ix].toLowerCase());
  }
  function draw() {
    slot.replaceChildren(); bank.replaceChildren();
    placed.forEach(function (ix) { slot.append(tile(ix, true)); });
    order.forEach(function (ix) { if (placed.indexOf(ix) < 0) bank.append(tile(ix, false)); });
    c.enable(placed.length === Lt.length);
  }
  function press(ix) { var at = placed.indexOf(ix); flip([slot, bank], function () { if (at >= 0) placed.splice(at, 1); else placed.push(ix); draw(); }); }
  c.arm(function () {
    fin = true; var mine = placed.map(function (i) { return Lt[i]; }).join(''), ok = mine.toLowerCase() === w.toLowerCase();
    c.done(ok, ok ? [h('div', null, q.prefix + w), altNote(q)] : [ansLine(q.prefix + w), h('div', { class: 'ln' }, 'Você montou: ' + mine), altNote(q)], q.en, ok && helped);
  });
  var first = h('button', { type: 'button', onclick: function () {
    if (fin || placed.length) return;
    var ix = order.filter(function (i) { return Lt[i].toLowerCase() === w.charAt(0).toLowerCase(); })[0]; helped = true; press(ix); first.disabled = true;
  } }, 'Dica: 1ª letra');
  c.box.append(xq(q.prefix ? 'Monte o verbo em inglês:' : 'Monte a palavra em inglês:', q.prefix ? 'Letra por letra, sem o “to”.' : 'Letra por letra.'), scene(q.prefix ? q.prompt + '  (verbo)' : q.prompt, { plain: true, seed: q.en }), ctxChip(q), slot, bank);
  c.tools(first, h('button', { type: 'button', onclick: function () { helped = true; speak(q.en); } }, ico('spk', 18), 'Dica: ouvir'), h('button', { type: 'button', onclick: function () { if (fin) return; flip([slot, bank], function () { placed = []; draw(); }); } }, 'Limpar'));
  draw();
};
function marksEl(r) { var e = h('div', { class: 'wm' }); r.marks.forEach(function (m) { e.append(h('span', { class: m.ok ? 'y' : 'n' }, m.w)); }); return e; }
function speakLike(q, c, hidden) {
  var tries = 0, hinted = false, live = false, rec = null, shown = !hidden, ended = false;
  var res = h('div'), heard = h('div', { class: 'heard' }), enEl = h('div', { class: 'bubwrap' });
  var mic = h('button', { type: 'button', class: 'micbar', 'aria-label': 'Falar' }), lab = h('span', null, 'Clique para falar');
  function setMic(on, text) { mic.replaceChildren(ico(on ? 'stop' : 'mic', 28), lab); lab.textContent = text; mic.classList.toggle('live', false); }
  function idle(t) { live = false; setMic(false, t || 'Clique para falar'); }
  setMic(false, 'Clique para falar');
  function drawEn() { var sd = q.ctx ? 'r' : ''; enEl.replaceChildren(shown ? scene(q.en, { spk: true, seed: q.en, side: sd, shift: q.ctx ? 3 : 0 }) : scene(q.pt, { plain: true, seed: q.en, side: sd, shift: q.ctx ? 3 : 0 })); }
  function reveal(free) { if (!shown) { shown = true; if (!free) hinted = true; drawEn(); } }
  function skipFn() { ended = true; c.done(false, [ansLine(q.en), h('div', { class: 'small' }, q.pt)], q.en); }
  function pass(fb) { ended = true; c.done(true, fb, null, tries > 2 || (hidden && hinted)); }
  c.setSkip('Não posso falar');
  if (q.ctx) c.box.append(xq('Responda falando:'), scene(q.ctx[1], { spk: true, seed: q.ctx[0] }));
  else c.box.append(xq(hidden ? (q.verb ? 'Diga o verbo em inglês:' : 'Diga em inglês, sem ler:') : 'Fale esta frase:'));
  drawEn();
  c.box.append(ctxChip(q), enEl);
  c.box.append(h('div', { class: 'xtools' }, h('button', { type: 'button', onclick: function () { if (hidden) { hinted = true; } speak(q.en, 0.55); } }, ico('spk', 18), 'Ouvir devagar'), hidden ? h('button', { type: 'button', onclick: function () { hinted = true; speak(q.en); } }, ico('spk', 18), 'Dica: ouvir a frase') : null));
  c.box.append(mic, heard, res);
  function toWrite() { c.swap({ t: 'write', en: q.en, pt: q.pt, answer: q.en, prompt: q.pt, alts: q.alts || [] }); }
  function onSR(alts, err) {
    if (ended) return;
    if (!alts) {
      idle();
      res.replaceChildren(h('div', { class: 'msg warn' }, err === 'not-allowed' || err === 'service-not-allowed' ? 'O navegador bloqueou o microfone. Libere o microfone para este site nas configurações do navegador.' : err === 'no-speech' || err === 'aborted' ? 'Não ouvi nada. Toque no microfone e fale perto do celular.' : err === 'network' ? 'O reconhecimento de voz precisa de internet. Confira a conexão.' : 'O microfone falhou (' + err + ').'),
        h('div', { class: 'actions' }, btn('Escrever esta frase', toWrite, '', 'pencil')));
      return;
    }
    tries++;
    var r = bestCheck(q, alts, fopt({ lax: q.lax }));
    if (r.ok) { reveal(true); return pass([marksEl(r), h('div', { class: 'small' }, r.homo.length ? '"' + r.homo[0].target + '" e "' + r.homo[0].heard + '" têm o mesmo som: o microfone não separa as duas. A diferença só aparece na escrita.' : r.level === 2 ? 'Todas as palavras foram reconhecidas.' : 'Aceito! O microfone deixou passar uma palavrinha, mas o resto está certo.')]); }
    idle();
    if (hidden && tries >= 2) reveal();
    var falt = r.marks.filter(function (m) { return !m.ok; }).length;
    res.replaceChildren(h('div', { class: 'msg bad' }, h('strong', null, 'Ainda não. '),
      (shown ? 'As palavras em vermelho não foram reconhecidas. ' : falt + ' palavra(s) não foram reconhecidas. ') + 'O microfone às vezes erra: tente de novo, devagar e perto do celular.', shown ? marksEl(r) : null),
      h('div', { class: 'actions' }, (r.pairs.length || tries >= 2) ? btn('Eu falei certo, aceitar', function () { if (r.pairs.length) calAdd(r.pairs); reveal(true); pass([h('div', { class: 'small' }, r.pairs.length ? 'Aceito. O app aprendeu o seu jeito de falar "' + r.pairs[0][0] + '" neste aparelho.' : 'Aceito.')]); }) : null,
        tries >= 2 ? btn('Mostrar a resposta', skipFn) : null));
  }
  function onRec(url, err) {
    if (ended) return;
    idle('Toque para gravar de novo');
    if (!url) { res.replaceChildren(h('div', { class: 'msg warn' }, err === 'not-allowed' ? 'O navegador bloqueou o microfone. Libere o microfone para este site.' : 'Não consegui gravar. Tente de novo.'), h('div', { class: 'actions' }, btn('Escrever esta frase', toWrite, '', 'pencil'))); return; }
    tries++; reveal(true);
    var au = new Audio(url);
    res.replaceChildren(h('div', { class: 'msg info' }, 'Compare: ouça o modelo e depois a sua voz. Ficou igual?'),
      h('div', { class: 'actions' }, say(q.en, 'Modelo'), btn('Minha voz', function () { quiet(); au.currentTime = 0; au.play(); }, '', 'spk')),
      h('div', { class: 'actions' }, btn('Ficou igual', function () { pass(h('div', null, q.en)); }, 'primary'), tries >= 2 ? btn('Mostrar a resposta', skipFn) : null));
  }
  mic.onclick = function () {
    if (live) { if (rec) rec.stop(); return; }
    res.replaceChildren(); heard.textContent = '';
    if (SRC()) { live = true; setMic(true, 'Preparando o microfone...'); rec = listen(null, onSR, [q.en], function () { if (!live) return; mic.classList.add('live'); lab.textContent = 'Pode falar agora!'; }); }
    else if (canRecord()) { live = true; setMic(true, 'Gravando... toque para parar'); mic.classList.add('live'); rec = record(onRec); }
    else {
      reveal(true);
      res.replaceChildren(h('div', { class: 'msg info' }, 'Este navegador não libera o microfone. Fale em voz alta, compare com o modelo e marque. No Chrome a conferência é automática.'),
        h('div', { class: 'actions' }, btn('Falei igual', function () { pass(h('div', null, q.en)); }, 'primary'), btn('Preciso repetir', function () { speak(q.en, 0.7); })));
    }
  };
  if (!hidden) speak(q.en); else if (q.ctx) speak(q.ctx[1]);
}
QV.speak = function (q, c) { speakLike(q, c, false); };
QV.say = function (q, c) { speakLike(q, c, true); };

/* "Complete a conversa": monta uma pergunta a partir de duas falas seguidas da conversa da unidade */
function mkDlg(u, avoid) {
  var ls = sec(u, 'dialogo'); if (ls.length < 2) return null;
  var ix = [], nw = function (t) { return words(t).length; };
  for (var i = 1; i < ls.length; i++) if (nw(ls[i][1]) >= 2) ix.push(i);
  if (!ix.length) return null;
  /* prefere falas curtas (as duas até 8 palavras); se não houver, as mais curtas */
  var sh = ix.filter(function (j) { return nw(ls[j][1]) <= 8 && nw(ls[j - 1][1]) <= 8; });
  if (!sh.length) sh = ix.slice().sort(function (x, y) { return nw(ls[x][1]) + nw(ls[x - 1][1]) - nw(ls[y][1]) - nw(ls[y - 1][1]); }).slice(0, 2);
  var k = shuffle(sh)[0], a = ls[k - 1], b = ls[k], opts = [b[1]], lim = Math.max(8, nw(b[1]) + 2);
  shuffle(ls.map(function (r) { return r[1]; }).concat(sentPool(u).map(function (p) { return p[0]; }))).forEach(function (t) { if (opts.length < 3 && nw(t) <= lim && t !== b[1] && t !== a[1] && opts.indexOf(t) < 0) opts.push(t); });
  if (opts.length < 2) return null;
  return { t: 'dlg', a: { sp: a[0], en: a[1], pt: a[2] }, b: { sp: b[0], en: b[1], pt: b[2] }, en: b[1], pt: b[2], answer: b[1], options: shuffle(opts) };
}

/* ===== motor do treino ===== */
var SKIPL = { speak: 'Não posso falar', say: 'Não posso falar', listen: 'Não posso ouvir' };
function ansOf(q) {
  if (q.t === 'pairs') return q.items.map(function (i) { return h('div', { class: 'ln' }, h('strong', null, i[0]), ' = ' + i[1]); });
  return ansLine(q.t === 'fix' ? q.right : (q.answer || q.en || ''));
}
function play(qs, o) {
  qs = qs.filter(Boolean);
  if (!qs.length) { show(o.title || 'Treino', o.back, card(h('p', null, 'Não há perguntas suficientes aqui.'))); return; }
  var sv = o.rid && S.round && S.round.rid === o.rid && Date.now() - S.round.ts < 7 * 864e5 && S.round.q.length ? S.round : null;
  if (sv) return askResume(sv, qs, o);
  if (o.rid && S.round && S.round.rid === o.rid) { S.round = null; save(); }
  play2(qs, o, null);
}
function xScreen(kids) { show(null, null, h('div', { class: 'xend' }, kids)); document.body.classList.remove('home'); document.body.classList.add('playing'); }
/* a pessoa saiu no meio da rodada (ou a internet caiu): pergunta se quer continuar de onde parou */
function askResume(sv, qs, o) {
  var m = mascot(110, 'think'), n = sv.total - sv.q.length + 1;
  xScreen([m, h('h2', { style: 'margin-top:8px' }, 'Você parou no meio'),
    h('p', { class: 'mut' }, 'Você estava na pergunta ' + n + ' de ' + sv.total + '. Quer continuar de onde parou?'),
    h('div', { class: 'actions' }, btn('Continuar de onde parei', function () { play2(null, o, sv); }, 'primary'), btn('Começar do zero', function () { S.round = null; save(); play2(qs, o, null); }), btn('Voltar', function () { go(o.back); }))]);
  idle(m);
}
function play2(qs, o, sv) {
  var R = sv ? { q: sv.q.map(function (c) { return { q: c.q, retry: !!c.retry, soft: !!c.soft }; }), total: sv.total, first: sv.first, xp: sv.xp }
    : { q: qs.map(function (q) { return { q: q, retry: false, soft: false }; }), total: qs.length, first: 0, xp: 0 };
  var kd = null, combo = 0;
  function keep() {
    if (!o.rid) return;
    S.round = R.q.length ? { rid: o.rid, ts: Date.now(), total: R.total, first: R.first, xp: R.xp, q: R.q.map(function (c) { return { q: c.q, retry: c.retry, soft: c.soft }; }) } : null;
  }
  function stopKeys() { if (kd) { document.removeEventListener('keydown', kd); kd = null; } }
  function leave() { stopKeys(); clearTip(); quiet(); keep(); save(); go(o.back); }
  function draw() {
    stopKeys(); clearTip(); sceneG = null;
    if (!R.q.length) return end();
    var cur = R.q[0], q = cur.q, ans = false, check = null, curQ = q;
    var doneN = Math.max(0, Math.min(R.total - 1, R.total - R.q.length)), last = R.q.length === 1;
    var segs = R.total <= 16 ? R.total : 0, prog = segs ? h('div', { class: 'xseg' }) : h('i', { style: 'width:' + Math.round(100 * doneN / R.total) + '%' });
    if (segs) for (var si = 0; si < segs; si++) prog.append(h('i', { class: si < doneN ? 'on' : si === doneN ? 'cur' : '' }));
    var count = h('div', { class: 'xcount' + (last ? ' last' : '') }, last ? 'Última!' : (doneN + 1) + ' de ' + R.total);
    var close = h('button', { type: 'button', class: 'xclose', 'aria-label': 'Sair', onclick: exitAsk }, ico('x', 18));
    var main = h('div', { class: 'xmain' }), tools = null;
    var checkB = h('button', { type: 'button', class: 'xcheck', disabled: true, onclick: function () { if (check && !checkB.disabled && !ans) check(); } }, 'Verificar');
    var skipB = h('button', { type: 'button', class: 'xskip', onclick: doSkip }, 'Pular');
    var foot = h('div', { class: 'xfoot' }, h('div', null, skipB, checkB));
    var root = h('div', { class: 'xs' }, h('div', { class: 'xbar' }, close, h('div', { class: 'xprog' + (segs ? ' xs2' : ''), role: 'progressbar', 'aria-label': 'Pergunta ' + (doneN + 1) + ' de ' + R.total, 'aria-valuenow': doneN + 1, 'aria-valuemin': '1', 'aria-valuemax': String(R.total) }, prog), count), main, foot);
    var panelAt = 0;
    function panel(kind, title, sub, xp, goLabel, onGo) {
      stopKeys(); panelAt = Date.now();
      foot.style.display = 'none';
      var goB = h('button', { type: 'button', class: 'go', onclick: onGo }, goLabel);
      var badge = h('span', { class: 'badge' }, ico(kind === 'ok' ? 'check' : kind === 'bad' ? 'x' : 'off', 26));
      var pn = h('div', { class: 'xfb ' + kind, role: 'status' }, h('div', null,
        h('div', { class: 'top2' }, badge, h('div', { class: 'tt' }, h('h3', null, title, xp ? h('span', { class: 'xp' }, ico('bolt', 12, true), '+' + xp) : null), sub ? h('div', { class: 'sub' }, sub) : null)),
        h('div', { class: 'acts' }, goB)));
      root.append(pn);
      setTimeout(function () { try { goB.focus({ preventScroll: true }); } catch (e) {} }, 450);
      return pn;
    }
    var ctx = {
      box: main,
      arm: function (fn) { check = fn; },
      enable: function (on) { checkB.disabled = !on || ans; },
      noFoot: function () { foot.style.display = 'none'; main.style.paddingBottom = '3rem'; },
      setSkip: function (label) { skipB.textContent = label; },
      tools: function () { if (!tools) { tools = h('div', { class: 'xtools' }); main.append(tools); } [].slice.call(arguments).forEach(function (b) { tools.append(b); }); },
      swap: function (q3) { curQ = q3; check = null; checkB.disabled = true; tools = null; sceneG = null; main.replaceChildren(); QV[q3.t](q3, ctx); },
      done: function (ok, fb, sayEn, soft, opt) {
        if (ans) return; ans = true; opt = opt || {}; checkB.disabled = true; R.q.shift();
        if (!ok) { cur.retry = true; cur.wr = (cur.wr || 0) + 1; if (cur.wr <= 2) R.q.splice(Math.min(2, R.q.length), 0, cur); hardAdd(q.en); combo = 0; }
        else {
          combo++;
          if (soft && !cur.soft) { cur.soft = true; cur.retry = true; R.q.push(cur); }
          else { if (!cur.retry) R.first++; hardOk(q.en); }
        }
        var xp = ok ? (cur.retry || soft ? 4 : 10) : 0;
        gain(xp, true); R.xp += xp;
        keep(); save(); if (sayEn) speak(sayEn);
        var again = !ok || (soft && cur.soft && R.q.indexOf(cur) >= 0);
        if (sceneG) setMood(sceneG, ok ? 'cheer' : 'sad');
        if (ok && R.q.indexOf(cur) < 0) { if (segs) { var sg = prog.children[doneN]; if (sg) sg.className = 'on pop'; } else prog.style.width = Math.round(100 * (doneN + 1) / R.total) + '%'; }
        var sub = h('div', null, fb || null, again ? h('div', { class: 'small', style: 'margin-top:.35rem' }, ok ? 'Você precisou de dica ou de várias tentativas. Ela volta no fim.' : 'Essa volta daqui a pouco.') : null);
        var pn = panel(ok ? 'ok' : 'bad', ok ? (again ? 'Certo, mas vamos repetir' : ['Muito bem!', 'Certo!', 'Isso mesmo!', 'Perfeito!'][Math.floor(Math.random() * 4)]) : 'Resposta correta:', sub, xp, R.q.length ? 'Continuar' : 'Ver resultado', function () { sfx('tap'); draw(); });
        if (ok) { sfx('ok'); buzz(15); if (sceneG) hop(sceneG); if (combo >= 3 && combo % 3 === 0) { toastMsg(combo + ' certas seguidas!'); boom({ origin: { y: .75 }, particleCount: 26, spread: 70, scalar: .7 }); } } else { sfx('bad'); buzz([30, 40, 30]); if (sceneG) wiggle(sceneG); }
      }
    };
    function doSkip() {
      if (ans) return; ans = true; checkB.disabled = true; R.q.shift();
      var again = !cur.sk; cur.sk = (cur.sk || 0) + 1; if (again) R.q.push(cur);
      keep(); save();
      var mic = /^(speak|say)$/.test(q.t), lis = q.t === 'listen';
      panel('skip', mic ? 'Microfone desligado' : lis ? 'Tudo bem, sem som' : 'Resposta correta:', mic || lis ? h('div', null, again ? 'Esta frase volta no fim da rodada.' : 'Vamos deixar esta de lado.', h('div', { class: 'ln' }, h('strong', null, q.en))) : h('div', null, ansOf(curQ), again ? h('div', { class: 'small' }, 'Ela volta no fim da rodada.') : null), 0, R.q.length ? 'Continuar' : 'Ver resultado', function () { draw(); });
    }
    function exitAsk() {
      if (root.querySelector('.xfb.warn')) return;
      var pn = h('div', { class: 'xfb skip warn', role: 'alertdialog' }, h('div', null, h('div', { class: 'top2' }, h('div', { class: 'tt' }, h('h3', null, 'Quer sair agora?'), h('div', { class: 'sub' }, o.rid ? 'Sua rodada fica salva: você continua de onde parou.' : 'Você perde o que fez nesta rodada.'))),
        h('div', { class: 'acts' }, h('button', { type: 'button', class: 'xskip', style: 'color:inherit', onclick: leave }, 'Sair'), h('button', { type: 'button', class: 'go', onclick: function () { pn.remove(); } }, 'Ficar'))));
      root.append(pn);
    }
    show(o.title || 'Treino', o.back, root); document.body.classList.add('playing');
    if (SKIPL[q.t]) skipB.textContent = SKIPL[q.t];
    kd = function (e) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      var t = e.target, typing = t && /^(INPUT|TEXTAREA)$/.test(t.tagName), pn = root.querySelector('.xfb');
      if (e.key === 'Enter') {
        if (t && t.tagName === 'BUTTON') return;
        if (pn) { if (e.repeat || Date.now() - panelAt < 500) { e.preventDefault(); return; } var g = pn.querySelector('.go'); if (g) { e.preventDefault(); g.click(); } return; }
        if (!checkB.disabled && check && !ans) { e.preventDefault(); check(); }
        return;
      }
      if (!typing && !pn && /^[0-9]$/.test(e.key)) { var el = root.querySelector('[data-k="' + e.key + '"]'); if (el && !el.disabled) { e.preventDefault(); el.click(); } }
    };
    document.addEventListener('keydown', kd);
    try { QV[q.t](q, ctx); } catch (e) { if (window.console) console.error(e); stopKeys(); R.q.shift(); keep(); save(); draw(); }
  }
  function end() {
    stopKeys();
    var pct = R.first / R.total, ok = !o.livre && pct >= o.thr, good = ok || o.livre;
    if (o.fim) o.fim(ok);
    var nx = ok && CURSTEP && o.back === '#u/' + enc(CURSTEP.u.id) ? nextStep(CURSTEP.u) : null;
    if (o.rid && S.round && S.round.rid === o.rid) { S.round = null; save(); }
    var m = mascot(130, good ? 'cheer' : 'think'), xpEl = h('b', null, '+0'), sk = streakNow();
    var stats = h('div', { class: 'stats' }, h('div', { class: 'stat s1' }, h('small', null, 'Pontos'), xpEl),
      h('div', { class: 'stat s2' }, h('small', null, 'De primeira'), h('b', null, R.first + '/' + R.total)),
      h('div', { class: 'stat s3' }, h('small', null, 'Sequência'), h('b', null, ico('flame', 22, true), String(sk))));
    xScreen([m, h('h2', { style: 'margin-top:8px' }, o.livre ? 'Treino concluído' : ok ? (o.nota ? 'Rodada concluída' : 'Etapa concluída') : 'Quase lá'),
      h('p', { class: 'mut' }, 'Você acertou ' + R.first + ' de ' + R.total + ' de primeira.'), stats,
      h('div', { class: 'msg ' + (good ? 'ok' : 'info') }, o.livre ? 'O que você errou ficou na lista "O que errei".' : ok ? (o.nota || 'Muito bem! A etapa está marcada como feita.') : 'Para concluir, acerte pelo menos ' + Math.ceil((o.thr || 0.7) * R.total) + ' de primeira. Faça outra rodada.'),
      doneCount() > 0 && (!S.bk || Date.now() - S.bk > 2 * 864e5) ? h('div', { class: 'msg warn' }, h('div', null, 'Faz tempo que você não salva uma cópia do progresso.'), h('div', { class: 'actions' }, btn('Salvar cópia agora', function () { exportar(function () { go(o.back); }); }))) : null,
      h('div', { class: 'actions' }, nx ? btn('Seguir: ' + INFO[nx][0], function () { go(stepHash(CURSTEP.u, nx)); }, 'primary') : null,
        btn(ok ? 'Voltar para a unidade' : 'Outra rodada', ok ? function () { go(o.back); } : o.again, nx ? '' : 'primary'), btn(ok ? 'Outra rodada' : 'Voltar', ok ? o.again : function () { go(o.back); }))]);
    idle(m); countUp(xpEl, R.xp, function (v) { return '+' + Math.round(v); }, .3);
    if (good) { sfx('win'); buzz([20, 40, 40]); boom({ origin: { y: .3 }, particleCount: 110, spread: 100 }); } else sfx('ok');
  }
  draw();
}

/* ===== CARTAS: carrossel de figurinhas (28/12/2026) =====
   Cada carta mostra a figura e o português; a pessoa diz a palavra em inglês (microfone é opcional) ou toca em "Ver resposta",
   depois marca "Já sei" ou "Rever depois" (ou arrasta a carta). Caixinhas 0-3 em S.cards[unidade][palavra] (estilo Leitner). */
var EMOX = {
  eat: '🍴', drink: '🥤', speak: '🗣️', write: '✍️', read: '📖', work: '💼', study: '📚', learn: '🧠', teach: '🧑‍🏫', go: '🚶', live: '🏠', cook: '🍳', buy: '🛍️', watch: '📺', wash: '🧼', travel: '🧳', take: '🤲', 'wake up': '⏰', sell: '🏷️', play: '🎮',
  walk: '🚶', run: '🏃', swim: '🏊', sing: '🎤', dance: '💃', drive: '🚗', listen: '👂', look: '👀', talk: '💬', ask: '🙋', pay: '💳', call: '📞', enter: '🚪', open: '🔓', close: '🔒', clean: '🧼', stay: '🛋️', come: '👋', love: '❤️', hate: '😠',
  pray: '🤲', laugh: '😂', smoke: '🚬', vote: '🗳️', fly: '🕊️', break: '💔', wear: '👔', forget: '🤔', bite: '🦷', hide: '🙈', give: '🎁', send: '📤', meet: '🤝', hear: '👂', hold: '✊', sit: '🪑', 'sit down': '🪑', see: '👁️', find: '🔎', use: '🔧',
  think: '💭', fight: '🥊', catch: '🧤', keep: '🗃️', feel: '😌', leave: '👋', bring: '📦', put: '📥', hit: '👊', hurt: '🤕', explain: '🗣️', share: '🤝', touch: '☝️', invite: '💌', marry: '💍', adopt: '🐾', bark: '🐕', save: '💰', choose: '👉',
  graduate: '🎓', recommend: '👍', observe: '🔭', scare: '😱', admire: '🤩', rescue: '🚒', invent: '💡', compare: '⚖️', discuss: '🗨️', punch: '👊', dig: '⛏️', grow: '🌱', freeze: '🧊', tear: '📄', sink: '⚓', bend: '🙇', bet: '🎲', beat: '🏆',
  stop: '🛑', arrive: '🛬', rest: '😌', visit: '🗺️', exercise: '🏋️', 'work out': '🏋️', 'log in': '🔑', access: '🔑', download: '⬇️', jump: '🤸', 'jump rope': '🪢', type: '⌨️', answer: '💬', say: '💬', tell: '🗣️', turn: '↪️', joke: '😄', tease: '😜', mock: '😜',
  class: '🏫', course: '🎓', college: '🎓', university: '🎓', principal: '🏫', question: '❓', homework: '📝', downtown: '🏙️', account: '🏦', 'snack bar': '🍔', breakfast: '🥞', desktop: '🖥️', profile: '👤', website: '🌐', device: '📱', gadget: '📱',
  wireless: '📶', browser: '🌐', spam: '🚫', username: '👤', 'wi-fi': '📶', connection: '🔌', 'social media': '📱', clothes: '👕', vacation: '🏖️', math: '➗', reservation: '📅', tourist: '🧳', 'tour guide': '🗺️', 'amusement park': '🎢', boss: '👔',
  weather: '⛅', instrument: '🎸', housework: '🧹', dishes: '🍽️', shelf: '📚', cupboard: '🗄️', 'medicine cabinet': '💊', 'to-do list': '📝', series: '📺', ranch: '🐎', song: '🎵', 'rock n\' roll': '🎸', pop: '🎤', hobby: '🎨', parents: '👨‍👩‍👦',
  grandparents: '👵', siblings: '👫', grandson: '👦', granddaughter: '👧', grandchildren: '🧒', cousin: '🧑', relatives: '👪', trail: '🥾', sports: '🏅', judo: '🥋', karate: '🥋', kickboxing: '🥊', 'mixed martial arts': '🥋', week: '📆', 'personal trainer': '🏋️',
  month: '🗓️', language: '🗣️', right: '➡️', left: '⬅️', behind: '🔙', ahead: '⬆️', 'in front of': '⏫', block: '🏘️', crush: '😍', girlfriend: '💑', boyfriend: '💑', ceremony: '🎊', fiancé: '💍', 'fiancée': '💍', priest: '⛪', pastor: '⛪', classroom: '🏫',
  'best man': '🤵', 'maid of honor': '👰', 'wedding reception': '🥂', state: '🗺️', country: '🌎', continent: '🌍', abroad: '✈️', overseas: '🌊', calorie: '🔥', fat: '🥓', healthy: '🥗', spicy: '🌶️', 'sesame seed': '🌱', fast: '⚡', 'drive-thru': '🍔',
  'junk food': '🍟', horror: '👻', novel: '📖', test: '📝', actress: '🎭', actor: '🎭', 'soap opera': '📺', movie: '🎬', 'tv host': '🎙️', boyband: '🎤', girlband: '🎤', 'tv show': '📺', sitcom: '📺', comedy: '😂', drama: '🎭', secret: '🤫', tickets: '🎟️',
  rule: '📏', late: '⏰', early: '🌅', company: '🏢', trip: '🧳', job: '💼', line: '🧍', diet: '🥗', stamina: '💪', energy: '⚡', fit: '💪', 'warm up': '🤸', stretching: '🧘', nutritionist: '🥗', pushups: '💪', strength: '💪', slim: '🧍', health: '❤️',
  manager: '👔', owner: '🔑', businessman: '👔', businesswoman: '👩‍💼', atm: '🏧', teller: '🏦', 't-shirt': '👕', 'medical check-up': '🩺', overtime: '⏰', wild: '🦁', adoption: '🐾', male: '♂️', female: '♀️', breed: '🐕', animals: '🐾', 'early bird': '🐦',
  prank: '🤪', fun: '🎉', funny: '😂', show: '🎤', comedian: '🎤', sarcastic: '😏', 'black humor': '🖤', 'exchange program': '🎒', 'culture shock': '😵', rude: '😠', nice: '😊', weird: '🤪', pride: '🌈', religion: '🕊️', handshake: '🤝', hug: '🤗', kiss: '😘',
  greeting: '👋', leader: '🧑‍💼', walkman: '🎧', discman: '💿', 'skipping rope': '🪢', 'cassette tape': '📼', 'video rental store': '📼', typewriter: '⌨️', ebook: '📱', 'vinyl record': '💿', mixtape: '📼', 'miniature car': '🚗', 'inline skates': '🛼', kid: '🧒',
  playground: '🛝', collection: '🗃️', marbles: '🔮', hopscotch: '🔢', dodgeball: '🏐', top: '🪀', 'teddy bear': '🧸', childhood: '👶', pool: '🏊', seesaw: '⚖️', 'jungle gym': '🧗', slide: '🛝', swing: '🎠', rabbi: '✡️', holy: '🤲', catholic: '⛪',
  evangelical: '📖', muslim: '🕌', jew: '✡️', jewish: '✡️', atheist: '🚫', heaven: '☁️', hell: '🔥', service: '⛪', color: '🎨', fan: '📣', player: '🎮', countryside: '🌄', tall: '📏', short: '📏', slow: '🐢', cheap: '💸', expensive: '💎', famous: '🌟',
  'e-sport': '🎮', sport: '🏅', championship: '🏆', best: '🥇', worst: '👎', controversial: '⚡', humor: '😄', career: '💼', role: '🎭', audience: '👏', fantasy: '🧙', fiction: '📚', universe: '🌌', argument: '🗨️', discussion: '🗨️', example: '📌',
  young: '🧒', age: '🎂', problem: '⚠️', complaint: '😤', tasty: '😋', price: '🏷️', population: '👥', overweight: '⚖️', plot: '📜', slave: '⛓️', freedom: '🕊️', filmmaker: '🎬', violence: '💥', soundtrack: '🎼', award: '🏆', celebration: '🎉', camping: '⛺',
  'day off': '🛋️', 'extended holiday': '🗓️', electric: '🔌', transportation: '🚆', technology: '💻', future: '🔮', 'artificial intelligence': '🤖', sugar: '🍬', robotics: '🤖', engineering: '⚙️', robot: '🤖', military: '🪖', amazing: '🤩', scary: '😱',
  dangerous: '⚠️', stressed: '😫', order: '📋', dream: '💭', 'high school': '🏫', kindergarten: '🧸', wage: '💰', tip: '💡', system: '⚙️', relationship: '💞', romance: '🌹', courage: '🦁', single: '🧍', "valentine's day": '💝', seat: '💺', cinema: '🎦',
  romantic: '🌹', action: '💥', adventure: '🧭', story: '📖', writer: '✍️', lonely: '😔', screenplay: '📝', sushi: '🍣', memory: '🧠', generation: '👨‍👩‍👧', plan: '🗓️', friendly: '😊', affection: '🤗', rowdy: '🤪', noisy: '🔊', mutt: '🐕', turtle: '🐢',
  rabbit: '🐰', snake: '🐍', 'guinea pig': '🐹', politics: '🏛️', president: '🏛️', governor: '🏛️', mayor: '🏛️', senator: '🏛️', thief: '🦹', 'political party': '🚩', 'blank vote': '🗳️', government: '🏛️', campaign: '📣', industry: '🏭', society: '👥',
  alcoholic: '🍺', beverage: '🥤', beer: '🍺', vodka: '🍸', whiskey: '🥃', cigarette: '🚬', cigar: '🚬', fear: '😨', butterfly: '🦋', ox: '🐂', goat: '🐐', pig: '🐖', hippo: '🦛', crocodile: '🐊', mosquito: '🦟', frog: '🐸', cockroach: '🪳', lizard: '🦎',
  disease: '🤒', phobia: '😨', ugly: '🤢', history: '🏛️', science: '🔬', geography: '🗺️', arts: '🎨', philosophy: '🤔', physics: '⚛️', 'information technology': '💻', pressure: '😰', 'report card': '📄', underage: '🔞', forbidden: '🚫', mechanics: '🔧',
  'steering wheel': '🛞', accelerator: '🦶', brake: '🛑', clutch: '🦶', trunk: '🧳', 'spare tire': '🛞', fuel: '⛽', gasoline: '⛽', ethanol: '⛽', 'driving school': '🚗', "driver's license": '🪪', option: '🔀', product: '📦', quality: '⭐',
  'online shopping': '🛒', 'in person': '🧍', peace: '☮️', couple: '💑', 'in-laws': '👪', spider: '🕷️', moth: '🦋', beard: '🧔', arachnophobia: '🕷️', coulrophobia: '🤡', stunning: '🤩', earth: '🌍', sky: '🌌', astronaut: '🧑‍🚀', space: '🚀', planet: '🪐',
  galaxy: '🌌', spaceship: '🚀', infinite: '♾️', 'sci-fi': '👽', 'thanksgiving day': '🦃', 'new year': '🎆', carnival: '🎭', anxious: '😬', season: '🍂', easter: '🐰', afraid: '😨', proud: '😌', worried: '😟', married: '💍', ready: '✅', interested: '🧐',
  different: '🔀', hello: '👋', hi: '👋', thanks: '😊', 'thank you': '😊', please: '🥺', yes: '✅', no: '❌', 'good morning': '🌅', 'good afternoon': '🌤️', 'good evening': '🌆', 'good night': '🌙', 'in the morning': '🌅', 'in the afternoon': '🌤️',
  'in the evening': '🌆', 'at night': '🌙', noon: '🕛', midnight: '🌃', today: '📆', tomorrow: '➡️', yesterday: '⬅️', monday: '📅', tuesday: '📅', wednesday: '📅', thursday: '📅', friday: '🎉', saturday: '🎉', sunday: '🛋️', weekend: '🎉',
  january: '🗓️', february: '🗓️', march: '🗓️', april: '🗓️', may: '🗓️', june: '🗓️', july: '🗓️', august: '🗓️', september: '🗓️', october: '🗓️', november: '🗓️', december: '🎄', one: '1️⃣', two: '2️⃣', three: '3️⃣', four: '4️⃣', five: '5️⃣', six: '6️⃣',
  seven: '7️⃣', eight: '8️⃣', nine: '9️⃣', ten: '🔟', english: '🇬🇧', german: '🇩🇪', french: '🇫🇷', spanish: '🇪🇸', chinese: '🇨🇳', portuguese: '🇧🇷', japanese: '🇯🇵', brazil: '🇧🇷', usa: '🇺🇸', 'united states': '🇺🇸', 'new zealand': '🇳🇿', china: '🇨🇳',
  germany: '🇩🇪', spain: '🇪🇸', france: '🇫🇷', canada: '🇨🇦', england: '🇬🇧', american: '🇺🇸', brazilian: '🇧🇷', british: '🇬🇧', italian: '🇮🇹', african: '🌍', magazine: '📰', children: '🧒', men: '👨', women: '👩', person: '🧍', people: '👥',
  'take a shower': '🚿', 'take a bus': '🚌', 'take a photo': '📷', 'take a break': '☕', 'take medicine': '💊', 'make coffee': '☕', 'make dinner': '🍲', 'make a call': '📞', 'make money': '💵', 'do homework': '📝', 'do the dishes': '🍽️', 'do exercise': '🏋️',
  'get a job': '💼', 'go swimming': '🏊', 'go shopping': '🛍️', 'go to bed': '🛏️', 'go on vacation': '🏖️', 'have breakfast': '🥞', 'have lunch': '🍛', 'have dinner': '🍲', 'have fun': '🎉', 'have a party': '🎉', 'get tired': '😴', 'get home': '🏠',
  'make friends': '🤝', 'make a mistake': '❌', 'make a decision': '🤔', 'get an email': '📧', 'do a favor': '🤝', 'have a question': '❓', 'to date': '💑', 'to marry': '💍', 'valentine': '💝'
};
/* figuras para as palavras que não tinham (28/12): 'texto em minúsculas|emoji', uma por linha; palavra abstrata usa um símbolo ou uma cena */
var EMOY = {};
`to want|🛍️
to like|👍
i|🙋
and|➕
you|🙂👉
to understand|💡
we|👫
they|👥
what|❓
where|🗺️
when|⏰
here|📌
day|☀️
with|🤝
my|🙋📦
your|👉📦
this|👇
i'm sorry|😔
excuse me|🙇
you're welcome|👌😊
nice to meet you|🤝😊
nice to meet you, too|🤝😄
every day|📅
at|📍
the|👈
have|🤲
a lot|💯
a lot of|📚
on weekends|🎉
to learn from|🎓
after|⏭️
before|⏮️
to need|🤲
to log out|🚪
she|👩
thirty|3️⃣0️⃣
now|⏱️
tonight|🌙
to have|🤲
to|➡️
a, an|1️⃣
thirteen|1️⃣3️⃣
fourteen|1️⃣4️⃣
eleven|1️⃣1️⃣
twelve|1️⃣2️⃣
fifteen|1️⃣5️⃣
sixteen|1️⃣6️⃣
seventeen|1️⃣7️⃣
eighteen|1️⃣8️⃣
nineteen|1️⃣9️⃣
twenty|2️⃣0️⃣
forty|4️⃣0️⃣
fifty|5️⃣0️⃣
sixty|6️⃣0️⃣
seventy|7️⃣0️⃣
eighty|8️⃣0️⃣
ninety|9️⃣0️⃣
how|🤔
prefer|⚖️
he|👨
it|🧸
favorite|🏅
app|📱
who|🕵️
friend|🤗
year|📆
old|👴
name|📛
new|🆕
always|♾️
to google|🔍
to photoshop|🖼️
whatsapp me!|💬📱
to zoom call|💻📹
to tweet|🐦
very|⬆️
well|👍
to make|🛠️
to do|✅
to get|📥
rented|🔑
need|🤲
to check in|🏨
to take a tour|🗺️
to get a visa|🛂
to come back home|🏠
heat|🥵
how are you?|🙂❓
i'm feeling good|😄
i'm fine, thanks|👍😊
how are you doing?|🙂❓
to prefer|⚖️
but|↔️
big|🐘
to set the table|🍽️
for breakfast|🥞
for lunch|🍛
for dinner|🍲
us|🧑‍🤝‍🧑
some|🍪
would you like some coffee?|☕❓
yes, please.|🥺✅
no, thank you.|🙅
would|🌟
to wait|⏳
to enjoy|😎
professional|👔
to hang out|🍻
to throw a party|🎊
i really like|😍
i'm really good at...|🏆
in my free time|🛋️
to spend|💸
to grow up|🌱
help|🆘
family supper|🍲👨‍👩‍👧
birthday party|🎂
it runs in the family|🧬
flesh and blood|🩸
black sheep|🐑
like one of the family|👨‍👩‍👧‍👦❤️
to ride|🚴
hiking|🥾
times|✖️
physical education|🏃
to go trail riding|🚵
to go mountain biking|🚵
how many|🔢
once|1️⃣
twice|2️⃣
excuse me, can you help me?|🙋❓
turn left.|⬅️
go straight ahead.|⬆️
to know|🧠
side|↔️
where is...?|📍❓
can you tell me...?|🗣️❓
go straight ahead|⬆️
by the side|↔️
can you see...?|👀❓
marriage|💒
minister|⛪
beautiful|🌺
someone|🧑
to get engaged|💍
to go on a date|🍷
to have a crush on...|😍
moment|⏱️
near|🤏
what are you doing?|🤷
i'm on my way.|🚶
i'm coming!|🏃
what's going on?|😮❓
to be|🧍
far|🔭
from|🛫
small|🐜
fluently|🗣️
other|🔀
another|🔁
everybody|👨‍👩‍👧‍👦
next|⏩
i grew up|🌳
i was born in...|👶
i am from...|🌎
honest|😇
local|🏘️
to have a snack|🥪
i'd like|🌟
very much|💯
last night|🌃
last week|📆⏮️
last year|📆⏮️
two days ago|2️⃣📅
in 2020|🗓️
when i was a child|🧒
him|👨
that|👉
all|🌐
what did you do yesterday?|📅❓
did you have a good time?|🎉❓
i didn't know that.|🤷
what happened?|😮
character|🎭
last|🏁
i binge-watched this series|📺🍿
that's my song!|🎵
never heard of it!|🙉
to bid|🔨
to shut|🚪
to begin|▶️
to wake|⏰
to stand|🧍‍♂️
to become|🦋
to forgive|🕊️
because|🔗
their|👥📦
about|💬
hard|🪨
i forgot!|🤦
what did you say?|🗣️❓
i knew it!|😏
i got it!|💡
to improve|📈
vitamin|💊
smoothie|🥤
physical|💪
balanced|⚖️
more|➕
only|☝️
a day|📆
i am in good shape|💪
a pair of|👟
working time|🕘💼
on the holiday|🎄
on vacation|🏖️
to pass|✅
will|🔮
if you want.|😊
what if...?|🤔
if not, ...|❌
docile|🐕
aggressive|🐊
monkey see monkey do|🐒
last month|🗓️⏮️
night owl|🦉
next week|🗓️⏩
next month|🗓️⏩
next year|📆⏩
this weekend|🎉
soon|🔜
in two days|2️⃣🔜
what are your plans?|📝
i don't know yet.|🤷
see you tomorrow!|👋
mood|😊😢
ironic|😏
irreverent|😜
parody|🎭
pun|🤪
comic|🤣
just|🤏
situation|📋
practice|🏋️
any|🎲
life|💚
show-off|💅
he killed it!|🔥
he bombed!|💣
to carry|🎒
to promise|🤞
anyone|🧑
already|✔️
later|🕐
i'll be right back.|🔙
i promise.|🤞
i'll think about it.|💭
i'll let you know.|📲
maybe.|🤷
don't worry.|🧘
why|🤨
actually|☝️
this is why|🔍
homestay family|🏠🌍
i wish i could|🌠
to try|🧪
important|❗
descendant|👶🌳
conflict|⚔️
stereotype|🏷️
nod|👍
something|🎁
reaction|⚡
our|🙌📦
considered|📋
as|⚖️
to be proud|🦚
local custom|🎎
inside joke|🤫
when i was a kid|🧒
when she was little|👧
cowboys and indians|🤠
used to|⏪
little|🤏
hide and seek|🙈
monkey bars|🧗
to believe|🤲
to intend|🎯
agnostic|🤷‍♂️
popular|🌟
true|✅
guy|🧔
thing|📦
his|👨📦
her|👩📦
its|🐕📦
can|💪
to name|🏷️
to broadcast|📡
to televise|📺
like|👯
place|📍
almost|🕛
among|🧑‍🤝‍🧑
between|↔️
even|😮
likely|🌤️
opinion|💭
there is|☝️
there are|✌️
the most|🥇
to gain ground|📈
what about you?|🙂👉
to die|💀
most|🏆
curious|🧐
whole|🍕
until|🏁
won|🥇
i was|🕰️🧍
you were|🕰️👉
he was|🕰️👨
she was|🕰️👩
it was|🕰️🧸
we were|🕰️👥
they were|🕰️👥
live on tv|📺🔴
than|⚖️
less|➖
younger|👶
older|👴
bigger|🐘
smaller|🐜
cheaper|🏷️
better|👍
worse|👎
to argue|🗯️
to release|🚀
endless|♾️
feud|🥊
nowadays|📱
written|✍️
by|🔖
built|🏗️
similarity|👯
usually|🔁
kind|🏷️
to complain|😤
enough|✋
sacrifice|🤲
easily|🪶
difficult|🧗
propensity|🧲
to know how|🧠🛠️
to inspire|✨
to change|🔄
remarkable|🌟
unique|🦄
way|🛤️
in the case|📋
to start|🏁
to happen|💥
worldwide|🌍
ancient|🏛️
origin|🌱
culture|🎭
these|👇👇
to take advantage|🏆
known|📢
vision|👁️
magnate|🎩
main|🥇
source|⛲
everything|🌐
fact|📌
inspiration|💡
possible|👌
flying|🕊️
distant|🌌
to be like|👯
going to|🔜
wrong|❌
could|🙋
should|👆
advanced|🎓
purpose|🎯
capacity|🔋
ground|🌱
have you ever|❓⏳
at the same time|⏱️✌️
to decide|⚖️
to follow|👣
especially|⭐
profession|👔
junior high|🏫
yet|⏳
ago|⏪
forever|♾️
right after|⏭️
just like|👯
a few|🤏
me|🙋
them|👥
card|💳
common|🤝
teenager|🛹
those|👉👉
first|🥇
if|🤔
beggar|🥺
still|⏸️
in advance|📅⏩
bad times|⛈️
to give up|🏳️
to end|🛑
general|🌐
date|📅
also|➕
too|➕
popularity|📈
personally|🧑
around the world|🌍
to have a crush on|😍
old school|📼
to ask someone out|💌
including|📎
set|🎬
anybody|🧑
nobody|🚫
have just|✅⏱️
to fall in love|💘
there was|☝️⏪
there were|✌️⏪
there wasn't|🚫☝️
there weren't|🚫✌️
ever|🕰️
never|🚫
been|🧳
seen|👀
swum|🏊
driven|🚗
eaten|🍽️
so|➡️
when i was|🧒
holiday|🎄
last holiday|🎄⏮️
pretty good|👌
to end up|🏁
from now on|⏩
to depend|🪢
lover|😍
well-behaved|😇
snobbish|🧐
to walk the dog|🐕
to shower the pet|🛁🐶
to feed the pet|🥣🐶
to play with the pet|🎾🐶
politician|🏛️
political|🗳️
saying|💬
increasing|📈
decreasing|📉
huge|🐋
extreme|🔥
vice|🥈
representative|🗳️
councilor|🏛️
federal|🏛️
idle|🛋️
house of representatives|🏛️
compulsory vote|🗳️
more and more|📈
to damage|💔
counteradvertising|📢
subject|📖
since|📆
conservative|🎩
same|🟰
stance|🧍
against|🛑
pro|👍
clear|🔍
way more|➕➕
there should be|☝️👆
should there be|❓☝️
there shouldn't be|🚫☝️
never heard of|🙉
to spread|🦠
according|📄
rabies|🐕🦠
related|🔗
trauma|😨
to be afraid of|😨
to flunk|📝❌
easy|🪶
numbers|🔢
school times|🏫
probably|🌤️
jack|🚗🔧
economical|💰
first car|🥇🚗
brand new car|🚗🆕
high|⬆️
low|⬇️
good|👍
bad|👎
many|🔢
without|🚫
it doesn't matter|🤷
i don't care|😐
to leave home|🏠👋
to interact|💬
maybe|🤷
demanding|😠
picky|🧐
false|❌
interaction|💬
strange|👽
taste|👅
get along|🤝
very well|👍
a little more|🤏➕
really|💯
hardly|🤏
unexplainable|❓
explainable|💡
unreasonable|🤪
reasonable|🧠
besides|➕
extremely|🔥
scared|😱
to be afraid|😱
one of the|☝️
most people|👥
fussy behavior|🙄
to marvel|🤩
desire|✨
possibility|🎲
similar|👯
condition|📋
fauna|🦁
both|✌️
terrifying|😱
either or|🔀
to expect|🤞
extra|➕
opportunity|🚪
sports practice|⚽
it's like|👯`.split('\n').forEach(function (l) { var i = l.indexOf('|'); if (i > 0) EMOY[l.slice(0, i)] = l.slice(i + 1); });
/* quantas figuras tem o texto (1 = figura sozinha; 2 ou mais = cena com personagem) */
function nPict(t) {
  try { if (window.Intl && Intl.Segmenter) return Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(t)).length; } catch (e) {}
  return [...String(t).replace(/\uFE0F|\u200D/g, '')].length;
}
function cardEmo(en) {
  var k = String(en || '').toLowerCase().replace(/^(a|an|the) /, '').trim(), k2 = k.replace(/^to /, '');
  var e = emoKey(en); if (e) return EMO[e];
  return EMOX[k] || EMOX[k2] || EMOY[String(en || '').toLowerCase().trim()] || EMOY[k] || EMOY[k2] || '';
}
/* baralho de uma etapa (verbos, palavras ou expressões), na ordem do livro */
function deckOf(u, k) {
  var l = (catPlan(u).items[k] || []);
  return l.map(function (p) { var vb = /^to /i.test(p[0]); return { en: p[0], pt: p[1], past: vb && p[2] && p[2] !== p[0].replace(/^to /, '') ? p[2] : '', u: u.id, verb: vb, cat: k }; });
}
function boxOf(uid, en) { return (S.cards && S.cards[uid] && S.cards[uid][en]) || 0; }
function setBox(uid, en, b) { S.cards = S.cards || {}; (S.cards[uid] = S.cards[uid] || {})[en] = Math.max(0, Math.min(3, b)); save(); }
function deckNeed(d) { return Math.min(Math.ceil(d.length * 0.7), 30); }
/* a etapa conclui quando a pessoa marca "Já sei" em 70% das cartas (no máximo 30) */
function cardsEnough(u, k) { var d = deckOf(u, k), n = d.filter(function (c) { return boxOf(u.id, c.en) >= 1; }).length; return n >= deckNeed(d); }
/* próximas cartas: primeiro as que ainda não sabe, sempre na ordem do livro (lista pequena = tudo de uma vez) */
function nextDeck(u, k) {
  var d = deckOf(u, k), n = d.length <= 12 ? d.length : 10;
  var d2 = d.map(function (c, i) { return [c, boxOf(u.id, c.en), i]; });
  d2.sort(function (a, b) { return a[1] - b[1] || a[2] - b[2]; });
  var pick = d2.slice(0, n).sort(function (a, b) { return a[2] - b[2]; });
  return pick.map(function (x) { return x[0]; });
}
function exampleFor(c) {
  var u = UNITS[c.u]; if (!u) return null;
  var w = c.en.toLowerCase().replace(/^to /, '').replace(/[.?!]+$/, '').trim(); if (w.length < 3) return null;
  var re; try { re = new RegExp('(^|[^a-z])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(s|es|ed|ing|d)?([^a-z]|$)', 'i'); } catch (e) { return null; }
  var best = null; sentPool(u).forEach(function (p) { if (re.test(p[0]) && p[0].toLowerCase() !== c.en.toLowerCase() && words(p[0]).length <= 9 && (!best || p[0].length < best[0].length)) best = p; });
  return best;
}
function runCards(list, o) {
  var queue = list.slice(), total = list.length, answered = 0, know = 0, again = 0, tally = {}, micOK = !!SRC(), root = h('div', { class: 'cx' });
  show(o.title, o.back, root);
  function finish() {
    var pct = total ? know / total : 1, m = mascot(88, pct >= 0.7 ? 'cheer' : 'happy'), kids = [];
    if (o.onEnd) o.onEnd({ know: know, total: total, again: again });
    boom({ particleCount: 60, origin: { y: 0.4 } }); sfx('win');
    kids.push(h('div', { class: 'card fend' }, h('div', { style: 'display:flex;justify-content:center' }, m),
      h('h2', null, 'Cartas concluídas!'), h('p', { class: 'mut' }, 'Você viu ' + total + ' cartas e já sabe ' + know + '. As que você marcou "Rever depois" voltam nas próximas vezes.')));
    var act = h('div', { class: 'actions' }); (o.after ? o.after() : []).forEach(function (b) { act.append(b); });
    kids.push(act); root.replaceChildren.apply(root, kids); hop(m);
  }
  function render(dirIn) {
    if (!root.isConnected) return;
    if (!queue.length) return finish();
    var c = queue[0], revealed = false, tries = 0, busy = false, live = false, rec = null, key = c.u + '|' + c.en;
    var img = cardEmo(c.en), kind = c.verb ? 'verbo' : c.cat === 'expressoes' ? 'expressão' : c.cat ? 'palavra' : /\s/.test(c.en) && words(c.en).length > 1 ? 'expressão' : 'palavra';
    function emojiEl() {
      return img && nPict(img) > 1 ? h('div', { class: 'fimg duo' }, castFor(c.en, 78, 'happy'), h('span', { class: 'fbub', 'aria-hidden': 'true' }, emoNode(img)))
        : h('div', { class: 'fimg' + (img ? '' : ' noimg') }, img ? h('span', { 'aria-hidden': 'true' }, emoNode(img)) : mascot(86, 'think'));
    }
    var pic = picOf(c.en), imgEl;
    if (pic) {
      var pimg = h('img', { src: pic, alt: '', draggable: 'false' });
      imgEl = h('div', { class: 'fimg pic e3d' }, pimg);
      pimg.onerror = function () { var n = emojiEl(); if (imgEl.parentNode) imgEl.replaceWith(n); imgEl = n; };
    } else imgEl = emojiEl();
    var enEl = h('div', { class: 'fen' }), msg = h('div', { class: 'fmsg' }), ctl = h('div', { class: 'fctl' });
    var cardEl = h('div', { class: 'fcard' + (dirIn && !reduced() ? ' in' + dirIn : '') }, imgEl, h('div', { class: 'fkind' }, kind), h('div', { class: 'fpt' }, ptEl(c.pt, c.en, { whole: true })), enEl);
    function hidden() { return c.en.replace(/[A-Za-z0-9']/g, '_').split(' ').join('  ').replace(/_/g, '_ ').trim(); }
    enEl.replaceChildren(h('div', { class: 'hid' }, hidden()));
    var top = h('div', { class: 'cxtop' }, bar(answered, total), h('b', null, Math.min(answered + 1, total) + ' de ' + total));
    var stage = h('div', { class: 'fstage' }, cardEl);
    function leave(sei) {
      if (busy) return; busy = true; quiet();
      var b = boxOf(c.u, c.en);
      if (sei) { setBox(c.u, c.en, Math.min(3, b + 1)); gain(3, true); sfx('ok'); if (!tally[key + 'k']) { tally[key + 'k'] = 1; know++; } } else { setBox(c.u, c.en, b >= 1 ? 1 : 0); gain(1, false); again++; }
      queue.shift();
      if (!tally[key]) { tally[key] = 1; answered++; }
      if (!sei && (tally[key + 'r'] = (tally[key + 'r'] || 0) + 1) <= 1) queue.push(c);
      if (reduced()) return render(); cardEl.classList.remove('inl', 'inr'); cardEl.classList.add(sei ? 'outr' : 'outl'); setTimeout(function () { render(sei ? 'r' : 'l'); }, 230);
    }
    function reveal(good) {
      if (revealed) return; revealed = true; if (rec) { try { rec.stop(); } catch (e) {} }
      var enTap = sentEl(c.en);
      enTap.addEventListener('click', function (e) { var w = e.target.closest && e.target.closest('.w'); if (w && !tipEl) tipOn(w, c.pt); });
      var ens = [h('div', { class: 'ens' }, enTap, h('button', { type: 'button', class: 'fsp', 'aria-label': 'Ouvir', onclick: function () { speak(c.en); } }, ico('spk', 22)))];
      if (c.past) ens.push(h('div', { class: 'past' }, 'passado: ', h('b', null, c.past)));
      var ex = exampleFor(c); if (ex) ens.push(h('div', { class: 'fex' }, sentEl(ex[0]), h('span', { class: 'fexp' }, ex[1])));
      enEl.replaceChildren.apply(enEl, ens); cardEl.classList.add(good ? 'good' : 'shown'); speak(c.en);
      if (good) { ctl.replaceChildren(btn('Continuar', function () { leave(true); }, 'primary', 'chevR')); msg.replaceChildren(h('div', { class: 'msg ok' }, 'Isso! Toque na palavra para ver a tradução.')); return; }
      ctl.replaceChildren(btn('Rever depois', function () { leave(false); }, '', 'redo'), btn('Já sei', function () { leave(true); }, 'primary', 'check'));
      msg.replaceChildren(h('div', { class: 'small fhint' }, 'Dica: arraste a carta para a direita (já sei) ou para a esquerda (rever).'));
    }
    function mic() {
      if (live) { if (rec) rec.stop(); return; }
      live = true; msg.replaceChildren(); micB.replaceChildren(ico('stop', 22), 'Preparando...');
      rec = listen(null, function (alts, err) {
        live = false; micB.replaceChildren(ico('mic', 22), 'Falar');
        if (revealed || busy) return;
        if (!alts) { msg.replaceChildren(h('div', { class: 'msg warn' }, err === 'not-allowed' || err === 'service-not-allowed' ? 'O navegador bloqueou o microfone. Sem problema: diga em voz alta e toque em "Ver resposta".' : 'Não ouvi nada. Tente de novo ou toque em "Ver resposta".')); return; }
        tries++;
        var alt = []; try { alt = accepted([c.en, c.pt]); } catch (e) {}
        var r = bestCheck({ en: c.en, alts: alt }, alts, fopt({ lax: c.verb ? ['to'] : [] }));
        if (r.ok) { cardEl.classList.add('good'); reveal(true); sfx('ok'); return; }
        msg.replaceChildren(h('div', { class: 'msg bad' }, tries >= 2 ? 'O microfone erra bastante. Veja a resposta e marque se você falou certo.' : 'Não reconheci. Fale devagar e perto do celular, ou toque em "Ver resposta".'));
      }, [c.en], function () { if (live) micB.replaceChildren(ico('stop', 22), 'Pode falar!'); });
    }
    var micB = micOK ? h('button', { type: 'button', class: 'primary', onclick: mic }, ico('mic', 22), 'Falar') : null;
    ctl.append(micB, btn('Ver resposta', function () { reveal(false); }, micOK ? '' : 'primary', 'eye'));
    if (!micOK) msg.append(h('div', { class: 'small fhint' }, 'Diga a palavra em voz alta e toque em "Ver resposta" para conferir.'));
    /* arrastar a carta (depois de ver a resposta) */
    var sx = 0, dx = 0, drag = false, pid = null;
    cardEl.addEventListener('pointerdown', function (e) { if (e.button || !revealed || busy) return; drag = true; sx = e.clientX; dx = 0; pid = e.pointerId; try { cardEl.setPointerCapture(pid); } catch (x) {} cardEl.style.transition = 'none'; });
    cardEl.addEventListener('pointermove', function (e) { if (!drag || e.pointerId !== pid) return; dx = e.clientX - sx; cardEl.style.transform = 'translateX(' + dx + 'px) rotate(' + dx / 20 + 'deg)'; cardEl.classList.toggle('lr', dx > 50); cardEl.classList.toggle('ll', dx < -50); });
    function endDrag(e) { if (!drag || e.pointerId !== pid) return; drag = false; cardEl.style.transition = ''; cardEl.classList.remove('lr', 'll'); if (Math.abs(dx) > 90) { cardEl.style.transform = ''; leave(dx > 0); } else cardEl.style.transform = ''; }
    cardEl.addEventListener('pointerup', endDrag); cardEl.addEventListener('pointercancel', endDrag);
    root.replaceChildren(top, stage, ctl, msg);
    if (!dirIn) hop(imgEl);
  }
  render();
}
function stepCards(u, s, back) {
  function go1() {
    var list = nextDeck(u, s);
    runCards(list, { title: INFO[s][0], back: back, onEnd: function () { if (cardsEnough(u, s) && !done(u, s)) mark(u, s); },
      after: function () {
        var out = [], ok = done(u, s), n = nextStep(u);
        if (!ok) out.push(btn('Mais cartas', function () { stepCards(u, s, back); }, 'primary'));
        else if (n) out.push(btn('Seguir: ' + INFO[n][0], function () { go(stepHash(u, n)); }, 'primary'));
        if (ok) out.push(btn('Rever de novo', go1));
        out.push(btn('Voltar à unidade', function () { go(back); })); return out;
      } });
  }
  var d = deckOf(u, s), need = deckNeed(d), known = d.filter(function (c) { return boxOf(u.id, c.en) >= 1; }).length, fin = done(u, s);
  var intro = card(h('div', { style: 'display:flex;justify-content:center' }, mascot(84, 'happy')), h('h2', { style: 'text-align:center' }, d.length + (s === 'verbos' ? ' verbos' : s === 'expressoes' ? ' expressões' : ' palavras')),
    h('p', { class: 'mut', style: 'text-align:center' }, 'Veja a figura, diga em voz alta (o microfone é opcional) e marque se já sabe. ' + (d.length <= 12 ? 'São poucas: vêm todas de uma vez.' : 'Vêm 10 de cada vez, na ordem do livro.')),
    h('div', { class: 'barlab' }, h('span', null, 'Você já sabe ' + known + ' de ' + d.length + '. Para concluir, marque "Já sei" em ' + need + '.')), bar(Math.min(known, need), need, fin));
  show(INFO[s][0], back, noteBox(u, s), intro, h('button', { type: 'button', class: 'primary wide', onclick: go1 }, ico('cards', 20), fin ? 'Rever as cartas' : known ? 'Continuar as cartas' : 'Começar as cartas'));
}
