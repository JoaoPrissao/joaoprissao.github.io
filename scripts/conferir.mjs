// Auditoria automatizada do site nos 8 tamanhos e nos 3 motores (Chromium, Firefox e WebKit).
//
// Uso:
//   node scripts/conferir.mjs
//   node scripts/conferir.mjs --site http://localhost:4321
//   node scripts/conferir.mjs --motores chromium --tamanhos 1525x682,390x844
//   node scripts/conferir.mjs --modo publicacao
import { chromium, firefox, webkit } from '@playwright/test';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, resolve } from 'node:path';

const op = (n, padrao) => {
  const i = process.argv.indexOf('--' + n);
  return i > 0 ? process.argv[i + 1] : padrao;
};

const MODO = op('modo', 'dev'); // 'dev' | 'publicacao'
const MOTORES_MAP = { chromium, firefox, webkit };
const MOTORES = op('motores', 'chromium,firefox,webkit')
  .split(',')
  .map(s => s.trim())
  .filter(Boolean);

const TAMANHOS = op(
  'tamanhos',
  '1525x682,1440x900,1920x953,1211x757,1024x768,820x1180,390x844,360x740'
)
  .split(',')
  .map(t => t.split('x').map(Number));

const ROTAS = [
  { id: 'inicio', lang: 'pt-BR', grupo: 's', path: '/' },
  { id: 'programacao', lang: 'pt-BR', grupo: 's', path: '/programacao/' },
  { id: 'ingles', lang: 'pt-BR', grupo: 's', path: '/ingles/' },
  { id: 'video', lang: 'pt-BR', grupo: 's', path: '/video/' },
  { id: 'projetos', lang: 'pt-BR', grupo: 'p', path: '/projetos/' },
  { id: 'gerezin', lang: 'pt-BR', grupo: 'p', path: '/projetos/gerezin-crm/' },
  { id: 'nextm', lang: 'pt-BR', grupo: 'p', path: '/projetos/nextm/' },
  { id: 'grifo', lang: 'pt-BR', grupo: 'p', path: '/projetos/grifo-lab/' },
  { id: 'monitor', lang: 'pt-BR', grupo: 'p', path: '/projetos/monitor-de-ruido/' },
  { id: 'inicio', lang: 'en', grupo: 's', path: '/en/' },
  { id: 'programacao', lang: 'en', grupo: 's', path: '/en/programming/' },
  { id: 'ingles', lang: 'en', grupo: 's', path: '/en/english-lessons/' },
  { id: 'video', lang: 'en', grupo: 's', path: '/en/video/' },
  { id: 'projetos', lang: 'en', grupo: 'p', path: '/en/projects/' },
  { id: 'gerezin', lang: 'en', grupo: 'p', path: '/en/projects/gerezin-crm/' },
  { id: 'nextm', lang: 'en', grupo: 'p', path: '/en/projects/nextm/' },
  { id: 'grifo', lang: 'en', grupo: 'p', path: '/en/projects/grifo-lab/' },
  { id: 'monitor', lang: 'en', grupo: 'p', path: '/en/projects/noise-monitor/' },
];

const ROTAS_VALIDAS = new Set(ROTAS.map(r => r.path));
const ROTAS_SERVICOS = new Set([
  '/',
  '/programacao/',
  '/ingles/',
  '/video/',
  '/en/',
  '/en/programming/',
  '/en/english-lessons/',
  '/en/video/',
]);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.pdf': 'application/pdf',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
};

const subirDist = async () => {
  const raizDist = resolve('dist');
  if (!existsSync(join(raizDist, 'index.html'))) {
    throw new Error('Pasta dist/ não encontrada. Rode "npm run build" antes de "npm run conferir".');
  }
  const server = createServer((req, res) => {
    const pathname = decodeURIComponent((req.url || '/').split('?')[0]);
    let alvo = resolve(raizDist, '.' + pathname);
    if (!alvo.startsWith(raizDist)) {
      res.writeHead(403);
      res.end();
      return;
    }
    if (existsSync(alvo) && statSync(alvo).isDirectory()) {
      alvo = join(alvo, 'index.html');
    }
    if (!existsSync(alvo) || statSync(alvo).isDirectory()) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = extname(alvo).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    res.end(readFileSync(alvo));
  });
  await new Promise((res, rej) => {
    server.listen(0, '127.0.0.1', () => res());
    server.on('error', rej);
  });
  const { port } = server.address();
  return { url: `http://127.0.0.1:${port}`, server };
};

let siteUrl = op('site', '').replace(/\/$/, '');
let localServer = null;

if (!siteUrl) {
  const srv = await subirDist();
  siteUrl = srv.url;
  localServer = srv.server;
  console.log(`Conferindo build local em ${siteUrl} (modo: ${MODO})`);
} else {
  console.log(`Conferindo ${siteUrl} (modo: ${MODO})`);
}

const falhas = [];
const avisos = [];
let checagens = 0;

const registrar = (motor, rota, tam, motivo) => {
  falhas.push({ motor, rota, tam, motivo });
};

try {
  for (const nomeMotor of MOTORES) {
    const tipo = MOTORES_MAP[nomeMotor];
    if (!tipo) {
      registrar(nomeMotor, '-', '-', 'Motor desconhecido');
      continue;
    }

    const browser = await tipo.launch();

    // 1. Auditoria estrutural e visual nas 18 rotas x 8 tamanhos
    const filaTamanhos = [...TAMANHOS];
    const trabalhadores = Array.from({ length: Math.min(4, filaTamanhos.length) }, async () => {
      for (let tam; (tam = filaTamanhos.shift()); ) {
        const [W, H] = tam;
        const labelTam = `${W}x${H}`;
        const ctx = await browser.newContext({
          viewport: { width: W, height: H },
          locale: 'pt-BR',
          timezoneId: 'America/Sao_Paulo',
          reducedMotion: 'reduce',
          isMobile: nomeMotor !== 'firefox' && W < 900,
          hasTouch: W < 900,
        });
        const page = await ctx.newPage();
        let errosConsole = [];
        page.on('pageerror', err => errosConsole.push(`pageerror: ${String(err)}`));
        page.on('console', msg => {
          if (msg.type() === 'error') errosConsole.push(`console.error: ${msg.text()}`);
        });

        for (const rota of ROTAS) {
          errosConsole = [];
          checagens++;
          const res = await page.goto(siteUrl + rota.path, { waitUntil: 'load' });
          if (!res || res.status() >= 400) {
            registrar(nomeMotor, rota.path, labelTam, `HTTP ${res ? res.status() : 'sem resposta'}`);
            continue;
          }
          await page.evaluate(() => document.fonts.ready);
          await page.waitForTimeout(60);

          const dados = await page.evaluate(
            ({ esperadaLang, grupo, rotasValidas, rotasServicos, modo }) => {
              const problemas = [];
              const notas = [];

              // 1. Overflow lateral
              const overflow = document.documentElement.scrollWidth - window.innerWidth;
              if (overflow > 1) {
                problemas.push(`sobra lateral de ${overflow}px (scrollWidth=${document.documentElement.scrollWidth}, innerWidth=${window.innerWidth})`);
              }

              // 2. Idioma no <html>
              const langAtual = document.documentElement.lang;
              if (langAtual !== esperadaLang) {
                problemas.push(`lang="${langAtual}", esperado "${esperadaLang}"`);
              }

              // 3. Exatamente um <h1>
              const h1s = document.querySelectorAll('h1');
              if (h1s.length !== 1) {
                problemas.push(`encontrados ${h1s.length} elementos <h1> (esperado 1)`);
              } else if (!h1s[0].textContent?.trim()) {
                problemas.push('<h1> vazio');
              }

              // 4. Imagens quebradas ou sem atributo alt
              for (const img of document.querySelectorAll('img')) {
                if (!img.hasAttribute('alt')) {
                  problemas.push(`imagem sem atributo alt: ${img.getAttribute('src')}`);
                }
                const visivel = img.offsetParent !== null;
                if (visivel && (!img.complete || img.naturalWidth === 0)) {
                  problemas.push(`imagem quebrada: ${img.getAttribute('src')}`);
                }
              }

              // 5. Links internos válidos e barra final
              let temPlaceholderZap = false;
              for (const a of document.querySelectorAll('a[href]')) {
                const raw = a.getAttribute('href') || '';
                if (raw === '#whatsapp') {
                  temPlaceholderZap = true;
                  continue;
                }
                if (raw.startsWith('#') || raw.startsWith('mailto:') || raw.startsWith('tel:')) continue;
                if (/^https?:\/\//i.test(raw)) continue;

                const url = new URL(raw, location.origin);
                if (url.origin === location.origin) {
                  if (url.pathname.startsWith('/documentos/')) continue;
                  if (!url.pathname.endsWith('/')) {
                    problemas.push(`link interno sem barra final: ${raw}`);
                  } else if (!rotasValidas.includes(url.pathname)) {
                    problemas.push(`link interno quebrado: ${raw}`);
                  }
                  if (grupo === 'p' && rotasServicos.includes(url.pathname)) {
                    problemas.push(`página de Projetos aponta para serviço: ${raw}`);
                  }
                }
              }

              if (temPlaceholderZap) {
                if (modo === 'publicacao') {
                  problemas.push('WhatsApp de serviços ainda está com placeholder #whatsapp');
                } else {
                  notas.push('WhatsApp de serviços em modo placeholder (#whatsapp)');
                }
              }

              // 6. Travessão longo (—) e textos pendentes
              const texto = document.body.innerText || '';
              if (texto.includes('\u2014')) {
                problemas.push('travessão longo (—) encontrado no texto');
              }
              const proibidos = [
                /\bTODO\b/,
                /\bFIXME\b/,
                /\bTBD\b/,
                /Lorem ipsum/i,
                /No site, abre/i,
                /O inglês entra depois/i,
              ];
              for (const re of proibidos) {
                if (re.test(texto)) {
                  problemas.push(`texto pendente ou de protótipo encontrado: ${re}`);
                }
              }

              // 7. Itens exclusivos do protótipo
              const seletoresProto = ['#vercel', '#vercel2', '#voltar', '.rv', '.tel', '.mini', '[data-fora]', '[data-en]', 'meta[name="claude:search"]'];
              for (const sel of seletoresProto) {
                if (document.querySelector(sel)) {
                  problemas.push(`item exclusivo do protótipo presente: ${sel}`);
                }
              }
              if (/protótipo/i.test(document.title)) {
                problemas.push(`título contém "protótipo": ${document.title}`);
              }
              if ('proto' in window) {
                problemas.push('objeto global window.proto presente');
              }

              // 8. Separação de mão única em Projetos
              if (grupo === 'p') {
                if (/Quero um site assim|I want a site like this|Prisoli Tech/i.test(texto)) {
                  problemas.push('página de Projetos cita serviço ou Prisoli Tech');
                }
                const zap = document.querySelector('#zap');
                if (zap && getComputedStyle(zap).display !== 'none') {
                  problemas.push('botão fixo #zap visível em página de Projetos');
                }
              }

              return { problemas, notas };
            },
            {
              esperadaLang: rota.lang,
              grupo: rota.grupo,
              rotasValidas: [...ROTAS_VALIDAS],
              rotasServicos: [...ROTAS_SERVICOS],
              modo: MODO,
            }
          );

          for (const err of errosConsole) {
            registrar(nomeMotor, rota.path, labelTam, err);
          }
          for (const p of dados.problemas) {
            registrar(nomeMotor, rota.path, labelTam, p);
          }
          for (const n of dados.notas) {
            if (!avisos.includes(n)) avisos.push(n);
          }
        }

        await ctx.close();
      }
    });

    await Promise.all(trabalhadores);

    // 2. Checagem funcional de idioma (apenas uma vez por motor)
    {
      // Navegador em inglês sem escolha salva -> redireciona / para /en/
      const ctxEn = await browser.newContext({ locale: 'en-US', reducedMotion: 'reduce' });
      const pEn = await ctxEn.newPage();
      await pEn.goto(siteUrl + '/', { waitUntil: 'load' });
      if (new URL(pEn.url()).pathname !== '/en/') {
        registrar(nomeMotor, '/', 'i18n', `navegador en-US não redirecionou para /en/ (ficou em ${pEn.url()})`);
      }
      await ctxEn.close();

      // Robô de busca em inglês -> NÃO redireciona /
      const ctxBot = await browser.newContext({
        locale: 'en-US',
        userAgent: 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
        reducedMotion: 'reduce',
      });
      const pBot = await ctxBot.newPage();
      await pBot.goto(siteUrl + '/', { waitUntil: 'load' });
      if (new URL(pBot.url()).pathname !== '/') {
        registrar(nomeMotor, '/', 'i18n-bot', `Googlebot foi redirecionado indevidamente para ${pBot.url()}`);
      }
      await ctxBot.close();

      // App do LinkedIn em inglês -> redireciona (não está bloqueado na regex de bot)
      const ctxLi = await browser.newContext({
        locale: 'en-US',
        userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) LinkedInApp',
        reducedMotion: 'reduce',
      });
      const pLi = await ctxLi.newPage();
      await pLi.goto(siteUrl + '/', { waitUntil: 'load' });
      if (new URL(pLi.url()).pathname !== '/en/') {
        registrar(nomeMotor, '/', 'i18n-linkedin', `LinkedInApp en-US não redirecionou para /en/ (ficou em ${pLi.url()})`);
      }
      await ctxLi.close();

      // Link direto /en/ em navegador PT-BR -> permanece em /en/
      const ctxPt = await browser.newContext({ locale: 'pt-BR', reducedMotion: 'reduce' });
      const pPt = await ctxPt.newPage();
      await pPt.goto(siteUrl + '/en/', { waitUntil: 'load' });
      if (new URL(pPt.url()).pathname !== '/en/') {
        registrar(nomeMotor, '/en/', 'i18n-direto', `link direto /en/ redirecionou indevidamente para ${pPt.url()}`);
      }
      await ctxPt.close();
    }

    await browser.close();
    console.log(`${nomeMotor}: conferido (${ROTAS.length} rotas x ${TAMANHOS.length} tamanhos + i18n)`);
  }
} finally {
  localServer?.close();
}

for (const a of avisos) {
  console.log(`AVISO: ${a}`);
}

if (falhas.length) {
  console.error(`\nREPROVADO: ${falhas.length} problema(s) em ${checagens} verificações.`);
  for (const f of falhas.slice(0, 40)) {
    console.error(`- [${f.motor}] ${f.rota} (${f.tam}): ${f.motivo}`);
  }
  process.exit(1);
}

console.log(`\nAPROVADO: ${checagens} verificações sem erros (${MOTORES.join(', ')}).`);
