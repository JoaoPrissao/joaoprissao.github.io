# Plano de Construção: Portfólio Pessoal (Fase 3)

- **Data:** 2026-12-21
- **Spec de referência:** `docs/specs/2026-12-21-portfolio-design.md`
- **Status:** Aprovado na Etapa 0 (2026-12-21)
- **Destino no repositório:** `docs/plans/2026-12-21-portfolio.md`

---

## Regras operacionais transversais (todas as etapas)

- **Um chat por etapa.** Ao encerrar cada etapa (ou perto de 70% do contexto), concluir apenas o passo atômico atual, commitar na branch da etapa, atualizar o registro de andamento e abrir novo chat.
- **Branches e commits:** uma branch por etapa (`feat/...`), nunca commitar na `main`, commits pequenos em português no padrão Conventional Commits (`tipo(escopo): descrição`), sem trailers de ferramenta, `git add <arquivo>` por nome, autoria `Joao Vitor Prissao Oliveira <164431824+JoaoPrissao@users.noreply.github.com>`.
- **Higiene de repositório público:** nunca versionar caminhos locais da máquina, notas privadas, arquivos `.local.md`, `.claude/`, `.agent/`, `.agents/`, `.codex/` ou `comparacao/`.
- **Mutação externa somente com OK explícito:** criar repositório, `git push`, abrir PR, `git merge` e publicar em produção.
- **Gates obrigatórios ao fim de cada etapa:** `npm run build`, `npm run comparar` contra `npm run preview` (sem diferenças não aprovadas), `npm run conferir` (Chromium, Firefox e WebKit nos 8 viewports), inspeção manual de animações/interações e aprovação visual no computador e no celular (via `--host`).

---

## Etapa 0 · Plano (sem código)

- [x] Ler documentação do projeto, guias do protótipo e ferramentas, textos aprovados PT/EN e código-fonte do protótipo.
- [x] Inspecionar todas as 9 páginas do protótipo no navegador (computador `1525x682` e celular `390x844`).
- [x] Alinhar pendências da Etapa 1 e decisões abertas (repositório privado, paridade de harness, placeholder de WhatsApp de trabalho, correção da colisão `.gp` no protótipo na Etapa 3).
- [x] Aprovação explícita desta spec e deste plano antes de criar pastas ou código.

---

## Etapa 1 · Base (`feat/base`)

**Entrega:** projeto Astro 7 configurado, Harness Engineering multi-agente completo, tokens/fonte/ícones, peças fixas (topo, menu, bola, onda, cortina, saudação, idioma, aviso, botão WhatsApp, rodapé), os 18 endereços com base + título e os scripts `comparar` e `conferir` rodando.

- [x] Inicializar projeto Astro 7 + TypeScript na pasta do repositório, instalar `lenis`, `@astrojs/sitemap`, `@playwright/test`, `pixelmatch` e `pngjs`, e garantir navegadores Playwright (Chromium, Firefox, WebKit).
- [x] Inicializar Git (`main`), configurar `.gitignore` completo (incluindo `CLAUDE.local.md`, `GEMINI.local.md`, `.claude/`, `.agent/`, `.agents/`, `.codex/`, `comparacao/`) e criar branch `feat/base`.
- [x] Gravar contrato público e documentação: `AGENTS.md` (fonte única de verdade), `CLAUDE.md` (`@AGENTS.md`), `GEMINI.md` (`@AGENTS.md`), `docs/specs/2026-12-21-portfolio-design.md` e `docs/plans/2026-12-21-portfolio.md`.
- [x] Preparar adaptadores e travas locais (fora do Git): `CLAUDE.local.md`, `GEMINI.local.md`, `.claude/aviso-contexto.mjs`, `.claude/settings.local.json` e `.agent/rules/harness.md` (Always On).
- [x] Configurar `astro.config.mjs` (`site`, `trailingSlash: 'always'`, `prefetch: true`, sitemap), `tsconfig.json` e scripts em `package.json` (`dev`, `build`, `preview`, `comparar`, `conferir`).
- [x] Copiar `comparar.mjs` para `scripts/comparar.mjs` e implementar `scripts/conferir.mjs` cobrindo os 8 viewports, 3 motores (Chromium/Firefox/WebKit), console, overflow lateral, imagens/alts, links internos, `lang`, `<h1>`, travessão longo, pendências e restos do protótipo.
- [x] Portar assets base: `public/fonts/host-grotesk.woff2`, `public/icone.svg`, `public/robots.txt` e símbolos SVG (`#jvp` e Phosphor Light).
- [x] Implementar `src/i18n/rotas.ts`, `src/i18n/tipos.ts`, `src/i18n/pt.ts` (base e títulos SEO), `src/i18n/en.ts` (base e títulos SEO), `src/dados/contatos.ts` (com placeholder para WhatsApp de serviços) e `src/dados/ondas.ts`.
- [x] Portar `src/styles/base.css` (tokens, medidas, cores, peças fixas, estilos de transição e suporte a `prefers-reduced-motion`).
- [x] Implementar `src/layouts/Base.astro` e componentes fixos (`Topo.astro`, `MenuPainel.astro`, `Rodape.astro`, `Contato.astro`), incluindo scripts inline no `<head>` para detecção de idioma (páginas PT), classe `js` e estado inicial da cortina (`html.entrando`).
- [x] Portar módulos JS da base (`motor.ts`, `cortina.ts`, `menu.ts`, `bola.ts`, `ondas.ts`, `titulos.ts`, `interacoes.ts`) mantendo durações, curvas e Web Animations API idênticas ao protótipo.
- [x] Criar os 18 endereços (9 PT em `src/pages/` e 9 EN em `src/pages/en/`) contendo o layout base e o título (`<h1>`) da página.
- [x] Rodar gates da Etapa 1: `npm run build`, teste de `comparar.mjs` (gabarito intacto + saudação e cortina), `npm run conferir` (Chromium/Firefox/WebKit), teste de `aviso-contexto.mjs` com `CONTEXTO_JANELA=50000` e inspeção manual (mouse, teclado, menos movimento, botão voltar, `--host` no celular).
- [ ] Com OK explícito, criar repositório remoto privado `JoaoPrissao/joaoprissao.github.io` no GitHub, fazer `git push` da `feat/base` e abrir PR para revisão/merge.

---

## Etapa 2 · Início e Programação em português (`feat/inicio-programacao`)

**Entrega:** páginas `/` e `/programacao/` completas em português, sem nenhuma diferença no comparador.

- [x] Preparar e otimizar as imagens de Início e Programação em `src/assets/img/` (partindo dos originais e recortes da tabela do protótipo).
- [x] Portar `src/dados/jornal.ts` (`SOM`, `CORTES`, `DUR`) e textos/rótulos PT de Início e Programação em `src/i18n/pt.ts`.
- [x] Implementar a página Início (`/`) com todas as seções na ordem exata: abertura (nome e trabalhos passando), Programação (4 projetos na rolagem), Inglês (frase corrigida + seta), Vídeo (linha do tempo do Jornal Semanal + monitor com bola pulsante), Trabalhos (lista que abre no lugar) e Contato + rodapé com `"Quero um site assim"`.
- [x] Implementar a página Programação (`/programacao/`) com todas as seções: Entra e sai (4 sistemas + ordem de serviço, planilha, decisão e barras de som), Organização empresarial (Gerezin + 2 telas mobile), Automação de tarefas (planilha lida pela linha amarela), Implementação de IA (foto da sala + conversa WhatsApp), Manter funcionando (3 níveis), Como funciona, Dúvidas e Contato com assinatura `Prisoli Tech` + rodapé com `"Quero um site assim"`.
- [x] Portar os scripts de cenas e pousos (`src/scripts/cenas/inicio-faixas.ts`, `src/scripts/cenas/inicio-cenas.ts` e `src/scripts/cenas/programacao.ts`).
- [x] Rodar `npm run build`, `npm run comparar -- --paginas inicio,programacao`, `npm run conferir` (Chromium/Firefox/WebKit), medir FPS durante rolagem no Início e verificar orçamento de peso JS/CSS.
  - Auditoria de 22/12/2026: build, tipos, conferir (432 verificações) e comparar (257 telas) passaram. O comparador acusou 2 telas numa de três rodadas completas e passou nas outras (instabilidade registrada). Todo o código da etapa foi escrito pelo executor; quem planejou e conferiu não escreveu código.
  - Ainda não medidos com exatidão: peso gzip por página (bruto: CSS 30,7 KB; JS cerca de 46 KB somado) e 60 fps na rolagem. Ficam para a Etapa 6.
- [ ] Apresentar relatório (`comparacao/index.html`), revisar no computador e no celular (`--host`) e obter OK para push/PR/merge.

---

## Etapa 3 · Aulas de inglês e Vídeo em português (`feat/ingles-video`)

**Entrega:** páginas `/ingles/` e `/video/` completas em português, sem nenhuma diferença no comparador.

- [x] Portar para `src/styles/base.css` o bloco de peças comuns que fica no fim de `fonte/base.css` (`.fn`, `.vg` e `.ps.p3 ol`, usadas por Inglês, Vídeo e Monitor de ruído). O protótipo já vem corrigido (seção 4 da spec): não editar nada em `design/`.
- [x] Preparar e otimizar as imagens de Inglês (`apostila`) e Vídeo (`liga`) e completar `src/dados/jornal.ts` com `BRUTO`, `TRECHOS`, `DURA` e `FINAL` exatos.
- [x] Portar `src/styles/ingles.css` e `src/styles/video.css` (carregados somente em suas respectivas páginas).
- [x] Implementar `/ingles/` com todas as seções: abertura (frase interativa com 4 opções e resposta), A aula minuto a minuto (apostila + barra de 60 min), Planos (tabela interativa com bola no plano escolhido + aula avulsa e experimental), Entrevistas e Trabalho (24 bolas), Currículo e LinkedIn em inglês (3 frases riscadas/amarelas + R$ 90 / R$ 150), Como funciona, Dúvidas e Contato + rodapé com `"Quero um site assim"`.
- [x] Implementar `/video/` com todas as seções: abertura (preview + timecode), Antes e depois (3 gravações -> 22 trechos -> 1 min 21 s com vinhetas), O que entra (legendas, trilha, capa, 2 rodadas de ajustes), Como funciona, Dúvidas, Contato + rodapé com `"Quero um site assim"` e linha do tempo fixa inferior da página.
- [x] Portar os scripts de cenas e pousos (`src/scripts/cenas/ingles.ts` e `src/scripts/cenas/video.ts`).
- [ ] Rodar `npm run build`, `npm run comparar -- --paginas inicio,programacao,ingles,video`, `npm run conferir` (Chromium/Firefox/WebKit) e revisar no computador e no celular (`--host`). Comparador (487 telas iguais) e `conferir` (432 verificações) passaram em 23/12/2026; falta a revisão do João no computador e no celular.
  - Auditoria de 23/12/2026, por um chat que não executou a etapa: aprovada com ressalvas. Build, tipos, conferir (432) e comparar (487 telas) passaram de novo; destinos de link conferidos à mão. As tarefas 3-03a a 3-09 foram escritas por quem conferia (sem cota do executor). O comparador não confere o movimento de Inglês e Vídeo (fotografa com movimento reduzido): uma espera alterada na frase não foi pega, e as animações foram conferidas por leitura contra o protótipo.

---

## Etapa 4 · Projetos e os quatro destaques em português (`feat/projetos`)

**Entrega:** `/projetos/` e os 4 estudos de caso (`/projetos/gerezin-crm/`, `/projetos/nextm/`, `/projetos/grifo-lab/`, `/projetos/monitor-de-ruido/`) completos em português, respeitando a separação de mão única e passando no comparador.

- [ ] Preparar e otimizar todas as imagens de Projetos e dos 4 destaques (incluindo os prints novos da Gerezin, NexTM, Grifo Lab, Monitor e foto de perfil) e copiar `Artigo_ED2_ordenacao.pdf` para `public/documentos/`.
- [ ] Portar `src/styles/projetos.css` (a `.gp` da Gerezin já vem como `.gz .gp` no protótipo), `src/dados/projetos.ts` e o conteúdo estruturado em `src/content/projetos/pt/` a partir do texto aprovado em PT (excluindo notas em itálico, rótulo `"Áreas"` e `"Sem link."`).
- [ ] Implementar `/projetos/`: topo com contagem dinâmica (`13`) e alternador Destaques / Por área, 4 painéis de destaque, cards e Outros projetos expansíveis no lugar, filtro por área com contagens dinâmicas, Sobre mim, linha do tempo de Experiência (com `"Hoje"` dinâmico e links que abrem o card/destaque), Formação/Conhecimentos/Certificações/Idiomas e Contato para recrutadores (sem serviços e sem `"Quero um site assim"`).
- [ ] Implementar as 4 páginas de destaque com suas cenas próprias:
  - Gerezin CRM: cena sticky das 6 etapas (Orçamento ao Financeiro) + painel da nota fiscal + números.
  - NexTM: tabela `"Na planilha / Depois de ler"` com grifo amarelo + painel Revisão MTM + roteiro da demo.
  - Grifo Lab: gráfico de barras animadas (47%, 84,5%, 87,5%, 92% vs linha de referência 89,25%) + painel de jurimetria.
  - Monitor de ruído: sequência interativa de 10 quadros com alerta em 6/10 + gráfico de dose NR-15.
- [ ] Portar `src/scripts/cenas/projetos.ts` e `src/scripts/cenas/destaque.ts` (pousos da bola na linha aberta, em `"Hoje"`, nos passos do Gerezin, na curva do Grifo e nos quadros/alerta do Monitor).
- [ ] Rodar `npm run build`, `npm run comparar` nas 9 páginas PT, `npm run conferir` (Chromium/Firefox/WebKit), medir FPS em Projetos e revisar no computador e no celular (`--host`).

---

## Etapa 5 · Inglês no site todo (`feat/ingles-site`)

**Entrega:** todas as 9 páginas em `/en/...` preenchidas palavra por palavra com os textos aprovados em inglês, textos alternativos em inglês, saudação invertida (`"Hello"` -> `"Olá"`), cortina e links bilíngues funcionando.

- [ ] Popular integralmente `src/i18n/en.ts` a partir de `textos-do-prototipo-en.md` e `titulos-e-descricoes.md` (incluindo apóstrofo curvo `’`, mantendo em português os trechos de desenho marcados como tal).
- [ ] Popular `src/content/projetos/en/` a partir de `pagina-projetos-en.md` (mesmo schema estrito de `pt/`, número de WhatsApp com `+55` no link).
- [ ] Ligar todas as 9 páginas em `src/pages/en/` aos componentes de página com `lang="en"`, garantindo `lang="en"` no `<html>`, `hreflang` bidirecional, seletor PT/EN levando ao par exato e redirecionamento automático só nas páginas PT.
- [ ] Validar que não existe texto em português vazando nas páginas EN (exceto trechos propositais marcados nos arquivos aprovados) nem chaves faltantes.
- [ ] Rodar `npm run build`, `npm run comparar` (garantir zero regressão no PT), `npm run conferir` nas 18 rotas (Chromium/Firefox/WebKit) e revisar todas as páginas em EN no computador e no celular (`--host`).

---

## Etapa 6 · Acabamento (`feat/acabamento`)

**Entrega:** imagem de prévia (`og:image`), página `404`, link `"Como foi feito"` + `README.md`, licenças, revisão final de SEO/peso/acessibilidade/links e limpeza completa do histórico/repositório.

- [ ] Apresentar opções visuais para a imagem de prévia (`og:image`, incluindo prévia de `/projetos/` para o LinkedIn) e para a página `404` (usando o texto aprovado); implementar somente após OK.
- [ ] Escrever `README.md` na voz do João (como o site foi feito, escolhas, conferência), aprovar o texto e (com OK) adicionar o link discreto `"Como foi feito"` no rodapé de Projetos registrando a diferença aprovada em `diferencas-aprovadas.json`.
- [ ] Incluir avisos de licença: Host Grotesk (OFL), Phosphor Icons (MIT) e Lenis (MIT).
- [ ] Conferir todos os links externos (incluindo nomes dos botões na demo do NexTM e existência/higiene dos READMEs dos repositórios linkados).
- [ ] Auditar orçamento de peso (≤ 34 KB JS e ≤ 14 KB CSS compactados por página), acessibilidade (teclado, leitor de tela, `prefers-reduced-motion`, `alt`s), SEO (`canonical`, `hreflang`, `sitemap`, `robots.txt`, Open Graph) e higiene de repositório público (nenhum arquivo sensível ou caminho local no working tree nem no histórico Git).
- [ ] Rodar `npm run build`, `npm run comparar` (todas as páginas PT) e `npm run conferir` (todas as 18 páginas + 404, em Chromium, Firefox e WebKit).

---

## Etapa 7 · Publicação (`feat/publicacao`, somente com OK explícito)

**Entrega:** site no ar em `https://joaoprissao.github.io/`, tudo junto, após todas as pendências resolvidas.

- [ ] Confirmar o checklist pré-publicação do João, que fica fora do repositório: número de WhatsApp de trabalho preenchido em `src/dados/contatos.ts`, nota de direitos no README do Grifo Lab e as demais pendências da lista.
- [ ] Adicionar workflow oficial do Astro para GitHub Pages (`.github/workflows/deploy.yml`).
- [ ] Rodar `npm run build`, `npm run comparar` e `npm run conferir` finais (100% verdes, inclusive WhatsApp de trabalho preenchido).
- [ ] Com OK explícito: tornar o repositório público, configurar `Settings > Pages > GitHub Actions`, fazer merge final na `main` e acompanhar o deploy.
- [ ] Verificar em produção: os 18 endereços, a `404`, as mensagens prontas do WhatsApp, a prévia no WhatsApp e no LinkedIn e a navegação no celular real.
