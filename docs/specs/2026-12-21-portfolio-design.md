# Especificação Técnica: Portfólio Pessoal (joaoprissao.github.io)

- **Data:** 2026-12-21
- **Status:** Aprovado na Etapa 0 (2026-12-21)
- **Destino no repositório:** `docs/specs/2026-12-21-portfolio-design.md`

---

## 1. Objetivo e estrutura

Construir o site pessoal estático de João Vitor Prissão Oliveira, em português e inglês, hospedado no GitHub Pages em `https://joaoprissao.github.io/`.

O site atende dois públicos com o mesmo peso, em páginas separadas e com **ligação de mão única**:

1. **Serviços (para clientes):** página inicial (`/`) e páginas dedicadas para Programação (`/programacao/`), Aulas de inglês (`/ingles/`) e Vídeo (`/video/`). Apontam para os projetos como prova de trabalho.
2. **Projetos (para recrutadores, link do LinkedIn):** página principal (`/projetos/`) e quatro estudos de caso em destaque (`/projetos/gerezin-crm/`, `/projetos/nextm/`, `/projetos/grifo-lab/`, `/projetos/monitor-de-ruido/`). **Nunca citam os serviços**, não exibem o botão fixo de WhatsApp e não exibem o link de rodapé "Quero um site assim". O logo `jvp` nessas páginas leva ao topo de Projetos.
3. **Assinatura Prisoli Tech:** aparece exclusivamente na página de Programação.

---

## 2. Pilha técnica e restrições

| Camada | Escolha | Motivo |
|---|---|---|
| Framework | Astro 7 (páginas estáticas, TypeScript) | Conteúdo pronto no HTML, pouco JavaScript, build estático nativo para GitHub Pages |
| Rolagem suave | Lenis (`lerp: 0.115`, `autoRaf: false`) | Mesma física aprovada no protótipo, controlada pelo laço único |
| Animações | Código do protótipo (Web Animations API + `requestAnimationFrame` + CSS) | Design congelado; sem dependências extras |
| Fonte e ícones | `Host Grotesk` (WOFF2 local, pesos 300 a 800) e Phosphor Light (SVG inline) | Zero carregamento de terceiros |
| Testes e auditoria | Playwright (`@playwright/test`, `pixelmatch`, `pngjs`) | Comparação pixel a pixel contra o protótipo + conferência cross-browser |
| Hospedagem | GitHub Pages via GitHub Actions (fluxo oficial do Astro) | Gratuito, site de usuário (`joaoprissao.github.io`) |

**Restrições obrigatórias (não entram sem aprovação explícita):**
- Sem GSAP, React, Tailwind CSS, shadcn ou bibliotecas de componentes.
- Sem `<ClientRouter />` do Astro (navegação MPA real com `prefetch: true`).
- Sem fontes externas, ícones externos, analytics, cookies ou qualquer rastreador.
- Sem cobrança ou pagamento no site (conformidade com o GitHub Pages).

---

## 3. Endereços (18 páginas + 404)

Configuração Astro: `site: 'https://joaoprissao.github.io'`, `trailingSlash: 'always'`, `prefetch: true`.

| ID interno | Página | Português | Inglês | Grupo |
|---|---|---|---|---|
| `inicio` | Início | `/` | `/en/` | Serviços |
| `programacao` | Programação | `/programacao/` | `/en/programming/` | Serviços |
| `ingles` | Aulas de inglês | `/ingles/` | `/en/english-lessons/` | Serviços |
| `video` | Vídeo | `/video/` | `/en/video/` | Serviços |
| `projetos` | Projetos | `/projetos/` | `/en/projects/` | Projetos |
| `gerezin` | Gerezin CRM | `/projetos/gerezin-crm/` | `/en/projects/gerezin-crm/` | Projetos |
| `nextm` | NexTM | `/projetos/nextm/` | `/en/projects/nextm/` | Projetos |
| `grifo` | Grifo Lab | `/projetos/grifo-lab/` | `/en/projects/grifo-lab/` | Projetos |
| `monitor` | Monitor de ruído | `/projetos/monitor-de-ruido/` | `/en/projects/noise-monitor/` | Projetos |

- Todos os pares vivem em um único arquivo (`src/i18n/rotas.ts`), fonte única para links internos, seletor PT/EN, `<link rel="canonical">`, `hreflang` (`pt-BR`, `en`, `x-default`) e sitemap.
- Página `404.astro` (texto aprovado nas duas línguas; desenho visual a aprovar na Etapa 6).

---

## 4. Design congelado e diferenças previstas

O design está congelado. Medidas, cores (`#EDEDEA`, `#121212`, `#FFC42E`, cores dos projetos), tipografia, ordem das seções, textos aprovados, `id`s, classes, animações e tempos seguem fielmente o protótipo aprovado no computador e no celular.

### As únicas 7 diferenças previstas do protótipo para o site

1. **HTML estático completo e leitura sem JavaScript:** todo o conteúdo vai renderizado no HTML. Elementos revelados ao rolar (`[data-sobe]`, `.su`, `.ch p`) só ficam ocultos quando o JavaScript está ativo (classe aplicada no `<head>` antes da primeira pintura).
2. **Links reais:** avisos do protótipo viram links reais (`https://...`, `mailto:`, `wa.me`, download de PDF). Clicar no e-mail continua copiando para a área de transferência e exibindo `"E-mail copiado."` / `"Email copied."`.
   - **WhatsApp durante as Etapas 1 a 5:** o número de WhatsApp de serviços fica centralizado em `src/dados/contatos.ts` como string vazia (mantendo placeholder `#whatsapp` nos botões de serviço até o número definitivo existir, sem expor o número pessoal). O script `conferir.mjs` reprova a publicação enquanto o número estiver pendente. Em Projetos e nos quatro destaques, o botão usa o número aprovado para recrutadores.
3. **PT/EN funcional:** o seletor troca para a mesma página no outro idioma e grava `localStorage.setItem('lingua', 'pt' | 'en')`.
4. **Contagens vindas dos dados:** o total de projetos (`13`) e a contagem de cada área do filtro saem automaticamente dos dados.
5. **Datas dinâmicas:** o marcador `"Hoje"` / `"Today"` na linha do tempo de Experiência usa a data atual e o eixo vai até o ano seguinte; o ano de versão no rodapé sai da data do build (respeitando `Date` mockado pelo comparador quando aplicável).
6. **Otimização de imagens via Astro (`astro:assets`):** múltiplos tamanhos responsivos em formato leve (WebP), `loading="lazy"` fora da dobra e carregamento imediato na abertura, mantendo proporções e recortes exatos do protótipo e usando os textos alternativos completos aprovados em PT e EN.
7. **Remoção do que é exclusivo do protótipo:** saem `#vercel`, `#vercel2`, `#voltar`, `.rv`, `.tel`, `.mini`, `data-fora`, `data-en`, `"protótipo"` no `<title>`, `meta name="claude:search"` e `self.proto`.

### CSS por página: dependências corrigidas no protótipo (21/12/2026)

No site, cada página carrega `base.css` e só a folha do seu grupo. O protótipo montado junta todas as folhas, e isso escondia duas dependências, corrigidas no protótipo (fora deste repositório) em 21/12/2026, com `estilo.css` e `gabarito.json` regerados:

- A `.gp` da cena `#caminho` (Gerezin) colidia com a `.gp` de `#i-planos` (Inglês) e cobria o topo de `#ingles`. Agora é `.gz .gp` em `fonte/pg-projetos.css`.
- Vídeo (`.vb .fn`) e Monitor de ruído (`.qdr .vg`) dependiam de regras de `.fn`, `.vg` e `.ps.p3 ol` que estavam em `pg-ingles.css`. Elas foram para o fim de `fonte/base.css`.

Inglês voltou ao desenho aprovado e as outras oito páginas não mudaram. Cada página foi conferida carregando só `base.css` e a sua folha. No site, `base.css` recebe o mesmo bloco de peças comuns e `projetos.css` usa `.gz .gp`.

---

## 5. Idioma do navegador e transição por cortina (MPA)

### Detecção de idioma (somente nas páginas em português)

Script inline no `<head>` antes dos estilos:
- Ignora robôs de busca (`/bot|crawl|spider|inspectiontool/i`, sem incluir `linkedin` para não bloquear o navegador interno do aplicativo).
- Se não houver escolha salva em `localStorage.getItem('lingua')` e `!(/^pt\b/i.test(navigator.language))`, redireciona com `location.replace(ingles + location.hash)`.
- Links diretos para `/en/...` nunca redirecionam.

### Cortina e saudação

- Script inline no `<head>` de todas as páginas: se `sessionStorage.getItem('cortina')` existir, adiciona `html.entrando` antes da primeira pintura (`html.entrando #cortina { transform: none; visibility: visible; }`).
- **Saudação inicial:** uma vez por sessão (`sessionStorage.getItem('jvp-oi')`), tempo fixo sem esperar carregamento total. Em PT: `"Olá"` (420 ms, espera 620 ms) -> `"Hello"` (360 ms, espera 600 ms) -> subida da cortina (850 ms, `cubic-bezier(.7,0,.2,1)`). Em EN: ordem invertida (`"Hello"` -> `"Olá"`).
- **Troca entre páginas internas:** intercepta cliques simples em links internos (deixando intactos cliques com Ctrl/Cmd/Shift/botão do meio, links externos, downloads e âncoras da mesma página). Grava o nome da página de destino em `sessionStorage.setItem('cortina', nomeDoDestino || '1')`, anima o nome da página de destino (`900 ms`) e fecha a cortina (`540 ms`, `cubic-bezier(.7,0,.2,1)`), então navega (`location.href`). Na página nova, limpa `cortina`, aguarda `230 ms`, remove `entrando` e abre a cortina (`640 ms`, `cubic-bezier(.7,0,.2,1)`).
- **Web Animations API:** todas as animações da saudação e da cortina usam `Element.prototype.animate` com exatamente as mesmas durações e curvas do protótipo para paridade com `comparar.mjs`.
- **Botão voltar (`bfcache`):** ouvinte `pageshow` escondendo a cortina quando `e.persisted` for verdadeiro.
- **Menos movimento (`prefers-reduced-motion: reduce`):** sem saudação, sem cortina e navegação imediata.

---

## 6. Estrutura de código proposta

```text
joaoprissao.github.io/
├── AGENTS.md                        # Fonte única de verdade para agentes
├── CLAUDE.md                        # Apenas "@AGENTS.md"
├── GEMINI.md                        # Apenas "@AGENTS.md"
├── astro.config.mjs                 # Config estática, trailingSlash, prefetch, sitemap
├── package.json                     # Scripts dev, build, preview, comparar, conferir
├── tsconfig.json                    # TypeScript estrito
├── docs/
│   ├── specs/                       # Especificações técnicas
│   └── plans/                       # Planos por etapa com checkboxes
├── scripts/
│   ├── comparar.mjs                 # Árbitro oficial contra o protótipo
│   └── conferir.mjs                 # Auditoria automatizada (8 tamanhos, A11y, links, texto)
├── public/
│   ├── icone.svg                    # Favicon jvp com pingo amarelo
│   ├── fonts/host-grotesk.woff2     # Fonte variável local
│   ├── documentos/                  # Artigo_ED2_ordenacao.pdf
│   └── robots.txt
└── src/
    ├── assets/img/                  # Imagens de origem para otimização via astro:assets
    ├── layouts/
    │   └── Base.astro               # Head, SVG defs, topo, menu, bola, cortina, aviso, rodapé
    ├── components/                  # Peças compartilhadas e seções por página
    │   ├── Topo.astro
    │   ├── MenuPainel.astro
    │   ├── Contato.astro
    │   ├── Rodape.astro
    │   ├── BotaoRedondo.astro
    │   ├── PassosDuvidas.astro
    │   └── paginas/                 # Componentes finos de composição por página (PT/EN)
    ├── i18n/
    │   ├── rotas.ts                 # Pares PT/EN, títulos curtos da cortina, grupos
    │   ├── tipos.ts                 # Contrato estrito de tradução
    │   ├── pt.ts                    # Textos aprovados PT (serviços, peças fixas, rótulos, SEO, alts)
    │   └── en.ts                    # Textos aprovados EN (mesmas chaves de pt.ts)
    ├── dados/
    │   ├── contatos.ts              # E-mail, LinkedIn, GitHub, WhatsApp (serviços vs projetos)
    │   ├── ondas.ts                 # Série RUIDO real (240 pontos)
    │   ├── jornal.ts                # Séries reais SOM, CORTES, BRUTO, TRECHOS, DURA, FINAL
    │   └── projetos.ts              # Metadados imutáveis (id, cor, contraste, ano, áreas, links, períodos)
    ├── content/
    │   └── projetos/
    │       ├── pt/                  # Estudos de caso, cards, outros, sobre, experiência e currículo (PT)
    │       └── en/                  # Mesma estrutura validada por schema em EN
    ├── scripts/
    │   ├── motor.ts                 # Laço único rAF, Lenis, cenas ativas, leitura antes de escrita
    │   ├── bola.ts                  # Física da mola, pousos por página, rótulos e modo calmo
    │   ├── cortina.ts               # Saudação inicial, transição entre páginas e bfcache
    │   ├── menu.ts                  # Painel lateral, inert, Esc e alternância claro/escuro
    │   ├── ondas.ts                 # Geração SVG da onda do monitor de ruído
    │   ├── titulos.ts               # Quebra linha a linha ([data-sobe]) e IntersectionObserver
    │   ├── interacoes.ts            # Cópia de e-mail, aviso, relógio GMT-3, troca de idioma
    │   └── cenas/                   # inicio.ts, programacao.ts, ingles.ts, video.ts, projetos.ts, destaque.ts
    ├── styles/
    │   ├── base.css                 # Tokens, reset, peças fixas, Início e Programação
    │   ├── ingles.css               # Estilos exclusivos de Aulas de inglês
    │   ├── video.css                # Estilos exclusivos de Vídeo
    │   └── projetos.css             # Estilos exclusivos de Projetos e dos 4 destaques
    └── pages/
        ├── index.astro
        ├── programacao.astro
        ├── ingles.astro
        ├── video.astro
        ├── projetos/
        │   ├── index.astro
        │   ├── gerezin-crm.astro
        │   ├── nextm.astro
        │   ├── grifo-lab.astro
        │   └── monitor-de-ruido.astro
        ├── en/
        │   ├── index.astro
        │   ├── programming.astro
        │   ├── english-lessons.astro
        │   ├── video.astro
        │   └── projects/
        │       ├── index.astro
        │       ├── gerezin-crm.astro
        │       ├── nextm.astro
        │       ├── grifo-lab.astro
        │       └── noise-monitor.astro
        └── 404.astro
```

**Justificativa dos ajustes sobre a estrutura base:**
- `src/components/paginas/` evita duplicação de marcação entre as 9 páginas PT e as 9 páginas EN: cada arquivo em `src/pages/` e `src/pages/en/` fica mínimo, apenas passando `lang="pt"` ou `lang="en"` para o componente da página.
- `src/styles/` mantém os CSS por grupo separados (`ingles.css`, `video.css`, `projetos.css`), garantindo que cada página carregue somente o que usa e fique abaixo do teto de 14 KB de CSS compactado.
- `src/scripts/cenas/` separa as cenas e os pousos da bola por página, garantindo que nenhuma página carregue JavaScript de outra e fique abaixo do teto de 34 KB de JS compactado.

---

## 7. Metas de desempenho, acessibilidade, SEO e conferência

- **Desempenho:** meta de 60 fps na rolagem, medida em Início e Projetos; laço único lendo medidas antes de escrever; cenas fora da tela pausadas via `IntersectionObserver`. As animações são portadas exatamente como no protótipo, com as mesmas propriedades, durações e curvas (inclusive onde ele anima `height`, `grid-template-rows`, cores ou `background-size`). Se a meta não fechar, parar e mostrar opções ao João: trocar a propriedade animada é mudança de design.
- **Orçamento de peso:** nenhuma página acima de **34 KB de JS** e **14 KB de CSS** compactados (gzip). É meta medida, não licença para mudar o design.
- **Acessibilidade:** operação completa por teclado, foco padrão do navegador, exatamente um `<h1>` por página, `alt` descritivo bilíngue nas imagens de conteúdo, bola e cortina com `aria-hidden="true"`, suporte completo a `prefers-reduced-motion: reduce`.
- **SEO e prévia:** `<title>`, `<meta name="description">`, `canonical`, `hreflang`, `sitemap-index.xml`, `robots.txt` e metadados Open Graph (`og:image` a aprovar na Etapa 6).
- **Conferência obrigatória por etapa:**
  1. `npm run build` sem erros nem warnings críticos.
  2. `npm run comparar` contra o build servido por `npm run preview` (nunca contra `npm run dev`), sem nenhuma diferença não aprovada (relatório em `comparacao/index.html`).
  3. `npm run conferir` passando nos 8 viewports (`1525x682`, `1440x900`, `1920x953`, `1211x757`, `1024x768`, `820x1180`, `390x844`, `360x740`), em Chromium, Firefox e WebKit, validando: zero erros de console, zero overflow lateral, zero imagem quebrada ou sem `alt`, zero link interno quebrado, atributo `lang` coerente com a rota, exatamente um `<h1>`, ausência de travessão longo (`—`), ausência de textos pendentes/placeholders indevidos e ausência de itens exclusivos do protótipo.
  4. Revisão manual de interações (mouse, toque, teclado, menos movimento, botão voltar, FPS em Início e Projetos) e aprovação visual no computador e no celular.

---

## 8. Itens em aberto para etapas futuras

| Item | Etapa prevista | Decisão atual |
|---|---|---|
| Repositório remoto privado até a publicação | Etapa 1 | Aprovado criar privado (`JoaoPrissao/joaoprissao.github.io`) com histórico já limpo para futura publicação |
| Imagem de prévia (`og:image`) e desenho da página `404` | Etapa 6 | Apresentar opções visuais antes de implementar |
| Link `"Como foi feito"` no rodapé de Projetos e texto do `README.md` | Etapa 6 | Revisar texto e registrar diferença aprovada em `diferencas-aprovadas.json` |
| Número de WhatsApp de trabalho nos serviços | Etapa 7 (publicação) | Placeholder centralizado em `src/dados/contatos.ts`; `conferir.mjs` bloqueia publicação sem o número |
