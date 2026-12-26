/* ===== exercícios no estilo Duolingo, com tema fantasma =====
   Este arquivo é colado dentro do app.js pelo montar.py (no lugar do marcador EXER). Tudo aqui usa as funções do app.js.
   Cada exercício é QV.tipo(q, c): c.box = conteúdo, c.arm(fn) = o que o botão VERIFICAR faz, c.enable(bool), c.done(ok, fb, sayEn, soft, opt). */

/* figurinhas (emoji do aparelho) para as perguntas "qual destas imagens é...?" */
var EMO = {
  bread: '🍞', ham: '🥓', cheese: '🧀', meat: '🥩', chicken: '🍗', fish: '🐟', rice: '🍚', beans: '🫘', potato: '🥔', water: '💧', juice: '🧃', tea: '🍵', soda: '🥤', coffee: '☕', milk: '🥛', orange: '🍊',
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
/* cena: fantasminha + balão (com 🔊 e palavras tocáveis, ou texto simples em português) */
var sceneG = null;
function scene(text, o) {
  o = o || {};
  var g = castFor(o.seed || text, 66, o.mood || 'idle', o.shift || 0); if (!sceneG) sceneG = g;
  g.addEventListener('click', function () { hop(g); sfx('tap'); });
  var bub = h('div', { class: 'bub' + (text === '' ? ' empty' : '') });
  if (o.spk) bub.append(h('button', { type: 'button', class: 'spk', 'aria-label': 'Ouvir a frase', onclick: function () { speak(text); } }, ico('spk', 24)));
  if (o.node) bub.append(o.node); else bub.append(o.plain ? h('span', { class: 'pt' }, text) : sentEl(text));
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
  if (!en2) { var im = imgOpts(q); if (im) return imgChoice(q, c, im); }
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
  var k = emoKey(q.answer); if (!k) return null;
  var ws = wordSet(), pool = Object.keys(EMO).filter(function (w) { return !EMOBAN.test(w) && w !== k && EMO[w] !== EMO[k] && ws.indexOf(w) >= 0; });
  if (pool.length < 2) pool = Object.keys(EMO).filter(function (w) { return !EMOBAN.test(w) && w !== k && EMO[w] !== EMO[k]; });
  var two = shuffle(pool).slice(0, 2); if (two.length < 2) return null;
  return shuffle([k].concat(two)).map(function (w) { return { k: w, em: EMO[w] }; });
}
function imgChoice(q, c, im) {
  var right = emoKey(q.answer), sel = null, bs = [], grid = h('div', { class: 'icards' });
  c.box.append(xq('Qual destas imagens é “' + q.prompt + '”?'));
  im.forEach(function (o, i) {
    var b = h('button', { type: 'button', class: 'icard', 'data-k': String(i + 1), style: '--i:' + i }, h('span', { class: 'em', 'aria-hidden': 'true' }, o.em), h('span', { class: 'lb' }, h('span', null, o.k), h('span', { class: 'kb' }, String(i + 1))));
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
  if (listenOnly) c.box.append(h('div', { class: 'bigspk' }, h('button', { type: 'button', 'aria-label': 'Ouvir', onclick: function () { speak(q.en); } }, ico('spk', 44)), h('button', { type: 'button', class: 'slow', 'aria-label': 'Ouvir devagar', onclick: function () { speak(q.en, 0.55); } }, ico('spk', 24))));
  else c.box.append(scene(q.prompt, { plain: true, seed: q.en }), ctxChip(q));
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
    note.textContent = helped ? 'Com dica, a frase volta no fim da rodada para você treinar de novo.' : 'Enquanto você escreve, a palavra fica verde se estiver certa e vermelha se estiver errada.';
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
    var inp = h('input', { type: 'text', class: 'gi', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', 'aria-label': 'Palavra que falta', style: 'width:' + Math.max(5.5, q.answer.length * 0.95 + 2) + 'rem' }), line = h('p', { class: 'gapline' });
    q.ws.forEach(function (w, i) { if (i === q.ix) line.append(q.pre, inp, q.post, ' '); else line.append(w + ' '); });
    c.box.append(xq('Escreva a palavra que falta:'), scene(q.pt, { plain: true, seed: q.en }), line, ctxChip(q));
    inp.addEventListener('input', function () { c.enable(inp.value.trim().length > 0); });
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
  c.setSkip('Não posso falar agora');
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

/* bate-papo: pergunta aberta, a pessoa responde falando; vale falar frase de 3+ palavras (ou "Já respondi" sem microfone) */
QV.talk = function (q, c) {
  var live = false, rec = null, ended = false, tries = 0, showPt = false;
  var res = h('div'), heard = h('div', { class: 'heard' }), ptEl = h('div', { class: 'small tpt', style: 'display:none;text-align:center;margin:.4rem 0' }, q.pt);
  var mic = h('button', { type: 'button', class: 'micbar', 'aria-label': 'Responder falando' }), lab = h('span', null, 'Toque e responda');
  function setMic(on, text) { mic.replaceChildren(ico(on ? 'stop' : 'mic', 28), lab); lab.textContent = text; mic.classList.toggle('live', false); }
  function idle(t) { live = false; setMic(false, t || 'Toque e responda'); }
  setMic(false, 'Toque e responda');
  c.setSkip('Pular esta');
  function pass(fb) { ended = true; c.done(true, fb, null, false); }
  c.box.append(xq('Responda falando:'), scene(q.en, { spk: true, seed: q.en }), ptEl,
    h('div', { class: 'xtools' }, h('button', { type: 'button', onclick: function () { speak(q.en, 0.55); } }, ico('spk', 18), 'Ouvir devagar'),
      h('button', { type: 'button', onclick: function () { showPt = !showPt; ptEl.style.display = showPt ? '' : 'none'; } }, 'Ver tradução')),
    h('p', { class: 'small', style: 'text-align:center' }, 'Não existe resposta certa. Fale em inglês, com frases curtas.'), mic, heard, res);
  function onSR(alts, err) {
    if (ended) return;
    idle();
    if (!alts) {
      res.replaceChildren(h('div', { class: 'msg warn' }, err === 'not-allowed' || err === 'service-not-allowed' ? 'O navegador bloqueou o microfone. Libere o microfone para este site.' : 'Não ouvi nada. Tente de novo, perto do celular.'),
        h('div', { class: 'actions' }, btn('Já respondi em voz alta', function () { pass(h('div', null, 'Boa! Falar em voz alta já é treino.')); })));
      return;
    }
    tries++;
    var best = alts.reduce(function (a, b) { return words(b).length > words(a).length ? b : a; }, '');
    if (words(best).length >= 3) { pass(h('div', null, 'Muito bem! Você respondeu em inglês.')); return; }
    res.replaceChildren(h('div', { class: 'msg bad' }, h('strong', null, 'Quase. '), 'Tente responder com uma frase inteira, de 3 palavras ou mais. Exemplo: ', h('b', null, 'I like it very much.')),
      h('div', { class: 'actions' }, tries >= 2 ? btn('Já respondi em voz alta', function () { pass(h('div', null, 'Boa! Falar em voz alta já é treino.')); }) : null));
  }
  function onRec(url) {
    if (ended) return; idle('Toque para gravar de novo');
    if (!url) { res.replaceChildren(h('div', { class: 'msg warn' }, 'Não consegui gravar. Tente de novo.')); return; }
    tries++; var au = new Audio(url);
    res.replaceChildren(h('div', { class: 'msg info' }, 'Ouça a sua resposta. Ficou boa?'),
      h('div', { class: 'actions' }, btn('Minha voz', function () { quiet(); au.currentTime = 0; au.play(); }, '', 'spk'), btn('Ficou boa', function () { pass(h('div', null, 'Muito bem!')); }, 'primary')));
  }
  mic.onclick = function () {
    if (live) { if (rec) rec.stop(); return; }
    res.replaceChildren(); heard.textContent = '';
    if (SRC()) { live = true; setMic(true, 'Preparando o microfone...'); rec = listen(null, onSR, null, function () { if (!live) return; mic.classList.add('live'); lab.textContent = 'Pode falar agora!'; }); }
    else if (canRecord()) { live = true; setMic(true, 'Gravando... toque para parar'); mic.classList.add('live'); rec = record(onRec); }
    else res.replaceChildren(h('div', { class: 'msg info' }, 'Este navegador não libera o microfone. Responda em voz alta e marque.'), h('div', { class: 'actions' }, btn('Já respondi em voz alta', function () { pass(h('div', null, 'Boa!')); }, 'primary')));
  };
  speak(q.en);
};

/* "Complete a conversa": monta uma pergunta a partir de duas falas seguidas da conversa da unidade */
function mkDlg(u, avoid) {
  var ls = sec(u, 'dialogo'); if (ls.length < 2) return null;
  var ix = []; for (var i = 1; i < ls.length; i++) if (words(ls[i][1]).length >= 2) ix.push(i);
  if (!ix.length) return null;
  var k = shuffle(ix)[0], a = ls[k - 1], b = ls[k], opts = [b[1]];
  shuffle(ls.map(function (r) { return r[1]; }).concat(sentPool(u).map(function (p) { return p[0]; }))).forEach(function (t) { if (opts.length < 3 && t !== b[1] && t !== a[1] && opts.indexOf(t) < 0) opts.push(t); });
  if (opts.length < 2) return null;
  return { t: 'dlg', a: { sp: a[0], en: a[1], pt: a[2] }, b: { sp: b[0], en: b[1], pt: b[2] }, en: b[1], pt: b[2], answer: b[1], options: shuffle(opts) };
}

/* ===== motor do treino ===== */
var SKIPL = { speak: 'Não posso falar agora', say: 'Não posso falar agora', listen: 'Não posso ouvir agora' };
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
    function panel(kind, title, sub, xp, goLabel, onGo) {
      stopKeys();
      foot.style.display = 'none';
      var goB = h('button', { type: 'button', class: 'go', onclick: onGo }, goLabel);
      var badge = h('span', { class: 'badge' }, ico(kind === 'ok' ? 'check' : kind === 'bad' ? 'x' : 'off', 26));
      var pn = h('div', { class: 'xfb ' + kind, role: 'status' }, h('div', null,
        h('div', { class: 'top2' }, badge, h('div', { class: 'tt' }, h('h3', null, title, xp ? h('span', { class: 'xp' }, ico('bolt', 12, true), '+' + xp) : null), sub ? h('div', { class: 'sub' }, sub) : null)),
        h('div', { class: 'acts' }, goB)));
      root.append(pn);
      setTimeout(function () { try { goB.focus({ preventScroll: true }); } catch (e) {} }, 60);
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
        if (!ok) { cur.retry = true; R.q.splice(Math.min(2, R.q.length), 0, cur); hardAdd(q.en); combo = 0; }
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
        if (pn) { var g = pn.querySelector('.go'); if (g) { e.preventDefault(); g.click(); } return; }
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
    if (o.rid && S.round && S.round.rid === o.rid) { S.round = null; save(); }
    var m = mascot(130, good ? 'cheer' : 'think'), xpEl = h('b', null, '+0'), sk = streakNow();
    var stats = h('div', { class: 'stats' }, h('div', { class: 'stat s1' }, h('small', null, 'Pontos'), xpEl),
      h('div', { class: 'stat s2' }, h('small', null, 'De primeira'), h('b', null, R.first + '/' + R.total)),
      h('div', { class: 'stat s3' }, h('small', null, 'Sequência'), h('b', null, ico('flame', 22, true), String(sk))));
    xScreen([m, h('h2', { style: 'margin-top:8px' }, o.livre ? 'Treino concluído' : ok ? (o.nota ? 'Rodada concluída' : 'Etapa concluída') : 'Quase lá'),
      h('p', { class: 'mut' }, 'Você acertou ' + R.first + ' de ' + R.total + ' de primeira.'), stats,
      h('div', { class: 'msg ' + (good ? 'ok' : 'info') }, o.livre ? 'O que você errou ficou na lista "O que errei".' : ok ? (o.nota || 'Muito bem! A etapa está marcada como feita.') : 'Para concluir, acerte pelo menos ' + Math.ceil((o.thr || 0.7) * R.total) + ' de primeira. Faça outra rodada.'),
      doneCount() > 0 && (!S.bk || Date.now() - S.bk > 2 * 864e5) ? h('div', { class: 'msg warn' }, h('div', null, 'Faz tempo que você não salva uma cópia do progresso.'), h('div', { class: 'actions' }, btn('Salvar cópia agora', function () { exportar(function () { go(o.back); }); }))) : null,
      h('div', { class: 'actions' }, btn(ok ? 'Voltar para a unidade' : 'Outra rodada', ok ? function () { go(o.back); } : o.again, 'primary'), btn(ok ? 'Outra rodada' : 'Voltar', ok ? o.again : function () { go(o.back); }))]);
    idle(m); countUp(xpEl, R.xp, function (v) { return '+' + Math.round(v); }, .3);
    if (good) { sfx('win'); buzz([20, 40, 40]); boom({ origin: { y: .3 }, particleCount: 110, spread: 100 }); } else sfx('ok');
  }
  draw();
}
