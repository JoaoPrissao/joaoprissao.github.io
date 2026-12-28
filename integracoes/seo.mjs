import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { listarPaginas } from './paginas.mjs';

// Lê o valor de um atributo de uma tag, com aspas duplas, simples ou sem aspas.
function atributo(tag, nome) {
  const m = new RegExp(`\\s${nome}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i').exec(tag);
  return m ? decodificar(m[1] ?? m[2] ?? m[3]) : undefined;
}

function decodificar(texto) {
  return texto
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&amp;/g, '&');
}

// Tags `<meta>` do HTML como mapa `name`/`property` -> `content`.
function metas(html) {
  const mapa = new Map();
  for (const [tag] of html.matchAll(/<meta\b[^>]*>/gi)) {
    const chave = atributo(tag, 'property') ?? atributo(tag, 'name');
    const conteudo = atributo(tag, 'content');
    if (chave !== undefined && conteudo !== undefined && !mapa.has(chave)) mapa.set(chave, conteudo);
  }
  return mapa;
}

// `<link rel="alternate" hreflang>` como mapa `hreflang` -> `href`, mais a quantidade de tags.
function alternativas(html) {
  const mapa = new Map();
  let total = 0;
  for (const [tag] of html.matchAll(/<link\b[^>]*>/gi)) {
    if (atributo(tag, 'rel')?.toLowerCase() !== 'alternate') continue;
    const lingua = atributo(tag, 'hreflang');
    if (lingua === undefined) continue;
    total += 1;
    mapa.set(lingua, atributo(tag, 'href') ?? '');
  }
  return { mapa, total };
}

// Título aprovado da 404 em inglês (src/i18n/en.ts), com o apóstrofo curvo.
const TITULO_404_EN = 'This page doesn’t exist.';

const chaveAlternativas = (mapa) => JSON.stringify([...mapa.entries()].sort());

export function guardaSeo({ site, parcial }) {
  return {
    name: 'guarda-seo',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const raiz = path.resolve(fileURLToPath(dir));
        const todas = await listarPaginas(dir);
        const paginas = todas.filter((p) => p.rota !== '/404.html');
        const porRota = new Map(paginas.map((p) => [p.rota, p]));
        const problemas = [];

        for (const { rota, html } of paginas) {
          const falha = (texto) => problemas.push(`${rota}: ${texto}`);
          const ingles = rota.startsWith('/en/');
          const m = metas(html);

          // 1. Idioma do documento.
          const lang = atributo(/<html\b[^>]*>/i.exec(html)?.[0] ?? '', 'lang');
          const langEsperado = ingles ? 'en' : 'pt-BR';
          if (lang !== langEsperado) falha(`<html lang> é "${lang ?? ''}", esperado "${langEsperado}"`);

          // 2. Título e descrição.
          const titulo = decodificar(/<title>([\s\S]*?)<\/title>/i.exec(html)?.[1] ?? '').trim();
          const descricao = (m.get('description') ?? '').trim();
          if (!titulo) falha('<title> vazio ou ausente');
          if (!descricao) falha('meta description vazia ou ausente');
          if (m.get('og:title') !== titulo) falha('og:title diferente do <title>');
          if (m.get('og:description') !== descricao) falha('og:description diferente da meta description');

          // 3. Canônico, og:url e idioma do Open Graph.
          const canonico = site + rota;
          let canonicoNaPagina;
          for (const [tag] of html.matchAll(/<link\b[^>]*>/gi)) {
            if (atributo(tag, 'rel')?.toLowerCase() === 'canonical') canonicoNaPagina = atributo(tag, 'href');
          }
          if (canonicoNaPagina !== canonico) {
            falha(`canonical é "${canonicoNaPagina ?? ''}", esperado "${canonico}"`);
          }
          if (m.get('og:url') !== canonicoNaPagina) falha('og:url diferente do canonical');
          const localeEsperado = ingles ? 'en_US' : 'pt_BR';
          if (m.get('og:locale') !== localeEsperado) {
            falha(`og:locale é "${m.get('og:locale') ?? ''}", esperado "${localeEsperado}"`);
          }

          // 4. Imagem de prévia: dentro do site, existe no build e é PNG 1200x630.
          const imagem = m.get('og:image') ?? '';
          if (!imagem.startsWith(`${site}/`)) {
            falha(`og:image fora do site: "${imagem}"`);
          } else {
            try {
              const bytes = await readFile(path.join(raiz, decodeURI(imagem.slice(site.length))));
              const png = bytes.length >= 24 && bytes.subarray(1, 4).toString('latin1') === 'PNG';
              if (!png) {
                falha(`og:image não é PNG: ${imagem}`);
              } else {
                const largura = bytes.readUInt32BE(16);
                const altura = bytes.readUInt32BE(20);
                if (largura !== 1200 || altura !== 630) {
                  falha(`og:image tem ${largura}x${altura}, esperado 1200x630`);
                }
              }
            } catch {
              falha(`og:image não existe no build: ${imagem}`);
            }
          }
          if (m.get('twitter:image') !== imagem) falha('twitter:image diferente do og:image');
          if (m.get('twitter:card') !== 'summary_large_image') {
            falha(`twitter:card é "${m.get('twitter:card') ?? ''}", esperado "summary_large_image"`);
          }

          // 5. hreflang: três valores e recíproco; na versão parcial, nenhum.
          const { mapa: alternativasDaPagina, total } = alternativas(html);
          if (parcial) {
            if (total) falha(`${total} hreflang na versão parcial, esperado nenhum`);
          } else {
            const valores = ['pt-BR', 'en', 'x-default'];
            const certo =
              total === 3 &&
              alternativasDaPagina.size === 3 &&
              valores.every((v) => alternativasDaPagina.has(v));
            if (!certo) {
              falha(`hreflang deve ter exatamente pt-BR, en e x-default (achou ${total})`);
            } else {
              if (alternativasDaPagina.get('x-default') !== alternativasDaPagina.get('pt-BR')) {
                falha('hreflang x-default diferente do pt-BR');
              }
              const enderecos = [alternativasDaPagina.get('pt-BR'), alternativasDaPagina.get('en')];
              if (!enderecos.includes(canonico)) falha('o canonical não é nenhum dos endereços do hreflang');
              for (const endereco of enderecos) {
                const outra = endereco.startsWith(site) ? porRota.get(endereco.slice(site.length)) : undefined;
                if (!outra) {
                  falha(`hreflang aponta para página que não existe no build: ${endereco}`);
                  continue;
                }
                const delaOutra = alternativas(outra.html).mapa;
                if (chaveAlternativas(delaOutra) !== chaveAlternativas(alternativasDaPagina)) {
                  falha(`hreflang não é recíproco com ${outra.rota}`);
                }
              }
            }
          }

          // 6. Links por idioma (o seletor PT/EN, com data-lingua, é a exceção).
          const semCodigo = html
            .replace(/<script\b[\s\S]*?<\/script>/gi, '')
            .replace(/<style\b[\s\S]*?<\/style>/gi, '');
          for (const [tag] of semCodigo.matchAll(/<[a-z][a-z0-9-]*\b[^>]*>/gi)) {
            if (/\sdata-lingua\b/i.test(tag)) continue;
            for (const nome of ['href', 'data-href', 'data-ir']) {
              const valor = atributo(tag, nome);
              if (!valor || !valor.startsWith('/') || valor.startsWith('//')) continue;
              const caminho = valor.split(/[?#]/)[0];
              if ((caminho.split('/').pop() ?? '').includes('.')) continue; // aponta para arquivo
              const ehEn = caminho === '/en' || caminho.startsWith('/en/');
              if (ingles && !ehEn) falha(`${nome}="${valor}" leva da página em inglês para a em português`);
              if (!ingles && ehEn) falha(`${nome}="${valor}" leva da página em português para a em inglês`);
            }
          }
        }

        // 7. Sitemap: mesmos endereços que os canônicos das páginas.
        try {
          const indice = await readFile(path.join(raiz, 'sitemap-index.xml'), 'utf8');
          if (!indice.includes('<sitemap>')) problemas.push('sitemap-index.xml sem nenhum sitemap');
        } catch {
          problemas.push('sitemap-index.xml não existe');
        }
        try {
          const xml = await readFile(path.join(raiz, 'sitemap-0.xml'), 'utf8');
          const noSitemap = new Set([...xml.matchAll(/<loc>([^<]*)<\/loc>/g)].map((x) => decodificar(x[1].trim())));
          const esperados = new Set(paginas.map((p) => site + p.rota));
          for (const url of esperados) if (!noSitemap.has(url)) problemas.push(`sitemap-0.xml: falta ${url}`);
          for (const url of noSitemap) if (!esperados.has(url)) problemas.push(`sitemap-0.xml: sobra ${url}`);
        } catch {
          problemas.push('sitemap-0.xml não existe');
        }

        // 8. robots.txt aponta para o índice do sitemap.
        try {
          const robots = await readFile(path.join(raiz, 'robots.txt'), 'utf8');
          if (!robots.split(/\r?\n/).some((l) => l.trim() === `Sitemap: ${site}/sitemap-index.xml`)) {
            problemas.push(`robots.txt sem a linha "Sitemap: ${site}/sitemap-index.xml"`);
          }
        } catch {
          problemas.push('robots.txt não existe');
        }

        // 9. A 404 existe e não é indexada.
        const erro404 = todas.find((p) => p.rota === '/404.html');
        if (!erro404) {
          problemas.push('404.html não existe');
        } else if (!/<meta\b(?=[^>]*\sname="robots")(?=[^>]*\scontent="noindex")[^>]*>/i.test(erro404.html)) {
          problemas.push('/404.html: falta <meta name="robots" content="noindex">');
        } else {
          // Com o inglês no ar, a 404 leva o texto e o endereço em inglês; na versão parcial, nada de /en/.
          const temEn = erro404.html.includes('/en/');
          const temTituloEn = decodificar(erro404.html).includes(TITULO_404_EN);
          if (parcial && (temEn || temTituloEn)) problemas.push('/404.html: tem inglês na versão parcial');
          if (!parcial && !(temEn && temTituloEn)) {
            problemas.push(`/404.html: falta a versão em inglês (título "${TITULO_404_EN}" e /en/)`);
          }
        }

        if (problemas.length) {
          throw new Error(`Guarda de SEO reprovou:\n${problemas.join('\n')}`);
        }
        logger.info(`SEO e links por idioma: ${paginas.length} páginas conferidas`);
      },
    },
  };
}
