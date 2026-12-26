// Refaz as imagens do README (docs/img/*.jpg e banner.png) a partir do estudo.html local.
// Precisa de um Playwright já instalado:  PLAYWRIGHT=C:/caminho/node_modules/playwright node ferramentas/fotos.mjs
// Antes rode:  python montar.py   (gera estudo.html)  e deixe um servidor em http://localhost:8765 (python -m http.server 8765)
import { createRequire } from 'node:module';
import path from 'node:path';

const raiz = path.resolve(import.meta.dirname, '..');
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT);
const URL = process.env.URL || 'http://localhost:8765/estudo.html?dbg';
const nav = await chromium.launch({ channel: 'msedge' });

async function pagina(escuro) {
  const ctx = await nav.newContext({ viewport: { width: 375, height: 812 }, deviceScaleFactor: 1.12, colorScheme: escuro ? 'dark' : 'light', locale: 'pt-BR' });
  const p = await ctx.newPage();
  await p.addInitScript(() => {
    // microfone de mentira: devolve uma frase com uma palavra a menos
    window.SpeechRecognition = window.webkitSpeechRecognition = class {
      constructor() { this.onresult = null; }
      start() { setTimeout(() => { this.onaudiostart && this.onaudiostart(); }, 20); setTimeout(() => { const alt = [{ transcript: window.__fala || 'I like to drink tea', confidence: 0.9 }]; const res = [alt]; res[0].isFinal = true; res[0].item = (i) => alt[i]; res[0][0] = alt[0]; this.onresult && this.onresult({ resultIndex: 0, results: res }); this.onend && this.onend(); }, 400); }
      stop() { this.onend && this.onend(); } abort() {}
    };
  });
  await p.goto(URL);
  await p.waitForFunction(() => window.__dbg);
  await p.addStyleTag({ content: '*,*::before,*::after{animation-duration:.01ms!important;animation-delay:0s!important;transition-duration:.01ms!important}.primary::after,.node.next .nb::before{display:none}' });
  return p;
}
async function estado(p, claro) {
  await p.evaluate((claro) => {
    const S = __dbg.getS(), U = __dbg.UNITS;
    const ids = Object.keys(U);
    ids.slice(0, 5).forEach((id) => { S.prog[id] = { steps: { intro: 1, palavras: 1, verbos: 1, expressoes: 1, regras: 1, frases: 1, dialogo: 1, revisao: 1 } }; });
    S.bk = Date.now(); S.xp = 1240; S.streak = 7; S.best = 7; S.last = new Date(Date.now() - 0).toISOString().slice(0, 10); S.today = { d: S.last, n: 6, xp: 60 };
    S.cfg.tema = claro ? 'claro' : 'escuro'; __dbg.setS(S);
    document.documentElement.setAttribute('data-tema', S.cfg.tema);
  }, claro);
}
const salvar = async (p, nome) => { await p.waitForTimeout(500); await p.screenshot({ path: path.join(raiz, 'docs', 'img', nome), type: nome.endsWith('png') ? 'png' : 'jpeg', quality: 86 }); console.log('ok', nome); };
const ir = async (p, h) => { await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(350); };

// monta uma pergunta do tipo pedido (tenta até o app não trocar por outro tipo) e abre
const jogar = (p, id, tipo, titulo) => p.evaluate(([id, tipo, titulo]) => { const un = __dbg.UNITS[id]; let qs = []; for (let i = 0; i < 40; i++) { qs = __dbg.buildRound(__dbg.allPool(un), [tipo], un); if (qs[0] && qs[0].t === tipo) break; } __dbg.play(qs.slice(0, 1), { title: titulo, back: '#', thr: 0.7, rid: null }); return qs[0].en || ''; }, [id, tipo, titulo]);

let p = await pagina(true);
await estado(p);
await ir(p, '#'); await p.evaluate(() => window.scrollTo(0, 0)); await salvar(p, 'inicio.jpg');
await p.evaluate(() => { const e = [...document.querySelectorAll('.sec')][0]; e && e.scrollIntoView({ block: 'start' }); window.scrollBy(0, -10); }); await salvar(p, 'trilha.jpg');
await ir(p, '#p'); await salvar(p, 'progresso.jpg');
// verbos
const comVerbos = await p.evaluate(() => Object.keys(__dbg.UNITS).filter((id) => __dbg.sec(__dbg.UNITS[id], 'verbos').length));
await p.evaluate((id) => { const S = __dbg.getS(); delete S.prog[id]; __dbg.setS(S); }, comVerbos[0]);
await ir(p, '#u/' + encodeURIComponent(comVerbos[0]) + '/verbos'); await salvar(p, 'verbos.jpg');
// falar: pergunta de fala com acerto parcial
const u = await p.evaluate(() => Object.keys(__dbg.UNITS).find((id) => /m02$/.test(id)) || Object.keys(__dbg.UNITS)[1]);
const fraseF = await jogar(p, u, 'speak', 'Falar');
await p.waitForTimeout(300);
await p.evaluate((f) => { const w = f.replace(/[.,?!]/g, '').split(' '); w.splice(Math.floor(w.length / 2), 1); window.__fala = w.join(' '); }, fraseF);
console.log((await p.evaluate(() => document.querySelector('main').innerText)).slice(0, 200)); await p.click('.micbar', { timeout: 5000 }); await p.waitForTimeout(1200); await salvar(p, 'falar.jpg');
// arrastar
await jogar(p, u, 'tiles', 'Arrastar');
await p.waitForTimeout(300);
const toques = await p.$$('.bank .wt'); for (const t of toques.slice(0, 3)) { await t.click().catch(() => {}); await p.waitForTimeout(150); }
await salvar(p, 'arrastar.jpg');
// escrever
const fraseE = await jogar(p, u, 'write', 'Escrever');
await p.waitForTimeout(300);
await p.fill('textarea', fraseE.slice(0, Math.ceil(fraseE.length * 0.55))).catch(() => {}); await p.waitForTimeout(300); await salvar(p, 'escrever.jpg');
await p.context().close();
// claro
p = await pagina(false); await estado(p, true); await ir(p, '#'); await p.evaluate(() => window.scrollTo(0, 0)); await salvar(p, 'claro.jpg');
await p.context().close();
await nav.close();
