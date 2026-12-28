import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { listarPaginas } from './paginas.mjs';

// Lê o valor de um atributo de uma tag, com aspas duplas, simples ou sem aspas.
function atributo(tag, nome) {
  const m = new RegExp(`\\s${nome}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i').exec(tag);
  return m ? (m[1] ?? m[2] ?? m[3]) : undefined;
}

// Só endereços do próprio site (`/_astro/...`); links externos e `//host` ficam de fora.
function enderecoLocal(valor) {
  if (!valor || !valor.startsWith('/') || valor.startsWith('//')) return null;
  return decodeURI(valor.split(/[?#]/)[0]);
}

const kb = (bytes) => (bytes / 1024).toFixed(1).replace('.', ',');
const gz = (conteudo) => gzipSync(conteudo).length;

// Imports estáticos e dinâmicos de um `.js` gerado: `from"./a.js"`, `from "./a.js"`, `import"./a.js"`, `import("./a.js")`.
const IMPORTS = /\b(?:from|import)\s*\(?\s*["']([^"']+\.m?js)["']/g;

export function guardaPeso({ tetoJsKb = 34, tetoCssKb = 14, reprovar = true } = {}) {
  return {
    name: 'guarda-peso',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const raiz = path.resolve(fileURLToPath(dir));
        const paginas = await listarPaginas(dir);
        const problemas = [];

        for (const { rota, html } of paginas) {
          let js = 0;
          let css = 0;
          const jaContados = new Set();

          // Conta um arquivo uma vez por página; devolve o conteúdo se ainda não tinha sido contado.
          async function lerArquivo(absoluto, endereco) {
            if (jaContados.has(absoluto)) return null;
            jaContados.add(absoluto);
            try {
              return await readFile(absoluto);
            } catch {
              problemas.push(`${rota}: referência quebrada ${endereco}`);
              return null;
            }
          }

          async function somarJs(absoluto, endereco) {
            const conteudo = await lerArquivo(absoluto, endereco);
            if (!conteudo) return;
            js += gz(conteudo);
            const texto = conteudo.toString('utf8');
            for (const [, destino] of texto.matchAll(IMPORTS)) {
              const alvo = destino.startsWith('/')
                ? path.join(raiz, destino)
                : path.resolve(path.dirname(absoluto), destino);
              await somarJs(alvo, destino);
            }
          }

          for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
            const src = atributo(m[1], 'src');
            if (src !== undefined) {
              const endereco = enderecoLocal(src);
              if (endereco) await somarJs(path.join(raiz, endereco), endereco);
              continue;
            }
            const tipo = (atributo(m[1], 'type') ?? '').toLowerCase();
            if (tipo && tipo !== 'module' && tipo !== 'text/javascript') continue; // JSON-LD etc. não é JS
            js += gz(Buffer.from(m[2], 'utf8'));
          }

          for (const m of html.matchAll(/<link\b[^>]*>/gi)) {
            const rel = (atributo(m[0], 'rel') ?? '').toLowerCase().split(/\s+/);
            const endereco = enderecoLocal(atributo(m[0], 'href'));
            if (!endereco) continue;
            if (rel.includes('modulepreload')) {
              await somarJs(path.join(raiz, endereco), endereco);
            } else if (rel.includes('stylesheet')) {
              const conteudo = await lerArquivo(path.join(raiz, endereco), endereco);
              if (conteudo) css += gz(conteudo);
            }
          }

          for (const m of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
            css += gz(Buffer.from(m[1], 'utf8'));
          }

          logger.info(`${rota}: JS ${kb(js)} KB, CSS ${kb(css)} KB`);
          if (js > tetoJsKb * 1024) {
            problemas.push(`${rota}: JS ${kb(js)} KB, acima do teto de ${tetoJsKb} KB`);
          }
          if (css > tetoCssKb * 1024) {
            problemas.push(`${rota}: CSS ${kb(css)} KB, acima do teto de ${tetoCssKb} KB`);
          }
        }

        if (!problemas.length) return;
        const texto = problemas.join('\n');
        if (reprovar) throw new Error(`Guarda de peso reprovou:\n${texto}`);
        logger.warn(`Guarda de peso:\n${texto}`);
      },
    },
  };
}
