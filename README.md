# joaoprissao.github.io

Site pessoal de João Vitor Prissão Oliveira, em português e em inglês, publicado em <https://joaoprissao.github.io/>.

O site tem dois conjuntos de páginas, ligados em mão única:

- **Serviços:** Início, Programação, Aulas de inglês e Vídeo. Podem apontar para os projetos como prova de trabalho.
- **Projetos:** o índice e quatro estudos de caso. Não citam os serviços.

## Páginas

Os endereços ficam em `src/i18n/rotas.ts`, a fonte única. Cada página existe nos dois idiomas, com endereços próprios.

| Página | Português | Inglês |
|---|---|---|
| Início | `/` | `/en/` |
| Programação | `/programacao/` | `/en/programming/` |
| Aulas de inglês | `/ingles/` | `/en/english-lessons/` |
| Vídeo | `/video/` | `/en/video/` |
| Projetos | `/projetos/` | `/en/projects/` |
| Gerezin CRM | `/projetos/gerezin-crm/` | `/en/projects/gerezin-crm/` |
| NexTM | `/projetos/nextm/` | `/en/projects/nextm/` |
| Grifo Lab | `/projetos/grifo-lab/` | `/en/projects/grifo-lab/` |
| Monitor de ruído | `/projetos/monitor-de-ruido/` | `/en/projects/noise-monitor/` |

Há ainda uma página 404, em português, que passa para inglês nos endereços `/en/...` quando o inglês está no ar.

## Pilha

- Astro 7, geração estática, TypeScript estrito.
- Rolagem suave com Lenis. Animações com Web Animations API, `requestAnimationFrame` e CSS.
- Fonte Host Grotesk servida do próprio site e ícones Phosphor Light embutidos como SVG.
- Sem framework de interface, sem biblioteca de componentes, sem analytics, sem cookies e sem fontes ou ícones externos.

## Como rodar

Precisa de Node.js 24 e npm.

```sh
npm ci                  # instala as dependências
npm run dev             # servidor de desenvolvimento (use -- --host para abrir na rede local)
npm run build           # gera o site completo em dist/
npm run build:publicacao # gera a versão que vai ao ar, em dist-publicacao/
npm run preview         # serve o build de dist/ localmente
npm run tipos           # confere os tipos
```

## A bancada da página Projetos

Cada coisa em cima da mesa é um projeto. A ordem fica em `src/dados/bancada.ts`: trocar os nomes de lugar na lista reorganiza a mesa, a prateleira e a parede, e as posições são calculadas no tamanho da janela de quem abriu. O mesmo arquivo explica, em três passos, como acrescentar um projeto.

## Como é conferido

- `npm run conferir`: abre as páginas em 8 tamanhos de tela e em três motores (Chromium, Firefox e WebKit) e procura sobra lateral, link quebrado, erro de script, imagem sem descrição e texto pendente.
- `npm run comparar`: compara com o primeiro protótipo, que fica fora deste repositório. As cores, os espaços e a página Projetos mudaram depois dele, então hoje serve só de histórico.

O próprio `astro build` também barra o que pode ser medido nos arquivos gerados (`integracoes/`):

- **Peso:** no máximo 34 KB de JavaScript e 14 KB de CSS, compactados, por página.
- **SEO e idioma:** título, descrição, endereço canônico, `hreflang`, prévia do link, sitemap, `robots.txt` e a 404 sem indexação; nenhuma página em um idioma aponta para o outro, fora do seletor de idioma.
- **Acessibilidade básica:** imagem sem `alt`, `tabindex` positivo, página sem `lang` e link sem destino reprovam o build; link ou botão sem nome e `id` repetido são avisos.

## Publicação

O fluxo `.github/workflows/deploy.yml` roda a cada push na `main` e publica o resultado de `npm run build:publicacao` no GitHub Pages.

Esse modo leva só as páginas que já estão liberadas. O interruptor `PROJETOS_E_INGLES_NO_AR`, em `astro.config.mjs`, decide se Projetos e o inglês entram: com `true`, o site inteiro vai ao ar; com `false`, o build de publicação os deixa de fora e o sitemap lista só as páginas de serviços em português.

## Licenças de terceiros

Host Grotesk (SIL OFL), Phosphor Icons (MIT) e Lenis (MIT): textos e avisos em `public/licencas.txt`, publicado em <https://joaoprissao.github.io/licencas.txt>.
