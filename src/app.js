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
  heart: '<path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  flame: '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 .3 1.2 1 1.7 1.8 1.8C10.5 8.5 10.8 5.5 12 3z"/>',
  off: '<path d="M4 9v6h4l5 4V5L8 9H4zM17 9l4 6M21 9l-4 6"/>',
  read: '<path d="M3 5.5C6 4.5 9.5 5 12 7c2.5-2 6-2.5 9-1.5v13C18 17.500 14.500 18 12 20c-2.5-2-6-2.5-9-1.5z"/><path d="M12 7v13"/>',
  talk: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
  cards: '<rect x="4" y="7" width="13" height="13" rx="2.5"/><path d="M8 4h11a1 1 0 0 1 1 1v11"/>',
  eye: '<path d="M2 12s3.5-6.500 10-6.500S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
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

/* ===== visual: mascote Bu, sons suaves, vibração e confete ===== */
var MO = window.Motion || null;
function reduced() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
/* fantasmas: o mascote Bu e o elenco dos exercícios (corpo com degradê, olhos brilhantes, bochechas, acessórios) */
var GCOL = { bu: ['#ffffff', '#ece8ff', '#c9bff2'], mint: ['#e9fff6', '#b7f0d6', '#84d9b5'], lilac: ['#f3eaff', '#d8c6fb', '#b49cee'], peach: ['#fff1ea', '#ffd0bb', '#f3a98f'], sky: ['#eef8ff', '#bfe3fb', '#8fc6ee'], butter: ['#fffbe6', '#ffeea6', '#efd36a'], rose: ['#fff0f6', '#ffc6dc', '#f29bbd'] };
var GACC = {
  none: '',
  bow: '<g transform="translate(70 17) rotate(14)"><path d="M0 0L-14-9V9z" fill="#ff7aa8"/><path d="M0 0L14-9V9z" fill="#ff7aa8"/><circle r="4" fill="#e0457c"/><path d="M-12-6L-4-1" stroke="#fff" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round"/></g>',
  glasses: '<g fill="rgba(255,255,255,.28)" stroke="#3a2f6b" stroke-width="2.4"><circle cx="35" cy="50" r="12"/><circle cx="65" cy="50" r="12"/></g><path d="M47 50h6" stroke="#3a2f6b" stroke-width="2.4" stroke-linecap="round"/>',
  hat: '<g transform="translate(0 2)"><rect x="33" y="-12" width="34" height="24" rx="4" fill="#3a2f6b"/><rect x="24" y="9" width="52" height="7" rx="3.5" fill="#2b2550"/><rect x="33" y="3" width="34" height="6" fill="#ff5a7a"/></g>',
  headband: '<path d="M17 36C20 22 34 14 50 14S80 22 83 36" fill="none" stroke="#ff5a5a" stroke-width="7" stroke-linecap="round"/><path d="M80 24l11-3-3 11z" fill="#ff5a5a"/><path d="M80 24l8 8" stroke="#c93a3a" stroke-width="2"/>',
  scarf: '<path d="M17 78Q50 94 83 78V90Q50 106 17 90z" fill="#4fb8ff"/><rect x="64" y="86" width="11" height="17" rx="4" fill="#2f9fe6" transform="rotate(-8 69 94)"/><path d="M30 86v6M42 90v6M54 90v6" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/>',
  mustache: '<path d="M38 57Q44 51 50 56Q56 51 62 57Q56 61 50 58.500Q44 61 38 57z" fill="#3a2f6b" transform="translate(0 -1.5)"/>',
  cap: '<path d="M20 30Q50-6 80 30z" fill="#4fb8ff"/><rect x="62" y="25" width="32" height="8" rx="4" fill="#2f9fe6"/><circle cx="50" cy="3" r="3" fill="#2f9fe6"/>',
  crown: '<path d="M32 16L35-1L43 9L50-5L57 9L65-1L68 16z" fill="#ffd45e" stroke="#e0a400" stroke-width="1.6" stroke-linejoin="round"/><circle cx="50" cy="8" r="2" fill="#ff5a7a"/>',
  flower: '<g transform="translate(29 17)"><circle cy="-6" r="5" fill="#ff8fb4"/><circle cx="6" cy="-2" r="5" fill="#ff8fb4"/><circle cx="4" cy="5" r="5" fill="#ff8fb4"/><circle cx="-4" cy="5" r="5" fill="#ff8fb4"/><circle cx="-6" cy="-2" r="5" fill="#ff8fb4"/><circle r="3.6" fill="#ffd54a"/></g>',
  cat: '<path d="M19 28L21 5L38 16z" class="ear" fill="currentColor"/><path d="M81 28L79 5L62 16z" class="ear" fill="currentColor"/><path d="M24 22L25 11L33 17z" fill="#ff9bb8"/><path d="M76 22L75 11L67 17z" fill="#ff9bb8"/>',
  sprout: '<path d="M50 11V1" stroke="#4cae6a" stroke-width="2.6" stroke-linecap="round"/><path d="M50 3Q38-6 33 4Q42 10 50 3z" fill="#6fd68c"/><path d="M50 3Q62-8 68 2Q59 10 50 3z" fill="#52c277"/>',
  phones: '<path d="M16 50C14 22 30 10 50 10S86 22 84 50" fill="none" stroke="#3a2f6b" stroke-width="4.4" stroke-linecap="round"/><rect x="9" y="42" width="11" height="19" rx="5" fill="#ff7aa8"/><rect x="80" y="42" width="11" height="19" rx="5" fill="#ff7aa8"/>',
  witch: '<path d="M26 16Q50 12 74 16Q72 22 50 22Q28 22 26 16z" fill="#4a3a8a"/><path d="M36 17Q44-4 58-14Q56 0 64 17z" fill="#5a47a8"/><rect x="38" y="11" width="24" height="5" fill="#ffd45e"/>'
};
var CAST = [['mint', 'glasses'], ['peach', 'headband'], ['lilac', 'bow'], ['sky', 'cap'], ['butter', 'hat'], ['rose', 'flower'], ['mint', 'scarf'], ['peach', 'mustache'], ['sky', 'crown'], ['lilac', 'cat'], ['butter', 'sprout'], ['rose', 'phones'], ['mint', 'witch'], ['peach', 'cat']];
var GBODY = 'M14 90V50C14 24 30 9 50 9S86 24 86 50V90Q74 108 62 90Q50 108 38 90Q26 108 14 90z';
function ghost(size, o) {
  o = o || {};
  var c = GCOL[o.c || 'bu'] || GCOL.bu, e = h('span', { class: 'mascot' }), id = 'g' + Math.floor(Math.random() * 1e8), dl = '-' + (Math.random() * 3).toFixed(2) + 's';
  var acc = (GACC[o.acc || 'none'] || '').replace(/currentColor/g, c[1]);
  e.style.width = size + 'px'; e.style.height = Math.round(size * 1.1) + 'px'; e.style.setProperty('--d', dl);
  e.innerHTML = '<svg viewBox="-6 -16 112 132" width="' + size + '" height="' + Math.round(size * 1.18) + '" aria-hidden="true" overflow="visible" style="margin-top:-' + Math.round(size * 0.1) + 'px">' +
    '<defs><linearGradient id="' + id + 'a" x1=".15" y1="0" x2=".85" y2="1"><stop offset="0" stop-color="' + c[0] + '"/><stop offset=".55" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[2] + '"/></linearGradient></defs>' +
    '<ellipse class="gsh" cx="50" cy="108" rx="26" ry="3.4" fill="#000" opacity=".2"/>' +
    '<g class="tuca"><path class="tail" d="M50 10Q44-4 56-4" fill="none" stroke="' + c[2] + '" stroke-width="3.2" stroke-linecap="round"/>' +
    '<ellipse class="arml" cx="12" cy="68" rx="7" ry="11" fill="' + c[1] + '" stroke="' + c[2] + '" stroke-width="1.6" transform="rotate(20 12 68)"/><ellipse class="armr" cx="88" cy="68" rx="7" ry="11" fill="' + c[1] + '" stroke="' + c[2] + '" stroke-width="1.6" transform="rotate(-20 88 68)"/>' +
    '<path d="' + GBODY + '" fill="url(#' + id + 'a)" stroke="' + c[2] + '" stroke-width="2" stroke-linejoin="round"/>' +
    '<ellipse cx="31" cy="25" rx="10" ry="5.4" fill="#fff" opacity=".7" transform="rotate(-32 31 25)"/><circle cx="21" cy="38" r="2.2" fill="#fff" opacity=".6"/>' +
    '<ellipse cx="25" cy="62" rx="7" ry="4.2" fill="#ff8fb0" opacity=".55"/><ellipse cx="75" cy="62" rx="7" ry="4.2" fill="#ff8fb0" opacity=".55"/>' +
    '<g class="eyes"><ellipse cx="36" cy="50" rx="6.6" ry="8.6" fill="#2b2550"/><ellipse cx="64" cy="50" rx="6.6" ry="8.6" fill="#2b2550"/>' +
    '<g class="pup"><circle cx="38.2" cy="46.4" r="2.9" fill="#fff"/><circle cx="66.2" cy="46.4" r="2.9" fill="#fff"/><circle cx="33.8" cy="53.6" r="1.4" fill="#fff" opacity=".85"/><circle cx="61.8" cy="53.6" r="1.4" fill="#fff" opacity=".85"/></g></g>' +
    '<path class="eyesh" d="M29 52Q36 41 43 52M57 52Q64 41 71 52" fill="none" stroke="#2b2550" stroke-width="3.4" stroke-linecap="round" opacity="0"/>' +
    '<path class="brow" d="M28 38L44 36M56 38L72 36" stroke="#2b2550" stroke-width="3" stroke-linecap="round" fill="none" opacity="0"/>' +
    '<path class="mouth" d="M45 62Q50 67 55 62" stroke="#2b2550" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' +
    '<ellipse class="tongue" cx="50" cy="70" rx="3.6" ry="2.4" fill="#ff7a9c" opacity="0"/>' +
    acc + '</g>' +
    '<path class="sp s1" d="M-2 14l2-6 2 6 6 2-6 2-2 6-2-6-6-2z" fill="#ffe27a"/><path class="sp s2" d="M97 30l1.6-4.4 1.6 4.4 4.4 1.6-4.4 1.6-1.6 4.4-1.6-4.4-4.4-1.6z" fill="#fff" opacity=".9"/></svg>';
  if (o.mood) setMood(e, o.mood);
  return e;
}
function mascot(size, mood) { return ghost(size, { c: 'bu', acc: 'none', mood: mood }); }
function castFor(seed, size, mood, shift) {
  var k = 0, s = String(seed || ''); for (var i = 0; i < s.length; i++) k = (k * 31 + s.charCodeAt(i)) >>> 0;
  var p = CAST[(k + (shift || 0)) % CAST.length]; return ghost(size, { c: p[0], acc: p[1], mood: mood || 'idle' });
}
function setMood(e, mood) {
  var q = function (s) { return e.querySelector(s); }, m = q('.mouth'), br = q('.brow'), pu = q('.pup'), al = q('.arml'), ar = q('.armr'), ey = q('.eyes'), eh = q('.eyesh'), tg = q('.tongue');
  var D = { happy: 'M44 61Q50 70 56 61', cheer: 'M43 60Q50 76 57 60z', sad: 'M45 67Q50 61 55 67', think: 'M46 65h8', wow: 'M47 62Q50 70 53 62Q50 59 47 62z' };
  m.setAttribute('d', D[mood] || 'M45 63Q50 68 55 63'); m.setAttribute('fill', mood === 'cheer' ? '#7a2b57' : mood === 'wow' ? '#7a2b57' : 'none');
  tg.setAttribute('opacity', mood === 'cheer' ? 1 : 0);
  br.setAttribute('opacity', mood === 'sad' || mood === 'think' ? 1 : 0);
  br.setAttribute('d', mood === 'sad' ? 'M27 40L44 34M73 40L56 34' : 'M28 36L44 35M56 37L72 37');
  ey.style.display = mood === 'cheer' ? 'none' : ''; eh.setAttribute('opacity', mood === 'cheer' ? 1 : 0);
  al.setAttribute('transform', mood === 'cheer' ? 'translate(-3 -30) rotate(50 12 68)' : 'rotate(20 12 68)');
  ar.setAttribute('transform', mood === 'cheer' ? 'translate(3 -30) rotate(-50 88 68)' : 'rotate(-20 88 68)');
  pu.setAttribute('transform', mood === 'think' ? 'translate(-3 -3)' : mood === 'sad' ? 'translate(-1.5 3.5)' : '');
  e.classList.toggle('sad', mood === 'sad');
}
/* o balanço, o piscar e o brilho são em CSS (.mascot); aqui só o pulinho de alegria */
function idle(e) {}
function hop(e) {
  if (!MO || reduced() || !e) return;
  MO.animate(e, { y: [0, -22, 0, -7, 0], scaleX: [1, .92, 1.06, .98, 1], scaleY: [1, 1.1, .92, 1.03, 1] }, { duration: .75, ease: 'easeOut' });
}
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
  el.setAttribute('data-fs', (S && S.cfg && S.cfg.fonte) || 'm');
  var m = document.querySelector('meta[name=theme-color]'); if (m) m.setAttribute('content', darkNow() ? '#14112a' : '#f6f3ff');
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
var KEYS = { objetivo: 1, porque: 1, historia: 1, dica: 1, cena: 1, gancho: 1, resumo: 1, formula: 1, compare: 1, ex: 1, erro: 1, cuidado: 1, quiz: 1, leitura: 1 };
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
      if (f.charAt(0) === '_') { if (f === '_alternativas') parseAlt(D[id].files[f]); else if (f === '_contextos') parseCtx(D[id].files[f]); else if (f === '_dicas') parseDicas(D[id].files[f]); return; }
      var u = parseUnit(id, f, D[id].files[f]); b.units.push(u); UNITS[u.id] = u;
    });
    BOOKS.push(b);
  });
  Object.keys(UNITS).forEach(function (id) {
    var u = UNITS[id];
    ['leitura', 'bate'].forEach(function (s) { (u.secs[s] || []).forEach(function (p) { if (p[0] !== '---' && !PT[p[0]]) PT[p[0]] = p[1]; }); });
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
  buildHints();
}

/* ===== dicas por palavra (toque na palavra = fala e mostra a tradução) ===== */
var HMAN = {}, HINT = {}, HMAX = 1;
function parseDicas(text) {
  text.split('\n').forEach(function (raw) {
    var l = raw.trim(); if (!l || l.charAt(0) === '#') return;
    var c = l.split(' | '); if (c.length >= 2) HMAN[c[0].toLowerCase().trim()] = c.slice(1).join(' | ').trim();
  });
}
function buildHints() {
  var auto = {};
  Object.keys(UNITS).forEach(function (id) {
    ['palavras', 'apoio', 'verbos', 'expressoes'].forEach(function (sc) {
      (UNITS[id].secs[sc] || []).forEach(function (p) {
        var pt = String(p[1]).split(/\s*[,;]\s*/).slice(0, 2).join(', ');
        String(p[0]).split(/\s*,\s*/).forEach(function (e) {
          var k = e.toLowerCase().trim(), k2 = k.replace(/^to /, '');
          if (k2 && !auto[k2]) auto[k2] = pt;
          if (k && !auto[k]) auto[k] = pt;
        });
      });
    });
  });
  HINT = {}; Object.keys(auto).forEach(function (k) { HINT[k] = auto[k]; }); Object.keys(HMAN).forEach(function (k) { HINT[k] = HMAN[k]; });
  HMAX = 1; Object.keys(HINT).forEach(function (k) { var n = k.split(' ').length; if (n > HMAX) HMAX = Math.min(n, 4); });
}
/* quebra a frase em pedaços: { w: texto, hint: tradução ou '' , word: é palavra? } (junta grupos como "ice cream" e "used to") */
function hintSegs(text) {
  var toks = String(text).match(/[A-Za-zÀ-ÿ]+(?:['\u2019][A-Za-z]+)*|[^A-Za-zÀ-ÿ]+/g) || [], out = [], i = 0;
  function isW(t) { return /^[A-Za-zÀ-ÿ]/.test(t); }
  while (i < toks.length) {
    var t = toks[i];
    if (!isW(t)) { out.push({ w: t, hint: '', word: false }); i++; continue; }
    var done = false;
    for (var n = Math.min(HMAX, 4); n >= 2 && !done; n--) {
      var parts = [t], j = i + 1;
      while (parts.length < n && j + 1 < toks.length + 1 && toks[j] === ' ' && toks[j + 1] && isW(toks[j + 1])) { parts.push(toks[j + 1]); j += 2; }
      if (parts.length === n) {
        var key = parts.join(' ').toLowerCase().replace(/\u2019/g, "'");
        if (HINT[key]) { out.push({ w: parts.join(' '), hint: HINT[key], word: true }); i = j; done = true; }
      }
    }
    if (done) continue;
    var k = t.toLowerCase().replace(/\u2019/g, "'");
    out.push({ w: t, hint: HINT[k] || '', word: true }); i++;
  }
  return out;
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
/* texto de leitura do livro: [[en, pt], ...] com '---' separando os parágrafos */
function readSents(u) { return sec(u, 'leitura').filter(function (p) { return p[0] !== '---'; }); }
function readParas(u) { var out = [[]]; sec(u, 'leitura').forEach(function (p) { if (p[0] === '---') { if (out[out.length - 1].length) out.push([]); } else out[out.length - 1].push(p); }); return out.filter(function (x) { return x.length; }); }
/* frases do texto boas para exercício (nem curtas nem enormes) */
function readPool(u) { return readSents(u).filter(function (p) { var n = words(p[0]).length; return n >= 4 && n <= 16; }).map(function (p) { return [p[0], p[1]]; }); }
/* frase longa vira pedaços de leitura em voz alta (no máximo ~12 palavras cada, cortando em vírgula ou "and/but/because") */
function chunkRead(en) {
  var w = words(en);
  if (w.length <= 14) return [en];
  var parts = en.replace(/([,;:])\s+/g, '$1\u0001').replace(/\s+(?=(?:and|but|because|so|when|where|which|who|that|or)\s)/gi, '\u0001').split('\u0001'), out = [], cur = '';
  parts.forEach(function (x) {
    if (cur && words(cur + ' ' + x).length > 12) { out.push(cur); cur = x; } else cur = cur ? cur + ' ' + x : x;
  });
  if (cur) out.push(cur);
  return out;
}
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
function fresh() { return { v: 1, prog: {}, dif: {}, cal: {}, bk: 0, sn: 0, seen: {}, said: {}, cards: {}, round: null, xp: 0, streak: 0, best: 0, last: '', today: null, cfg: { vel: 0.85, livro: BOOKS[0] ? BOOKS[0].id : '', som: true, vol: 0.5, toque: false, vib: true, tema: 'escuro', fonte: 'm' } }; }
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
  if (o.cards && typeof o.cards === 'object') Object.keys(o.cards).slice(0, 120).forEach(function (k) {
    var v = o.cards[k], t = {}; if (!v || typeof v !== 'object' || k.length > 90) return;
    Object.keys(v).slice(0, 120).forEach(function (w) { var n = +v[w]; if (n >= 0 && n <= 3 && w.length < 60) t[w] = Math.floor(n); });
    if (Object.keys(t).length) f.cards[k] = t;
  });
  if (local && o.round && typeof o.round === 'object' && typeof o.round.rid === 'string' && Array.isArray(o.round.q) && o.round.q.length && o.round.q.length <= 40) {
    var okT = ['dlg', 'choose', 'quiz', 'fix', 'write', 'auto', 'listen', 'spell', 'tiles', 'gap', 'pairs', 'speak', 'say', 'talk'];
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
    if (o.cfg.fonte === 'p' || o.cfg.fonte === 'm' || o.cfg.fonte === 'g' || o.cfg.fonte === 'x') f.cfg.fonte = o.cfg.fonte;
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
function done(u, s) {
  var st = S.prog[u.id] && S.prog[u.id].steps; if (!st) return false; if (st[s]) return true;
  if (s === 'pratica') return !!st.revisao;
  if (s === 'cartas') { var ks = ['palavras', 'verbos', 'expressoes'].filter(function (k) { return k === 'palavras' ? wordList(u).length : sec(u, k).length; }); return ks.length > 0 && ks.every(function (k) { return st[k]; }); }
  return false;
}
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
  cartas: ['Cartas', 'Figura + palavra: diga ou veja e marque. 10 por vez.', 'Cartinhas com figura. Veja a figura, diga a palavra em inglês e marque se já sabe.', 'cards'],
  pratica: ['Praticar', '10 exercícios rápidos, sem microfone.', '', 'target'],
  frases: ['Frases', 'Tudo junto: falar, arrastar, escrever e ouvir.', 'Hora de usar tudo junto. O modo misto alterna falar, arrastar, escrever e ouvir.', 'lines'],
  leitura: ['Leitura', 'Ouça o texto do livro e leia em voz alta.', 'Este é o texto do livro. **1)** Ouça tudo. **2)** Toque nas palavras que não conhecer. **3)** Leia em voz alta, uma frase por vez. Se errar, não tem problema: ouça de novo e tente outra vez.', 'read'],
  bate: ['Bate-papo', 'Responda em voz alta, com as suas palavras.', 'Agora é com você. Ouça a pergunta e **responda falando em inglês**, com as suas palavras. Não existe resposta certa: o importante é falar. Frases curtas servem.', 'talk'],
  dialogo: ['Conversa', 'Uma cena de verdade: ouça e fale a sua parte.', 'Uma conversa usando o que você aprendeu. Ouça, veja a tradução se precisar e depois fale a sua parte.', 'chat2'],
  revisao: ['Revisão final', '12 perguntas misturadas. 70% de primeira conclui.', '', 'target']
};
/* trilha curta (obrigatória): Cartas > Regras > Praticar. O resto virou "extras" (opcional) */
function stepsOf(u) {
  var s = [];
  if (unitWords(u).length >= 4) s.push('cartas');
  if (u.lessons.length) s.push('regras');
  s.push('pratica'); return s;
}
function extrasOf(u) {
  var s = ['intro'];
  if (wordList(u).length) s.push('palavras');
  ['verbos', 'expressoes'].forEach(function (k) { if (sec(u, k).length) s.push(k); });
  if (readSents(u).length) s.push('leitura');
  if (sentPool(u).length) s.push('frases');
  if (sec(u, 'bate').length) s.push('bate');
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
  if (!sd) msg = 'Oi! Eu sou o Bu, o fantasminha. Vamos aprender inglês falando?';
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
    h('button', { type: 'button', onclick: function () { go('#c'); } }, h('span', { class: 'qi' }, ico('cards')), h('span', null, h('b', null, 'Cartas rápidas'), h('span', { class: 'small' }, '10 cartas, 2 minutos'))),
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
  function row(s, extra) {
    var dn = done(u, s), nx = !extra && ns === s;
    return h('button', { type: 'button', class: 'ustep' + (dn ? ' done' : '') + (nx ? ' next' : '') + (extra ? ' extra' : ''), onclick: function () { sfx('tap'); go(stepHash(u, s)); } },
      h('span', { class: 'nb' }, ico(dn ? 'check' : INFO[s][3], 26)),
      h('span', { class: 'ut' }, h('span', { class: 't' }, INFO[s][0]), h('span', { class: 'd' }, INFO[s][1])),
      nx ? h('span', { class: 'pill' }, 'Próxima') : dn ? null : ico('chevR', 18));
  }
  stepsOf(u).forEach(function (s) { path.append(row(s)); });
  var ex = extrasOf(u), exBox = h('div', { class: 'path extras' }); ex.forEach(function (s) { exBox.append(row(s, true)); });
  var more = h('details', { class: 'xtra' }, h('summary', null, 'Extras para treinar mais (opcional)'), h('p', { class: 'small' }, 'Nada aqui é obrigatório. Use quando quiser praticar falando, ler o texto ou rever a unidade.'), exBox);
  var resumo = u.objetivo ? h('p', { class: 'small', style: 'margin:12px 0 0' }, rich(u.objetivo)) : null;
  show(uLabel(u), '#',
    h('div', { class: 'card' }, h('div', { class: 'uhead' }, m, h('div', { style: 'min-width:0' }, h('span', { class: 'tag' + (u.tipo === 'gramatica' ? ' g' : '') }, uLabel(u)), h('h2', { style: 'margin:8px 0 0' }, u.titulo))),
      resumo, h('p', { class: 'small', style: 'margin:10px 0 0' }, p[0] === p[1] ? 'Unidade concluída! Os extras abaixo são opcionais.' : p[0] + ' de ' + p[1] + ' etapas. São só ' + p[1] + ' passos para concluir.'), bar(p[0], p[1], p[0] === p[1])),
    path, more);
  idle(m);
}

function viewStep(u, s) {
  var back = '#u/' + enc(u.id), fn = { cartas: stepCards, pratica: stepPratica, intro: stepIntro, palavras: stepList, verbos: stepVerbs, expressoes: stepList, regras: stepRules, frases: stepPhrases, leitura: stepRead, bate: stepTalk, dialogo: stepDialog, revisao: stepReview }[s];
  if (!fn || (stepsOf(u).indexOf(s) < 0 && extrasOf(u).indexOf(s) < 0)) return go(back);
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
/* palavras do módulo (palavras + apoio + verbos + expressões curtas): é o que o aluno precisa aprender de cada módulo */
function unitWords(u) {
  if (!u) return [];
  var l = uniq([].concat(wordList(u), sec(u, 'verbos').map(function (v) { return [v[0], v[1]]; }), sec(u, 'expressoes')).map(function (p) { return [p[0], p[1]]; }))
    .filter(function (p) { return words(p[0]).length <= 3 && !/[,;()]/.test(p[0]) && !/[()\/]/.test(p[1]) && String(p[1]).length <= 26; });
  return l;
}
function isSentPool(pool) { var n = pool.filter(function (p) { return words(p[0]).length >= 4; }).length; return n > pool.length / 2; }
function buildRound(pool, types, u) {
  var sh = freshFirst(pool), k = 0, qs = [], wl = null, wk = 0;
  function next() { var it = sh[k % sh.length]; k++; sawIt(it); return it; }
  function wlist() { if (!wl) { var w = unitWords(u); wl = w.length >= 4 ? freshFirst(w) : (isSentPool(pool) ? [] : sh.slice()); } return wl; }
  function nextW() { var w = wlist(); if (!w.length) return next(); var it = w[wk % w.length]; wk++; sawIt(it); return it; }
  if (!sh.length) return qs;
  types.forEach(function (t) {
    if (t === 'pairs' || t === 'wpairs') {
      var src = t === 'wpairs' || isSentPool(pool) ? wlist() : sh, nx = src === sh ? next : nextW;
      if (src.length >= 4) {
        var want = src.length >= 8 ? 5 : 4, its = [], tries = 0;
        while (its.length < want && tries < 120) { var cd = nx(); tries++; if (!its.some(function (x) { return related(x, cd) || x[1] === cd[1]; })) its.push(cd); }
        if (its.length >= 4) { qs.push({ t: 'pairs', items: its }); return; }
      }
      t = 'choose-en2pt';
    }
    if (t === 'wchoose') { var w1 = nextW(); qs.push(mkQ(Math.random() < 0.7 ? 'choose-pt2en' : 'choose-en2pt', w1, u)); return; }
    if (t === 'wspell') { qs.push(mkQ('spell', nextW(), u)); return; }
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
    h('button', { type: 'button', class: 'primary wide', onclick: falar }, ico('mic', 20), 'Treinar falando'),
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
  misto: ['speak', 'tiles', 'wpairs', 'say', 'write', 'gap', 'wchoose', 'listen', 'tiles', 'wchoose'],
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
  kids.push(h('button', { type: 'button', class: 'primary wide', style: 'margin-bottom:14px', onclick: function () { start('misto'); } }, 'Treino misto'));
  kids.push(h('div', { class: 'quick' }, tile('falar', 'mic', 'Só falar', 'Repetir e falar sem ler'), tile('arrastar', 'move', 'Arrastar', 'Montar e completar'),
    tile('escrever', 'pencil', 'Escrever', 'Do português ao inglês'), tile('ouvir', 'spk', 'Ouvir', 'Escrever o que ouviu')));
  show(INFO.frases[0], back, kids);
}

/* leitura: texto do livro para ouvir, entender e ler em voz alta */
function stepRead(u, s, back) {
  var paras = readParas(u), all = readSents(u), wrap = h('div', { class: 'rd' }), c = card(h('h3', null, u.leitura || 'Leitura'));
  paras.forEach(function (ps) {
    var pe = h('div', { class: 'rpar' });
    ps.forEach(function (r) {
      pe.append(h('span', { class: 'rs' }, sentEl(r[0]), h('span', { class: 'rpt' }, ' ' + r[1])));
      pe.append(' ');
    });
    wrap.append(pe);
  });
  c.append(wrap, h('div', { class: 'actions' },
    btn('Ouvir tudo', function () { var tok = ++seq; speakSeq(all.map(function (r) { return r[0]; }), 0, tok); }, '', 'spk'),
    btn('Ouvir devagar', function () { var tok = ++seq; var l = all.map(function (r) { return r[0]; }); (function nx(i) { if (i >= l.length || tok !== seq) return; speak(l[i], 0.6, function () { setTimeout(function () { nx(i + 1); }, 400); }); })(0); }, '', 'spk'),
    btn('Tradução', function () { wrap.classList.toggle('showpt'); })));
  function lerAlto() {
    var qs = [];
    all.forEach(function (r) { chunkRead(r[0]).forEach(function (ch) { qs.push({ t: 'speak', en: ch, pt: r[1] }); }); });
    play(qs, { rid: u.id + ':leitura', title: 'Leia em voz alta', back: back, again: lerAlto, thr: 0.6, ordem: true, fim: function (ok) { if (ok) mark(u, s); } });
  }
  function entender() {
    var pool = readPool(u), types = ['choose-en2pt', 'gap', 'tiles', 'write', 'choose-pt2en', 'gap'];
    if (pool.length < 3) return lerAlto();
    play(buildRound(pool, types.slice(0, Math.min(6, Math.max(3, pool.length))), u), { rid: u.id + ':leitura-ex', title: 'Treinar com o texto', back: back, again: entender, thr: 0.7, livre: true });
  }
  show(INFO.leitura[0], back, noteBox(u, s), c,
    h('button', { type: 'button', class: 'primary wide', onclick: lerAlto }, ico('mic', 20), 'Ler em voz alta'),
    readPool(u).length >= 3 ? h('button', { type: 'button', class: 'wide', style: 'margin-top:.6rem', onclick: entender }, ico('pencil', 20), 'Treinar sem microfone') : null,
    h('div', { class: 'actions' }, btn('Já li, marcar como feito', function () { finish(u, s); })));
}

/* bate-papo: perguntas abertas, a pessoa responde falando */
function stepTalk(u, s, back) {
  var qs = sec(u, 'bate'), c = card(h('h3', null, 'As perguntas desta conversa'), h('p', { class: 'small' }, 'Toque numa pergunta para ouvir. Depois responda em voz alta.'));
  qs.forEach(function (r) { c.append(rowBtn(r[0], r[1])); });
  function start() {
    var list = shuffle(qs.slice()).slice(0, Math.min(6, qs.length)).map(function (r) { return { t: 'talk', en: r[0], pt: r[1] }; });
    play(list, { rid: u.id + ':bate', title: 'Bate-papo', back: back, again: start, thr: 0.5, ordem: true, livre: true, fim: function (ok) { if (ok) mark(u, s); } });
  }
  show(INFO.bate[0], back, noteBox(u, s), h('button', { type: 'button', class: 'primary wide', style: 'margin-bottom:14px', onclick: start }, ico('mic', 20), 'Começar o bate-papo'), c,
    h('div', { class: 'actions' }, btn('Já treinei, marcar como feito', function () { finish(u, s); })));
}

/* conversa */
function stepDialog(u, s, back) {
  var lines = sec(u, 'dialogo'), me = function (w) { return /^(voc[eê]|you)$/i.test(w); };
  var wrap = h('div', { class: 'dlg' }), c = card(h('h3', null, 'A cena'), h('p', null, rich(u.cena || '')));
  lines.forEach(function (r) {
    var sc = scene(r[1], { spk: true, seed: r[0], side: me(r[0]) ? 'r' : '', shift: me(r[0]) ? 3 : 0 });
    wrap.append(h('div', { class: 'dl' }, h('div', { class: 'who' + (me(r[0]) ? ' r' : '') }, r[0]), sc, h('div', { class: 'ptl' + (me(r[0]) ? ' r' : '') }, r[2])));
  });
  c.append(wrap, h('div', { class: 'actions' },
    btn('Ouvir tudo', function () { var tok = ++seq; speakSeq(lines.map(function (r) { return r[1]; }), 0, tok); }, '', 'spk'),
    btn('Tradução', function () { wrap.classList.toggle('showpt'); })));
  function start() {
    var qs = [];
    lines.forEach(function (r, i) { if (me(r[0])) qs.push({ t: 'speak', en: r[1], pt: r[2], ctx: i > 0 ? lines[i - 1] : null }); });
    play(qs, { rid: u.id + ':dialogo', title: 'Sua parte na conversa', back: back, again: start, thr: 0.5, ordem: true, fim: function (ok) { if (ok) mark(u, s); } });
  }
  function completar() {
    var qs = [], seenA = {}; for (var i = 0; i < 30 && qs.length < 6; i++) { var d = mkDlg(u); if (d && !seenA[d.answer]) { seenA[d.answer] = 1; qs.push(d); } }
    play(qs, { rid: u.id + ':dlgcompletar', title: 'Complete a conversa', back: back, again: completar, thr: 0.7, livre: true });
  }
  var mine = lines.some(function (r) { return me(r[0]); });
  show(INFO.dialogo[0], back, noteBox(u, s), c,
    mine ? h('button', { type: 'button', class: 'primary wide', onclick: start }, ico('mic', 20), 'Falar a minha parte') : null,
    lines.length >= 2 ? h('button', { type: 'button', class: 'wide', style: 'margin-top:.6rem', onclick: completar }, ico('chat', 20), 'Completar sem microfone') : null,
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
  qs = qs.concat(buildRound(allPool(u), ['wpairs', 'wchoose', 'wchoose'], u));
  for (var di = 0; di < 2; di++) { var dq = mkDlg(u); if (dq) qs.push(dq); }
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
var QV = {};
/*EXER*/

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
      h('button', { type: 'button', class: 'primary wide', onclick: function () { baixar(viewPerfil); } }, 'Baixar progresso'),
      h('div', { class: 'actions' }, canShareFile() ? btn('Compartilhar (Drive, WhatsApp)', function () { compartilhar(viewPerfil); }) : null, btn('Importar arquivo', function () { file.click(); })),
      h('h3', null, 'Código de segurança'),
      h('p', { class: 'small' }, 'Se o arquivo não abrir no seu celular, use o código: é um texto só, que você manda para si mesmo e cola depois.'),
      code, h('div', { class: 'actions' }, btn('Copiar código', copiar), btn('Importar código', function () { importText(code.value, function (ok) { if (ok) viewPerfil(); }); })), cmsg,
      h('div', { class: 'actions' }, btn('Pedir ao navegador para guardar', persist)), file, info),
    card(h('h3', null, 'Aparência'), h('p', { class: 'small' }, 'Automático segue o tema do seu celular. Você também troca no botão de sol ou lua, no topo.'),
      (function () { var sel = h('select', { 'aria-label': 'Tema do app', onchange: function () { S.cfg.tema = sel.value; save(); applyTema(); if ($tema) temaIcon($tema); } }); [['', 'Automático'], ['claro', 'Claro'], ['escuro', 'Escuro']].forEach(function (o) { sel.append(h('option', { value: o[0] }, o[1])); }); sel.value = S.cfg.tema || ''; return sel; })(),
      h('h3', null, 'Tamanho do texto'),
      (function () { var sel = h('select', { 'aria-label': 'Tamanho do texto', onchange: function () { S.cfg.fonte = sel.value; save(); applyTema(); toastMsg('Tamanho do texto mudado.'); } }); [['p', 'Pequeno'], ['m', 'Padrão'], ['g', 'Grande'], ['x', 'Bem grande']].forEach(function (o) { sel.append(h('option', { value: o[0] }, o[1])); }); sel.value = S.cfg.fonte || 'm'; return sel; })()),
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
  if (p[0] === 'c') return viewQuick();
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
if (/[?&]dbg/.test(location.search)) window.__dbg = { runCards: runCards, deckOf: deckOf, cardEmo: cardEmo, unitWords: unitWords, emoKey: emoKey, chunkRead: chunkRead, readSents: readSents, readPool: readPool, accepted: accepted, related: related, variants: variants, ROWS: ROWS, GL: GL, UNITS: UNITS, mkQ: mkQ, ALTG: ALTG, sec: sec, sentPool: sentPool, wordList: wordList, allPool: allPool, play: play, buildRound: buildRound, setS: function (o) { S = clean(o) || S; save(); route(); }, getS: function () { return S; }, sfx: sfx, tone: tone, SN: SN, mkDlg: mkDlg, hintSegs: hintSegs, HINT: function () { return HINT; }, castFor: castFor, EMO: function () { return EMO; } };
})();
