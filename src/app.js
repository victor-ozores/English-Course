(function () {
'use strict';
/* ===== utilidades ===== */
function h(tag, props) {
  var e = document.createElement(tag);
  props = props || {};
  Object.keys(props).forEach(function (k) {
    var v = props[k];
    if (v === false || v == null) return;
    if (k === 'class') e.className = v;
    else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), v);
    else if (v === true) e.setAttribute(k, '');
    else e.setAttribute(k, v);
  });
  for (var i = 2; i < arguments.length; i++) {
    [].concat(arguments[i]).forEach(function (c) { if (c != null && c !== false) e.append(c); });
  }
  return e;
}
function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function norm(s) { return String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim(); }
function words(s) { var n = norm(s); return n ? n.split(' ') : []; }
function diff(a, b) {
  var n = a.length, m = b.length, d = [], i, j;
  for (i = 0; i <= n; i++) d.push(new Array(m + 1).fill(0));
  for (i = 1; i <= n; i++) for (j = 1; j <= m; j++) d[i][j] = a[i - 1] === b[j - 1] ? d[i - 1][j - 1] + 1 : Math.max(d[i - 1][j], d[i][j - 1]);
  var ma = new Array(n).fill(false), mb = new Array(m).fill(false); i = n; j = m;
  while (i > 0 && j > 0) { if (a[i - 1] === b[j - 1]) { ma[i - 1] = mb[j - 1] = true; i--; j--; } else if (d[i - 1][j] >= d[i][j - 1]) i--; else j--; }
  return { ma: ma, mb: mb, lcs: d[n][m] };
}
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function uniq(pairs) { var seen = {}, out = []; pairs.forEach(function (p) { if (!seen[p[0]]) { seen[p[0]] = 1; out.push(p); } }); return out; }
function pick(a, n) { return shuffle(a).slice(0, n); }
function single(w) { return /^[A-Za-z']+$/.test(w); }
var ICO = {
  chevR: '<path d="M9 5l7 7-7 7"/>', check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
  spk: '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  stop: '<rect x="7" y="7" width="10" height="10" rx="2"/>',
  flag: '<path d="M5 21V4M5 4h12l-2.5 4L17 12H5"/>', book: '<path d="M5 4h13v15H7a2 2 0 0 0-2 2z"/><path d="M5 21V4M9 9h5"/>',
  bolt: '<path d="M13 2L5 14h6l-1 8 8-12h-6z"/>', chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
  lines: '<path d="M4 6h16M4 12h16M4 18h10"/>', chat2: '<path d="M3 4h12v8H8l-3 3v-3H3z"/><path d="M10 15v2h6l3 3v-3h2V9h-3"/>',
  target: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>', pencil: '<path d="M4 20l1-4L16 5l3 3L8 19z"/>',
  move: '<path d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  flame: '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 .3 1.2 1 1.7 1.8 1.8C10.5 8.5 10.8 5.5 12 3z"/>',
  off: '<path d="M4 9v6h4l5 4V5L8 9H4zM17 9l4 6M21 9l-4 6"/>',
  redo: '<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>', cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c2 2 10 2 12 0v-4.5"/>'
};
function ico(n, size, fill) {
  var s = document.createElement('span'); s.className = 'ico';
  s.innerHTML = '<svg viewBox="0 0 24 24" width="' + (size || 22) + '" height="' + (size || 22) + '" fill="' + (fill ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICO[n] + '</svg>';
  return s;
}
function ring(pct, o) {
  o = o || {};
  var c = 2 * Math.PI * 30, s = document.createElement('span'); s.className = 'ring' + (o.big ? ' big' : '');
  s.innerHTML = '<svg viewBox="0 0 72 72" width="100%" height="100%"><circle cx="36" cy="36" r="30" fill="none" stroke="' + (o.track || 'var(--line)') + '" stroke-width="8"/><circle cx="36" cy="36" r="30" fill="none" stroke="' + (o.color || 'var(--ok)') + '" stroke-width="8" stroke-linecap="round" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + (c * (1 - pct)).toFixed(1) + '" transform="rotate(-90 36 36)"/></svg><b>' + (o.label != null ? o.label : Math.round(pct * 100) + '%') + '</b>';
  return s;
}
/* texto rico: **negrito** e {{inglês|português}} (toque = ouvir + tradução) */
function rich(s, tag) {
  var e = h(tag || 'span');
  String(s).split(/(\{\{.+?\}\})/).forEach(function (part) {
    var m = part.match(/^\{\{(.+?)\|(.+?)\}\}$/);
    if (m) {
      var sp = h('span', { class: 'tr', tabindex: '0', role: 'button', 'data-pt': m[2].replace(/\*\*/g, ''), 'data-en': m[1].replace(/\*\*/g, '') });
      sp.textContent = m[1].replace(/\*\*/g, ''); e.append(sp);
    } else {
      var t = document.createElement('span');
      t.innerHTML = esc(part).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
      e.append.apply(e, [].slice.call(t.childNodes));
    }
  });
  return e;
}

/* ===== visual: mascote Tuca, sons suaves, vibração e confete ===== */
var MO = window.Motion || null;
function reduced() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
function mascot(size, mood) {
  var e = h('span', { class: 'mascot' });
  e.style.width = e.style.height = size + 'px';
  e.innerHTML = '<svg viewBox="0 0 120 120" width="' + size + '" height="' + size + '" aria-hidden="true">' +
    '<g class="tuca">' +
    '<path d="M24 92L5 112l27-3z" fill="#231a14"/><path d="M20 100l-6 10 12-2z" fill="#e8543a"/>' +
    '<ellipse cx="42" cy="108" rx="9" ry="4" fill="#FF9F1C"/><ellipse cx="60" cy="108" rx="9" ry="4" fill="#FF9F1C"/>' +
    '<ellipse cx="48" cy="72" rx="33" ry="37" fill="#231a14"/>' +
    '<path d="M52 52C72 54 76 72 68 86C60 98 44 94 40 82C42 68 46 58 52 52z" fill="#FFF1A8"/>' +
    '<path d="M25 68C16 84 22 102 40 106C43 92 41 78 35 64z" fill="#4a3a2e"/>' +
    '<circle cx="54" cy="42" r="25" fill="#231a14"/>' +
    '<g class="eyes" style="transform-box:fill-box;transform-origin:center"><circle cx="60" cy="40" r="12" fill="#2b55d6"/><circle cx="60" cy="40" r="9" fill="#fff"/>' +
    '<g class="pup"><circle cx="62.5" cy="40.5" r="5" fill="#231a14"/><circle cx="64.5" cy="38" r="1.8" fill="#fff"/></g></g>' +
    '<path class="brow" d="M50 26L68 27" stroke="#fff" stroke-width="3.2" stroke-linecap="round" fill="none" opacity="0"/>' +
    '<g class="beak"><path d="M70 33C90 26 112 32 117 54C100 52 84 52 70 52z" fill="#FFB020"/><path d="M70 33C90 26 112 32 117 54C111 44 92 37 70 40z" fill="#FFE066"/>' +
    '<path d="M108 36C115 41 118 48 117 54C114 52 111 51 107 50z" fill="#231a14"/>' +
    '<g class="jaw"><path d="M70 52C88 52 106 54 115 57C108 70 88 70 72 62z" fill="#FF7A1A"/></g></g></g></svg>';
  if (mood) setMood(e, mood);
  return e;
}
function setMood(e, mood) {
  var br = e.querySelector('.brow'), jaw = e.querySelector('.jaw'), pu = e.querySelector('.pup');
  br.setAttribute('opacity', mood === 'sad' || mood === 'think' ? 1 : 0);
  if (mood === 'sad') br.setAttribute('d', 'M48 30L66 24');
  if (mood === 'think') br.setAttribute('d', 'M50 24L68 28');
  jaw.setAttribute('transform', mood === 'cheer' ? 'translate(0 5)' : mood === 'happy' ? 'translate(0 2)' : '');
  pu.setAttribute('transform', mood === 'think' ? 'translate(-3 -3)' : mood === 'sad' ? 'translate(-2 3)' : '');
}
function idle(e) {
  if (!MO || reduced()) return;
  MO.animate(e.querySelector('.tuca'), { y: [0, -3, 0] }, { duration: 2.6, repeat: Infinity, ease: 'easeInOut' });
  (function blink() { var ey = e.querySelector('.eyes'); if (!ey || !ey.isConnected) return; MO.animate(ey, { scaleY: [1, .1, 1] }, { duration: .18 }); setTimeout(blink, 2400 + Math.random() * 2600); })();
}
function hop(e) { if (!MO || reduced()) return; MO.animate(e.querySelector('.tuca'), { y: [0, -14, 0], rotate: [0, -5, 5, 0] }, { duration: .55 }); }
function wiggle(el) { if (!MO || reduced() || !el) return; MO.animate(el, { x: [0, -8, 8, -5, 5, 0] }, { duration: .4 }); }
function countUp(el, to, fmt, delay) {
  if (!MO || reduced()) { el.textContent = fmt ? fmt(to) : to; return; }
  MO.animate(0, to, { duration: 1, delay: delay || 0, ease: [.2, .8, .2, 1], onUpdate: function (v) { el.textContent = fmt ? fmt(v) : Math.round(v); } });
}
/* sons: ondas suaves e baixinhas, geradas na hora (sem arquivo). Tudo pode ser desligado no Perfil. */
var AC = null;
function tone(seq, gain) {
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === 'suspended') AC.resume();
    var t = AC.currentTime, vol = (S && S.cfg ? +S.cfg.vol : .5), g0 = (gain || .1) * vol * vol * 2;
    seq.forEach(function (n) {
      var o = AC.createOscillator(), g = AC.createGain(), at = t + n[1], len = n[2] || .22;
      o.type = 'sine'; o.frequency.setValueAtTime(n[0], at); if (n[3]) o.frequency.exponentialRampToValueAtTime(n[3], at + len);
      o.connect(g); g.connect(AC.destination);
      g.gain.setValueAtTime(.0001, at); g.gain.exponentialRampToValueAtTime(Math.max(g0, .0002), at + .02); g.gain.exponentialRampToValueAtTime(.0001, at + len);
      o.start(at); o.stop(at + len + .05);
    });
  } catch (e) {}
}
var SN = { ok: [[587, 0, .16], [880, .09, .24]], bad: [[247, 0, .28, 175]], win: [[523, 0, .2], [659, .1, .2], [784, .2, .2], [1047, .3, .42]], tap: [[760, 0, .05]], hit: [[698, 0, .14]] };
function sfx(n) { if (!S || !S.cfg || !S.cfg.som || !SN[n]) return; tone(SN[n], n === 'tap' ? .05 : n === 'bad' ? .09 : .1); }
function buzz(ms) { try { if (S && S.cfg && S.cfg.vib && navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) navigator.vibrate(ms); } catch (e) {} }
function boom(o) {
  if (reduced() || !window.confetti) return;
  confetti(Object.assign({ particleCount: 70, spread: 75, startVelocity: 38, ticks: 140, colors: ['#6B4EFF', '#FF9F1C', '#FFD23F', '#17B67A', '#2b55d6'], disableForReducedMotion: true }, o || {}));
}
/* aviso curtinho (as dicas "title" não aparecem no toque) */
var toastT = 0;
function toastMsg(t) {
  var e = document.getElementById('toastx');
  if (!e) { e = h('div', { id: 'toastx', class: 'toastx', role: 'status' }); document.body.append(e); }
  e.textContent = t; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(function () { e.classList.remove('on'); }, 2800);
}
/* tema: automático (segue o celular), claro ou escuro */
function darkNow() { var t = S && S.cfg && S.cfg.tema; if (t === 'escuro') return true; if (t === 'claro') return false; return !!(window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches); }
function applyTema() {
  var t = S && S.cfg ? S.cfg.tema : '', el = document.documentElement;
  if (t) el.setAttribute('data-tema', t); else el.removeAttribute('data-tema');
  var m = document.querySelector('meta[name=theme-color]'); if (m) m.setAttribute('content', darkNow() ? '#15110e' : '#f8f4ec');
}
function temaIcon(b) { var d = darkNow(); b.replaceChildren(ico(d ? 'sun' : 'moon', 20)); b.setAttribute('aria-label', d ? 'Mudar para o tema claro' : 'Mudar para o tema escuro'); b.title = d ? 'Tema claro' : 'Tema escuro'; }
function temaToggle(b) { S.cfg.tema = darkNow() ? 'claro' : 'escuro'; save(); applyTema(); temaIcon(b); toastMsg(S.cfg.tema === 'escuro' ? 'Tema escuro ligado.' : 'Tema claro ligado.'); }
function sndIcon(b) { b.replaceChildren(ico(S && S.cfg && S.cfg.som ? 'spk' : 'off', 20)); b.setAttribute('aria-pressed', S && S.cfg && S.cfg.som ? 'true' : 'false'); }
function sndToggle(b) { S.cfg.som = !S.cfg.som; save(); sndIcon(b); if (S.cfg.som) sfx('ok'); toastMsg(S.cfg.som ? 'Sons ligados (baixinhos). Toque de novo para desligar.' : 'Sons desligados.'); }
/* meta do dia, sequência e XP */
var GOAL = 10;
function dayKey(t) { var d = new Date(t || Date.now()); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
function dayToday() { var k = dayKey(); if (!S.today || S.today.d !== k) S.today = { d: k, n: 0, xp: 0 }; return S.today; }
function streakNow() { if (!S.last) return 0; return (S.last === dayKey() || S.last === dayKey(Date.now() - 864e5)) ? S.streak : 0; }
function touchDay() {
  var k = dayKey(); if (S.last === k) return false;
  S.streak = S.last === dayKey(Date.now() - 864e5) ? (S.streak || 0) + 1 : 1; S.last = k; S.best = Math.max(S.best || 0, S.streak); return true;
}
function gain(n, counted) { var t = dayToday(); S.xp = (S.xp || 0) + n; t.xp += n; if (counted) t.n++; touchDay(); }

/* ===== dados ===== */
var KEYS = { objetivo: 1, porque: 1, historia: 1, dica: 1, cena: 1, gancho: 1, resumo: 1, formula: 1, compare: 1, ex: 1, erro: 1, cuidado: 1, quiz: 1 };
var BOOKS = [], UNITS = {}, GL = { w: [], s: [], v: [] }, PT = {}, SOFTW = [], ALTG = [], ROWS = [], ROWALT = {}, PTX = {}, ACC = {}, ACCSET = {}, CTX = {};
function parseUnit(book, fname, text) {
  var u = { id: book + ':' + fname.replace(/^\d+-[a-z]-/, ''), file: fname, book: book, titulo: '', tipo: 'modulo', num: 0, notas: {}, secs: {}, lessons: [] };
  var cur = u, cs = null, last = null;
  text.split('\n').forEach(function (raw) {
    if (!raw.trim()) { last = null; return; }
    if (raw.slice(0, 2) === '  ' && last) { last.o[last.k] += '\n' + raw.trim(); return; }
    var l = raw.trim(), m;
    last = null;
    if (l.slice(0, 2) === '# ') {
      var p = l.slice(2).split(' | '); u.titulo = p[0];
      m = (p[1] || '').match(/^(\w+)\s*(\d*)/); u.tipo = m ? m[1] : 'modulo'; u.num = m && m[2] ? +m[2] : 0;
    } else if (l[0] === '[' && l[l.length - 1] === ']') { cs = l.slice(1, -1); u.secs[cs] = []; cur = u; }
    else if (l[0] === '=') {
      m = l.match(/^=(\S+)\s+(.*)$/);
      cur = { kind: m[1], titulo: m[2], ex: [], erros: [], quiz: [] }; u.lessons.push(cur); cs = null;
    } else if ((m = l.match(/^(nota [a-z]+|[a-z]+): ?(.*)$/)) && (KEYS[m[1]] || m[1].slice(0, 5) === 'nota ')) {
      var k = m[1], v = m[2], c;
      if (k === 'ex') cur.ex.push(v.split(' | '));
      else if (k === 'erro') { c = v.split(' | '); cur.erros.push({ wrong: c[0], right: c[1], pt: c[2], why: c[3] }); }
      else if (k === 'quiz') { c = v.split(' | '); cur.quiz.push({ q: c[0], a: c[1], opts: (c[2] || '').split('; ') }); }
      else if (k.slice(0, 5) === 'nota ') { u.notas[k.slice(5)] = v; last = { o: u.notas, k: k.slice(5) }; }
      else { cur[k] = v; last = { o: cur, k: k }; }
    } else if (cs && l.indexOf(' | ') > 0) u.secs[cs].push(l.split(' | ').map(function (x) { return x.trim(); }));
  });
  return u;
}
function loadBooks() {
  var D = window.__DADOS || {};
  Object.keys(D).forEach(function (id) {
    var b = { id: id, nome: D[id].nome, units: [] };
    Object.keys(D[id].files).sort().forEach(function (f) {
      if (f.charAt(0) === '_') { if (f === '_alternativas') parseAlt(D[id].files[f]); else if (f === '_contextos') parseCtx(D[id].files[f]); return; }
      var u = parseUnit(id, f, D[id].files[f]); b.units.push(u); UNITS[u.id] = u;
    });
    BOOKS.push(b);
  });
  Object.keys(UNITS).forEach(function (id) {
    var u = UNITS[id];
    ['aquecimento', 'palavras', 'verbos', 'expressoes', 'frases', 'perguntas', 'extras', 'resumo', 'apoio'].forEach(function (s) {
      (u.secs[s] || []).forEach(function (p) {
        if (!PT[p[0]]) PT[p[0]] = p[1];
        var al = ptAlts(p[1], s), rk = p[0] + '' + p[1];
        if (!ROWALT[rk]) { ROWALT[rk] = al; ROWS.push({ en: p[0], alts: al, par: al.some(function (x) { return x.indexOf('(') >= 0; }) }); al.forEach(function (a) { (PTX[a] = PTX[a] || []).push(ROWS.length - 1); }); }
        (words(p[0]).length >= 3 ? GL.s : GL.w).push([p[0], p[1]]);
        if (s === 'verbos') { var b = p[0].replace(/^to /, ''); if (single(b)) GL.v.push([b, p[1]]); }
        if ((s === 'palavras' || s === 'apoio') && single(p[0].toLowerCase())) SOFTW.push(p[0].toLowerCase());
      });
    });
  });
  GL.w = uniq(GL.w); GL.s = uniq(GL.s); GL.v = uniq(GL.v);
}

/* ===== respostas equivalentes (boa noite = good evening OU good night) ===== */
function parseCtx(text) {
  text.split('\n').forEach(function (raw) {
    var l = raw.trim(); if (!l || l.charAt(0) === '#') return;
    var c = l.split(' | '); if (c.length === 3) CTX[norm(c[0]) + '|' + c[1].toLowerCase().trim()] = c[2].trim();
  });
}
function ctxOf(it) { return CTX[norm(it[0]) + '|' + String(it[1]).toLowerCase().replace(/[.!…]+$/, '').trim()] || ''; }
function ctxChip(q) { return q && q.cx ? h('div', { class: 'ctxchip' }, ico('bulb', 20), h('span', null, h('b', null, 'Situação: '), q.cx)) : document.createDocumentFragment(); }
function escRe(t) { return t.replace(/([.*+?^$|(){}\[\]\\])/g, '\\$1'); }
function parseAlt(text) {
  text.split('\n').forEach(function (raw) {
    var l = raw.trim(); if (!l || l.charAt(0) === '#') return;
    var whole = l.slice(0, 2) === '= '; if (whole) l = l.slice(2);
    var ms = l.split(' ; ').map(function (x) { return x.trim(); }).filter(Boolean);
    if (ms.length > 1) ALTG.push({ whole: whole, re: ms.map(function (m) { var end = m.slice(-1) === '$'; return new RegExp("(^|[^A-Za-z'])(" + escRe(end ? m.slice(0, -1) : m) + ")" + (end ? "(?=\\s*[,.!?;]|\\s*$)" : "(?![A-Za-z'])"), 'i'); }), ms: ms.map(function (m) { return m.slice(-1) === '$' ? m.slice(0, -1) : m; }) });
  });
}
/* "casa, lar" vira ['casa','lar']; vírgula só separa em listas de palavras; parênteses ficam (fazer (criar) != fazer (realizar)) */
function ptAlts(pt, sc) {
  var t = String(pt).toLowerCase().replace(/\s+/g, ' ').trim(), parts = [t];
  if (sc === 'palavras' || sc === 'apoio' || sc === 'verbos') parts = t.split(/\s*[,;]\s*/); else if (sc === 'expressoes') parts = t.split(/\s*;\s*/);
  return parts.map(function (x) { return x.replace(/[.!…]+$/, '').trim(); }).filter(Boolean);
}
function altsOf(it) { return ROWALT[it[0] + '\u0001' + it[1]] || ptAlts(it[1], 'frases'); }
function variants(en) {
  var res = [], seen = {}, q = [en], n;
  seen[en.toLowerCase()] = 1;
  for (n = 0; n < q.length && res.length < 40; n++) {
    var cur = q[n];
    ALTG.forEach(function (g) {
      var hit = -1, x = null, i;
      if (g.whole) {
        var w = cur.replace(/[.!?]+$/, '').toLowerCase();
        for (i = 0; i < g.ms.length; i++) if (g.ms[i].toLowerCase() === w) { hit = i; x = { index: 0, 1: '', 2: cur.replace(/[.!?]+$/, '') }; break; }
      } else {
        for (i = 0; i < g.ms.length; i++) { var m = g.re[i].exec(cur); if (m && (hit < 0 || g.ms[i].length > g.ms[hit].length)) { hit = i; x = m; } }
      }
      if (hit < 0) return;
      g.ms.forEach(function (m2, j) {
        if (j === hit) return;
        var before = g.whole ? '' : cur.slice(0, x.index + x[1].length).trim(), cap = !before || /[.!?]$/.test(before), rep = (cap ? m2.charAt(0).toUpperCase() + m2.slice(1) : m2).replace(/^i(?=[' ])/, 'I');
        var t = g.whole ? rep : cur.slice(0, x.index + x[1].length) + rep + cur.slice(x.index + x[1].length + x[2].length);
        if (!seen[t.toLowerCase()]) { seen[t.toLowerCase()] = 1; res.push(t); q.push(t); }
      });
    });
  }
  return res;
}
/* todas as respostas em inglês que valem para este [inglês, português] (sem repetir a principal) */
function accepted(it) {
  var key = it[0] + '\u0001' + it[1];
  if (ACC[key]) return ACC[key];
  var A = altsOf(it), out = [], seen = {};
  function add(en) { var k = Fala.flat(en, true).join(' '); if (k && !seen[k]) { seen[k] = 1; out.push(en); } }
  seen[Fala.flat(it[0], true).join(' ')] = 1;
  (A.length ? PTX[A[0]] || [] : []).forEach(function (ix) {
    var r = ROWS[ix];
    if (!A.every(function (a) { return r.alts.indexOf(a) >= 0; })) return;
    if (r.alts.length === A.length || (A.length === 1 && !r.par)) add(r.en);
  });
  [it[0]].concat(out).forEach(function (e) { variants(e).forEach(add); });
  [it[0]].concat(out).forEach(function (e) { var m = /^to ([A-Za-z]+)$/.exec(e); if (m) add(m[1]); });
  ACC[key] = out;
  return out;
}
function accSet(it) {
  var key = it[0] + '\u0001' + it[1];
  if (!ACCSET[key]) { var o = {}; o[norm(it[0])] = 1; accepted(it).forEach(function (e) { o[norm(e)] = 1; }); ACCSET[key] = o; }
  return ACCSET[key];
}
/* dois itens "querem dizer a mesma coisa"? (não podem aparecer juntos como resposta e distrator) */
function related(a, b) {
  if (norm(a[0]) === norm(b[0])) return true;
  var A = altsOf(a), B = altsOf(b);
  if (A.some(function (x) { return B.indexOf(x) >= 0; })) return true;
  return !!accSet(a)[norm(b[0])] || !!accSet(b)[norm(a[0])];
}
function targetsOf(q) { return [q.answer].concat(q.alts || []); }
function sameAny(typed, targets) { for (var i = 0; i < targets.length; i++) if (Fala.sameWritten(typed, targets[i])) return i; return -1; }
function bestLive(typed, targets) {
  var best = null, bs = -1e9;
  targets.forEach(function (t, i) {
    var r = Fala.live(t, typed), sc = 0;
    r.marks.forEach(function (m) { sc += m.s === 'ok' ? 1 : m.s === 'bad' ? -2 : 0; });
    if (r.full) sc += 1000;
    if (sc > bs + (i ? 0.5 : 0)) { bs = sc; best = r; }
  });
  return best;
}
/* melhor conferência da fala entre as respostas válidas */
function bestCheck(q, alts, opt) {
  var best = null;
  [q.en].concat(q.alts || []).forEach(function (t) {
    var r = Fala.check(t, alts, opt);
    if (!best || (r.ok && !best.ok) || (r.ok === best.ok && (r.level > best.level || (r.level === best.level && r.pct > best.pct)))) { best = r; best.target = t; }
  });
  return best;
}
function altNote(q) {
  if (words(q.en).length > 5) return null;
  var l = (q.alts || []).filter(function (e) { return !(/^to /i.test(q.en) && words(e).length === 1); }).slice(0, 3);
  return l.length ? h('div', { class: 'ln small' }, 'Também aceito: ', h('strong', null, l.join('  ·  '))) : null;
}
function sec(u, n) { return u.secs[n] || []; }
function sentPool(u) { return uniq([].concat(sec(u, 'aquecimento'), sec(u, 'frases'), sec(u, 'perguntas'), sec(u, 'extras'), sec(u, 'resumo')).map(function (p) { return [p[0], p[1]]; })); }
function wordList(u) { return [].concat(sec(u, 'palavras'), sec(u, 'apoio')); }
function allPool(u) { return uniq([].concat(sentPool(u), wordList(u), sec(u, 'verbos'), sec(u, 'expressoes')).map(function (p) { return [p[0], p[1]]; })); }
/* a melhor frase do módulo para treinar um verbo falando */
function verbItem(u, v) {
  var base = v[0].replace(/^to /, ''), past = v[2] && v[2] !== base ? v[2] : '';
  function has(en, w) { return (' ' + norm(en) + ' ').indexOf(' ' + norm(w) + ' ') >= 0; }
  var pool = sentPool(u).filter(function (p) { var n = words(p[0]).length; return n >= 3 && n <= 9; });
  var c = past ? pool.filter(function (p) { return has(p[0], past); }) : [];
  if (!c.length) c = pool.filter(function (p) { return has(p[0], base); });
  if (!c.length) c = pool.filter(function (p) { return has(p[0], base + 's') || has(p[0], base + 'es'); });
  if (c.length) { c.sort(function (a, b) { return a[0].length - b[0].length; }); var s = c[Math.floor(Math.random() * Math.min(3, c.length))]; return { en: s[0], pt: s[1], verb: v[0], sent: true }; }
  return past ? { en: base + ', ' + past, pt: v[1] + ' (presente e passado)', verb: v[0] } : { en: v[0], pt: v[1], verb: v[0] };
}

/* ===== estado e salvamento ===== */
var SK = 'estudo_v1', NOSTORE = false, S;
function fresh() { return { v: 1, prog: {}, dif: {}, cal: {}, bk: 0, sn: 0, seen: {}, said: {}, round: null, xp: 0, streak: 0, best: 0, last: '', today: null, cfg: { vel: 0.85, livro: BOOKS[0] ? BOOKS[0].id : '', som: true, vol: 0.5, toque: false, vib: true, tema: '' } }; }
function clean(o, local) {
  var f = fresh();
  if (!o || o.v !== 1 || typeof o.prog !== 'object' || !o.prog) return null;
  Object.keys(o.prog).forEach(function (k) {
    var p = o.prog[k], st = {};
    if (p && p.steps) Object.keys(p.steps).forEach(function (s) { if (p.steps[s]) st[s] = 1; });
    f.prog[k] = { steps: st };
  });
  if (o.dif && typeof o.dif === 'object') Object.keys(o.dif).forEach(function (k) { var n = +o.dif[k]; if (n > 0) f.dif[k] = Math.min(n, 9); });
  f.bk = +o.bk || 0;
  if (o.said && typeof o.said === 'object') {
    var cnt = 0;
    Object.keys(o.said).slice(0, 300).forEach(function (k) {
      var v = o.said[k], t = {}; if (!v || typeof v !== 'object' || k.length > 90) return;
      Object.keys(v).slice(0, 300).forEach(function (w) { if (v[w] && w.length < 90 && cnt < 5000) { t[w] = 1; cnt++; } });
      if (Object.keys(t).length) f.said[k] = t;
    });
  }
  if (local && o.round && typeof o.round === 'object' && typeof o.round.rid === 'string' && Array.isArray(o.round.q) && o.round.q.length && o.round.q.length <= 40) {
    var okT = ['choose', 'quiz', 'fix', 'write', 'auto', 'listen', 'spell', 'tiles', 'gap', 'pairs', 'speak', 'say'];
    var qq = o.round.q.filter(function (c) { return c && c.q && okT.indexOf(c.q.t) >= 0; });
    if (qq.length === o.round.q.length) f.round = { rid: o.round.rid.slice(0, 80), ts: +o.round.ts || 0, total: Math.max(1, +o.round.total || qq.length), first: Math.max(0, +o.round.first || 0), xp: Math.max(0, +o.round.xp || 0), q: qq.map(function (c) { return { q: c.q, retry: !!c.retry, soft: !!c.soft }; }) };
  }
  f.sn = Math.max(0, +o.sn || 0); if (o.seen && typeof o.seen === 'object') Object.keys(o.seen).slice(0, 800).forEach(function (k) { var n = +o.seen[k]; if (n > 0 && k.length < 140) f.seen[k] = n; });
  var dk = /^\d{4}-\d{1,2}-\d{1,2}$/;
  f.xp = Math.max(0, +o.xp || 0); f.streak = Math.max(0, +o.streak || 0); f.best = Math.max(0, +o.best || 0); f.last = dk.test(o.last) ? o.last : '';
  if (o.today && dk.test(o.today.d)) f.today = { d: o.today.d, n: Math.max(0, +o.today.n || 0), xp: Math.max(0, +o.today.xp || 0) };
  if (o.cal && typeof o.cal === 'object') Object.keys(o.cal).forEach(function (t) { var a = [].concat(o.cal[t]).filter(function (x) { return typeof x === 'string' && /^[a-z0-9]{1,24}$/.test(x); }).slice(0, 6); if (a.length && /^[a-z0-9]{1,24}$/.test(t)) f.cal[t] = a; });
  if (o.cfg) { if (+o.cfg.vel >= 0.4 && +o.cfg.vel <= 1.2) f.cfg.vel = +o.cfg.vel; if (o.cfg.livro && BOOKS.some(function (b) { return b.id === o.cfg.livro; })) f.cfg.livro = o.cfg.livro;
    if (o.cfg.tema === 'claro' || o.cfg.tema === 'escuro') f.cfg.tema = o.cfg.tema;
    if (typeof o.cfg.som === 'boolean') f.cfg.som = o.cfg.som; if (typeof o.cfg.toque === 'boolean') f.cfg.toque = o.cfg.toque; if (typeof o.cfg.vib === 'boolean') f.cfg.vib = o.cfg.vib;
    if (+o.cfg.vol >= 0.1 && +o.cfg.vol <= 1) f.cfg.vol = +o.cfg.vol; }
  return f;
}
function loadState() { try { var r = localStorage.getItem(SK); if (r) { var o = clean(JSON.parse(r), true); if (o) return o; } } catch (e) { NOSTORE = true; } return fresh(); }
function idbOpen(cb) { try { var r = indexedDB.open('estudo_ingles', 1); r.onupgradeneeded = function () { r.result.createObjectStore('kv'); }; r.onsuccess = function () { cb(r.result); }; r.onerror = function () { cb(null); }; } catch (e) { cb(null); } }
function idbSet(txt) { idbOpen(function (db) { if (!db) return; try { db.transaction('kv', 'readwrite').objectStore('kv').put(txt, 'save'); } catch (e) {} }); }
function idbGet(cb) { idbOpen(function (db) { if (!db) return cb(null); try { var q = db.transaction('kv').objectStore('kv').get('save'); q.onsuccess = function () { cb(q.result || null); }; q.onerror = function () { cb(null); }; } catch (e) { cb(null); } }); }
var RESTORED = 0;
function save() { S.ts = Date.now(); var t = JSON.stringify(S); try { localStorage.setItem(SK, t); } catch (e) { NOSTORE = true; } idbSet(t); }
function P(u) { return S.prog[u.id] || (S.prog[u.id] = { steps: {} }); }
function done(u, s) { return !!(S.prog[u.id] && S.prog[u.id].steps[s]); }
function mark(u, s) { var novo = !P(u).steps[s]; P(u).steps[s] = 1; if (novo) gain(30, false); save(); }
function calCount() { var n = 0; Object.keys(S.cal || {}).forEach(function (t) { n += S.cal[t].length; }); return n; }
function calAdd(pairs) {
  S.cal = S.cal || {}; var n = 0;
  (pairs || []).forEach(function (p) {
    var t = p[0], hd = p[1]; if (!t || !hd || t === hd) return;
    var a = S.cal[t] || (S.cal[t] = []); if (a.indexOf(hd) < 0) { a.push(hd); n++; if (a.length > 6) a.shift(); }
  });
  if (n) save(); return n;
}
function fopt(extra) { var o = { cal: S.cal, soft: SOFTW }; for (var k in extra) o[k] = extra[k]; return o; }
function hardAdd(en) { if (en) { S.dif[en] = Math.min((S.dif[en] || 0) + 1, 9); } }
function hardOk(en) { if (en && S.dif[en]) { S.dif[en]--; if (S.dif[en] <= 0) delete S.dif[en]; } }
function doneCount() { var n = 0; Object.keys(S.prog).forEach(function (k) { n += Object.keys(S.prog[k].steps).length; }); return n; }
function stamp() { var d = new Date(); function z(n) { return (n < 10 ? '0' : '') + n; } return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()); }
function snapshot() { var o = JSON.parse(JSON.stringify(S)); delete o.round; o.app = 'estudo-ingles'; o.exportedAt = new Date().toISOString(); return JSON.stringify(o, null, 1); }
function saved(cb) { S.bk = Date.now(); save(); if (cb) cb(); }
function baixar(cb) {
  var blob = new Blob([snapshot()], { type: 'application/json' });
  var a = h('a', { href: URL.createObjectURL(blob), download: 'progresso-estudo-' + stamp() + '.json' }); document.body.append(a); a.click(); a.remove(); saved(cb);
}
function canShareFile() { try { var f = new File(['{}'], 'a.json', { type: 'application/json' }); return !!(navigator.canShare && navigator.canShare({ files: [f] })); } catch (e) { return false; } }
function compartilhar(cb) {
  try {
    var f = new File([snapshot()], 'progresso-estudo-' + stamp() + '.json', { type: 'application/json' });
    navigator.share({ files: [f], title: 'Progresso do estudo de inglês' }).then(function () { saved(cb); }, function () {});
  } catch (e) { baixar(cb); }
}
function exportar(cb) { if (canShareFile() && window.matchMedia && matchMedia('(pointer:coarse)').matches) compartilhar(cb); else baixar(cb); }
function toCode() { return 'ESTUDO1:' + btoa(unescape(encodeURIComponent(snapshot()))); }
function fromText(t) {
  t = String(t || '').trim();
  var m = t.match(/^ESTUDO1:([A-Za-z0-9+\/=\s]+)$/);
  if (m) t = decodeURIComponent(escape(atob(m[1].replace(/\s+/g, ''))));
  return clean(JSON.parse(t));
}
function importText(text, cb) {
  try {
    var o = fromText(text);
    if (!o) throw new Error('formato');
    var n = 0; Object.keys(o.prog).forEach(function (k) { n += Object.keys(o.prog[k].steps).length; });
    if (!confirm('Esta cópia tem ' + n + ' etapa(s) concluída(s). Isso vai SUBSTITUIR o progresso que está neste aparelho. Continuar?')) return;
    S = o; S.bk = Date.now(); save(); cb(true);
  } catch (e) { alert('Isso não parece ser uma cópia de progresso deste estudo. Confira se copiou o código inteiro, começando por ESTUDO1:'); cb(false); }
}
function importar(file, cb) { var r = new FileReader(); r.onload = function () { importText(r.result, cb); }; r.readAsText(file); }

/* ===== voz: falar, ouvir e gravar ===== */
var voice = null, seq = 0;
function pickVoice() {
  if (!('speechSynthesis' in window)) return;
  var vs = speechSynthesis.getVoices().filter(function (v) { return /^en/i.test(v.lang); });
  function rank(v) { return (/en[-_]US/i.test(v.lang) ? 4 : 0) + (/natural|neural/i.test(v.name) ? 5 : 0) + (/google|aria|jenny|guy|samantha|zira/i.test(v.name) ? 2 : 0); }
  vs.sort(function (a, b) { return rank(b) - rank(a); }); voice = vs[0] || null;
}
if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
function speak(t, rate, onend) {
  if (!('speechSynthesis' in window)) return false;
  speechSynthesis.cancel();
  var u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = rate || S.cfg.vel;
  if (voice) u.voice = voice; if (onend) u.onend = onend;
  speechSynthesis.speak(u); return true;
}
function quiet() { try { speechSynthesis.cancel(); } catch (e) {} }
function speakSeq(list, i, tok) {
  if (i >= list.length || tok !== seq) return;
  speak(list[i], 0, function () { setTimeout(function () { speakSeq(list, i + 1, tok); }, 350); });
}
function SRC() { return window.SpeechRecognition || window.webkitSpeechRecognition; }
function canRecord() { return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder); }
/* ouve uma frase; onText mostra o que vai entendendo; fim(listaDeOpções | null, erro) */
function listen(onText, fim, hints, onReady, retried) {
  var C = SRC(), r = new C(), finals = [], others = [], last = '', err = null, ended = false, usedHints = false, handle = null, readied = false;
  function ready() { if (!readied && !ended) { readied = true; if (onReady) onReady(); } }
  r.onaudiostart = ready; r.onstart = function () { setTimeout(ready, 900); };
  r.lang = 'en-US'; r.maxAlternatives = 10; r.interimResults = true; r.continuous = false;
  /* o Chrome mais novo aceita uma lista de palavras esperadas (SpeechRecognitionPhrase): ajuda palavra solta */
  try { if (hints && hints.length && window.SpeechRecognitionPhrase && 'phrases' in r) { r.phrases = hints.slice(0, 40).map(function (x) { return new window.SpeechRecognitionPhrase(String(x), 6.0); }); usedHints = true; } } catch (e) { usedHints = false; }
  r.onresult = function (e) {
    for (var i = e.resultIndex || 0; i < e.results.length; i++) {
      var res = e.results[i];
      for (var k = 0; k < res.length; k++) { if (res.isFinal) finals.push(res[k].transcript); else others.push(res[k].transcript); }
      last = res[0].transcript;
    }
    if (onText) onText(last);
  };
  r.onerror = function (e) { err = e.error || 'erro'; };
  r.onend = function () {
    if (ended) return; ended = true;
    if (usedHints && err === 'phrases-not-supported') { handle.inner = listen(onText, fim, null, onReady, retried); return; }
    if (!retried && !finals.length && !others.length && !last && (!err || err === 'no-speech' || err === 'aborted')) { handle.inner = listen(onText, fim, hints, onReady, true); return; }
    var all = [], seen = {}; finals.concat(others, last ? [last] : []).forEach(function (t) { var k = String(t).toLowerCase().trim(); if (k && !seen[k] && all.length < 16) { seen[k] = 1; all.push(t); } });
    if (all.length) fim(all, null); else fim(null, err || 'no-speech');
  };
  quiet();
  try { r.start(); setTimeout(ready, 1100); } catch (e) { ended = true; fim(null, 'erro'); }
  handle = { inner: null, stop: function () { if (handle.inner) handle.inner.stop(); else { try { r.stop(); } catch (e) {} } } };
  return handle;
}
function record(fim) {
  var chunks = [], rec = null, stopped = false;
  quiet();
  navigator.mediaDevices.getUserMedia({ audio: true }).then(function (s) {
    rec = new MediaRecorder(s);
    rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
    rec.onstop = function () { s.getTracks().forEach(function (t) { t.stop(); }); fim(chunks.length ? URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/webm' })) : null); };
    rec.start(); if (stopped) rec.stop();
    setTimeout(function () { if (rec.state === 'recording') rec.stop(); }, 8000);
  }, function () { fim(null, 'not-allowed'); });
  return { stop: function () { stopped = true; if (rec && rec.state === 'recording') rec.stop(); } };
}
document.addEventListener('click', function (ev) {
  [].forEach.call(document.querySelectorAll('.bubble'), function (b) { b.remove(); });
  var t = ev.target.closest && ev.target.closest('.tr'); if (!t) return;
  var r = t.getBoundingClientRect(), b = h('span', { class: 'bubble' }, t.dataset.pt);
  document.body.append(b);
  b.style.left = Math.max(8, Math.min(r.left, innerWidth - b.offsetWidth - 8)) + 'px';
  b.style.top = (r.bottom + 6 + b.offsetHeight > innerHeight ? Math.max(8, r.top - b.offsetHeight - 6) : r.bottom + 6) + 'px';
  speak(t.dataset.en);
});
window.addEventListener('scroll', function () { [].forEach.call(document.querySelectorAll('.bubble'), function (b) { b.remove(); }); }, { passive: true });

/* arrastar com o dedo (e tocar): o.tap() e o.drop(x, y) */
function dragify(el, o) {
  var sx = 0, sy = 0, ghost = null, pid = null;
  el.addEventListener('pointerdown', function (e) { if (e.button) return; pid = e.pointerId; sx = e.clientX; sy = e.clientY; try { el.setPointerCapture(pid); } catch (x) {} });
  el.addEventListener('pointermove', function (e) {
    if (e.pointerId !== pid) return;
    if (!ghost && Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy) > 9) {
      var r = el.getBoundingClientRect(); ghost = el.cloneNode(true); ghost.className += ' ghost';
      ghost.style.width = r.width + 'px'; ghost._dx = sx - r.left; ghost._dy = sy - r.top; document.body.append(ghost); el.classList.add('lift');
    }
    if (ghost) { ghost.style.left = (e.clientX - ghost._dx) + 'px'; ghost.style.top = (e.clientY - ghost._dy) + 'px'; if (o.over) o.over(e.clientX, e.clientY); }
  });
  function end(e, cancel) {
    if (e.pointerId !== pid) return; pid = null;
    var g = ghost; ghost = null; el.classList.remove('lift'); if (o.over) o.over(-1, -1);
    if (g) { g.remove(); if (!cancel) o.drop(e.clientX, e.clientY); } else if (!cancel) o.tap();
  }
  el.addEventListener('pointerup', function (e) { end(e, false); });
  el.addEventListener('pointercancel', function (e) { end(e, true); });
  el.addEventListener('click', function (e) { if (e.detail === 0) o.tap(); });
}
function inside(el, x, y, pad) { var r = el.getBoundingClientRect(); pad = pad || 0; return x >= r.left - pad && x <= r.right + pad && y >= r.top - pad && y <= r.bottom + pad; }

/* ===== peças de tela ===== */
var $app = document.getElementById('app'), $back = document.getElementById('back'), $ttl = document.getElementById('ttl'), $snd = document.getElementById('snd'), $tema = document.getElementById('tema'),
  $tabH = document.getElementById('tabH'), $tabF = document.getElementById('tabF'), $tabP = document.getElementById('tabP');
function show(title, backHash) {
  $ttl.textContent = title || ''; seq++; quiet();
  document.body.classList.remove('playing'); document.body.classList.toggle('home', title === null);
  $app.style.paddingBottom = '';
  $back.style.visibility = backHash ? 'visible' : 'hidden'; $back.onclick = function () { go(backHash); };
  if ($tema && S && S.cfg) { temaIcon($tema); $tema.onclick = function () { temaToggle($tema); }; $tema.style.visibility = ''; } else if ($tema) $tema.style.visibility = 'hidden';
  if ($snd && S && S.cfg) { sndIcon($snd); $snd.onclick = function () { sndToggle($snd); }; $snd.style.visibility = ''; } else if ($snd) $snd.style.visibility = 'hidden';
  var hs = location.hash; $tabP.classList.toggle('on', hs === '#p'); $tabF.classList.toggle('on', hs === '#f'); $tabH.classList.toggle('on', hs !== '#p' && hs !== '#f');
  var kids = [].concat.apply([], [].slice.call(arguments, 2)).filter(function (k) { return k != null && k !== false; });
  $app.replaceChildren.apply($app, kids); window.scrollTo(0, 0);
}
function go(hash) { if (location.hash === hash || (hash === '#' && !location.hash)) route(); else location.hash = hash; }
function card() { return h.apply(null, ['div', { class: 'card' }].concat([].slice.call(arguments))); }
function btn(label, fn, cls, ic) { return h('button', { type: 'button', class: cls || '', onclick: fn }, ic ? ico(ic, 20) : null, label); }
function bar(n, t, ok) { return h('div', { class: 'bar' + (ok ? ' ok' : '') }, h('i', { style: 'width:' + (t ? Math.max(0, Math.round(100 * n / t)) : 0) + '%' })); }
function say(text, label) { return h('button', { type: 'button', onclick: function () { if (!speak(text)) alert('Este navegador não tem voz em inglês.'); } }, ico('spk', 20), label || 'Ouvir'); }
function slow(text) { return btn('Ouvir devagar', function () { speak(text, 0.55); }); }
function enc(id) { return encodeURIComponent(id); }
function book() { return BOOKS.filter(function (b) { return b.id === S.cfg.livro; })[0] || BOOKS[0]; }
function teacher(t) { return t ? h('div', { class: 'note' }, h('span', { class: 'av' }, ico('cap', 20)), h('div', { class: 'tx' }, h('b', { class: 'k' }, 'Professor'), rich(t))) : null; }

/* ===== etapas ===== */
var INFO = {
  intro: ['Comece por aqui', 'Objetivo da unidade e dica do professor.', '', 'flag'],
  palavras: ['Palavras', 'Os tijolos das frases: ouvir, ligar e escrever.', 'Comece pelas palavras: são os tijolos das frases. Toque em cada uma para ouvir, repita em voz alta e só depois pratique.', 'book'],
  verbos: ['Verbos', 'Aprender falando: repetir e depois falar sem ler.', 'Verbo se aprende **falando**. Na lista, o verbo vem com **to** na frente: **to eat** é "comer". Na frase com um verbo só, o to some: {{I eat bread.|Eu como pão.}} Ouça cada um, e depois treine no microfone: primeiro você repete, depois fala sem ler.', 'bolt'],
  expressoes: ['Expressões', 'Blocos prontos de educação e do dia a dia.', 'São expressões prontas. Decore como um bloco inteiro, sem traduzir palavra por palavra.', 'chat'],
  regras: ['Regras (o porquê)', 'Por que a frase é montada assim, com pegadinhas.', 'Agora o porquê. Cada regra traz a ideia, a fórmula, a comparação com o português, exemplos e os erros mais comuns.', 'bulb'],
  frases: ['Frases', 'Tudo junto: falar, arrastar, escrever e ouvir.', 'Hora de usar tudo junto. O modo misto alterna falar, arrastar, escrever e ouvir.', 'lines'],
  dialogo: ['Conversa', 'Uma cena de verdade: ouça e fale a sua parte.', 'Uma conversa usando o que você aprendeu. Ouça, veja a tradução se precisar e depois fale a sua parte.', 'chat2'],
  revisao: ['Revisão final', '12 perguntas misturadas. 70% de primeira conclui.', '', 'target']
};
function stepsOf(u) {
  var s = ['intro'];
  if (wordList(u).length) s.push('palavras');
  ['verbos', 'expressoes'].forEach(function (k) { if (sec(u, k).length) s.push(k); });
  if (u.lessons.length) s.push('regras');
  if (sentPool(u).length) s.push('frases');
  if (sec(u, 'dialogo').length) s.push('dialogo');
  s.push('revisao'); return s;
}
function nextStep(u) { var s = stepsOf(u); for (var i = 0; i < s.length; i++) if (!done(u, s[i])) return s[i]; return null; }
function progOf(u) { var s = stepsOf(u), n = s.filter(function (x) { return done(u, x); }).length; return [n, s.length]; }
function uLabel(u) { return u.tipo === 'gramatica' ? 'Gramática' : 'Módulo ' + u.num; }
function nextUnit() { var us = book().units; for (var i = 0; i < us.length; i++) if (nextStep(us[i])) return us[i]; return null; }
function stepHash(u, s) { return '#u/' + enc(u.id) + '/' + s; }
function finish(u, s) { mark(u, s); go('#u/' + enc(u.id)); }

/* ===== início ===== */
/* os divisores de módulo: a linha abre do centro e a etiqueta "pula" quando entram na tela */
function animDividers(list) {
  if (!MO || reduced() || !('IntersectionObserver' in window)) return;
  list.forEach(function (d) { d.classList.add('pre'); });
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return; io.unobserve(e.target);
      var d = e.target, ls = d.querySelectorAll('.dline');
      d.classList.remove('pre');
      MO.animate(ls, { scaleX: [0, 1] }, { duration: .7, ease: [.2, .8, .2, 1] });
      MO.animate(d.querySelector('.dchip'), { scale: [.6, 1.07, 1], opacity: [0, 1] }, { duration: .6, ease: [.2, .9, .3, 1.2] });
    });
  }, { threshold: .5 });
  list.forEach(function (d) { io.observe(d); });
}
function viewHome() {
  var b = book(), nu = nextUnit(), kids = [], st = 0, sd = 0, ud = 0, t = dayToday(), sk = streakNow();
  b.units.forEach(function (u) { var p = progOf(u); st += p[1]; sd += p[0]; if (p[0] === p[1]) ud++; });
  var snd = h('button', { type: 'button', class: 'snd', 'aria-label': 'Som ligado ou desligado', onclick: function () { sndToggle(snd); } }); sndIcon(snd);
  var tm = h('button', { type: 'button', class: 'tbtn', onclick: function () { temaToggle(tm); } }); temaIcon(tm);
  kids.push(h('div', { class: 'hbar' }, h('div', { class: 'brand' }, h('span', { class: 'logo' }, ico('mic', 18)), 'Falô'),
    h('div', { class: 'hchips' }, h('button', { type: 'button', class: 'chipx fire', 'aria-label': 'Sequência de dias: ' + sk, onclick: function () { toastMsg(sk ? 'Sequência: ' + sk + (sk === 1 ? ' dia seguido' : ' dias seguidos') + ' estudando. Estude todo dia para não perdê-la.' : 'Sequência: estude um pouco hoje para começar a sua.'); } }, ico('flame', 18, true), String(sk)), h('button', { type: 'button', class: 'chipx xp', 'aria-label': 'Pontos: ' + (S.xp || 0), onclick: function () { toastMsg('Pontos: você ganha a cada exercício certo e a cada etapa concluída.'); } }, ico('bolt', 18, true), (S.xp || 0).toLocaleString('pt-BR')), tm, snd)));
  var m = mascot(88, 'happy'), msg;
  if (!sd) msg = 'Oi! Eu sou a Tuca. Vamos aprender inglês falando?';
  else if (t.n >= GOAL) msg = 'Meta de hoje batida! Quer treinar mais um pouco?';
  else if (sk >= 2) msg = sk + ' dias seguidos! Faltam ' + (GOAL - t.n) + ' exercícios para a meta de hoje.';
  else msg = 'Bora treinar? Faltam ' + (GOAL - t.n) + ' exercícios para a meta de hoje.';
  if (nu) {
    var ns = nextStep(nu), pr = progOf(nu), pct = Math.round(100 * pr[0] / pr[1]), bar2 = h('i'), lab = h('span', null, '0%');
    kids.push(h('div', { class: 'hero' }, h('div', { class: 'hrow' }, m, h('div', { class: 'fb' }, msg)),
      h('div', { class: 'k' }, uLabel(nu) + ' · ' + INFO[ns][0]), h('h2', null, nu.titulo),
      h('div', { class: 'bar' }, bar2), h('div', { class: 'barlab' }, h('span', null, pr[0] + ' de ' + pr[1] + ' etapas'), lab),
      h('button', { type: 'button', class: 'primary wide', onclick: function () { sfx('tap'); go(stepHash(nu, ns)); } }, 'Continuar')));
    setTimeout(function () { countUp(lab, pct, function (v) { var r = Math.round(v); bar2.style.width = r + '%'; return r + '%'; }, .2); }, 60);
  } else {
    kids.push(h('div', { class: 'hero' }, h('div', { class: 'hrow' }, m, h('div', { class: 'fb' }, 'Você terminou o livro! Use o treino de fala para não esquecer.')), h('h2', { style: 'margin-top:14px' }, 'Livro concluído')));
  }
  kids.push(h('div', { class: 'goal' }, ring(Math.min(1, t.n / GOAL), { label: Math.min(t.n, GOAL) + '/' + GOAL, color: 'var(--ok-s)', track: 'var(--soft)' }),
    h('div', null, h('h3', null, 'Meta de hoje'), h('p', null, t.n >= GOAL ? 'Batida! Cada exercício extra dá mais pontos.' : 'Faça ' + GOAL + ' exercícios hoje para manter a sequência.'))));
  var nd = Object.keys(S.dif).length;
  kids.push(h('div', { class: 'quick' },
    h('button', { type: 'button', onclick: function () { go('#f'); } }, h('span', { class: 'qi' }, ico('mic')), h('span', null, h('b', null, 'Treino de fala'), h('span', { class: 'small' }, 'Só microfone, 5 minutos'))),
    h('button', { type: 'button', disabled: !nd, onclick: playHard }, h('span', { class: 'qi g' }, ico('redo')), h('span', null, h('b', null, 'O que errei'), h('span', { class: 'small' }, nd ? nd + ' para reforçar' : 'Nada por enquanto')))));
  if (RESTORED) kids.push(h('div', { class: 'msg ok', style: 'margin:0 0 14px' }, 'Recuperei o seu progresso (' + RESTORED + ' etapas) de uma cópia que o navegador guardou.'));
  if (NOSTORE) kids.push(h('div', { class: 'msg warn', style: 'margin:0 0 14px' }, 'Este navegador não está guardando seu progresso. Salve uma cópia ao terminar (aba Progresso).'));
  else if (doneCount() > 0 && (!S.bk || Date.now() - S.bk > 2 * 864e5)) {
    kids.push(h('div', { class: 'msg warn', style: 'margin:0 0 14px' }, h('div', null, S.bk ? 'Sua última cópia foi há ' + Math.floor((Date.now() - S.bk) / 864e5) + ' dias.' : 'Você ainda não salvou uma cópia do progresso.', ' O navegador do celular pode apagar os dados sem aviso.'),
      h('div', { class: 'actions' }, btn('Salvar cópia agora', function () { exportar(viewHome); }, 'primary'))));
  }
  if (BOOKS.length > 1) {
    var sel = h('select', { 'aria-label': 'Livro', onchange: function () { S.cfg.livro = sel.value; save(); viewHome(); } });
    BOOKS.forEach(function (x) { sel.append(h('option', { value: x.id }, x.nome)); }); sel.value = b.id; kids.push(h('div', { style: 'margin-bottom:14px' }, sel));
  }
  kids.push(h('div', { class: 'sec' }, h('h3', null, 'Trilha do ' + b.nome), h('span', { class: 'small' }, ud + ' de ' + b.units.length + ' prontas')));
  var path = h('div', { class: 'path' }), offs = ['m1', 'm2', 'm3', 'm2'], groups = [], cur = [], dividers = [];
  b.units.forEach(function (u) { cur.push(u); if (u.tipo !== 'gramatica') { groups.push(cur); cur = []; } });
  if (cur.length) groups.push(cur);
  groups.forEach(function (gp) {
    var last = gp[gp.length - 1], isMod = last.tipo !== 'gramatica', dn = gp.filter(function (u) { var q = progOf(u); return q[0] === q[1]; }).length;
    var full = dn === gp.length, here = !!nu && gp.some(function (u) { return u.id === nu.id; });
    var dv = h('div', { class: 'divider' + (full ? ' full' : '') + (here ? ' now' : ''), role: 'separator' },
      h('span', { class: 'dline l' }),
      h('span', { class: 'dchip' }, full ? ico('check', 18) : null,
        h('span', { class: 'dtx' }, h('b', null, isMod ? 'Módulo ' + last.num : 'Gramática'), isMod ? h('span', { class: 'dt' }, last.titulo) : null),
        h('small', null, dn + '/' + gp.length)),
      h('span', { class: 'dline r' }));
    path.append(dv); dividers.push(dv);
    gp.forEach(function (u, i) {
      var p = progOf(u), fullu = p[0] === p[1], isNext = nu && nu.id === u.id, g = u.tipo === 'gramatica';
      path.append(h('button', { type: 'button', class: 'node ' + offs[i % 4] + (Math.floor(i / 4) % 2 ? ' r' : '') + (fullu ? ' done' : '') + (isNext ? ' next' : ''), onclick: function () { sfx('tap'); go('#u/' + enc(u.id)); } },
        h('span', { class: 'nb' + (g ? ' g' : '') }, fullu ? ico('check', g ? 20 : 30) : g ? 'G' : String(u.num)),
        h('span', { class: 'ut' }, isNext ? h('span', { class: 'pill' }, 'Começar') : null, h('span', { class: 'k' }, uLabel(u)), h('span', { class: 't' }, u.titulo), !isNext && !fullu && p[0] ? h('span', { class: 'frac' }, p[0] + ' de ' + p[1]) : null)));
    });
  });
  kids.push(path);
  show(null, '', kids);
  idle(m); animDividers(dividers);
}

/* ===== unidade ===== */
function viewUnit(u) {
  var ns = nextStep(u), p = progOf(u), path = h('div', { class: 'path' }), m = mascot(64, p[0] === p[1] ? 'cheer' : 'happy');
  stepsOf(u).forEach(function (s) {
    var dn = done(u, s), nx = ns === s;
    path.append(h('button', { type: 'button', class: 'ustep' + (dn ? ' done' : '') + (nx ? ' next' : ''), onclick: function () { sfx('tap'); go(stepHash(u, s)); } },
      h('span', { class: 'nb' }, ico(dn ? 'check' : INFO[s][3], 26)),
      h('span', { class: 'ut' }, h('span', { class: 't' }, INFO[s][0]), h('span', { class: 'd' }, INFO[s][1])),
      nx ? h('span', { class: 'pill' }, 'Próxima') : dn ? null : ico('chevR', 18)));
  });
  show(uLabel(u), '#',
    h('div', { class: 'card' }, h('div', { class: 'uhead' }, m, h('div', { style: 'min-width:0' }, h('span', { class: 'tag' + (u.tipo === 'gramatica' ? ' g' : '') }, uLabel(u)), h('h2', { style: 'margin:8px 0 0' }, u.titulo))),
      h('p', { class: 'small', style: 'margin:12px 0 0' }, p[0] + ' de ' + p[1] + ' etapas. Siga na ordem: cada uma prepara a próxima.'), bar(p[0], p[1], p[0] === p[1])),
    path);
  idle(m);
}

function viewStep(u, s) {
  var back = '#u/' + enc(u.id), fn = { intro: stepIntro, palavras: stepList, verbos: stepVerbs, expressoes: stepList, regras: stepRules, frases: stepPhrases, dialogo: stepDialog, revisao: stepReview }[s];
  if (!fn) return go(back);
  fn(u, s, back);
}
function noteBox(u, s) { return teacher(u.notas[s] || INFO[s][2]); }
function stepIntro(u, s, back) {
  var c = card(h('span', { class: 'tag' + (u.tipo === 'gramatica' ? ' g' : '') }, uLabel(u)), h('h2', { style: 'margin-top:10px' }, u.titulo));
  if (u.objetivo) c.append(h('h3', null, 'O que você vai aprender'), h('p', null, rich(u.objetivo)));
  if (u.porque) c.append(h('h3', null, 'Por que agora'), h('p', null, rich(u.porque)));
  if (u.historia) c.append(h('h3', null, 'Uma historinha'), h('p', null, rich(u.historia)));
  c.append(h('p', { class: 'small' }, 'Toque nas frases pontilhadas em roxo para ouvir e ver a tradução.'));
  c.append(h('div', { class: 'actions' }, btn('Entendi, vamos começar', function () { mark(u, s); var n = nextStep(u); go(n ? stepHash(u, n) : back); }, 'primary')));
  show(INFO.intro[0], back, c, u.dica ? teacher(u.dica) : null);
}
function rowBtn(en, pt, extra, exm) {
  return h('button', { type: 'button', class: 'row', onclick: function () { speak(exm || en); } },
    h('span', { class: 'a' }, h('b', null, en + (extra ? '  →  ' + extra : '')), h('span', null, pt), exm ? h('i', null, exm) : null), h('span', { class: 'sp' }, ico('spk')));
}
/* rodízio: o que apareceu há mais tempo vem primeiro, então as frases só se repetem depois de passar por todas */
function freshFirst(a) {
  var seen = S.seen || {};
  return shuffle(a).sort(function (x, y) { return (seen[x[0]] || 0) - (seen[y[0]] || 0); });
}
function sawIt(it) {
  S.seen = S.seen || {}; S.sn = (S.sn || 0) + 1; S.seen[it[0]] = S.sn;
  var ks = Object.keys(S.seen);
  if (ks.length > 700) { ks.sort(function (x, y) { return S.seen[x] - S.seen[y]; }).slice(0, ks.length - 600).forEach(function (k) { delete S.seen[k]; }); }
}
/* monta uma rodada: 'pairs' gasta 4 itens, os outros 1 */
function buildRound(pool, types, u) {
  var sh = freshFirst(pool), k = 0, qs = [];
  function next() { var it = sh[k % sh.length]; k++; sawIt(it); return it; }
  if (!sh.length) return qs;
  types.forEach(function (t) {
    if (t === 'pairs') {
      if (sh.length >= 4) {
        var its = [], tries = 0;
        while (its.length < 4 && tries < 80) { var cd = next(); tries++; if (!its.some(function (x) { return related(x, cd); })) its.push(cd); }
        if (its.length === 4) { qs.push({ t: 'pairs', items: its }); return; }
      }
      t = 'choose-en2pt';
    }
    qs.push(mkQ(t, next(), u));
  });
  return qs;
}
/* linha com ouvir + falar: fica verde (acertou) ou vermelha (errou) */
/* palavras e verbos que a pessoa já falou certo (ficam verdes mesmo se ela sair e voltar depois) */
function saidHas(sid, en) { return !!(S.said && S.said[sid] && S.said[sid][en]); }
function saidAdd(sid, en) { S.said = S.said || {}; (S.said[sid] = S.said[sid] || {})[en] = 1; save(); }
function saidCount(sid) { return S.said && S.said[sid] ? Object.keys(S.said[sid]).length : 0; }
function speakRow(o) {
  var row = h('div', { class: 'srow' }), info = h('div', { class: 'a' }), msg = h('em', null), live = false, rec = null, fails = 0;
  var target = o.target || o.en.replace(/,.*$/, '').trim(), said = o.seq || [target];
  info.append(h('b', null, o.en), h('span', null, o.pt));
  if (o.example) info.append(h('i', null, o.example));
  info.append(msg);
  function hear() { var tok = ++seq; speakSeq(said, 0, tok); }
  var ear = h('button', { type: 'button', class: 'bt', 'aria-label': 'Ouvir ' + o.en, onclick: hear }, ico('spk', 22));
  var mic = h('button', { type: 'button', class: 'bt mic', 'aria-label': 'Falar ' + o.en }, ico('mic', 22));
  function setState(ok, text) { row.classList.toggle('ok', ok === true); row.classList.toggle('bad', ok === false); msg.textContent = text || ''; if (ok === true && o.sid) saidAdd(o.sid, o.en); if (o.onResult) o.onResult(ok); }
  function idle() { live = false; mic.classList.remove('live'); mic.replaceChildren(ico('mic', 22)); }
  mic.onclick = function () {
    if (live) { if (rec) rec.stop(); return; }
    quiet(); setState(null, ''); row.classList.remove('soft'); [].forEach.call(info.querySelectorAll('.acts'), function (x) { x.remove(); });
    if (SRC()) {
      live = true; mic.replaceChildren(ico('stop', 22)); msg.textContent = 'Preparando o microfone...';
      rec = listen(null, function (alts, err) {
        idle();
        if (!alts) { msg.textContent = err === 'not-allowed' || err === 'service-not-allowed' ? 'Microfone bloqueado. Libere o microfone para este site.' : err === 'network' ? 'Sem internet para conferir a fala.' : 'Não ouvi. Toque no microfone e fale.'; return; }
        var r = Fala.check(target, alts, fopt({ lax: o.lax, soft: o.soft === false ? false : SOFTW }));
        if (r.ok) {
          fails = 0; setState(true, r.homo.length ? 'Certo! "' + r.homo[0].target + '" e "' + r.homo[0].heard + '" têm o mesmo som: o microfone não separa as duas. A diferença só aparece na escrita.' : 'Certo!');
        } else {
          fails++; setState(false, 'Não deu para reconhecer. O microfone às vezes erra: ouça o modelo e tente de novo, devagar e perto do celular.'); row.classList.remove('soft');
          if (r.pairs.length || fails >= 2) { var cb = btn('Eu falei certo, aceitar', function () { if (r.pairs.length) calAdd(r.pairs); cb.remove(); fails = 0; setState(true, r.pairs.length ? 'Aceito. O app aprendeu o seu jeito de falar "' + r.pairs[0][0] + '" neste aparelho.' : 'Aceito.'); }); cb.className = 'cal'; info.append(h('div', { class: 'acts' }, cb)); }
        }
      }, [target], function () { if (!live) return; mic.classList.add('live'); msg.textContent = 'Pode falar!'; });
    } else if (canRecord()) {
      live = true; mic.classList.add('live'); mic.replaceChildren(ico('stop', 22)); msg.textContent = 'Gravando... toque para parar';
      rec = record(function (url, err) {
        idle();
        if (!url) { msg.textContent = err === 'not-allowed' ? 'Microfone bloqueado. Libere o microfone para este site.' : 'Não consegui gravar.'; return; }
        var au = new Audio(url); msg.textContent = 'Compare o modelo com a sua voz.';
        var acts = h('div', { class: 'acts' }, btn('Minha voz', function () { quiet(); au.currentTime = 0; au.play(); }, '', 'spk'), btn('Ficou igual', function () { acts.remove(); setState(true, 'Você marcou: ficou igual.'); }), btn('Repetir', function () { acts.remove(); setState(false, 'Ouça o modelo e grave de novo.'); }));
        info.append(acts);
      });
    } else msg.textContent = 'Este navegador não confere sua fala. Use o Chrome.';
  };
  row.append(info, ear, mic);
  if (o.sid && saidHas(o.sid, o.en)) { row.classList.add('ok'); msg.textContent = 'Você já falou esta antes. Toque no microfone para repetir.'; if (o.onResult) o.onResult(true); }
  return row;
}
function scoreBar(total) {
  var y = h('span', { class: 'y' }), n = h('span', { class: 'n' }), z = h('span', { class: 'z' }), st = {};
  function upd() { var a = 0, b = 0; Object.keys(st).forEach(function (k) { if (st[k] === true) a++; else if (st[k] === false) b++; }); y.textContent = 'Certas ' + a; n.textContent = 'Erradas ' + b; z.textContent = 'Faltam ' + (total - a - b); return [a, b]; }
  upd();
  return { el: h('div', { class: 'score' }, y, n, z), set: function (k, v) { st[k] = v; return upd(); } };
}
function stepList(u, s, back) {
  var items = s === 'palavras' ? wordList(u) : sec(u, s);
  var sb = scoreBar(items.length), c = card(h('p', { class: 'small' }, 'Toque no alto-falante para ouvir e no microfone para falar. Verde = você falou certo. Vermelho = tente de novo.'), sb.el);
  var sid = u.id + ':' + s;
  items.forEach(function (p, i) { c.append(speakRow({ sid: sid, en: p[0], pt: p[1], onResult: function (ok) { sb.set(i, ok); } })); });
  if (saidCount(sid)) c.append(h('div', { class: 'actions' }, btn('Recomeçar esta lista', function () { if (confirm('Limpar o que você já falou nesta lista e começar de novo?')) { delete S.said[sid]; save(); stepList(u, s, back); } })));
  function start() {
    var pool = items.map(function (p) { return [p[0], p[1]]; }), types = ['pairs', 'choose-en2pt', 'say', 'choose-pt2en', 'listen', 'pairs', 'spell', 'say', 'auto', 'write'];
    play(buildRound(pool, types, u), { rid: u.id + ':' + s, title: INFO[s][0], back: back, again: start, thr: 0.7, fim: function (ok) { if (ok) mark(u, s); } });
  }
  show(INFO[s][0], back, noteBox(u, s), c, h('button', { type: 'button', class: 'primary wide', onclick: start }, 'Praticar'));
}
function stepVerbs(u, s, back) {
  var vs = sec(u, 'verbos'), mic = !!SRC() || canRecord(), rows = [];
  vs.forEach(function (v) {
    var it = verbItem(u, v), past = v[2] && v[2] !== v[0].replace(/^to /, '') ? v[2] : '';
    rows.push({ en: v[0], pt: v[1], lax: ['to'], example: it.sent ? it.en : '' });
    if (past) rows.push({ en: past, pt: 'passado de ' + v[0], target: past, soft: false });
  });
  var sb = scoreBar(rows.length), c = card(h('p', { class: 'small' }, 'Aprenda falando o verbo, não a frase. Toque no alto-falante, ouça só o verbo e fale o verbo no microfone. Todos verdes = etapa concluída.'), sb.el), msg = h('div');
  var vsid = u.id + ':verbos';
  rows.forEach(function (r, i) {
    r.sid = vsid;
    r.onResult = function (ok) { var t = sb.set(i, ok); if (ok && t[0] === rows.length) { mark(u, s); msg.replaceChildren(h('div', { class: 'msg ok' }, 'Você falou todos os verbos certo. Etapa concluída!')); } };
    c.append(speakRow(r));
  });
  if (saidCount(vsid)) c.append(h('div', { class: 'actions' }, btn('Recomeçar esta lista', function () { if (confirm('Limpar o que você já falou nesta lista e começar de novo?')) { delete S.said[vsid]; save(); stepVerbs(u, s, back); } })));
  function falar() {
    var pick4 = pick(vs, 4), qs = [], pastQ = pick4.filter(function (v) { return v[2] && v[2] !== v[0].replace(/^to /, ''); }).slice(0, 2);
    pick4.forEach(function (v) { qs.push({ t: 'speak', en: v[0], pt: v[1], lax: ['to'], verb: true }); });
    shuffle(pick4).forEach(function (v) { qs.push({ t: 'say', en: v[0], pt: v[1], lax: ['to'], verb: true }); });
    pastQ.forEach(function (v) { qs.push({ t: 'say', en: v[2], pt: 'passado de ' + v[0] + ' (' + v[1] + ')', verb: true }); });
    play(qs, { rid: u.id + ':vfalar', title: 'Verbos: falar', back: back, again: falar, thr: 0.7, fim: function (ok) { if (ok) mark(u, s); } });
  }
  function calado() {
    var pool = vs.map(function (v) { return [v[0], v[1]]; }), sp = vs.map(function (v) { return verbItem(u, v); }).filter(function (i) { return i.sent; });
    var qs = buildRound(pool, ['pairs', 'choose-pt2en', 'spell', 'choose-en2pt', 'auto'], u);
    pick(sp, 4).forEach(function (i) { qs.push(mkGap([i.en, i.pt], u)); });
    play(qs, { rid: u.id + ':vcalado', title: 'Verbos: sem microfone', back: back, again: calado, thr: 0.7, fim: function (ok) { if (ok && !mic) mark(u, s); },
      nota: mic ? 'Esta rodada não conclui a etapa. Verbo só conta quando você fala: use os botões de microfone ou a rodada "Treinar falando".' : '' });
  }
  show(INFO.verbos[0], back, noteBox(u, s), c, msg,
    h('button', { type: 'button', class: 'primary wide', onclick: falar }, ico('mic', 20), 'Treinar falando (rodada)'),
    h('div', { class: 'actions' }, btn('Treinar sem microfone', calado)));
}

/* regras: lições uma a uma */
var KIND = { regra: 'Regra', pegadinha: 'Pegadinha', dica: 'Dica', vocabulario: 'Vocabulário', idioma: 'Expressão', resumo: 'Resumo' };
function stepRules(u, s, back) {
  var L = u.lessons, i = 0;
  function draw() {
    var l = L[i], dots = h('div', { class: 'dots' });
    L.forEach(function (x, k) { dots.append(h('i', { class: k === i ? 'on' : k < i ? 'past' : '' })); });
    var c = card(h('span', { class: 'tag' + (l.kind === 'pegadinha' ? ' g' : '') }, KIND[l.kind] || 'Regra'), h('h2', { style: 'margin-top:10px' }, l.titulo));
    if (l.gancho) c.append(h('div', { class: 'hook' }, rich(l.gancho)));
    if (l.resumo) c.append(h('h3', null, 'A ideia'), h('p', null, h('strong', null, rich(l.resumo))));
    if (l.formula) c.append(h('h3', null, 'Fórmula'), h('div', { class: 'formula' }, l.formula));
    if (l.porque) c.append(h('h3', null, 'Por quê'), h('p', null, rich(l.porque)));
    if (l.compare) c.append(h('h3', null, 'Português x inglês'), h('div', { class: 'cmp' }, rich(l.compare)));
    if (l.ex.length) { c.append(h('h3', null, 'Exemplos (toque para ouvir)')); l.ex.forEach(function (e) { c.append(rowBtn(e[0], e[1])); }); }
    if (l.erros.length) {
      c.append(h('h3', null, 'Cuidado com estes erros'));
      l.erros.forEach(function (e) {
        c.append(h('div', { class: 'err' }, h('div', { class: 'l bad' }, ico('x', 18), h('span', { class: 'x' }, e.wrong)), h('div', { class: 'l good' }, ico('check', 18), h('span', { class: 'v' }, e.right)),
          h('div', { class: 'small' }, e.pt), h('div', null, rich(e.why))));
      });
    }
    if (l.cuidado) c.append(h('h3', null, 'Cuidado'), h('div', { class: 'cmp' }, rich(l.cuidado)));
    if (l.quiz.length) {
      c.append(h('h3', null, 'Teste rápido'));
      l.quiz.forEach(function (q) {
        var box = h('div', { class: 'err' }, h('p', null, h('strong', null, q.q))), res = h('div');
        shuffle(q.opts).forEach(function (o) {
          var b = h('button', { type: 'button', class: 'opt', onclick: function () {
            var ok = o === q.a; [].forEach.call(box.querySelectorAll('.opt'), function (x) { x.disabled = true; if (x.textContent === q.a) x.classList.add('right'); });
            if (!ok) b.classList.add('wrong');
            res.replaceChildren(h('div', { class: 'msg ' + (ok ? 'ok' : 'bad'), style: 'margin-top:4px' }, ok ? 'Certo!' : 'Não. O certo é: ' + q.a));
          } }, o);
          box.append(b);
        });
        box.append(res); c.append(box);
      });
    }
    var last = i === L.length - 1, acts = h('div', { class: 'actions' });
    if (i > 0) acts.append(btn('Anterior', function () { i--; draw(); }));
    acts.append(btn(last ? 'Concluir as regras' : 'Próxima regra', function () { if (last) finish(u, s); else { i++; draw(); } }, 'primary'));
    c.append(acts);
    show(INFO.regras[0], back, dots, i === 0 ? noteBox(u, s) : null, c);
  }
  draw();
}

/* frases */
var MODES = {
  misto: ['speak', 'tiles', 'say', 'write', 'gap', 'speak', 'listen', 'say', 'tiles', 'auto'],
  falar: ['speak', 'say'], escrever: ['write', 'auto'], arrastar: ['tiles', 'gap'], ouvir: ['listen']
};
function stepPhrases(u, s, back) {
  var kids = [noteBox(u, s)], md = sec(u, 'modelo');
  if (md.length) {
    var c = card(h('h3', null, 'Modelo de pergunta e resposta'));
    md.forEach(function (r) { c.append(rowBtn(r[0], r[2]), rowBtn(r[1], r[3])); });
    kids.push(c);
  }
  function start(mode) {
    var t = MODES[mode], types = []; for (var i = 0; i < 10; i++) types.push(t[i % t.length]);
    play(buildRound(sentPool(u), types, u), { rid: u.id + ':frases:' + mode, title: INFO.frases[0], back: back, again: function () { start(mode); }, thr: 0.7, fim: function (ok) { if (ok) mark(u, s); } });
  }
  function tile(mode, ic, a, b) { return h('button', { type: 'button', onclick: function () { start(mode); } }, h('span', { class: 'qi' }, ico(ic)), h('span', null, h('b', null, a), h('span', { class: 'small' }, b))); }
  kids.push(h('button', { type: 'button', class: 'primary wide', style: 'margin-bottom:14px', onclick: function () { start('misto'); } }, 'Treino misto (recomendado)'));
  kids.push(h('div', { class: 'quick' }, tile('falar', 'mic', 'Só falar', 'Repetir e falar sem ler'), tile('arrastar', 'move', 'Arrastar', 'Montar e completar'),
    tile('escrever', 'pencil', 'Escrever', 'Do português ao inglês'), tile('ouvir', 'spk', 'Ouvir', 'Escrever o que ouviu')));
  show(INFO.frases[0], back, kids);
}

/* conversa */
function stepDialog(u, s, back) {
  var lines = sec(u, 'dialogo'), me = function (w) { return /^(voc[eê]|you)$/i.test(w); };
  var wrap = h('div'), c = card(h('h3', null, 'A cena'), h('p', null, rich(u.cena || '')));
  lines.forEach(function (r) {
    wrap.append(h('button', { type: 'button', class: 'bub ' + (me(r[0]) ? 'me' : 'o'), onclick: function () { speak(r[1]); } }, h('b', null, r[0]), h('span', null, r[1]), h('span', { class: 'pt' }, r[2])));
  });
  c.append(wrap, h('div', { class: 'actions' },
    btn('Ouvir tudo', function () { var tok = ++seq; speakSeq(lines.map(function (r) { return r[1]; }), 0, tok); }, '', 'spk'),
    btn('Tradução', function () { wrap.classList.toggle('showpt'); })));
  function start() {
    var qs = [];
    lines.forEach(function (r, i) { if (me(r[0])) qs.push({ t: 'speak', en: r[1], pt: r[2], ctx: i > 0 ? lines[i - 1] : null }); });
    play(qs, { rid: u.id + ':dialogo', title: 'Sua parte na conversa', back: back, again: start, thr: 0.5, ordem: true, fim: function (ok) { if (ok) mark(u, s); } });
  }
  var mine = lines.some(function (r) { return me(r[0]); });
  show(INFO.dialogo[0], back, noteBox(u, s), c,
    mine ? h('button', { type: 'button', class: 'primary wide', onclick: start }, ico('mic', 20), 'Falar a minha parte') : null,
    h('div', { class: 'actions' }, btn('Já li, marcar como feito', function () { finish(u, s); })));
}

/* revisão final */
function stepReview(u, s, back) {
  var qz = [], fx = [];
  u.lessons.forEach(function (l) {
    l.quiz.forEach(function (q) { qz.push({ t: 'quiz', prompt: q.q, answer: q.a, options: shuffle(q.opts) }); });
    l.erros.forEach(function (e) { fx.push({ t: 'fix', wrong: e.wrong, right: e.right, pt: e.pt, why: e.why, en: e.right }); });
  });
  var qs = pick(qz, 2).concat(pick(fx, 2)), sp = sentPool(u);
  qs = qs.concat(buildRound(sp.length ? sp : allPool(u), ['say', 'tiles', 'speak', 'write', 'gap', 'listen', 'say'], u));
  qs = qs.concat(buildRound(allPool(u), ['choose-pt2en'], u));
  play(shuffle(qs), { rid: u.id + ':revisao', title: INFO.revisao[0], back: back, again: function () { stepReview(u, s, back); }, thr: 0.7, fim: function (ok) { if (ok) mark(u, s); } });
}
function playHard() {
  var ens = Object.keys(S.dif).sort(function (a, b) { return S.dif[b] - S.dif[a]; }).filter(function (e) { return PT[e]; }).slice(0, 10);
  var types = ['say', 'write', 'tiles', 'choose-pt2en'];
  var qs = ens.map(function (e, i) { return mkQ(types[i % 4], [e, PT[e]]); });
  if (!qs.length) { go('#'); return; }
  play(qs, { rid: 'duro', title: 'O que errei', back: '#', again: playHard, livre: true });
}

/* ===== aba Falar ===== */
function viewFalar() {
  var cur = nextUnit() || book().units[book().units.length - 1];
  var sel = h('select', { 'aria-label': 'De onde vêm as frases' }, h('option', { value: 'atual' }, 'Unidade atual: ' + cur.titulo), h('option', { value: 'tudo' }, 'Tudo o que já estudei'));
  function units() { if (sel.value === 'atual') return [cur]; var us = book().units.filter(function (u) { return progOf(u)[0] > 0; }); return us.length ? us : [cur]; }
  function start(kind) {
    var us = units(), qs = [];
    if (kind === 'verbos') {
      var vs = []; us.forEach(function (u) { sec(u, 'verbos').forEach(function (v) { vs.push(verbItem(u, v)); }); });
      if (!vs.length) { alert('Esta unidade não tem lista de verbos. Escolha "Tudo o que já estudei" ou outro treino.'); return; }
      pick(vs, 8).forEach(function (i, k) { qs.push({ t: k % 2 ? 'say' : 'speak', en: i.en, pt: i.pt }); });
    } else {
      var pool = []; us.forEach(function (u) { pool = pool.concat(sentPool(u)); });
      pool = uniq(pool).filter(function (p) { var n = words(p[0]).length; return n >= 2 && n <= 10; });
      freshFirst(pool).slice(0, 8).forEach(function (p) { sawIt(p); qs.push({ t: kind, en: p[0], pt: p[1] }); });
    }
    play(qs, { title: 'Treino de fala', back: '#f', again: function () { start(kind); }, livre: true });
  }
  function tile(kind, ic, a, b) { return h('button', { type: 'button', onclick: function () { start(kind); } }, h('span', { class: 'qi' }, ico(ic)), h('span', null, h('b', null, a), h('span', { class: 'small' }, b))); }
  var how = SRC() ? 'O app compara o que o microfone captou com a frase certa, palavra por palavra. Verde = reconhecida. Vermelha = repita. O microfone pode errar: se falou certo, tente de novo, devagar e perto do celular.' :
    canRecord() ? 'Este navegador não entende a fala, então você grava, ouve o modelo e a sua voz, e decide se ficou igual. No Chrome a conferência é automática.' :
    'Este navegador não tem microfone liberado. Abra no Chrome para a conferência automática.';
  show('Treino de fala', '',
    teacher('Só se aprende a falar **falando**. Fale alto e claro, perto do celular. Se uma palavra ficar vermelha, ouça devagar e repita só ela antes de tentar a frase de novo.'),
    card(h('h3', null, 'De onde vêm as frases'), sel),
    h('div', { class: 'quick' }, tile('speak', 'spk', 'Repetir', 'Ouvir, ler e falar'), tile('say', 'mic', 'Falar sem ler', 'Do português ao inglês')),
    h('div', { class: 'quick' }, tile('verbos', 'bolt', 'Só verbos', 'Cada verbo numa frase'), h('button', { type: 'button', onclick: playHard, disabled: !Object.keys(S.dif).length }, h('span', { class: 'qi g' }, ico('redo')), h('span', null, h('b', null, 'O que errei'), h('span', { class: 'small' }, 'Reforço')))),
    card(h('h3', null, 'Como a fala é conferida'), h('p', { class: 'small', style: 'margin:0 0 8px' }, how), h('p', { class: 'small', style: 'margin:0' }, 'Se o navegador pedir permissão do microfone toda vez, é porque o arquivo foi aberto direto do aparelho. Pelo link do site (https) ele guarda a sua resposta.')));
}

/* ===== perguntas ===== */
function distract(it, dir, loose) {
  var pool = words(it[0]).length >= 3 ? GL.s : GL.w, ix = dir === 'en2pt' ? 1 : 0;
  var c = shuffle(pool.filter(function (p) { return p[0] !== it[0] && p[1] !== it[1] && (loose || !related(it, p)); })), out = [], seen = {};
  seen[it[ix]] = 1;
  c.forEach(function (p) { if (out.length < 3 && !seen[p[ix]]) { seen[p[ix]] = 1; out.push(p[ix]); } });
  return out.length === 3 ? out : null;
}
/* palavras curtinhas da gramática: só viram lacuna na unidade que as ensina */
var TINY = /^(i|a|an|to|at|in|on|he|we|it|us|my|as|is|am|do|me)$/i;
var FUNC = /^(i|you|he|she|it|we|they|a|an|the|to|do|does|did|be|is|am|are|was|were|my|your|his|her|its|our|their|and|or|but|of|in|on|at|for|with|from|not|no|yes|me|him|us|them|this|that|can|will|would|if|so|too|very|don't|doesn't|didn't|can't|won't|isn't|aren't|wasn't|weren't|i'm|i'll|i'd|it's|let's)$/i;
var GFAM = { 'g-prep-lugar': ['at', 'in', 'on', 'to'], 'g-prep-tempo': ['at', 'in', 'on'], 'g-prep-fixas': ['to', 'at', 'for', 'of', 'about', 'in', 'from', 'with'],
  'g-to-be': ['am', 'is', 'are'], 'g-artigos': ['a', 'an', 'the'], 'g-does-doesnt': ['do', 'does', "don't", "doesn't"], 'g-presente-do-dont': ['do', "don't"], 'g-can': ['can', "can't"] };
function mkGap(it, u) {
  var ws = it[0].split(/\s+/), low = function (w) { return w.toLowerCase().replace(/[^a-z']/g, ''); }, i, cand = [], pool = [], d = [], seen = {};
  var fam = u && GFAM[u.id.replace(/^[^:]*:/, '')];
  var verbs = (u ? sec(u, 'verbos') : []).map(function (v) { return v[0].replace(/^to /, '').toLowerCase(); }).filter(single);
  var vocab = (u ? wordList(u) : []).map(function (v) { return v[0].toLowerCase(); }).filter(single);
  if (fam) { for (i = 0; i < ws.length; i++) if (fam.indexOf(low(ws[i])) >= 0) cand.push(i); if (cand.length) pool = fam; }
  if (!cand.length) {
    var pref = [];
    for (i = 0; i < ws.length; i++) { var wd = low(ws[i]); if (wd.length < 3 || FUNC.test(wd)) continue; cand.push(i); if (verbs.indexOf(wd) >= 0 || vocab.indexOf(wd) >= 0) pref.push(i); }
    if (pref.length) cand = pref;
    if (cand.length) {
      var w0 = low(ws[cand[0]]);
      var isV = verbs.indexOf(w0) >= 0 || GL.v.some(function (p) { return p[0].toLowerCase() === w0; });
      pool = (isV ? verbs.concat(GL.v.map(function (p) { return p[0].toLowerCase(); })) : vocab.concat(GL.w.map(function (p) { return p[0].toLowerCase(); }).filter(single)))
        .filter(function (w) { return w.length > 2 && !FUNC.test(w); });
    }
  }
  if (!cand.length || ws.length < 3) return { t: 'write', en: it[0], pt: it[1], answer: it[0], prompt: it[1], alts: accepted(it) };
  var ix = cand[Math.floor(Math.random() * cand.length)], m = ws[ix].match(/^([^A-Za-z']*)(.*?)([^A-Za-z']*)$/), ans = m[2];
  seen[ans.toLowerCase()] = 1;
  shuffle(pool).forEach(function (w) { if (d.length < (fam ? Math.min(3, fam.length - 1) : 3) && !seen[w] && w.length > 0) { seen[w] = 1; d.push(w); } });
  if (!ans || d.length < (fam ? 1 : 2)) return { t: 'write', en: it[0], pt: it[1], answer: it[0], prompt: it[1], alts: accepted(it) };
  return { t: 'gap', en: it[0], pt: it[1], ws: ws, ix: ix, pre: m[1], post: m[3], answer: ans, options: shuffle(d.concat([ans.toLowerCase()])) };
}
function mkQ(type, it, u) {
  var q0 = mkQ0(type, it, u); if (q0) q0.cx = ctxOf(it); return q0;
}
function mkQ0(type, it, u) {
  var en = it[0], pt = it[1], n = words(en).length, al = accepted(it);
  /* palavrinha solta (I, a, to, he...) ou item com vírgula não serve para digitar, falar ou montar: vira escolha */
  if (/^(write|auto|spell|say|speak|listen)$/.test(type) && ((n === 1 && TINY.test(en)) || /[,;]/.test(en))) type = Math.random() < 0.5 ? 'choose-pt2en' : 'choose-en2pt';
  if (type === 'tiles' && n < 3) type = 'write';
  if (type === 'spell') { var bw = en.replace(/^to /i, ''); var outras = al.some(function (e) { return e.replace(/^to /i, '').toLowerCase() !== bw.toLowerCase(); }); if (outras || !/^[A-Za-z']{3,12}$/.test(bw)) type = 'auto'; else return { t: 'spell', en: en, pt: pt, answer: bw, prefix: bw !== en ? 'to ' : '', prompt: pt, alts: al }; }
  if (type === 'gap') return mkGap(it, u);
  if (type.slice(0, 6) === 'choose') {
    var dir = type.slice(7), d = distract(it, dir) || (TINY.test(en) ? distract(it, dir, true) : null);
    if (!d) return { t: 'write', en: en, pt: pt, answer: en, prompt: pt, alts: al };
    var ans = dir === 'en2pt' ? pt : en;
    return { t: 'choose', dir: dir, en: en, pt: pt, prompt: dir === 'en2pt' ? en : pt, answer: ans, options: shuffle(d.concat([ans])) };
  }
  if (type === 'speak') return { t: type, en: en, pt: pt };
  if (type === 'say') return { t: type, en: en, pt: pt, alts: al };
  return { t: type, en: en, pt: pt, answer: en, prompt: pt, alts: type === 'listen' ? [] : al };
}
var TL = { choose: ['Escolher', 'list'], quiz: ['Escolher', 'list'], fix: ['Certo ou errado', 'target'], write: ['Escrever', 'pencil'], listen: ['Ouvir e escrever', 'spk'],
  tiles: ['Arrastar', 'move'], gap: ['Completar', 'move'], pairs: ['Ligar os pares', 'grid'], speak: ['Falar', 'mic'], say: ['Falar sem ler', 'mic'], spell: ['Montar a palavra', 'move'], auto: ['Autocompletar', 'pencil'] };
var QV = {};
function lockOpts(box, right) { [].forEach.call(box.querySelectorAll('.opt'), function (x) { x.disabled = true; if (x.textContent === right) x.classList.add('right'); }); }
function optList(c, opts, right, after) {
  opts.forEach(function (o) {
    var b = h('button', { type: 'button', class: 'opt', onclick: function () { var ok = o === right; lockOpts(c.box, right); if (!ok) b.classList.add('wrong'); after(ok); } }, o);
    c.box.append(b);
  });
}
QV.choose = function (q, c) {
  var en2 = q.dir === 'en2pt';
  c.box.append(h('p', { class: 'small' }, en2 ? 'O que significa?' : 'Como se diz em inglês?'), h('p', { class: en2 ? 'en' : 'big' }, q.prompt), en2 ? document.createDocumentFragment() : ctxChip(q));
  if (en2) { c.box.append(h('div', { style: 'margin:0 0 14px' }, say(q.en))); speak(q.en); }
  optList(c, q.options, q.answer, function (ok) { c.done(ok, ok ? h('div', null, q.en + ' = ' + q.pt) : ['O certo é: ', h('strong', null, q.answer)], q.en); });
};
QV.quiz = function (q, c) {
  c.box.append(h('p', { class: 'small' }, 'Escolha a certa:'), h('p', { class: 'big' }, q.prompt));
  optList(c, q.options, q.answer, function (ok) { c.done(ok, ok ? null : ['O certo é: ', h('strong', null, q.answer)]); });
};
QV.fix = function (q, c) {
  c.box.append(h('p', { class: 'small' }, 'Qual frase está certa?'), h('p', { class: 'big' }, q.pt));
  optList(c, shuffle([q.wrong, q.right]), q.right, function (ok) { c.done(ok, rich(q.why), q.right); });
};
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
  var input = h('input', { type: 'text', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', enterkeyhint: 'done', 'aria-label': 'Escreva em inglês' });
  var chk = h('button', { type: 'button', class: 'primary' }, 'Conferir');
  c.box.append(h('p', { class: 'small' }, listenOnly ? 'Ouça e escreva o que você ouviu:' : (auto ? 'Autocompletar: digite as primeiras letras e toque na palavra certa. ' : '') + (isVerb ? 'Escreva o verbo em inglês (pode ser com ou sem "to"):' : 'Escreva em inglês:')));
  if (listenOnly) c.box.append(h('div', { class: 'actions', style: 'margin:0 0 14px' }, say(q.en, 'Ouvir'), slow(q.en)));
  else c.box.append(h('p', { class: 'big' }, q.prompt), ctxChip(q));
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
    note.textContent = helped ? 'Com dica, a frase volta no fim da rodada para você treinar de novo.' : 'Enquanto você digita, a palavra fica verde se estiver certa e vermelha se estiver errada.';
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
  c.box.append(input, liveEl, capEl, hintEl, sugEl, note, h('div', { class: 'actions' }, chk, listenOnly ? null : hbtn, listenOnly ? null : sbtn));
  input.addEventListener('input', function () {
    if (input.readOnly) return;
    var r = bestLive(input.value, targets); liveEl.replaceChildren();
    r.marks.forEach(function (m) { liveEl.append(h('span', { class: m.s === 'ok' ? 'y' : m.s === 'bad' ? 'n' : 'p' }, m.w)); });
    input.classList.toggle('good', r.full);
    updSug();
  });
  function check() {
    if (!words(input.value).length) return;
    var k = sameAny(input.value, targets), ok = k >= 0;
    input.readOnly = true; chk.disabled = true; input.blur(); updSug();
    var soft = helped && !listenOnly;
    if (ok) return c.done(true, [h('div', null, k === 0 ? q.answer : [h('span', { class: 'small' }, 'Certo! Também se diz: '), h('strong', null, q.answer)]), k === 0 ? altNote(q) : null], q.en, soft);
    var a = words(input.value), tt = targets[0], bl = -1;
    targets.forEach(function (t) { var l = diff(a, words(t)).lcs; if (l > bl) { bl = l; tt = t; } });
    var t = words(tt), d = diff(a, t);
    var mine = h('div', { class: 'ln' }, 'Você escreveu: ');
    a.forEach(function (w, i) { mine.append(h('span', { style: d.ma[i] ? '' : 'color:var(--bad);text-decoration:line-through;font-weight:700' }, w), ' '); });
    var miss = t.filter(function (w, i) { return !d.mb[i]; });
    c.done(false, [mine, h('div', { class: 'ln' }, 'O certo é: ', h('strong', null, tt)), miss.length ? h('div', { class: 'ln' }, 'Faltou ou mudou: ', h('strong', null, miss.join(', '))) : null, altNote(q), h('div', { class: 'small' }, q.pt)], q.en);
  }
  chk.onclick = check; input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); check(); } });
  paintHint(); updSug();
  if (listenOnly) speak(q.en);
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
QV.tiles = function (q, c) {
  var toks = q.answer.split(/\s+/), order = shuffle(toks.map(function (t, i) { return i; })), placed = [], fin = false;
  var slot = h('div', { class: 'tiles slot' }), bank = h('div', { class: 'tiles bank' }), chk = h('button', { type: 'button', class: 'primary' }, 'Conferir'), warn = h('div');
  function drop(ix, x, y) {
    var was = placed.indexOf(ix); if (was >= 0) placed.splice(was, 1);
    if (inside(slot, x, y, 18)) {
      var kids = [].slice.call(slot.children).filter(function (k) { return +k.dataset.ix !== ix; }), pos = kids.length;
      for (var i = 0; i < kids.length; i++) { var r = kids[i].getBoundingClientRect(); if (y < r.top - 4 || (y <= r.bottom + 4 && x < r.left + r.width / 2)) { pos = i; break; } }
      placed.splice(pos, 0, ix);
    }
    draw();
  }
  function tile(ix, on) {
    var b = h('button', { type: 'button', class: 'tile' + (on ? ' on' : ''), 'data-ix': ix }, toks[ix]);
    dragify(b, {
      tap: function () { if (fin) return; var w = placed.indexOf(ix); flip([slot, bank], function () { if (w >= 0) placed.splice(w, 1); else placed.push(ix); draw(); }); },
      drop: function (x, y) { if (!fin) flip([slot, bank], function () { drop(ix, x, y); }); },
      over: function (x, y) { slot.classList.toggle('over', x >= 0 && inside(slot, x, y, 18)); }
    });
    return b;
  }
  function draw() {
    slot.replaceChildren(); bank.replaceChildren(); warn.replaceChildren();
    placed.forEach(function (ix) { slot.append(tile(ix, true)); });
    order.forEach(function (ix) { if (placed.indexOf(ix) < 0) bank.append(tile(ix, false)); });
  }
  chk.onclick = function () {
    if (placed.length < toks.length) { warn.replaceChildren(h('div', { class: 'msg warn' }, 'Use todas as palavras antes de conferir.')); return; }
    fin = true; chk.disabled = true;
    var mine = placed.map(function (i) { return toks[i]; }).join(' '), ok = sameAny(mine, targetsOf(q)) >= 0;
    c.done(ok, ok ? h('div', null, q.answer) : [h('div', { class: 'ln' }, 'Você montou: ' + mine), h('div', { class: 'ln' }, 'O certo é: ', h('strong', null, q.answer))], q.en);
  };
  c.box.append(h('p', { class: 'small' }, 'Arraste ou toque nas palavras para montar em inglês:'), h('p', { class: 'big' }, q.prompt), ctxChip(q), slot, bank, warn,
    h('div', { class: 'actions' }, chk, btn('Dica: ouvir a frase', function () { speak(q.en); }, '', 'spk')));
  draw();
};
QV.gap = function (q, c) {
  var fill = '', fin = false, blank = h('span', { class: 'blank', role: 'button', tabindex: '0' }, ' '), line = h('p', { class: 'gapline' });
  var bank = h('div', { class: 'tiles bank' }), chk = h('button', { type: 'button', class: 'primary', disabled: true }, 'Conferir');
  q.ws.forEach(function (w, i) { if (i === q.ix) line.append(q.pre, blank, q.post, ' '); else line.append(w + ' '); });
  function set(v) { if (fin) return; fill = v; blank.textContent = v || ' '; chk.disabled = !v; draw(); }
  blank.addEventListener('click', function () { set(''); });
  function draw() {
    bank.replaceChildren();
    q.options.forEach(function (o) {
      if (o === fill) return;
      var b = h('button', { type: 'button', class: 'tile' }, o);
      dragify(b, { tap: function () { set(o); }, drop: function (x, y) { if (inside(blank, x, y, 34)) set(o); }, over: function (x, y) { blank.classList.toggle('over', x >= 0 && inside(blank, x, y, 34)); } });
      bank.append(b);
    });
  }
  chk.onclick = function () {
    fin = true; chk.disabled = true;
    var ok = fill.toLowerCase() === q.answer.toLowerCase();
    c.done(ok, ok ? h('div', null, q.en) : ['O certo é: ', h('strong', null, q.answer), h('div', { class: 'ln' }, q.en)], q.en);
  };
  c.box.append(h('p', { class: 'small' }, 'Arraste a palavra certa para o espaço:'), h('p', { class: 'mut' }, q.pt), line, bank, h('div', { class: 'actions' }, chk));
  draw();
};
QV.pairs = function (q, c) {
  var left = shuffle(q.items), right = shuffle(q.items), selL = null, selR = null, miss = 0, hit = 0, wrong = {}, busy = false;
  var grid = h('div', { class: 'pairs' }), L = [], Rg = [], NS = 'http://www.w3.org/2000/svg';
  var svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'plines'); svg.setAttribute('aria-hidden', 'true');
  var counter = h('div', { class: 'pcount', 'aria-live': 'polite' });
  function clear() { L.concat(Rg).forEach(function (b) { b.classList.remove('sel', 'miss'); }); selL = selR = null; busy = false; }
  function line(bl, br, ok) {
    var g = grid.getBoundingClientRect(), a = bl.getBoundingClientRect(), b = br.getBoundingClientRect(), ln = document.createElementNS(NS, 'line');
    var x1 = a.right - g.left, y1 = a.top + a.height / 2 - g.top, x2 = b.left - g.left, y2 = b.top + b.height / 2 - g.top, len = Math.hypot(x2 - x1, y2 - y1);
    ln.setAttribute('x1', x1); ln.setAttribute('y1', y1); ln.setAttribute('x2', x2); ln.setAttribute('y2', y2); ln.setAttribute('class', 'pl ' + (ok ? 'ok' : 'bad'));
    ln.style.strokeDasharray = len; ln.style.strokeDashoffset = len; svg.append(ln);
    ln.getBoundingClientRect();
    ln.style.transition = 'stroke-dashoffset .3s cubic-bezier(.3,.7,.3,1)'; ln.style.strokeDashoffset = 0;
    if (!ok) setTimeout(function () { ln.style.transition = 'opacity .3s'; ln.style.opacity = 0; setTimeout(function () { ln.remove(); }, 320); }, 480);
  }
  function tryMatch() {
    if (selL == null || selR == null) return;
    var a = left[selL], b = right[selR], bl = L[selL], br = Rg[selR];
    if (a[0] === b[0]) {
      bl.classList.remove('sel'); br.classList.remove('sel'); bl.classList.add('hit'); br.classList.add('hit'); bl.disabled = br.disabled = true; hit++; selL = selR = null;
      line(bl, br, true);
      if (hit === q.items.length) {
        Object.keys(wrong).forEach(hardAdd);
        var bad = q.items.filter(function (i) { return wrong[i[0]]; });
        setTimeout(function () {
          c.done(miss === 0, miss ? [h('div', null, 'Você errou ' + miss + (miss === 1 ? ' ligação' : ' ligações') + '. Estas você confundiu:')].concat(bad.map(function (i) { return h('div', { class: 'ln' }, h('strong', null, i[0]), ' = ' + i[1]); })) : null);
        }, 420);
      }
    } else {
      miss++; wrong[a[0]] = 1; wrong[b[0]] = 1; busy = true;
      bl.classList.add('miss'); br.classList.add('miss'); line(bl, br, false);
      
      counter.replaceChildren(miss === 1 ? 'Atenção: você errou 1 ligação.' : 'Atenção: você errou ' + miss + ' ligações.');
      setTimeout(clear, 520);
    }
  }
  left.forEach(function (p, i) {
    var b = h('button', { type: 'button', onclick: function () { if (busy) return; if (selL != null) L[selL].classList.remove('sel'); selL = i; b.classList.add('sel'); speak(p[0]); tryMatch(); } }, p[0]);
    L.push(b);
  });
  right.forEach(function (p, i) {
    var b = h('button', { type: 'button', onclick: function () { if (busy) return; if (selR != null) Rg[selR].classList.remove('sel'); selR = i; b.classList.add('sel'); tryMatch(); } }, p[1]);
    Rg.push(b);
  });
  for (var i = 0; i < left.length; i++) grid.append(L[i], Rg[i]);
  grid.append(svg);
  c.box.append(h('p', { class: 'small' }, 'Toque no inglês e depois na tradução:'), counter, grid);
};
/* montar a palavra letra por letra: cada letra fica verde ou vermelha na hora */
QV.spell = function (q, c) {
  var w = q.answer, Lt = w.split(''), order = shuffle(Lt.map(function (_, i) { return i; })), placed = [], fin = false, helped = false;
  var slot = h('div', { class: 'letters slot' }), bank = h('div', { class: 'letters bank' });
  var chk = h('button', { type: 'button', class: 'primary', disabled: true }, 'Conferir'), warn = h('div');
  function tile(ix, on) {
    var cls = 'tile lt' + (on ? ' on' : '');
    if (on) { var pos = placed.indexOf(ix); cls += Lt[ix].toLowerCase() === w.charAt(pos).toLowerCase() ? ' okl' : ' badl'; }
    return h('button', { type: 'button', class: cls, 'data-ix': ix, onclick: function () { if (!fin) press(ix); } }, Lt[ix].toLowerCase());
  }
  function draw() {
    slot.replaceChildren(); bank.replaceChildren(); warn.replaceChildren();
    placed.forEach(function (ix) { slot.append(tile(ix, true)); });
    order.forEach(function (ix) { if (placed.indexOf(ix) < 0) bank.append(tile(ix, false)); });
    chk.disabled = placed.length !== Lt.length;
  }
  function press(ix) {
    var at = placed.indexOf(ix);
    flip([slot, bank], function () { if (at >= 0) placed.splice(at, 1); else placed.push(ix); draw(); });
  }
  chk.onclick = function () {
    fin = true; chk.disabled = true;
    var mine = placed.map(function (i) { return Lt[i]; }).join(''), ok = mine.toLowerCase() === w.toLowerCase();
    c.done(ok, ok ? [h('div', null, q.prefix + w), altNote(q)] : [h('div', { class: 'ln' }, 'Você montou: ' + mine), h('div', { class: 'ln' }, 'O certo é: ', h('strong', null, q.prefix + w)), altNote(q)], q.en, ok && helped);
  };
  var first = btn('Dica: 1ª letra', function () {
    if (fin || placed.length) return;
    var ix = order.filter(function (i) { return Lt[i].toLowerCase() === w.charAt(0).toLowerCase(); })[0]; helped = true; press(ix); first.disabled = true;
  });
  c.box.append(h('p', { class: 'small' }, q.prefix ? 'Monte o VERBO em inglês, letra por letra (sem o "to"):' : 'Monte a palavra em inglês, letra por letra:'), h('p', { class: 'big' }, q.prefix ? q.prompt + '  (verbo)' : q.prompt), ctxChip(q), slot, bank, warn,
    h('div', { class: 'actions' }, chk, first, btn('Dica: ouvir a frase', function () { helped = true; speak(q.en); }, '', 'spk'), btn('Limpar', function () { if (fin) return; flip([slot, bank], function () { placed = []; draw(); }); })));
  draw();
};
function marksEl(r) { var e = h('div', { class: 'wm' }); r.marks.forEach(function (m) { e.append(h('span', { class: m.ok ? 'y' : 'n' }, m.w)); }); return e; }
function speakLike(q, c, hidden) {
  var tries = 0, hinted = false, live = false, rec = null, shown = !hidden, ended = false;
  var enEl = h('p', { class: 'en' }, hidden ? '' : q.en), res = h('div'), heard = h('div', { class: 'heard' });
  var mic = h('button', { type: 'button', class: 'mic', 'aria-label': 'Falar' }, ico('mic', 40)), lab = h('div', { class: 'miclab' }, 'Toque e fale');
  function idle(t) { live = false; mic.classList.remove('live'); mic.replaceChildren(ico('mic', 40)); lab.textContent = t || 'Toque e fale de novo'; }
  function reveal(free) { if (!shown) { shown = true; if (!free) hinted = true; enEl.textContent = q.en; } }
  function skip() { return btn('Pular esta', function () { ended = true; c.done(false, ['O certo é: ', h('strong', null, q.en), h('div', { class: 'small' }, q.pt)], q.en); }); }
  function toWrite() { c.box.replaceChildren.apply(c.box, c.head); QV.write({ t: 'write', en: q.en, pt: q.pt, answer: q.en, prompt: q.pt, alts: q.alts || [] }, c); }
  function pass(fb) { ended = true; c.done(true, fb, null, tries > 2 || (hidden && hinted)); }
  if (q.ctx) c.box.append(h('button', { type: 'button', class: 'row', style: 'margin-bottom:12px', onclick: function () { speak(q.ctx[1]); } }, h('span', { class: 'a' }, h('span', null, q.ctx[0] + ' diz:'), h('b', null, q.ctx[1])), h('span', { class: 'sp' }, ico('spk'))));
  if (hidden) c.box.append(h('p', { class: 'small' }, q.verb ? 'Diga o verbo em inglês (com to):' : 'Diga em inglês, sem ler:'), h('p', { class: 'big' }, q.pt), ctxChip(q), enEl);
  else c.box.append(h('p', { class: 'small' }, q.ctx ? 'Agora você responde:' : 'Ouça e repita em voz alta:'), enEl, h('p', { class: 'mut' }, q.pt));
  c.box.append(h('div', { class: 'actions', style: 'margin-top:4px' },
    h('button', { type: 'button', onclick: function () { if (hidden) hinted = true; speak(q.en); } }, ico('spk', 20), hidden ? 'Dica: ouvir a frase' : 'Ouvir'),
    btn('Ouvir devagar', function () { if (hidden) hinted = true; speak(q.en, 0.55); })));
  c.box.append(h('div', { class: 'micwrap' }, mic, lab, heard), res);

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
      h('div', { class: 'actions' }, (r.pairs.length || tries >= 2) ? btn('Eu falei certo, aceitar', function () { if (r.pairs.length) calAdd(r.pairs); reveal(true); pass([h('div', { class: 'small' }, r.pairs.length ? 'Aceito. O app aprendeu o seu jeito de falar "' + r.pairs[0][0] + '" neste aparelho.' : 'Aceito.')]); }) : null, tries >= 2 ? skip() : null));
  }
  function onRec(url, err) {
    if (ended) return;
    idle('Toque para gravar de novo');
    if (!url) { res.replaceChildren(h('div', { class: 'msg warn' }, err === 'not-allowed' ? 'O navegador bloqueou o microfone. Libere o microfone para este site.' : 'Não consegui gravar. Tente de novo.'), h('div', { class: 'actions' }, btn('Escrever esta frase', toWrite, '', 'pencil'))); return; }
    tries++; reveal(true);
    var au = new Audio(url);
    res.replaceChildren(h('div', { class: 'msg info' }, 'Compare: ouça o modelo e depois a sua voz. Ficou igual?'),
      h('div', { class: 'actions' }, say(q.en, 'Modelo'), btn('Minha voz', function () { quiet(); au.currentTime = 0; au.play(); }, '', 'spk')),
      h('div', { class: 'actions' }, btn('Ficou igual', function () { pass(h('div', null, q.en)); }, 'primary'), tries >= 2 ? skip() : null));
  }
  mic.onclick = function () {
    if (live) { if (rec) rec.stop(); return; }
    res.replaceChildren(); heard.textContent = '';
    if (SRC()) { live = true; mic.replaceChildren(ico('stop', 40)); lab.textContent = 'Preparando o microfone...'; rec = listen(null, onSR, [q.en], function () { if (!live) return; mic.classList.add('live'); lab.textContent = 'Pode falar agora!'; }); }
    else if (canRecord()) { live = true; mic.classList.add('live'); mic.replaceChildren(ico('stop', 40)); lab.textContent = 'Gravando... toque para parar'; rec = record(onRec); }
    else {
      reveal(true); lab.textContent = 'Fale em voz alta';
      res.replaceChildren(h('div', { class: 'msg info' }, 'Este navegador não libera o microfone. Fale em voz alta, compare com o modelo e marque. No Chrome a conferência é automática.'),
        h('div', { class: 'actions' }, btn('Falei igual', function () { pass(h('div', null, q.en)); }, 'primary'), btn('Preciso repetir', function () { speak(q.en, 0.7); })));
    }
  };
  if (!hidden) speak(q.en); else if (q.ctx) speak(q.ctx[1]);
}
QV.speak = function (q, c) { speakLike(q, c, false); };
QV.say = function (q, c) { speakLike(q, c, true); };

/* ===== motor do treino ===== */
function play(qs, o) {
  qs = qs.filter(Boolean);
  if (!qs.length) { show(o.title || 'Treino', o.back, card(h('p', null, 'Não há perguntas suficientes aqui.'))); return; }
  var sv = o.rid && S.round && S.round.rid === o.rid && Date.now() - S.round.ts < 7 * 864e5 && S.round.q.length ? S.round : null;
  if (sv) return askResume(sv, qs, o);
  if (o.rid && S.round && S.round.rid === o.rid) { S.round = null; save(); }
  play2(qs, o, null);
}
/* a pessoa saiu no meio da rodada (ou a internet caiu): pergunta se quer continuar de onde parou */
function askResume(sv, qs, o) {
  var m = mascot(96, 'think'), n = sv.total - sv.q.length + 1;
  show(o.title || 'Treino', o.back, card(h('div', { class: 'win' }, m, h('h2', { style: 'margin-top:8px' }, 'Você parou no meio'),
    h('p', { class: 'mut' }, 'Você estava na pergunta ' + n + ' de ' + sv.total + '. Quer continuar de onde parou?')),
    h('div', { class: 'actions' }, btn('Continuar de onde parei', function () { play2(null, o, sv); }, 'primary'), btn('Começar do zero', function () { S.round = null; save(); play2(qs, o, null); }))));
  idle(m);
}
function play2(qs, o, sv) {
  var R = sv ? { q: sv.q.map(function (c) { return { q: c.q, retry: !!c.retry, soft: !!c.soft }; }), total: sv.total, first: sv.first, xp: sv.xp }
    : { q: qs.map(function (q) { return { q: q, retry: false, soft: false }; }), total: qs.length, first: 0, xp: 0 };
  function keep() {
    if (!o.rid) return;
    S.round = R.q.length ? { rid: o.rid, ts: Date.now(), total: R.total, first: R.first, xp: R.xp, q: R.q.map(function (c) { return { q: c.q, retry: c.retry, soft: c.soft }; }) } : null;
  }
  function draw() {
    if (!R.q.length) return end();
    var cur = R.q[0], q = cur.q, ans = false, tl = TL[q.t] || ['Treino', 'target'];
    var head = [h('div', { class: 'qhead' }, bar(R.total - R.q.length, R.total, true), h('span', { class: 'frac' }, (R.total - R.q.length + 1) + '/' + R.total)), h('div', null, h('span', { class: 'chip' }, ico(tl[1], 16), tl[0]))];
    var box = h('div', { class: 'card' }, head);
    var ctx = { box: box, head: head, done: function (ok, fb, sayEn, soft) {
      if (ans) return; ans = true; R.q.shift();
      if (!ok) { cur.retry = true; R.q.splice(Math.min(2, R.q.length), 0, cur); hardAdd(q.en); }
      else {
        if (soft && !cur.soft) { cur.soft = true; cur.retry = true; R.q.push(cur); }
        else { if (!cur.retry) R.first++; hardOk(q.en); }
      }
      var xp = ok ? (cur.retry || soft ? 4 : 10) : 0;
      gain(xp, true); R.xp += xp;
      keep(); save(); if (sayEn) speak(sayEn);
      var again = !ok || (soft && cur.soft && R.q.indexOf(cur) >= 0);
      var nb = h('button', { type: 'button', class: 'nb2', onclick: function () { sfx('tap'); draw(); } }, R.q.length ? 'Continuar' : 'Ver resultado');
      var m = mascot(66, ok ? 'cheer' : 'sad');
      var sheet = h('div', { class: 'sheet ' + (ok ? 'ok' : 'bad'), role: 'status' }, h('div', null,
        h('div', { class: 'shrow' }, m, h('div', { style: 'flex:1;min-width:0' },
          h('div', { class: 'st' }, ico(ok ? 'check' : 'x', 18), ok ? (again ? 'Certo, mas vamos repetir' : ['Muito bem!', 'Certo!', 'Isso mesmo!'][Math.floor(Math.random() * 3)]) : 'Ainda não', xp ? h('span', { class: 'xp' }, ico('bolt', 14, true), '+' + xp) : null),
          fb ? h('div', { class: 'sb' }, fb) : null)),
        again ? h('div', { class: 'small', style: 'margin-top:8px' }, ok ? 'Você precisou de dica ou de várias tentativas. Ela volta no fim.' : 'Essa volta daqui a pouco.') : null, nb));
      $app.append(sheet);
      $app.style.paddingBottom = (sheet.offsetHeight + 24) + 'px';
      if (ok) { sfx('ok'); buzz(15); hop(m); } else { sfx('bad'); buzz([30, 40, 30]); wiggle(sheet); }
      setTimeout(function () { try { nb.focus({ preventScroll: true }); } catch (e) {} }, 60);
    } };
    show(o.title || 'Treino', o.back, box); document.body.classList.add('playing');
    try { QV[q.t](q, ctx); } catch (e) { R.q.shift(); keep(); save(); draw(); }
  }
  function end() {
    var pct = R.first / R.total, ok = !o.livre && pct >= o.thr, good = ok || o.livre;
    if (o.fim) o.fim(ok);
    if (o.rid && S.round && S.round.rid === o.rid) { S.round = null; save(); }
    var m = mascot(120, good ? 'cheer' : 'think'), xpEl = h('b', null, '+0'), sk = streakNow();
    var stats = h('div', { class: 'stats' }, h('div', { class: 'stat s1' }, h('small', null, 'Pontos'), xpEl),
      h('div', { class: 'stat s2' }, h('small', null, 'De primeira'), h('b', null, R.first + '/' + R.total)),
      h('div', { class: 'stat s3' }, h('small', null, 'Sequência'), h('b', null, ico('flame', 22, true), String(sk))));
    show(o.title || 'Treino', o.back, card(h('div', { class: 'win' }, m,
      h('h2', { style: 'margin-top:8px' }, o.livre ? 'Treino concluído' : ok ? (o.nota ? 'Rodada concluída' : 'Etapa concluída') : 'Quase lá'),
      h('p', { class: 'mut' }, 'Você acertou ' + R.first + ' de ' + R.total + ' de primeira.'), stats),
      h('div', { class: 'msg ' + (good ? 'ok' : 'info') }, o.livre ? 'O que você errou ficou na lista "O que errei".' : ok ? (o.nota || 'Muito bem! A etapa está marcada como feita.') : 'Para concluir, acerte pelo menos ' + Math.ceil(o.thr * R.total) + ' de primeira. Faça outra rodada.'),
      doneCount() > 0 && (!S.bk || Date.now() - S.bk > 2 * 864e5) ? h('div', { class: 'msg warn' }, h('div', null, 'Faz tempo que você não salva uma cópia do progresso.'), h('div', { class: 'actions' }, btn('Salvar cópia agora', function () { exportar(function () { go(o.back); }); }))) : null,
      h('div', { class: 'actions' }, btn(ok ? 'Voltar para a unidade' : 'Outra rodada', ok ? function () { go(o.back); } : o.again, 'primary'), btn(ok ? 'Outra rodada' : 'Voltar', ok ? o.again : function () { go(o.back); }))));
    idle(m); countUp(xpEl, R.xp, function (v) { return '+' + Math.round(v); }, .3);
    if (good) { sfx('win'); buzz([20, 40, 40]); boom({ origin: { y: .3 }, particleCount: 110, spread: 100 }); } else sfx('ok');
  }
  draw();
}

/* ===== progresso ===== */
function swRow(label, key) {
  var b = h('button', { type: 'button', class: 'sw' + (S.cfg[key] ? ' on' : ''), role: 'switch', 'aria-checked': String(!!S.cfg[key]), 'aria-label': label, onclick: function () {
    S.cfg[key] = !S.cfg[key]; save(); b.classList.toggle('on', S.cfg[key]); b.setAttribute('aria-checked', String(!!S.cfg[key])); if (key === 'som' && S.cfg.som) sfx('ok'); if (key === 'vib' && S.cfg.vib) buzz(30); if (key === 'toque' && S.cfg.toque) { var s0 = S.cfg.som; S.cfg.som = true; sfx('tap'); S.cfg.som = s0; }
  } });
  return h('div', { class: 'row2s' }, h('span', null, label), b);
}
function viewPerfil() {
  var tot = 0, fin = 0; BOOKS.forEach(function (b) { b.units.forEach(function (u) { var p = progOf(u); tot++; if (p[0] === p[1]) fin++; }); });
  var nd = Object.keys(S.dif).length, info = h('div'), file = h('input', { type: 'file', style: 'display:none', onchange: function () { if (file.files[0]) importar(file.files[0], function (ok) { if (ok) viewPerfil(); }); } });
  function persist() { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().then(function (g) { info.replaceChildren(h('p', { class: 'small', style: 'margin-top:10px' }, g ? 'O navegador prometeu guardar os dados deste site.' : 'O navegador não prometeu guardar os dados. Por isso salve a cópia.')); }); }
  var vel = h('select', { 'aria-label': 'Velocidade da voz', onchange: function () { S.cfg.vel = +vel.value; save(); speak('This is the speed of the voice.'); } });
  [['1', 'Normal'], ['0.85', 'Um pouco mais lenta'], ['0.7', 'Lenta'], ['0.55', 'Bem lenta']].forEach(function (o) { vel.append(h('option', { value: o[0] }, o[1])); });
  vel.value = ['1', '0.85', '0.7', '0.55'].reduce(function (a, b) { return Math.abs(+b - S.cfg.vel) < Math.abs(+a - S.cfg.vel) ? b : a; });
  var code = h('textarea', { 'aria-label': 'Código do progresso', placeholder: 'O código aparece aqui. Para importar, cole o código inteiro (começa com ESTUDO1:) e toque em Importar código.', spellcheck: 'false' }), cmsg = h('div');
  function copiar() {
    code.value = toCode(); code.focus(); code.select();
    function ok() { saved(); cmsg.replaceChildren(h('div', { class: 'msg ok' }, 'Código copiado. Cole numa conversa com você mesmo (WhatsApp, e-mail) ou numa nota.')); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code.value).then(ok, function () { cmsg.replaceChildren(h('div', { class: 'msg warn' }, 'Não consegui copiar sozinho. Segure o dedo no texto, escolha Selecionar tudo e copie.')); });
    else { try { document.execCommand('copy'); ok(); } catch (e) { cmsg.replaceChildren(h('div', { class: 'msg warn' }, 'Selecione o texto e copie.')); } }
  }
  var bk = S.bk ? 'Última cópia salva: ' + new Date(S.bk).toLocaleDateString('pt-BR') + '.' : 'Você ainda não salvou nenhuma cópia.';
  show('Meu progresso', '',
    h('div', { class: 'card center' }, ring(tot ? fin / tot : 0, { big: true, color: 'var(--ok-s)', track: 'var(--soft)' }), h('h2', null, fin + ' de ' + tot + ' unidades concluídas'), h('p', { class: 'small', style: 'margin:0' }, doneCount() + ' etapas feitas no total.')),
    h('div', { class: 'stats' }, h('div', { class: 'stat s1' }, h('small', null, 'Pontos'), h('b', null, ico('bolt', 22, true), (S.xp || 0).toLocaleString('pt-BR'))), h('div', { class: 'stat s3' }, h('small', null, 'Sequência'), h('b', null, ico('flame', 22, true), String(streakNow()))), h('div', { class: 'stat s2' }, h('small', null, 'Recorde'), h('b', null, String(Math.max(S.best || 0, streakNow()))))),
    card(h('h3', null, 'Salvar e importar'),
      h('p', null, 'O navegador do celular pode apagar os dados sem avisar. O app guarda o progresso duas vezes no navegador, mas só a cópia em arquivo é segura de verdade. Salve uma vez por semana e guarde no Google Drive, no WhatsApp ou num e-mail para você.'),
      h('p', { class: 'small' }, bk), NOSTORE ? h('div', { class: 'msg warn', style: 'margin:0 0 10px' }, 'Este navegador não está guardando nada agora. Salve a cópia ao terminar.') : null,
      h('button', { type: 'button', class: 'primary wide', onclick: function () { baixar(viewPerfil); } }, 'Baixar arquivo de progresso'),
      h('div', { class: 'actions' }, canShareFile() ? btn('Compartilhar (Drive, WhatsApp)', function () { compartilhar(viewPerfil); }) : null, btn('Importar arquivo', function () { file.click(); })),
      h('h3', null, 'Código de segurança'),
      h('p', { class: 'small' }, 'Se o arquivo não abrir no seu celular, use o código: é um texto só, que você manda para si mesmo e cola depois.'),
      code, h('div', { class: 'actions' }, btn('Copiar código', copiar), btn('Importar código', function () { importText(code.value, function (ok) { if (ok) viewPerfil(); }); })), cmsg,
      h('div', { class: 'actions' }, btn('Pedir ao navegador para guardar', persist)), file, info),
    card(h('h3', null, 'Aparência'), h('p', { class: 'small' }, 'Automático segue o tema do seu celular. Você também troca no botão de sol ou lua, no topo.'),
      (function () { var sel = h('select', { 'aria-label': 'Tema do app', onchange: function () { S.cfg.tema = sel.value; save(); applyTema(); if ($tema) temaIcon($tema); } }); [['', 'Automático'], ['claro', 'Claro'], ['escuro', 'Escuro']].forEach(function (o) { sel.append(h('option', { value: o[0] }, o[1])); }); sel.value = S.cfg.tema || ''; return sel; })()),
    card(h('h3', null, 'Sons e vibração'), h('p', { class: 'small' }, 'Os sons são curtinhos e baixos. Se preferir silêncio, desligue.'),
      swRow('Sons de acerto, erro e conclusão', 'som'),
      h('div', { class: 'row2s' }, h('span', null, 'Volume dos sons'), h('input', { type: 'range', class: 'range', min: '0.1', max: '1', step: '0.05', value: String(S.cfg.vol), 'aria-label': 'Volume dos sons', oninput: function (e) { S.cfg.vol = +e.target.value; }, onchange: function () { save(); sfx('ok'); } })),
      swRow('Som a cada toque (desligado fica mais calmo)', 'toque'), swRow('Vibração no celular', 'vib')),
    card(h('h3', null, 'Voz e microfone'), h('p', { class: 'small' }, 'Velocidade da voz em inglês:'), vel,
      !('speechSynthesis' in window) ? h('div', { class: 'msg warn' }, 'Este navegador não tem voz. Use o Chrome.') : !voice ? h('div', { class: 'msg warn' }, 'Não achei uma voz em inglês. No Android, instale o "Reconhecimento e síntese de fala" do Google; no Windows, adicione o idioma inglês.') : h('p', { class: 'small', style: 'margin:10px 0 0' }, 'Voz em uso: ' + voice.name + '.'),
      h('p', { class: 'small', style: 'margin:8px 0 0' }, SRC() ? 'Conferência da fala: automática (precisa de internet e do microfone liberado).' : canRecord() ? 'Conferência da fala: por gravação (você compara com o modelo). No Chrome ela é automática.' : 'Conferência da fala: indisponível neste navegador. Use o Chrome.')),
    card(h('h3', null, 'Calibração do microfone'), h('p', { class: 'small' }, 'O microfone do navegador erra mais a vogal de uma palavra solta (bread vira brad, ham vira him). O app já aceita isso. Quando ele errar outra coisa e você tiver certeza de que falou certo, toque em "O microfone errou, eu falei certo": o app aprende e passa a aceitar.'), h('p', null, calCount() ? calCount() + ' correção(ões) aprendida(s) neste aparelho.' : 'Nenhuma correção aprendida ainda.'), calCount() ? btn('Apagar as correções', function () { if (confirm('Apagar as correções do microfone?')) { S.cal = {}; save(); viewPerfil(); } }) : null),
    card(h('h3', null, 'Reforço'), h('p', null, nd ? nd + ' item(ns) que você errou e ainda não acertou de novo.' : 'Nada para reforçar agora.'), nd ? btn('Treinar o que errei', playHard, 'primary') : null),
    card(h('h3', null, 'Zerar tudo'), h('p', { class: 'small' }, 'Apaga o progresso deste aparelho. Salve uma cópia antes.'), btn('Apagar progresso', function () { if (confirm('Apagar TODO o progresso deste aparelho? Isso não dá para desfazer.')) { S = fresh(); save(); go('#'); } })));
}

/* ===== rota ===== */
function route() {
  quiet();
  var p = (location.hash || '#').slice(1).split('/');
  if (p[0] === 'u') { var u = UNITS[decodeURIComponent(p[1] || '')]; if (u) return p[2] ? viewStep(u, p[2]) : viewUnit(u); }
  if (p[0] === 'p') return viewPerfil();
  if (p[0] === 'f') return viewFalar();
  viewHome();
}
function start() {
  document.body.classList.remove('locked');
  try { loadBooks(); } catch (e) { $app.textContent = 'Erro ao ler os dados: ' + e.message; return; }
  if (!BOOKS.length) { $app.textContent = 'Nenhum livro encontrado na pasta dados.'; return; }
  S = loadState(); applyTema();
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
  if (doneCount() === 0) { idbGet(function (t) { try { var o = t && clean(JSON.parse(t), true), n = 0; if (o) { Object.keys(o.prog).forEach(function (k) { n += Object.keys(o.prog[k].steps).length; }); if (n > 0) { S = o; RESTORED = n; save(); route(); } } } catch (e) {} }); }
  save();
  $tabP.onclick = function () { go('#p'); }; $tabF.onclick = function () { go('#f'); }; $tabH.onclick = function () { go('#'); };
  window.addEventListener('hashchange', route);
  document.addEventListener('click', function (e) { if (S.cfg.toque && S.cfg.som && e.target.closest && e.target.closest('button') && !e.target.closest('.sheet,.opt,.pairs')) sfx('tap'); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) save(); });
  route();
}

/* ===== trava (só na versão publicada): o conteúdo vem cifrado e a senha abre ===== */
function b64(s) { var b = atob(s), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
function normPw(s) { return String(s).toLowerCase().replace(/[^a-z0-9]/g, ''); }
function decifrar(pw) {
  var C = window.__CIFRADO, sub = window.crypto && window.crypto.subtle;
  if (!sub) return Promise.reject(new Error('sem-crypto'));
  return sub.importKey('raw', new TextEncoder().encode(normPw(pw)), 'PBKDF2', false, ['deriveKey'])
    .then(function (k) { return sub.deriveKey({ name: 'PBKDF2', salt: b64(C.s), iterations: C.n, hash: 'SHA-256' }, k, { name: 'AES-GCM', length: 256 }, false, ['decrypt']); })
    .then(function (k) { return sub.decrypt({ name: 'AES-GCM', iv: b64(C.i) }, k, b64(C.c)); })
    .then(function (buf) { return JSON.parse(new TextDecoder().decode(buf)); });
}
function abrir(pw) {
  return decifrar(pw).then(function (d) {
    window.__DADOS = d; try { localStorage.setItem('estudo_k', normPw(pw)); } catch (e) {} start();
  });
}
function trava(erro) {
  document.body.classList.add('locked');
  var input = h('input', { type: 'password', autocomplete: 'current-password', autocapitalize: 'off', spellcheck: 'false', 'aria-label': 'Senha de acesso', placeholder: 'Senha de acesso' }), msg = h('div');
  var go1 = h('button', { type: 'button', class: 'primary wide', style: 'margin-top:12px' }, 'Entrar');
  function enviar() {
    if (!input.value) return; go1.disabled = true; go1.textContent = 'Abrindo...'; msg.replaceChildren();
    abrir(input.value).catch(function (e) {
      go1.disabled = false; go1.textContent = 'Entrar';
      msg.replaceChildren(h('div', { class: 'msg bad' }, e && e.message === 'sem-crypto' ? 'Este navegador não consegue abrir o conteúdo protegido. Abra o endereço com https, no Chrome.' : 'Senha incorreta. Confira e tente de novo.'));
    });
  }
  go1.onclick = enviar; input.addEventListener('keydown', function (e) { if (e.key === 'Enter') enviar(); });
  show('Falô English', '', h('div', { class: 'card', style: 'margin-top:24px' }, h('div', { style: 'display:flex;justify-content:center' }, mascot(96, 'happy')), h('h2', { style: 'text-align:center;margin-top:8px' }, 'Acesso protegido'),
    h('p', { class: 'mut' }, 'O conteúdo do livro é protegido. Digite a senha de acesso. Ela fica guardada neste aparelho, então você só digita uma vez.'), input, go1, msg, erro ? h('div', { class: 'msg warn' }, erro) : null));
}
if (window.__CIFRADO && !window.__DADOS) {
  var guardada = null; try { guardada = localStorage.getItem('estudo_k'); } catch (e) {}
  if (guardada) abrir(guardada).catch(function () { trava(); }); else trava();
} else start();
if (/[?&]dbg/.test(location.search)) window.__dbg = { accepted: accepted, related: related, variants: variants, ROWS: ROWS, GL: GL, UNITS: UNITS, mkQ: mkQ, ALTG: ALTG, sec: sec, sentPool: sentPool, wordList: wordList, allPool: allPool, play: play, buildRound: buildRound, setS: function (o) { S = clean(o) || S; save(); route(); }, getS: function () { return S; }, sfx: sfx, tone: tone, SN: SN };
})();
