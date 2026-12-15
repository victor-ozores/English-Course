// Desenha os ícones PNG do app instalado (assets/icons/) a partir de assets/icone.svg.
// Usa o Edge/Chrome já instalado, via Playwright. Este projeto não tem dependências:
// aponte para um Playwright existente:  PLAYWRIGHT=C:/caminho/node_modules/playwright node ferramentas/icones.mjs
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';

const raiz = path.resolve(import.meta.dirname, '..');
const caminho = process.env.PLAYWRIGHT;
if (!caminho) throw new Error('Defina PLAYWRIGHT=<pasta do módulo playwright>.');
const { chromium } = createRequire(import.meta.url)(caminho);

const svg = await readFile(path.join(raiz, 'assets', 'icone.svg'), 'utf8');
// versão "maskable" e Apple: o sistema recorta as pontas, então fundo cheio e desenho menor
const cheio = svg.replace('rx="112"', 'rx="0"').replace('translate(36 30) scale(.86)', 'translate(77 71) scale(.64)');
const icones = [
  { arquivo: 'icon-192.png', tam: 192, svg },
  { arquivo: 'icon-512.png', tam: 512, svg },
  { arquivo: 'icon-maskable-512.png', tam: 512, svg: cheio },
  { arquivo: 'apple-touch-icon.png', tam: 180, svg: cheio.replace('translate(77 71) scale(.64)', 'translate(60 55) scale(.74)') },
];

const navegador = await chromium.launch({ channel: process.env.PW_CHANNEL ?? (process.platform === 'win32' ? 'msedge' : undefined) });
const pagina = await navegador.newPage();
await mkdir(path.join(raiz, 'assets', 'icons'), { recursive: true });
for (const { arquivo, tam, svg: fonte } of icones) {
  await pagina.setViewportSize({ width: tam, height: tam });
  const dados = `data:image/svg+xml;base64,${Buffer.from(fonte).toString('base64')}`;
  await pagina.setContent(`<body style="margin:0;background:transparent"><img src="${dados}" width="${tam}" height="${tam}" style="display:block"></body>`);
  await pagina.waitForFunction(() => document.images[0].complete);
  await writeFile(path.join(raiz, 'assets', 'icons', arquivo), await pagina.screenshot({ omitBackground: true }));
  console.log('ok', arquivo);
}
await navegador.close();
