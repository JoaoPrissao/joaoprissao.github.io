// Compara o site com o protótipo aprovado e reprova qualquer diferença que o João não aprovou.
//
// Uso:
//   node comparar.mjs --prototipo "<pasta design/prototipo>" --site http://localhost:4321
// Opções:
//   --paginas inicio,video      só estas páginas        --tamanhos 1525x682,390x844   só estes tamanhos
//   --saida comparacao          onde gravar o relatório --aprovadas diferencas-aprovadas.json
//   --rotas rotas.json          endereços diferentes dos padrões
//   --secao s-prog              só uma seção, de uma página só: para conferir enquanto o resto da página ainda não existe.
//                               Alinha a seção nos dois lados e compara só o que está dentro dela, sem os botões fixos; a bola
//                               entra quando pousa nela. Não confere a altura da página nem a saudação e a cortina, então não
//                               substitui a comparação da página inteira.
//
// Precisa de @playwright/test, pixelmatch e pngjs, instalados no site. As peças do site têm que manter os ids e as classes do protótipo.
// No protótipo as nove páginas estão no mesmo documento: toda peça é procurada só na página visível
// (main:not([hidden])) ou fora de qualquer main (topo, menu, bola, botão fixo). No site, cada página é um documento.
// Entre as peças achadas vale a primeira que está na tela: o menu do protótipo tem as listas de Serviços e de Projetos,
// uma delas com display: none, e o site só escreve a da própria página.
//
// Saída: 0 igual, 1 reprovado, 2 não deu para comparar (protótipo alterado, site fora do ar ou erro do próprio comparador).
//
// O que ele confere, nas duas páginas lado a lado, no mesmo navegador:
//   1. o protótipo não foi alterado (gabarito.json);
//   2. a altura de cada página e a imagem da tela em cada ponto da rolagem;
//   3. os estados abertos: menu, listas, filtro, frase, planos e sistemas;
//   4. fonte, cor, medidas e transições das peças principais e de uma peça de cada tipo que há na página (a imagem sozinha
//      não acusa um cinza um pouco diferente);
//   5. os textos, palavra por palavra;
//   6. a duração e a curva da saudação e da cortina;
//   7. o ritmo do que anda sozinho (RITMOS): as telas são comparadas com movimento reduzido e não mostrariam uma faixa parada.
// Diferença aprovada entra em diferencas-aprovadas.json, só depois do OK do João:
//   [{ "pagina": "projetos", "trecho": "footer .como", "palavras": ["Como", "foi", "feito"], "motivo": "…", "ok": "19/12/2026" }]
// O relatório (index.html) mostra protótipo, site e diferença lado a lado.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const quebrou = e => { console.error('\nNÃO DEU PARA COMPARAR (não é aprovação nem reprovação):', e?.message || e); process.exit(2); };
process.on('uncaughtException', quebrou); process.on('unhandledRejection', quebrou);

// os pacotes vêm da pasta do site, de onde o comando é chamado: assim este arquivo roda de qualquer lugar
const doSite = createRequire(resolve('package.json')), pacote = n => import(pathToFileURL(doSite.resolve(n)).href);
const [{ chromium }, { default: pixelmatch }, { PNG }] = await Promise.all(['@playwright/test', 'pixelmatch', 'pngjs'].map(pacote)).then(l => l.map(m => ({ ...m.default, ...m })));

const op = (n, padrao) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : padrao; };
const PROTO = resolve(op('prototipo', process.env.PROTOTIPO || '')), SITE = op('site', 'http://localhost:4321').replace(/\/$/, ''), SAIDA = resolve(op('saida', 'comparacao'));
const APROV = op('aprovadas', 'diferencas-aprovadas.json'), aprovadas = existsSync(APROV) ? JSON.parse(readFileSync(APROV, 'utf8')) : [];
const ROTAS = { inicio: '/', programacao: '/programacao/', ingles: '/ingles/', video: '/video/', projetos: '/projetos/', gerezin: '/projetos/gerezin-crm/', nextm: '/projetos/nextm/', grifo: '/projetos/grifo-lab/', monitor: '/projetos/monitor-de-ruido/', ...(op('rotas') ? JSON.parse(readFileSync(op('rotas'), 'utf8')) : {}) };
const PAGINAS = op('paginas', Object.keys(ROTAS).join(',')).split(','), TAMANHOS = op('tamanhos', '1525x682,1440x900,1920x953,1211x757,1024x768,820x1180,390x844,360x740').split(',').map(t => t.split('x').map(Number));
const SECAO = op('secao') && '#' + op('secao').replace(/^#/, ''); if (SECAO && PAGINAS.length !== 1) quebrou('--secao pede uma página só em --paginas');
const LIMITE = 0.005, LIMITE_IMG = 1; // % da tela que ainda conta como igual: fora das imagens e dentro delas (o site comprime as imagens de novo)
const AGORA = new Date('2026-12-19T12:00:00-03:00'); // a mesma hora nos dois lados

// estados que só aparecem com um clique: [página, nome, cliques, onde olhar]
const ESTADOS = [
  ['inicio', 'menu aberto', ['#menu'], null, 1], ['projetos', 'menu aberto', ['#menu'], null, 1],
  ['inicio', 'lista aberta', ['#t-grifo .rh'], '#s-trab'], ['programacao', 'segundo sistema', ['#troca'], '#p-abre'], ['programacao', 'quarto sistema', ['#troca', '#troca', '#troca'], '#p-abre'],
  ['ingles', 'frase certa', ['[data-op="have worked"]'], '#i-abre'], ['ingles', 'frase errada', ['[data-op="worked"]'], '#i-abre'], ['ingles', 'outro plano', ['[data-pl="12"]'], '#i-planos'],
  ['projetos', 'card aberto', ['#cards .rx:nth-child(2) .rh'], '#cards'], ['projetos', 'por área', ['[data-ver="area"]', '[data-fa="2"]'], '#pj-topo']
];
// o que anda sozinho: [página, seção, nome, tipo, peça, segundos, onde clicar antes, até aparecer o quê]
//   anda: px por segundo de cada peça; muda: em que momento muda a quantidade ou a posição das peças com .on; balanca: quanto varia a altura da primeira
const RITMOS = [
  ['inicio', '#abertura', 'faixas de imagens', 'anda', '[data-mq]', 2], ['inicio', '#s-vid', 'cursor da linha do tempo', 'anda', '#tempo .ag', 2],
  ['programacao', '#p-abre', 'troca de sistema', 'muda', '#entra>div', 11], ['programacao', '#p-abre', 'barras de som', 'balanca', '.som u', 2, '#troca', '#entra>div:nth-child(4).on'],
  ['programacao', '#p-zap', 'mensagens da conversa', 'muda', '#chat p', 6]
];
// peças em que também se comparam os valores
const PECAS = ['body', 'h1', 'h2', '.rt', '.pq', '.le', '.tx', '.lg svg', '.nv nav a', '.nv sup', '.bt', '.nb', '.mn', '.zp', '.pnl', '.pnl a', '#bola i', '#bola span', '.rh', '.rp', '.ry', '.pl', '.tela', 'mark', '.ce [data-mail]', 'footer', 'footer small', '.ml>span', '.su', '.pn img', '.ps li', '.tb button', '.cd'];
const PROPS = ['font-family', 'font-size', 'font-weight', 'line-height', 'letter-spacing', 'color', 'background-color', 'border-radius', 'box-shadow', 'transition-property', 'transition-duration', 'transition-timing-function', 'transition-delay', 'animation-duration'];

if (!existsSync(join(PROTO, 'index.html'))) { console.error('Não achei o protótipo em', PROTO); process.exit(2); }
const gab = join(PROTO, 'gabarito.json');
if (existsSync(gab)) {
  const ruins = Object.entries(JSON.parse(readFileSync(gab, 'utf8'))).filter(([f, h]) => !existsSync(join(PROTO, f)) || createHash('sha256').update(readFileSync(join(PROTO, f))).digest('hex') !== h).map(([f]) => f);
  if (ruins.length) { console.error('O PROTÓTIPO FOI ALTERADO. Pare e avise o João. Arquivos:', ruins.join(', ')); process.exit(2); }
}
rmSync(SAIDA, { recursive: true, force: true }); mkdirSync(SAIDA, { recursive: true });

const nav = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--allow-file-access-from-files'] });
const achados = []; let total = 0, piorIgual = 0;
const urls = p => [pathToFileURL(join(PROTO, 'index.html')).href + '#' + p, SITE + ROTAS[p]];
const contexto = async (W, H, calmo, gravar) => {
  const c = await nav.newContext({ viewport: { width: W, height: H }, locale: 'pt-BR', timezoneId: 'America/Sao_Paulo', reducedMotion: calmo ? 'reduce' : 'no-preference', isMobile: W < 900, hasTouch: W < 900, deviceScaleFactor: 1 });
  await c.addInitScript(() => { window.__achar = s => { const m = [...document.querySelectorAll(`main:not([hidden]) ${s}`)], l = m.length ? m : [...document.querySelectorAll(s)].filter(e => !e.closest('main')); return l.find(e => e.getClientRects().length) || l[0]; }; });
  if (gravar) await c.addInitScript(() => { const o = Element.prototype.animate; Element.prototype.animate = function (k, t) { try { const l = JSON.parse(sessionStorage.getItem('__mov') || '[]'); l.push([t?.duration, t?.easing || 'linear', JSON.stringify(k)]); sessionStorage.setItem('__mov', JSON.stringify(l)); } catch {} return o.call(this, k, t); }; });
  return c;
};
const abrir = async (c, url, proto) => { const g = await c.newPage(); g.erros = []; g.on('pageerror', e => g.erros.push(String(e))); g.on('console', m => m.type() === 'error' && g.erros.push(m.text())); await g.clock.setFixedTime(AGORA); const r = await g.goto(url); if (r && r.status() >= 400) g.erros.push('resposta ' + r.status()); if (proto) await g.addStyleTag({ content: '.rv,.so3{display:none!important}' }); await g.evaluate(() => document.fonts.ready); await g.waitForTimeout(1200); return g; }; // 1,2 s: a bola espera 0,9 s antes de ir para o botão da Programação
const pronta = g => g.evaluate(async () => { await Promise.all([...document.images].filter(i => { const r = i.getBoundingClientRect(); return r.width && r.bottom > -200 && r.top < innerHeight + 200; }).map(i => i.complete ? i.decode().catch(() => {}) : new Promise(r => { i.onload = i.onerror = r; setTimeout(r, 4000); }))); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); });
const rolar = async (gs, ...ys) => { for (const [i, g] of gs.entries()) await g.evaluate(v => scrollTo(0, v), ys[i] ?? ys[0]); await gs[0].waitForTimeout(160); for (const g of gs) await pronta(g); };
const pintar = (ims, rs) => { for (const r of rs) for (const im of ims) for (let y = Math.max(0, r[1] | 0); y < Math.min(im.height, r[3]); y++) for (let x = Math.max(0, r[0] | 0); x < Math.min(im.width, r[2]); x++) im.data.fill(128, (y * im.width + x) * 4, (y * im.width + x) * 4 + 3); };
const caixa = g => g.evaluate(s => { const r = __achar(s)?.getBoundingClientRect(); return r && { topo: r.top + scrollY, alto: r.height, cima: Math.max(0, Math.ceil(r.top)), baixo: Math.min(innerHeight, Math.floor(r.bottom)) }; }, SECAO); // sem as fileiras de pixels que a seção divide com a vizinha
const foto = async (gs, pagina, W, H, nome) => {
  const cs = SECAO ? await Promise.all(gs.map(caixa)) : [], alto = Math.min(...cs.map(c => c.baixo - c.cima)); if (SECAO && alto < 1) return;
  if (SECAO) { // a bola só entra na foto quando, no protótipo, ela está dentro da seção: fora disso ela pousa em peças de seções que o site ainda não tem
    const nela = await gs[0].evaluate(s => { const b = document.querySelector('#bola i').getBoundingClientRect(), y = b.top + b.height / 2, r = __achar(s).getBoundingClientRect(); return b.width > 1 && y >= r.top && y <= r.bottom; }, SECAO);
    for (const g of gs) await g.evaluate(v => document.documentElement.classList.toggle('sem-bola', v), !nela);
  }
  const [a, b] = (await Promise.all(gs.map((g, i) => g.screenshot({ animations: 'disabled', clip: SECAO ? { x: 0, y: cs[i].cima, width: W, height: alto } : undefined })))).map(x => PNG.sync.read(x)), sobe = SECAO ? cs[1].cima : 0; total++;
  for (const m of aprovadas.filter(m => m.pagina === pagina && m.trecho)) for (const r of await gs[1].$$eval(m.trecho, es => es.map(e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }))) pintar([a, b], [[r[0], r[1] - sobe, r[2], r[3] - sobe]]);
  const d = new PNG({ width: a.width, height: a.height }), area = a.width * a.height, ni = pixelmatch(a.data, b.data, d.data, a.width, a.height, { threshold: .35 }) / area * 100;
  const [a2, b2] = [a, b].map(im => { const c = new PNG({ width: im.width, height: im.height }); im.data.copy(c.data); return c; });
  pintar([a2, b2], await gs[1].$$eval('img', es => es.filter(e => e.offsetParent).map(e => { const r = e.getBoundingClientRect(); return [r.left - 1, r.top - 1, r.right + 1, r.bottom + 1]; })).then(l => l.map(r => [r[0], r[1] - sobe, r[2], r[3] - sobe])));
  const d2 = ni > LIMITE_IMG ? new PNG({ width: a.width, height: a.height }) : d, n2 = pixelmatch(a2.data, b2.data, d2.data, a.width, a.height, { threshold: .1 }) / area * 100, n = Math.max(n2, ni > LIMITE_IMG ? ni : 0);
  if (n2 <= LIMITE && ni <= LIMITE_IMG) { piorIgual = Math.max(piorIgual, n2); return; }
  const j = new PNG({ width: a.width * 3 + 20, height: a.height, fill: true }); [a, b, d].forEach((im, i) => PNG.bitblt(im, j, 0, 0, im.width, im.height, i * (a.width + 10), 0));
  const arq = `${pagina}-${W}x${H}-${achados.length}.png`; writeFileSync(join(SAIDA, arq), PNG.sync.write(j)); achados.push({ pagina, tamanho: `${W}x${H}`, onde: nome, quanto: n.toFixed(2) + '% da tela', arq });
};
const palavras = g => g.evaluate(s => { const n = {}; for (const w of (s ? __achar(s) : document.body).innerText.replace(/[\u200b\s]+/g, ' ').trim().split(' ')) n[w] = (n[w] || 0) + 1; return n; }, SECAO);
// uma peça de cada tipo: as classes dela, sem as que só marcam estado, ou "a classe de fora + a etiqueta" quando ela não tem classe
const tipos = g => g.evaluate(s => {
  const estado = /^(on|ja|vi|su|am|voz|vi2|es2|gr1|gr2)$/, sel = e => { const c = [...e.classList].filter(x => !estado.test(x)); return c.length ? '.' + c.map(CSS.escape).join('.') : e.id ? '#' + CSS.escape(e.id) : ''; }, n = new Set();
  for (const e of (s ? __achar(s) : document.querySelector('main:not([hidden])')).querySelectorAll('*:not(svg *):not(br)')) { let q = sel(e); if (!q) { let f = e.parentElement; while (f && !sel(f)) f = f.parentElement; q = `${f ? sel(f) : ''} ${/^(A|BUTTON)$/.test(e.tagName) ? ':is(a,button)' : e.localName}`; } n.add(q.trim()); }
  return [...n];
}, SECAO);
const valores = (g, pecas) => g.evaluate(([ps, pr, sec]) => { const dentro = s => { const l = [...__achar(sec).querySelectorAll(s)]; return l.find(e => e.getClientRects().length) || l[0]; }; return ps.map(s => { const e = sec ? dentro(s) : __achar(s); if (!e) return null; const c = getComputedStyle(e); return pr.map(p => c.getPropertyValue(p)); }); }, [pecas, PROPS, SECAO]);

for (const [W, H] of TAMANHOS) {
  const fila = [...PAGINAS]; // três páginas por vez
  await Promise.all(Array.from({ length: 3 }, async () => { for (let p; (p = fila.shift());) {
    const c = [await contexto(W, H, true), await contexto(W, H, true)], u = urls(p), gs = await Promise.all([abrir(c[0], u[0], true), abrir(c[1], u[1])]);
    const cs = SECAO ? await Promise.all(gs.map(caixa)) : null;
    if (cs && !cs[0]) throw new Error(`não achei ${SECAO} em ${p} no protótipo`);
    if (cs && !cs[1]) { achados.push({ pagina: p, tamanho: `${W}x${H}`, onde: SECAO, quanto: 'a seção não existe no site' }); for (const x of c) await x.close(); continue; }
    if (cs) { // enquanto o resto da página não existe: botões fixos fora da foto, contato longe (a não ser que ele venha logo depois no protótipo) e a mesma fração de pixel
      const longe = await gs[0].evaluate(s => { const e = __achar(s); return !e.matches('.co') && !e.nextElementSibling?.matches('.co'); }, SECAO), falta = (((cs[0].topo - cs[1].topo) % 1) + 1) % 1;
      for (const [i, g] of gs.entries()) await g.addStyleTag({ content: `#menu,#zap,#aviso,.sem-bola #bola{visibility:hidden!important}${i ? `html{padding-top:${falta}px!important}${longe ? 'main .co{margin-top:200vh!important}' : ''}` : ''}` });
      await gs[1].evaluate(() => dispatchEvent(new Event('resize'))); await gs[1].waitForTimeout(400); cs[1] = await caixa(gs[1]);
      await rolar(gs, ...cs.map(x => x.topo)); await gs[0].waitForTimeout(300); // os valores e os textos são lidos com a seção na tela, nos dois lados
    }
    const hs = cs ? cs.map(x => Math.round(x.alto)) : await Promise.all(gs.map(g => g.evaluate(() => document.documentElement.scrollHeight)));
    if (Math.abs(hs[0] - hs[1]) > 2) achados.push({ pagina: p, tamanho: `${W}x${H}`, onde: cs ? 'altura da seção' : 'altura da página', quanto: `${hs[0]} px no protótipo, ${hs[1]} px no site` });
    const pecas = [...new Set([...PECAS, ...await tipos(gs[0])])], vs = await Promise.all(gs.map(g => valores(g, pecas))); pecas.forEach((s, i) => { const [x, y] = [vs[0][i], vs[1][i]]; if (!x) return; if (!y) { achados.push({ pagina: p, tamanho: `${W}x${H}`, onde: s, quanto: 'não existe no site' }); return; } PROPS.forEach((n, k) => { if (x[k] !== y[k]) achados.push({ pagina: p, tamanho: `${W}x${H}`, onde: s, quanto: `${n}: ${x[k]} no protótipo, ${y[k]} no site` }); }); });
    const tx = await Promise.all(gs.map(palavras)), dif = [...new Set([...Object.keys(tx[0]), ...Object.keys(tx[1])])].filter(w => (tx[0][w] || 0) !== (tx[1][w] || 0) && !aprovadas.some(m => m.pagina === p && (m.palavras || []).includes(w)));
    if (dif.length) achados.push({ pagina: p, tamanho: `${W}x${H}`, onde: 'texto', quanto: dif.slice(0, 14).map(w => `"${w}" ${tx[0][w] || 0}x no protótipo e ${tx[1][w] || 0}x no site`).join('; ') });
    const pontos = []; if (!cs) for (let y = 0; y < hs[0]; y += Math.round(H * .8)) pontos.push(y);
    else { for (let k = -3, ate = Math.max(0, hs[0] - H), y; (y = Math.round(k * H / 4)) < ate; k++) if (cs.every(x => x.topo + y >= 0)) pontos.push(y); pontos.push(Math.max(0, hs[0] - H)); } // na seção, de quarto em quarto de tela: da entrada dela, por baixo, até ela terminar no pé da tela
    for (const y of new Set(pontos)) { await rolar(gs, ...(cs ? cs.map(x => x.topo + y) : [y])); await foto(gs, p, W, H, cs ? y < 0 ? `seção entrando na tela, ${-y} px antes de chegar ao topo` : `rolagem em ${y} px da seção` : `rolagem em ${y} px`); }
    for (const [q, nome, cliques, onde, meio] of ESTADOS.filter(e => e[0] === p && (!SECAO || e[3] === SECAO))) {
      for (const g of gs) { await g.evaluate(([s, m]) => { const e = s && __achar(s); scrollTo(0, e ? e.getBoundingClientRect().top + scrollY - 20 : m ? innerHeight : 0); }, [onde, meio]); await g.waitForTimeout(260);
        for (const s of cliques) { const ok = await g.evaluate(s => { const e = __achar(s); if (e) e.click(); return !!e; }, s); if (!ok && g === gs[1]) achados.push({ pagina: p, tamanho: `${W}x${H}`, onde: nome, quanto: `não achei ${s} no site` }); await g.waitForTimeout(120); } await g.waitForTimeout(700); await pronta(g); }
      await foto(gs, p, W, H, nome); for (const g of gs) await g.keyboard.press('Escape'); await gs[0].waitForTimeout(300);
    }
    if (gs[1].erros.length) achados.push({ pagina: p, tamanho: `${W}x${H}`, onde: 'erro no console', quanto: [...new Set(gs[1].erros)].slice(0, 3).join(' | ') });
    for (const x of c) await x.close();
  } }));
  console.log(`${W}x${H}: ${achados.length ? achados.length + ' diferença(s) até aqui' : 'igual'}`);
}
// saudação e cortina, com movimento: do Início para a Programação, e de Projetos para a Gerezin
for (const [de, alvo] of [['inicio', '.nv nav a'], ['projetos', '#destaques a']]) {
  if (SECAO || !PAGINAS.includes(de)) continue; const r = [];
  for (const i of [0, 1]) { const c = await contexto(1525, 682, false, true), g = await abrir(c, urls(de)[i], !i); await g.waitForTimeout(3000); const ok = await g.evaluate(s => { const e = __achar(s); if (e) e.click(); return !!e; }, alvo); if (!ok && !i) throw new Error(`não achei ${alvo} no protótipo`); await g.waitForTimeout(ok ? 3200 : 0); r.push(ok ? JSON.parse(await g.evaluate(() => sessionStorage.getItem('__mov') || '[]')) : null); await c.close(); }
  if (!r[1]) { achados.push({ pagina: de, tamanho: '1525x682', onde: 'tempos da saudação e da cortina', quanto: `não achei ${alvo} no site` }); continue; }
  const t = l => l.map(m => `${m[0]} ms, ${m[1]}`).join(' > '); if (t(r[0]) !== t(r[1])) achados.push({ pagina: de, tamanho: '1525x682', onde: 'tempos da saudação e da cortina', quanto: `protótipo: ${t(r[0])}. Site: ${t(r[1])}` });
}
// o que anda sozinho, com o relógio da página na mão: 100 ms de cada vez, igual nos dois lados
for (const [p, sec, nome, tipo, peca, seg, clicar, ate] of RITMOS) {
  if (!PAGINAS.includes(p) || (SECAO && sec !== SECAO)) continue;
  const ler = await Promise.all([0, 1].map(async i => {
    const c = await contexto(1525, 682, false), g = await c.newPage(); await g.clock.install({ time: AGORA }); await g.addInitScript(() => sessionStorage.setItem('jvp-oi', '1')); await g.goto(urls(p)[i]); await g.waitForTimeout(2500);
    await g.clock.pauseAt(new Date(+AGORA + 60000)); if (!await g.evaluate(s => { const e = __achar(s); if (e) scrollTo(0, e.getBoundingClientRect().top + scrollY); return !!e; }, sec)) { await c.close(); return null; } await g.waitForTimeout(500);
    for (let k = 0; clicar && k < 8 && !await g.evaluate(s => !!__achar(s), ate); k++) { await g.evaluate(s => __achar(s)?.click(), clicar); await g.clock.runFor(100); }
    const l = []; for (let k = 0; k <= seg * 10; k++) { l.push(await g.evaluate(([s, t]) => [...document.querySelectorAll(`main:not([hidden]) ${s}`)].map(e => t === 'muda' ? +e.classList.contains('on') : new DOMMatrix(getComputedStyle(e).transform)[t === 'anda' ? 'e' : 'd']), [peca, tipo])); await g.clock.runFor(100); }
    await c.close(); return l;
  }));
  const meio = l => l.sort((a, b) => a - b)[l.length >> 1], resumo = l => !l ? 'a seção não existe' : !l[0].length ? `não achei ${peca}` : tipo === 'muda' ? l.flatMap((v, k) => k && String(v) !== String(l[k - 1]) ? [k / 10] : []).join(' s, ') + ' s' : l[0].map((_, j) => tipo === 'anda' ? Math.round(meio(l.slice(1).map((v, k) => (v[j] - l[k][j]) * 10))) + ' px/s' : (Math.max(...l.map(v => v[j])) - Math.min(...l.map(v => v[j]))).toFixed(2)).slice(0, tipo === 'anda' ? 9 : 1).join(', ');
  const [a, b] = ler.map(resumo), ns = s => (s.match(/-?[\d.]+/g) || []).map(Number), [x, y] = [ns(a), ns(b)];
  if (a !== b && (x.length !== y.length || x.some((v, k) => Math.abs(v - y[k]) > ({ muda: .15, anda: Math.max(1, Math.abs(v) * .02), balanca: .04 })[tipo]))) achados.push({ pagina: p, tamanho: '1525x682', onde: `ritmo: ${nome}`, quanto: `${a} no protótipo, ${b} no site` });
  if (process.env.VER_RITMOS) console.log(nome, '|', a, '|', b);
}
await nav.close();

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
writeFileSync(join(SAIDA, 'resultado.json'), JSON.stringify({ site: SITE, telas: total, achados, aprovadas }, null, 2));
writeFileSync(join(SAIDA, 'index.html'), `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Site e protótipo</title><style>body{font:16px/1.5 system-ui;margin:32px;background:#EDEDEA;color:#121212}img{width:100%;display:block;margin:8px 0 40px}h2{font-weight:400;margin:32px 0 4px}</style><h1 style="font-weight:400">${achados.length ? `${achados.length} diferença(s) sem aprovação` : 'O site está igual ao protótipo'}</h1><p>${total} telas comparadas. Em cada imagem: protótipo, site e diferença.</p>${achados.map(a => `<h2>${esc(a.pagina)}, ${a.tamanho}: ${esc(a.onde)}</h2><p>${esc(a.quanto)}</p>${a.arq ? `<a href="${a.arq}"><img src="${a.arq}" alt=""></a>` : ''}`).join('')}</html>`);
console.log(achados.length ? `\nREPROVADO: ${achados.length} diferença(s). Veja ${join(SAIDA, 'index.html')}` : `\nIGUAL: ${total} telas comparadas (maior variação: ${piorIgual.toFixed(3)}% da tela).`);
for (const a of achados.slice(0, 25)) console.log(`- ${a.pagina} ${a.tamanho}, ${a.onde}: ${a.quanto}`);
process.exit(achados.length ? 1 : 0);
