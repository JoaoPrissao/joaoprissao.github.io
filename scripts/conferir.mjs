// Auditoria automatizada do site nos 8 tamanhos e nos 3 motores (Chromium, Firefox e WebKit).
//
// Uso:
//   node scripts/conferir.mjs
//   node scripts/conferir.mjs --site http://localhost:4321
//   node scripts/conferir.mjs --motores chromium --tamanhos 1525x682,390x844
//   node scripts/conferir.mjs --modo publicacao
//
// Este arquivo é cópia idêntica de design/ferramentas/conferir.mjs. Quem constrói o site não o edita.
// Saída: 0 aprovado, 1 reprovado, 2 não deu para conferir (falta o build ou a própria conferência quebrou).
import { chromium, firefox, webkit } from '@playwright/test';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, resolve } from 'node:path';

const quebrou = (e) => {
  console.error('\nNÃO DEU PARA CONFERIR (não é aprovação nem reprovação):', e?.message || e);
  process.exit(2);
};
process.on('uncaughtException', quebrou);
process.on('unhandledRejection', quebrou);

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

// O número dos recrutadores sai do próprio site: se ele mudar, a conferência acompanha.
const contatos = readFileSync(resolve('src/dados/contatos.ts'), 'utf8');
const numeroProjetos = (contatos.match(/WHATSAPP_PROJETOS\s*=\s*'(\d{9,})'/) || [])[1];
if (!numeroProjetos) throw new Error('Não achei WHATSAPP_PROJETOS em src/dados/contatos.ts.');
const NUMERO_PROJETOS = `${numeroProjetos.slice(-9, -4)}[-\\s]?${numeroProjetos.slice(-4)}`;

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
            ({ esperadaLang, grupo, rotasValidas, rotasServicos, modo, numeroProjetos }) => {
              const reNumero = new RegExp(numeroProjetos);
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

              // 5. Links internos válidos, âncoras e barra final
              let temPlaceholderZap = false;
              const paginaBaseProvisoria = !!document.querySelector('.pg-base');
              for (const a of document.querySelectorAll('a[href]')) {
                const raw = a.getAttribute('href') || '';
                if (raw === '#whatsapp') {
                  temPlaceholderZap = true;
                  continue;
                }
                if (raw.startsWith('mailto:') || raw.startsWith('tel:')) continue;
                if (raw.startsWith('#')) {
                  const idAlvo = raw.slice(1);
                  if (idAlvo && !document.getElementById(idAlvo)) {
                    problemas.push(`âncora quebrada na página: ${raw}`);
                  }
                  continue;
                }
                if (/^https?:\/\//i.test(raw)) {
                  if (grupo === 's' && reNumero.test(raw)) {
                    problemas.push(`página de serviço contém número pessoal de recrutadores: ${raw}`);
                  }
                  continue;
                }

                const url = new URL(raw, location.origin);
                if (url.origin === location.origin) {
                  if (url.pathname.startsWith('/documentos/')) continue;
                  if (!url.pathname.endsWith('/')) {
                    problemas.push(`link interno sem barra final: ${raw}`);
                  } else if (!rotasValidas.includes(url.pathname)) {
                    problemas.push(`link interno quebrado: ${raw}`);
                  }
                  if (url.pathname === location.pathname && url.hash) {
                    const idAlvo = url.hash.slice(1);
                    const pendenteEtapa4 = paginaBaseProvisoria && (idAlvo === 'pj-sobre' || idAlvo === 'pj-exp');
                    if (idAlvo && !pendenteEtapa4 && !document.getElementById(idAlvo)) {
                      problemas.push(`âncora quebrada na página: ${raw}`);
                    }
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

              // 6. Travessão longo (—) em texto, metadados e acessibilidade, e textos pendentes
              const texto = document.body.innerText || '';
              if (texto.includes('\u2014')) {
                problemas.push('travessão longo (—) encontrado no texto');
              }
              if (document.title.includes('\u2014')) {
                problemas.push(`travessão longo (—) encontrado no <title>: ${document.title}`);
              }
              const metaDesc = document.querySelector('meta[name="description"]')?.getAttribute('content') || '';
              if (metaDesc.includes('\u2014')) {
                problemas.push('travessão longo (—) encontrado em meta[name="description"]');
              }
              for (const img of document.querySelectorAll('img[alt]')) {
                if ((img.getAttribute('alt') || '').includes('\u2014')) {
                  problemas.push(`travessão longo (—) encontrado em alt de imagem: ${img.getAttribute('src')}`);
                }
              }
              for (const el of document.querySelectorAll('[aria-label]')) {
                if ((el.getAttribute('aria-label') || '').includes('\u2014')) {
                  problemas.push(`travessão longo (—) encontrado em aria-label: ${el.getAttribute('aria-label')}`);
                }
              }
              if (grupo === 's' && reNumero.test(texto)) {
                problemas.push('página de serviço expõe número de WhatsApp de recrutadores no texto');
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
              numeroProjetos: NUMERO_PROJETOS,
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

    // 3. Clique no e-mail: se dá para copiar, copia, avisa e não abre o programa de e-mail; se não dá, o mailto: segue.
    // A área de transferência é de mentira e o mailto: é segurado aqui, para a conferência não mexer em nada desta máquina.
    for (const copia of [true, false]) {
      const ctxMail = await browser.newContext({ viewport: { width: 1525, height: 682 }, locale: 'pt-BR', reducedMotion: 'reduce' });
      await ctxMail.addInitScript((copia) => {
        const falsa = copia ? { writeText: async (t) => void (window.__copiou = t) } : undefined;
        Object.defineProperty(Navigator.prototype, 'clipboard', { get: () => falsa, configurable: true });
      }, copia);
      const pMail = await ctxMail.newPage();
      for (const rota of ['/', '/projetos/', '/en/projects/']) {
        await pMail.goto(siteUrl + rota, { waitUntil: 'load' });
        await pMail.evaluate(() =>
          window.addEventListener('click', (e) => {
            window.__segurou = e.defaultPrevented;
            e.preventDefault();
          })
        );
        await pMail.locator('.ce [data-mail]').first().click();
        await pMail.waitForTimeout(120);
        const st = await pMail.evaluate(() => {
          const a = document.querySelector('.ce [data-mail]');
          const av = document.querySelector('#aviso');
          return {
            href: a?.getAttribute('href') || '',
            segurou: window.__segurou,
            copiou: window.__copiou || '',
            aviso: av?.classList.contains('on') ? av.textContent : '',
            esperado: av?.dataset.copiado || '',
          };
        });
        const ondeMail = copia ? 'e-mail' : 'e-mail-sem-copia';
        if (!st.href.startsWith('mailto:')) registrar(nomeMotor, rota, ondeMail, `o e-mail não é um link mailto: (${st.href})`);
        if (copia && st.copiou !== st.href.replace('mailto:', '')) registrar(nomeMotor, rota, ondeMail, `copiou "${st.copiou}"`);
        if (copia && (!st.aviso || st.aviso !== st.esperado)) registrar(nomeMotor, rota, ondeMail, 'o aviso de e-mail copiado não apareceu');
        if (copia && !st.segurou) registrar(nomeMotor, rota, ondeMail, 'copiou e também abriria o programa de e-mail');
        if (!copia && st.segurou) registrar(nomeMotor, rota, ondeMail, 'sem poder copiar, o clique não abre o programa de e-mail');
      }
      await ctxMail.close();
    }

    // 4. Movimento normal (saudação, Lenis, cortina, botão voltar) e modo sem JS (no Chromium)
    if (nomeMotor === 'chromium') {
      const ctxMov = await browser.newContext({
        viewport: { width: 1525, height: 682 },
        locale: 'pt-BR',
        timezoneId: 'America/Sao_Paulo',
        reducedMotion: 'no-preference',
      });
      const pMov = await ctxMov.newPage();
      const errosMov = [];
      pMov.on('pageerror', err => errosMov.push(`pageerror: ${String(err)}`));
      pMov.on('console', msg => {
        if (msg.type() === 'error') errosMov.push(`console.error: ${msg.text()}`);
      });

      await pMov.goto(siteUrl + '/', { waitUntil: 'load' });
      await pMov.waitForFunction(
        () => {
          const ct = document.querySelector('#cortina');
          return (
            ct &&
            getComputedStyle(ct).visibility === 'hidden' &&
            !document.documentElement.classList.contains('saudacao')
          );
        },
        null,
        { timeout: 5000 }
      );

      await pMov.locator('.nv nav a').first().click();
      await pMov.waitForURL('**/programacao/', { timeout: 5000 });
      await pMov.waitForFunction(
        () => {
          const ct = document.querySelector('#cortina');
          return (
            ct &&
            getComputedStyle(ct).visibility === 'hidden' &&
            !document.documentElement.classList.contains('entrando') &&
            !document.documentElement.classList.contains('saudacao')
          );
        },
        null,
        { timeout: 5000 }
      );

      await pMov.goBack({ waitUntil: 'load' });
      await pMov.waitForTimeout(350);
      const aposVoltar = await pMov.evaluate(() => {
        const ct = document.querySelector('#cortina');
        return {
          path: location.pathname,
          vis: ct ? getComputedStyle(ct).visibility : 'missing',
          saudacao: document.documentElement.classList.contains('saudacao'),
          entrando: document.documentElement.classList.contains('entrando'),
        };
      });
      if (aposVoltar.path !== '/' || aposVoltar.vis !== 'hidden' || aposVoltar.saudacao || aposVoltar.entrando) {
        registrar(nomeMotor, '/', 'movimento-voltar', `estado inválido após voltar: ${JSON.stringify(aposVoltar)}`);
      }
      for (const err of errosMov) registrar(nomeMotor, '/', 'movimento', err);
      await ctxMov.close();

      // Sem JavaScript: conteúdo principal e contato legíveis, cortina escondida
      const ctxNoJs = await browser.newContext({
        viewport: { width: 1525, height: 682 },
        javaScriptEnabled: false,
      });
      const pNoJs = await ctxNoJs.newPage();
      for (const rotaNoJs of ['/', '/projetos/']) {
        await pNoJs.goto(siteUrl + rotaNoJs, { waitUntil: 'load' });
        const stNoJs = await pNoJs.evaluate(() => {
          const h1 = document.querySelector('h1');
          const co = document.querySelector('.co');
          const ct = document.querySelector('#cortina');
          return {
            h1Texto: h1?.textContent?.trim() || '',
            h1Op: h1 ? getComputedStyle(h1).opacity : '0',
            coOp: co ? getComputedStyle(co).opacity : '0',
            ctVis: ct ? getComputedStyle(ct).visibility : 'missing',
          };
        });
        if (!stNoJs.h1Texto || stNoJs.h1Op === '0' || stNoJs.coOp === '0' || stNoJs.ctVis !== 'hidden') {
          registrar(nomeMotor, rotaNoJs, 'sem-js', `conteúdo bloqueado sem JS: ${JSON.stringify(stNoJs)}`);
        }
      }
      await ctxNoJs.close();
    }

    await browser.close();
    console.log(`${nomeMotor}: conferido (${ROTAS.length} rotas x ${TAMANHOS.length} tamanhos + i18n + e-mail${nomeMotor === 'chromium' ? ' + movimento + sem-js' : ''})`);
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
