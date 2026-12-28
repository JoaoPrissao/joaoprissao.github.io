import { rm } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { guardaPeso } from './integracoes/peso.mjs';
import { guardaSeo } from './integracoes/seo.mjs';
import { guardaAcessibilidade } from './integracoes/acessibilidade.mjs';

const SITE = 'https://joaoprissao.github.io';

// Modo do build: `astro build --mode publicacao` (ou `--mode=publicacao`).
// É a única origem do valor; o código do site recebe `__PUBLICACAO__` e `__PARCIAL__`.
const argv = process.argv;
const posicaoModo = argv.indexOf('--mode');
const modo =
  posicaoModo >= 0
    ? argv[posicaoModo + 1]
    : argv.find((a) => a.startsWith('--mode='))?.slice('--mode='.length);

// Com `true`, a publicação leva o site inteiro. Com `false`, só as páginas de serviços em português.
const PROJETOS_E_INGLES_NO_AR = true;

const publicacao = modo === 'publicacao';
const parcial = publicacao && !PROJETOS_E_INGLES_NO_AR;

// Páginas que vão ao ar na versão parcial: grupo `s` (Serviços), em português, de `src/i18n/rotas.ts`.
const URLS_NO_AR = [`${SITE}/`, `${SITE}/programacao/`, `${SITE}/ingles/`, `${SITE}/video/`];

const primeiraPublicacao = {
  name: 'primeira-publicacao',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      if (!parcial) return;
      await rm(new URL('projetos/', dir), { recursive: true, force: true });
      await rm(new URL('en/', dir), { recursive: true, force: true });
    },
  },
};

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  ...(publicacao ? { outDir: './dist-publicacao' } : {}),
  // A imagem de prévia do link é um SVG nosso (src/assets/previa.svg) rasterizado em PNG no build.
  // O serviço sharp só aceita SVG com esta opção; o risco que o nome aponta não existe para um arquivo nosso.
  image: { dangerouslyProcessSVG: true },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/404/') && (!parcial || URLS_NO_AR.includes(page)),
    }),
    primeiraPublicacao,
    guardaPeso(),
    guardaSeo({ site: SITE, parcial }),
    guardaAcessibilidade(),
  ],
  vite: {
    define: {
      __PUBLICACAO__: JSON.stringify(publicacao),
      __PARCIAL__: JSON.stringify(parcial),
    },
  },
});
