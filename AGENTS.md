# AGENTS.md

Fonte única de verdade técnica e operacional do repositório `joaoprissao.github.io`. Todos os agentes (Claude Code, Antigravity/Gemini, Codex) devem seguir este contrato antes de alterar qualquer arquivo.

---

## 1. Visão Geral e Regras de Produto

Site pessoal estático de **João Vitor Prissão Oliveira**, bilíngue (**PT-BR** e **EN**), publicado no GitHub Pages em `https://joaoprissao.github.io/`.

O site atende dois públicos com **ligação de mão única**:

1. **Serviços (clientes):** `/` (Início), `/programacao/`, `/ingles/`, `/video/` e equivalentes em `/en/`. Podem apontar para Projetos como prova de trabalho.
2. **Projetos (recrutadores / LinkedIn):** `/projetos/` e os 4 estudos de caso (`/projetos/gerezin-crm/`, `/projetos/nextm/`, `/projetos/grifo-lab/`, `/projetos/monitor-de-ruido/`) e equivalentes em `/en/projects/`.
   - **Nunca citam os serviços** (nem no topo, nem no menu, nem no rodapé, nem em botões).
   - Não exibem o botão fixo de WhatsApp nem o link de rodapé `"Quero um site assim"` / `"I want a site like this"`.
   - O logo `jvp` nessas páginas leva ao topo de Projetos (`/projetos/` ou `/en/projects/`).
3. **Assinatura `Prisoli Tech`:** aparece exclusivamente na página de Programação.

---

## 2. Design Congelado

O design está congelado, e a referência tem duas partes:

- **Cores, espaços e a página Projetos:** desde 30/12/2026 a referência é este repositório. O João aprovou a paleta azul e mel, as três medidas de espaço e a bancada da página Projetos. Nesses pontos o protótipo antigo não vale mais.
- **Todo o resto:** continua valendo o protótipo aprovado.

Regras para as duas:

- Não alterar ordem/tamanho de seções, espaçamentos, cores, tipografia, imagens, textos aprovados, `id`s, classes, animações, curvas ou tempos.
- Portar o código do protótipo mantendo os mesmos seletores e durações. Não simplificar nem propor melhorias de design por conta própria.
- **Nunca editar a pasta do protótipo (`design/`), `scripts/comparar.mjs` nem `scripts/conferir.mjs`.** Eles são a referência e os árbitros. Se um deles precisar mudar, parar e pedir ao João: a correção é feita fora deste repositório, com o OK dele, e chega como arquivo novo. Os dois scripts são sempre cópias idênticas dos de `design/ferramentas/`.
- Quem valida é o que se mede: as guardas do `npm run build`, `npm run tipos` e `npm run conferir`, nunca inspeção subjetiva. O `npm run comparar` compara com o protótipo antigo, então reprova por causa das cores, dos espaços e da página Projetos. Ele deixou de ser gate: não mude o site para ele passar.
- Se algo for tecnicamente impossível no site real, parar, explicar opções e aguardar aprovação explícita por escrito; toda exceção aprovada entra em `diferencas-aprovadas.json` com motivo e data.

### Cores e espaços

- As cores vivem só no `:root` do `src/styles/base.css`: `--bg` e a família do azul de `--t1` (claro) a `--t5` (escuro), `--ink` para texto e fundo escuro, `--acc` (mel) como único ponto quente, e `--mu`, `--md` e `--g1` a `--g6` para o apoio. Com a luminária apagada, a página Projetos troca a família pelos tons `--n1` a `--n5`, `--n-ink`, `--n-papel` e `--n-letra`, também no `:root`; `--sombra` é a tinta do dia, que não muda à noite. Transparência de uma cor é `color-mix(in srgb, var(--...) X%, transparent)`. Nos scripts, use `var(--...)`, nunca o valor.
- Três medidas de espaço a partir de 761 px: 24 px dentro de um grupo, `--bl` (72) entre blocos e `--cn` (144) entre cenas. A segunda coluna começa em 25% ou em 50% a partir de 1001 px.
- `public/icone.svg` e `src/assets/previa.svg` têm as cores escritas dentro deles: se a paleta mudar, mude lá também.

### A bola que volta ao topo

- `#ao-topo`, em todas as páginas: aparece depois da primeira tela, embaixo da bola do menu. No celular, com o WhatsApp na tela, fica em cima dele.

### A bancada da página Projetos

- Cada coisa em cima da mesa é um projeto. **Quem arruma é `src/dados/bancada.ts`**: para reorganizar, troque a ordem dos nomes em `ARRANJO`. As posições saem da conta de `arruma`, no build e no navegador, e ninguém mede nada à mão.
- Para acrescentar um projeto, siga os três passos escritos no começo de `src/dados/bancada.ts`. Há oito peças prontas; desenho próprio entra em `src/dados/desenhos.ts` (apoiado em `y = 0`, centrado em `x = 0`) com a medida em `MEDIDAS`.
- Cabem na bancada de 19 a 23 projetos, conforme a janela. Os que passarem disso continuam nas filas de baixo e na fila do celular.
- No celular, a fila debaixo da luminária passa sozinha, um projeto a cada 3,4 s, e espera 8 s depois de um toque. Com "reduzir movimento", ela não anda.
- Os textos dos projetos ficam em `src/i18n/projetos/`, nos dois idiomas, e só entram os aprovados pelo João.

---

## 3. Pilha Técnica e Restrições

- **Framework:** Astro 7 (build estático, TypeScript estrito), `trailingSlash: 'always'`, `prefetch: true`.
- **Rolagem suave:** `lenis` (`lerp: 0.115`, `autoRaf: false`, conduzido pelo laço único `requestAnimationFrame`).
- **Animações:** Web Animations API + `requestAnimationFrame` + CSS puro, portadas exatamente como no protótipo: mesmas propriedades, durações e curvas, inclusive onde ele anima `height`, `grid-template-rows`, `color`, `background-color` ou `background-size`. Trocar a propriedade animada para ganhar desempenho é mudança de design e precisa do OK do João.
- **Tipografia e ícones:** `Host Grotesk` local (`public/fonts/host-grotesk.woff2`) e Phosphor Light como `<symbol>` SVG inline.
- **Testes e auditoria:** `@playwright/test`, `pixelmatch`, `pngjs`.

**Proibido adicionar sem aprovação explícita:**
- GSAP, React, Tailwind CSS, shadcn ou bibliotecas de componentes.
- `<ClientRouter />` do Astro (o site usa navegação MPA real com cortina via `sessionStorage`).
- Fontes externas, ícones externos, analytics, cookies ou rastreadores.

---

## 4. Endereços (18 páginas + 404)

Fonte única: `src/i18n/rotas.ts`.

| ID interno | Português | Inglês | Grupo |
|---|---|---|---|
| `inicio` | `/` | `/en/` | `s` (Serviços) |
| `programacao` | `/programacao/` | `/en/programming/` | `s` |
| `ingles` | `/ingles/` | `/en/english-lessons/` | `s` |
| `video` | `/video/` | `/en/video/` | `s` |
| `projetos` | `/projetos/` | `/en/projects/` | `p` (Projetos) |
| `gerezin` | `/projetos/gerezin-crm/` | `/en/projects/gerezin-crm/` | `p` |
| `nextm` | `/projetos/nextm/` | `/en/projects/nextm/` | `p` |
| `grifo` | `/projetos/grifo-lab/` | `/en/projects/grifo-lab/` | `p` |
| `monitor` | `/projetos/monitor-de-ruido/` | `/en/projects/noise-monitor/` | `p` |

---

## 5. Mapa do Repositório

```text
docs/
  specs/                   # Especificações técnicas aprovadas
  plans/                   # Planos por etapa com checkboxes
public/
  fonts/host-grotesk.woff2 # Fonte local (pesos 300-800)
  icone.svg                # Favicon jvp
  robots.txt               # Diretivas de indexação e sitemap
  documentos/              # PDFs públicos (ex.: artigo ED2)
scripts/
  comparar.mjs             # Árbitro pixel-a-pixel, CSS, textos e tempos contra o protótipo
  conferir.mjs             # Auditoria nos 8 viewports e 3 motores (Chromium, Firefox, WebKit)
src/
  assets/img/              # Imagens para otimização via astro:assets
  components/              # Peças fixas e componentes por seção/página (projetos/ tem a bancada e as cenas)
  content/projetos/        # Conteúdo estruturado PT e EN (schema estrito)
  dados/                   # Projetos, bancada (lugares) e desenhos (SVG), contatos, ondas e dados de áudio/vídeo
  i18n/                    # rotas.ts, tipos.ts, pt.ts, en.ts (mesmas chaves)
  layouts/Base.astro       # Shell base: head, SVG defs, topo, menu, bola, cortina, aviso, rodapé
  pages/                   # 9 rotas PT + 404.astro
  pages/en/                # 9 rotas EN
  scripts/                 # motor, cortina, menu, bola, ondas, titulos, interacoes e cenas/
  styles/                  # base.css + folhas exclusivas por grupo de página
```

---

## 6. Comandos

- `npm run dev` — servidor de desenvolvimento (use `-- --host` para testar no celular na rede local).
- `npm run build` — build estático em `dist/`.
- `npm run preview` — serve o build estático localmente.
- `npm run build`, depois `npm run preview` e então `npm run comparar -- --prototipo "<caminho-prototipo>" --site http://localhost:4321`: executa o comparador oficial contra o protótipo (suporta `--paginas`, `--tamanhos` e `--secao`, que confere uma seção só enquanto o resto da página não existe). Compare sempre o build servido pelo `astro preview`, nunca o `npm run dev`: no modo dev o Astro mostra a barra de ferramentas dele e carrega os estilos de outro jeito.
- `npm run conferir` — audita as rotas nos 8 viewports (`1525x682`, `1440x900`, `1920x953`, `1211x757`, `1024x768`, `820x1180`, `390x844`, `360x740`) em Chromium, Firefox e WebKit (`-- --site <url>`; sem ele, serve a pasta `dist/` sozinho, então rode `npm run build` antes; `-- --modo publicacao` exige WhatsApp de serviços preenchido).

---

## 7. Metas e Armadilhas Conhecidas

- **Desempenho e peso:** metas medidas, não licença para mudar o design: 60 fps na rolagem (medido em Início e Projetos) e teto de **34 KB JS** e **14 KB CSS** compactados (gzip) por página. Se uma meta não fechar com o código do protótipo, parar e mostrar as opções ao João.
- **CSS por página:** cada página carrega `base.css` e só a folha do seu grupo: `inicio-programacao.css` (Início e Programação), `ingles.css`, `video.css`, `projetos-comum.css` com `projetos.css` (Projetos) ou `projetos-comum.css` com `destaque.css` (os quatro destaques). Peça usada por mais de um grupo fica em `base.css`. No protótipo, as regras de `.fn`, `.vg` e `.ps.p3 ol`, usadas por Inglês, Vídeo e Monitor de ruído, ficam no fim de `fonte/base.css`, e a `.gp` da Gerezin é `.gz .gp` em `fonte/pg-projetos.css` (a `.gp` de Planos, em Inglês, é outra peça). Portar do mesmo jeito.
- **Sem JavaScript:** elementos revelados ao rolar (`[data-sobe]`, `.su`, `.ch p`) só ficam ocultos quando `html.js` está ativa (aplicada via script inline no `<head>`).
- **Menos movimento (`prefers-reduced-motion: reduce`):** sem saudação, sem cortina, sem animação contínua; todo conteúdo imediatamente legível.
- **Idioma automático:** roda apenas nas páginas PT, antes dos estilos, quando não há escolha salva em `localStorage.getItem('lingua')` e `!(/^pt\b/i.test(navigator.language))`. A regex de robôs (`/bot|crawl|spider|inspectiontool/i`) **não deve incluir `linkedin`** para não bloquear o navegador embutido do app do LinkedIn.
- **Cortina MPA e `bfcache`:** links internos gravam em `sessionStorage` (`cortina`) o nome da página de destino (ou `'1'` como fallback) antes de navegar; `<head>` aplica `html.entrando` antes da primeira pintura; `pageshow` com `e.persisted` esconde a cortina ao voltar no histórico.
- **Sitemap:** os slugs PT e EN são diferentes (`/programacao/` vs `/en/programming/`), portanto o `hreflang` vive no `<head>` gerado por `src/i18n/rotas.ts`, e o sitemap lista todas as URLs canônicas excluindo `/404/`.
- **Textos:** sem travessão longo (`—`), sem inventar números, sem vazar notas internas ou itens exclusivos do protótipo.

---

## 8. Fluxo de Trabalho e Higiene de Repositório Público

- **Um chat por etapa.** Ao concluir a etapa ou atingir ~70% do contexto, encerrar o passo atômico atual, rodar os gates, atualizar o plano e registrar o handoff antes de trocar de chat.
- **Git:** uma branch por etapa (`feat/...`). **Nunca commitar na `main`.**
- **Commits:** pequenos, em português, no padrão Conventional Commits (`tipo(escopo): descrição`), sem trailers de ferramenta, adicionando arquivos por nome (`git add <arquivo>`), com autoria `Joao Vitor Prissao Oliveira <164431824+JoaoPrissao@users.noreply.github.com>`.
- **Mutações externas:** criar repositório remoto, `git push`, abrir PR, `git merge` e publicar exigem aprovação explícita do João na hora.
- **Higiene pública:** este repositório será público no GitHub Pages. Nunca versionar caminhos locais da máquina, notas privadas, segredos, `CLAUDE.local.md`, `GEMINI.local.md`, `.claude/`, `.agent/`, `.agents/`, `.codex/` ou `comparacao/`.
