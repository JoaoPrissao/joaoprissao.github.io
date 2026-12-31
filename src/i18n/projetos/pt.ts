import { CASO, ITENS, type ProjetoItemId } from '../../dados/projetos';
import { baixar, externo } from './links';
import type { TextosProjetos } from './tipos';

// Links externos de cada projeto sem página própria, por id.
const ITEM = Object.fromEntries(ITENS.map(i => [i.id, i.links])) as Record<
  ProjetoItemId,
  Readonly<Record<string, string>>
>;

// Textos aprovados de Projetos em português, os mesmos do protótipo (pag-dados.js e mon-projetos.js).
export const PROJETOS_PT: TextosProjetos = {
  pagina: {
    bancada: {
      procuro: 'Procuro estágio.',
      lerSobre: 'Ler sobre ele',
      mais: 'E mais {n}',
      tudo: 'Tudo',
      de: 'de',
      ariaFila: 'Arraste para ver as outras coisas da bancada',
      limite: '85 dB(A), o limite da NR-15',
      agora: 'agora',
    },
    apresentacao: 'João Vitor Prissão Oliveira. Engenharia de Computação na UTFPR, com foco em dados e IA.',
    ariaAreas: 'Áreas',
    areas: ['Dados e IA', 'Sistemas e produto', 'Mercado financeiro', 'Outros projetos'],
    emAndamento: 'Em andamento',
    casos: {
      gerezin: {
        resumo: 'Do orçamento ao recibo, com estoque, financeiro e o técnico em campo pelo celular.',
        prova: 'Usado todos os dias, com mais de 1.700 testes automatizados.',
        papel: 'Fiz sozinho',
        periodo: '2025 até hoje',
      },
      nextm: {
        resumo: 'Lê a planilha de tempos e a demanda e calcula a ficha de uma operação de costura.',
        prova: '1º lugar no Hackathon Karsten/UTFPR 2026.',
        papel: 'Ingestão de dados, equipe de 5',
        periodo: '2026',
      },
      grifo: {
        resumo: 'Um modelo pequeno que aprendeu com um grande a ler decisões judiciais.',
        prova: '92% de acerto. O modelo grande fez 89,25%.',
        papel: 'O modelo, equipe de 3',
        periodo: '2026',
      },
      monitor: {
        resumo: 'O microfone mede o barulho de uma linha de costura. Se passa do limite, a câmera confere o protetor auricular.',
        papel: 'A câmera, equipe de 5',
        periodo: '2026',
      },
    },
    itens: {
      alpha: {
        titulo: 'Alpha Asymmetry Screener',
        oQue: 'Engenharia de dados, equipe de 7',
        linha: 'Cada demonstrativo só entra no dia em que foi entregue. O modelo não vê o futuro.',
        html: '<p>Ranqueia micro e small caps da B3 e dos EUA pelo crescimento operacional, para a Liga de Mercado Financeiro da UTFPR. Na equipe de 7, faço parte do squad de engenharia de dados e desenvolvo os pipelines que trazem os demonstrativos da SEC e da CVM e as cotações da B3 e dos EUA. Cada dado só entra a partir da data oficial de entrega, para o modelo não “ver o futuro”. Auditei 47 arquivos trimestrais da SEC, com 77 mil demonstrativos válidos.</p><p>Tecnologias: Python, Polars, Parquet, Pydantic e pytest. Código privado.</p>',
      },
      financas: {
        titulo: 'App de finanças pessoais com IA',
        oQue: 'Individual',
        linha: 'Você manda o gasto pelo WhatsApp, e ele vira dado organizado.',
        html: `<p>Você manda o gasto pelo WhatsApp, do jeito que falaria, e um modelo de linguagem transforma a mensagem em dado organizado. É um projeto individual, feito para vários usuários, com os dados de cada um isolados por Row-Level Security no PostgreSQL, e tem mais de 150 testes. Ainda não está no ar.</p><p>Tecnologias: FastAPI, PostgreSQL, Next.js, API do WhatsApp e API da OpenAI. ${externo(ITEM.financas.repositorio, 'Repositório no GitHub')}</p>`,
      },
      leme: {
        titulo: 'Leme',
        oQue: 'Individual',
        linha: 'O dia vira um mar com ilhas. O barco mostra o que fazer agora.',
        html: '<p>Aplicativo de Windows que junta agenda, tarefas e projetos numa janela e responde “o que eu faço agora?”. Guarda tudo no computador e sincroniza entre duas máquinas, mesmo depois de ficar sem internet. Em desenvolvimento.</p><p>Tecnologias: Python, FastAPI, React, Tauri, SQLite e PostgreSQL. Código privado.</p>',
      },
      quant: {
        titulo: 'Desafio Quant AI Itaú Asset 2026',
        oQue: 'Equipe de 3',
        linha: 'O sinal da pesquisa não se sustentou no teste, e o relatório rejeitou a tese.',
        html: `<p>Estratégia de reversão de curto prazo em nove ETFs setoriais dos EUA. O critério de aprovação e os testes placebo foram registrados antes de abrir o período de teste. O sinal que era significativo na pesquisa (p = 0,005) não se sustentou fora da amostra (p = 0,90), e o relatório rejeitou a tese. Numa equipe de 3, cada um fez um pouco de tudo: código da estratégia, dados, validação estatística e relatório. Ganhamos certificado de participação.</p><p>Tecnologias: Python, teste de permutação com 5.000 sorteios e validação fora da amostra. ${externo(ITEM.quant.repositorio, 'Repositório no GitHub')}</p>`,
      },
      capacitacao: {
        titulo: 'Capacitação em Ferramentas de IA para Professores',
        nomeCurto: 'Capacitação em IA para professores',
        oQue: 'Instrutor',
        linha: 'Fui um dos instrutores de IA de mais de 900 professores da rede municipal, em 10 turmas.',
        html: '<p>Fui um dos instrutores de uma formação em IA para mais de 900 professores da rede municipal de Apucarana, feita pela UTFPR Apucarana com a Autarquia Municipal de Educação (AME) em 10 turmas, de agosto a outubro de 2026. Participaram professores da Educação Infantil ao 5º ano, de Educação Física, de Inglês, de Espanhol e de Libras. Mostramos na prática como a IA ajuda a planejar aulas, criar atividades e adaptar conteúdos, e como usar essas ferramentas com critério. Na avaliação da turma de 12/08, 53 das 57 respostas deram “Muito Bom”.</p>',
      },
      decibeis: {
        titulo: 'Decibéis',
        oQue: 'Jogo em Python',
        linha: 'Acertar o ritmo multiplica o dano.',
        html: `<p>RPG de turnos sobre uma banda de rock em turnê contra “O Empresário”, com um minigame de ritmo que multiplica o dano. Fiz sozinho como projeto final de POO (UTFPR, 2026), em Python com pywebview. O README registra 361 testes e 95% de cobertura. ${externo(ITEM.decibeis.repositorio, 'Repositório no GitHub')}</p>`,
      },
      trunfo: {
        titulo: 'Super Trunfo Pokémon',
        oQue: 'Jogo em C',
        linha: 'Duas cartas, um atributo. A maior leva.',
        html: `<p>Jogo de cartas no terminal, em C, com as cartas lidas de um CSV e salvas em arquivo binário. Fiz sozinho como projeto de Fundamentos da Programação. ${externo(ITEM.trunfo.repositorio, 'Repositório no GitHub')}</p>`,
      },
      mips: {
        titulo: 'Simulador MIPS com pipeline',
        oQue: 'Python, em dupla',
        linha: 'Cinco estágios. A instrução que depende da outra espera um ciclo.',
        html: `<p>Simulador visual de um processador MIPS de 32 bits com pipeline de 5 estágios, detecção de conflitos (hazards) e adiantamento de dados (forwarding), em Python com Tkinter. Fiz em dupla para Arquitetura e Organização de Computadores (2025). ${externo(ITEM.mips.repositorio, 'Repositório no GitHub')}</p>`,
      },
      so: {
        titulo: 'Concorrência com processos em C',
        oQue: 'C, em dupla',
        linha: 'Cinco filósofos, cinco garfos, e ninguém trava.',
        html: `<p>Produtor-consumidor e jantar dos filósofos usando processos (fork), memória compartilhada e semáforos, sem deadlock. Fiz em dupla para Sistemas Operacionais (2026). ${externo(ITEM.so.repositorio, 'Repositório no GitHub')} e ${externo(ITEM.so.video, 'vídeo')}</p>`,
      },
      ordenacao: {
        titulo: 'Comparação de algoritmos de ordenação',
        oQue: 'Artigo e C',
        linha: 'Três jeitos de pôr a mesma lista em ordem, comparados em tempo e memória.',
        html: `<p>Artigo individual no formato SBC comparando Bubble Sort, Insertion Sort e Quick Sort em C, por tempo e memória, em quatro tipos de entrada. O Quick Sort com pivô ingênuo não terminou de ordenar listas já ordenadas de 500 mil e 1 milhão de elementos dentro do tempo limite. Feito para Estrutura de Dados 2 (2026). ${baixar(ITEM.ordenacao.pdf, 'PDF para baixar')}.</p>`,
      },
    },
    sobreTitulo: 'Sobre mim',
    sobre:
      '<p>Estudo Engenharia de Computação na UTFPR, em Apucarana, com foco em dados e IA. Desenvolvi do zero o sistema de gestão que a Gerezin Refrigeração usa no dia a dia, incluindo o pipeline que transforma as notas fiscais em PDF em dados de estoque e margem no PostgreSQL. Na Liga de Mercado Financeiro da UTFPR, trabalho com engenharia de dados financeiros (SEC, CVM e B3), e liderei um projeto de destilação de modelo de linguagem para documentos jurídicos.</p><p>Procuro estágio em dados, IA e tecnologia, presencial (em Apucarana e região, até Londrina e Maringá), híbrido ou remoto.</p>',
    experienciaTitulo: 'Experiência',
    hoje: 'Hoje',
    verEstudo: 'Ver o estudo de caso',
    verProjeto: 'Ver o projeto',
    experiencia: [
      {
        cargo: 'Analista de Sistemas e Desenvolvedor',
        local: 'Gerezin Refrigeração, Apucarana, PR',
        periodo: 'jun/2025 até hoje',
        texto:
          'Desenvolvi do zero o sistema de gestão que a empresa usa no dia a dia, incluindo o pipeline que lê as notas fiscais em PDF e atualiza estoque, custo e margem no PostgreSQL. Também cuido da publicação, do backup e do monitoramento.',
      },
      {
        cargo: 'Assistente de Operações',
        local: 'Gerezin Refrigeração, Apucarana, PR',
        periodo: 'jul/2023 a jun/2025',
        texto:
          'Rotinas de estoque, atendimento e ordens de serviço: as mesmas que depois transformei em sistema e em dados.',
      },
      {
        cargo: 'Membro, Quantitative Research & Data Science',
        local: 'Liga de Mercado Financeiro UTFPR',
        periodo: 'mai/2026 até hoje',
        texto:
          'No processo seletivo, que teve uma tese quantamental e a imersão GROWY, fiquei entre os 20% melhores de mais de 120 candidatos. Fui trainee até setembro de 2026. No squad de engenharia de dados do Alpha Asymmetry Screener, desenvolvo os pipelines dos demonstrativos da SEC e da CVM e das cotações.',
      },
      {
        cargo: 'Instrutor de IA',
        local: 'Capacitação em Ferramentas de IA para Professores, UTFPR Apucarana',
        periodo: 'ago a out/2026',
        texto:
          'Com a equipe da UTFPR, ensinei professores da rede municipal de Apucarana a usar ferramentas de IA no dia a dia.',
      },
      {
        cargo: 'Professor de Inglês',
        local: 'Yázigi, Apucarana, PR',
        periodo: 'jan/2026 até hoje',
        texto: 'Aulas para turmas de adolescentes e adultos, do básico ao avançado.',
      },
      {
        cargo: 'Estagiário Assistente Administrativo',
        local: 'Prefeitura Municipal de Apucarana, PR',
        periodo: 'jun/2022 a jun/2023',
        texto: 'Atendimento ao público, apoio em processos seletivos e controle de documentos físicos e digitais.',
      },
    ],
    curriculo: [
      {
        titulo: 'Formação',
        html: '<p>Engenharia de Computação · Universidade Tecnológica Federal do Paraná (UTFPR), Apucarana · 2024 a 2028</p>',
      },
      {
        titulo: 'Conhecimentos',
        html: '<ul><li><b>Dados:</b> SQL, PostgreSQL, modelagem relacional, ETL, Pandas, Polars, Parquet e Excel (OpenPyXL).</li><li><b>IA e machine learning:</b> modelos de linguagem (API da OpenAI e Ollama), fine-tuning com LoRA (Hugging Face Transformers, PEFT e TRL), scikit-learn (SVM e Random Forest) e OpenCV.</li><li><b>Estatística e validação:</b> teste de permutação, validação fora da amostra, F1, AUC e vieses de look-ahead e de sobrevivência.</li><li><b>Engenharia:</b> Python, FastAPI, Pydantic, pytest, TypeScript, React, Docker, Git, GitHub Actions, Linux, Claude Code e Codex.</li></ul>',
      },
      {
        titulo: 'Certificações',
        html: '<ul><li>SQL · Alura · julho de 2026</li><li>Matemática para Data Science · Alura · julho de 2026</li><li>Python: Inteligência Artificial Aplicada · Alura · março de 2026</li><li>NDG Linux Unhatched · Cisco Networking Academy · abril de 2024</li><li>Carreira Desenvolvimento Back-End Java · Alura · dezembro de 2025</li><li>Introduction to IoT · Cisco · agosto de 2025</li></ul>',
      },
      {
        titulo: 'Idiomas',
        html: '<ul><li>Inglês: fluente. Curso avançado concluído no Yázigi em julho de 2026 (nível C1), onde hoje dou aula.</li><li>Português: nativo.</li></ul>',
      },
    ],
  },
  destaques: {
    proximo: 'Próximo projeto',
    passosGerezin: ['Orçamento', 'Ordem de serviço', 'Técnico em campo', 'Estoque', 'Recibo', 'Financeiro'],
    leitura: {
      cabecalho: ['Exemplo', 'Na planilha', 'Depois de ler'],
      linhas: [
        ['Separador de milhar', '5,000', '5000'],
        ['Códigos parecidos', '1.10 e 1.1', 'dois códigos'],
        ['Vírgula ou ponto', '0.031 e 0,031', 'o mesmo número'],
      ],
    },
    curva: {
      rotulos: ['Sem treino', 'Com 50 exemplos', 'Com 150 exemplos', 'Com o segmento oficial do tribunal'],
      modelo: 'Modelo grande: 89,25%',
      legenda: 'Acerto médio nos quatro campos, em 100 ementas de teste.',
    },
    quadros: {
      semProtetor: 'de 10 quadros sem protetor',
      alerta: 'Alerta',
      legenda: 'Sequência de exemplo.',
    },
    casos: {
      gerezin: {
        nomeCurto: 'Gerezin',
        frase:
          'Sistema de gestão em produção na Gerezin Refrigeração, do orçamento ao recibo: ordens de serviço, técnico em campo pelo celular, estoque e financeiro.',
        ficha: [
          { rotulo: 'Papel', html: 'Tudo, do banco de dados às telas' },
          { rotulo: 'Quando', html: '2025 até hoje' },
          { rotulo: 'Código', html: 'Privado' },
        ],
        numeros: [
          { valor: '969', texto: 'testes automatizados no back-end' },
          { valor: '796', texto: 'no front-end (dezembro de 2026)' },
        ],
        notaNumeros: 'Backup diário, com restauração testada.',
        legendaFim: 'A nota do fornecedor, lida pelo sistema.',
        secoes: [
          {
            chave: 'problema',
            titulo: 'O problema',
            html: '<p>Trabalho na Gerezin desde julho de 2023, na operação: estoque, atendimento e ordens de serviço. Essas rotinas eram feitas em papel. Comecei a programar em 2024 e, em 2025, levantei com o dono e com os técnicos como cada uma funcionava, para transformá-las em regras de negócio e num sistema. Hoje ele é usado todos os dias pelo dono e pelos técnicos da empresa.</p>',
          },
          {
            chave: 'solucao',
            titulo: 'A solução',
            html: '<p>O sistema acompanha cada serviço do começo ao fim. O orçamento aprovado vira uma ordem de serviço com as peças. O técnico recebe o roteiro no celular e registra ali as fotos de antes e depois e a assinatura. Na conclusão, as peças saem do estoque e sai o recibo em PDF. Tudo chega ao financeiro e ao painel de indicadores que o dono acompanha.</p><p>Em volta desse fluxo, a entrada de peças lê a nota fiscal eletrônica do fornecedor e atualiza estoque, custo e margem sem digitação. Um robô no WhatsApp ajuda na retenção de clientes, e tudo o que cada usuário faz no sistema fica registrado.</p><p>Por dentro, o banco é PostgreSQL com SQL puro: modelo relacional normalizado, migrações versionadas, Row-Level Security e trilha de auditoria de todas as alterações. A API em FastAPI tem login com JWT e permissões por perfil. Os relatórios de faturamento, inadimplência, despesas e margem saem de consultas SQL e de Pandas, com exportação para Excel.</p>',
          },
          {
            chave: 'papel',
            titulo: 'Meu papel',
            html: '<p>Sou o único desenvolvedor, do banco de dados às telas e à operação: publicação, backup e monitoramento. Desenvolvo com harness engineering e orquestração de agentes de IA (Claude Code). Defino as regras e o contexto do projeto (AGENTS.md e CLAUDE.md), escrevo a especificação e o plano de cada fase antes do código e só aprovo uma entrega depois de revisá-la e de ela passar nos testes automatizados do CI. O código também passa por auditorias periódicas.</p>',
          },
          { chave: 'numeros', titulo: 'Números', html: '' },
          {
            chave: 'tecnologias',
            titulo: 'Tecnologias',
            html: '<p>React, TypeScript, FastAPI (Python), PostgreSQL com SQL puro, Supabase, Docker, GitHub Actions, Render e Sentry.</p>',
          },
          {
            chave: 'aprendi',
            titulo: 'O que aprendi',
            html: '<p>Conhecer a operação antes de programar fez diferença: as rotinas que eu já fazia viraram as regras de negócio do sistema. Também aprendi que manter um sistema em produção dá tanto trabalho quanto construí-lo. Os testes no CI, o backup testado e o monitoramento são o que me deixam mudar o código enquanto a empresa usa.</p>',
          },
          {
            chave: 'codigo',
            titulo: 'Código e imagens',
            html: '<p>O código é privado. Os prints são de uma conta de demonstração, sem dados de clientes.</p>',
          },
        ],
      },
      nextm: {
        nomeCurto: 'NexTM',
        frase:
          'Ferramenta de engenharia de tempos e métodos que lê as planilhas de cadastro e a demanda de uma operação de costura e gera a ficha de Processo Operacional com os tempos. 1º lugar no Hackathon Karsten/UTFPR 2026.',
        ficha: [
          { rotulo: 'Papel', html: 'Ingestão de dados, numa equipe de 5' },
          { rotulo: 'Quando', html: 'Novembro de 2026' },
          { rotulo: 'Demo', html: externo(CASO.nextm.links.demo, 'nex-tm.vercel.app') },
        ],
        numeros: [
          { valor: '14', texto: 'casos de teste na ingestão' },
          { valor: '0,9409', texto: 'min de tempo padrão. Cálculo igual ao gabarito oficial do kit' },
          { valor: '1º', texto: 'lugar no Hackathon Karsten/UTFPR 2026' },
        ],
        secoes: [
          {
            chave: 'desafio',
            titulo: 'O desafio',
            html: '<p>Em novembro de 2026, numa equipe de 5, construímos o NexTM em pouco mais de uma semana para um desafio real de tempos e métodos da Karsten, e ficamos em 1º lugar. A entrada são as planilhas de cadastro de tempos padrão (MTM) e de máquinas, mais a demanda de costura. A saída é a ficha de Processo Operacional, com os tempos calculados.</p>',
          },
          {
            chave: 'solucao',
            titulo: 'A solução',
            html: '<p>O NexTM calcula os tempos, mostra a memória de cálculo e gera a ficha na tela e em ODS. Também tem um simulador de cenários com meta, a medição de campo e um Copiloto com IA que sugere ações, sempre com revisão e confirmação de quem usa. O cálculo bate com o gabarito oficial do kit do desafio.</p>',
          },
          {
            chave: 'papel',
            titulo: 'Meu papel',
            html: '<p>A minha parte foi a ingestão de dados. Transformei a planilha de cadastros (ODS ou XLSX) e a demanda (TXT, CSV ou planilha) em dados confiáveis para o cálculo: cada valor guarda de onde veio, e cada erro aponta a célula ou a linha exata.</p><p>Cobri com testes os casos difíceis do arquivo real, como células repetidas do formato ODS, “5,000” que precisa virar 5000, códigos 1.10 e 1.1 que não podem virar o mesmo número, vírgula ou ponto decimal, quebras de linha diferentes e arquivos inválidos ou grandes demais.</p><p>Na fase final, fiz a biblioteca de fichas salvas, primeiro no computador (IndexedDB) e, com login, na nuvem (Supabase), sem apagar nem sobrescrever nada. Na apresentação final, operei o sistema ao vivo.</p>',
          },
          { chave: 'numeros', titulo: 'Números', html: '' },
          {
            chave: 'tecnologias',
            titulo: 'Tecnologias',
            html: '<p>TypeScript, React, Vite, Zod, decimal.js, SheetJS, Vitest e Playwright; na fase final, IndexedDB e Supabase.</p>',
          },
          {
            chave: 'demo',
            titulo: 'Teste a demo',
            html: `<p>A demo pública está em ${externo(CASO.nextm.links.demo, 'nex-tm.vercel.app')}. O código é privado.</p><ol><li>Em Início, clique em “Carregar kit oficial”.</li><li>Em Revisão MTM, veja a sequência que a ingestão leu (2.1, 1.1, 3.1) e siga para o cálculo.</li><li>Na Ficha PO, confira as parcelas e a origem de cada valor e baixe a ficha em ODS.</li></ol>`,
          },
          {
            chave: 'aprendi',
            titulo: 'O que aprendi',
            html: '<p>Dado real nunca chega limpo: boa parte do meu trabalho foi tratar casos que só aparecem no arquivo de verdade, e cada um virou um teste. Também aprendi que um erro que aponta a célula exata vale muito para quem usa, porque a pessoa corrige o arquivo sem depender de mim.</p>',
          },
        ],
      },
      grifo: {
        nomeCurto: 'Grifo Lab',
        subtitulo: 'destilação jurídica',
        frase:
          'Um modelo pequeno, que roda num computador comum, aprende com um modelo grande a extrair dados de decisões judiciais, e uma auditoria mede se ele guardou os textos usados no treino.',
        ficha: [
          { rotulo: 'Papel', html: 'Líder da equipe de 3, e o modelo' },
          { rotulo: 'Quando', html: '2026' },
          {
            rotulo: 'Links',
            html: `${externo(CASO.grifo.links.repositorio, 'Repositório')} e ${externo(CASO.grifo.links.video, 'vídeo')}`,
          },
        ],
        secoes: [
          {
            chave: 'pergunta',
            titulo: 'A pergunta',
            html: '<p>Na disciplina Oficina de Integração (UTFPR, 2026), fizemos em uma equipe de 3 um estudo de engenharia reversa. Tratamos um modelo grande (Qwen2.5, de 7,6 bilhões de parâmetros) como caixa-preta e usamos as respostas dele para treinar um modelo de 0,5 bilhão. Esse modelo pequeno extrai de ementas de acórdãos o resultado do recurso, se houve dano moral, o valor da indenização e o segmento da empresa.</p><p>Queríamos saber duas coisas: o quanto o modelo pequeno chega perto do grande e se ele guarda os textos usados no treino. Escolhemos a área jurídica porque o corpus é aberto e o sigilo é uma preocupação real nela.</p>',
          },
          {
            chave: 'papel',
            titulo: 'Meu papel',
            html: '<p>Liderei a equipe e fiquei com o modelo. Montei a consulta ao modelo grande, com as respostas em JSON validadas e guardadas em cache, e treinei as versões do modelo pequeno com LoRA: com 50, 150 e 400 exemplos, e uma versão com o segmento oficial do tribunal. Também organizei o trabalho da equipe com agentes de IA (as regras no AGENTS.md, o contrato de dados entre as frentes e as tarefas de cada um) e cuidei da integração, do vídeo e do relatório.</p>',
          },
          {
            chave: 'resultados',
            titulo: 'Resultados',
            html: '<p>Em 100 ementas de teste, com gabarito revisado por pessoas:</p><ul><li>Sem treino, o modelo pequeno acertava 47% (média dos quatro campos). Com 50 exemplos, chegou a 84,5%, e com 150, a 87,5%, perto dos 89,25% do modelo grande.</li><li>Com o segmento oficial do tribunal no treino, chegou a 92%, acima do modelo grande. Essa versão ainda não passou pela auditoria.</li><li>Auditoria: treinado só nas respostas, o modelo não mostra sinal de ter guardado os textos do treino (AUC de 0,49, igual à do modelo sem treino). Treinado com o texto completo, o sinal aparece (AUC de 0,84), mas ele não reproduziu nenhum dos 10 códigos secretos colocados no treino. Por isso, para o produto, a recomendação é treinar só nas respostas.</li><li>Custo: 1.000 ementas em 40 minutos, com R$ 0,05 de energia, num PC com placa de vídeo, 2,5 vezes mais rápido que o modelo grande. Só no processador, leva pouco mais de 2 horas. Pelas APIs comerciais, o mesmo trabalho custaria de R$ 0,63 a R$ 50,08.</li><li>165 testes automatizados, que rodam no GitHub Actions a cada mudança.</li></ul>',
          },
          {
            chave: 'produto',
            titulo: 'O produto',
            html: '<p>Também fizemos uma aplicação web. Você cola uma ementa ou envia um TXT ou PDF, e o Grifo Lab devolve os campos junto com os trechos que os justificam. Ela tem ainda um painel de jurimetria sobre 2.116 ementas.</p>',
          },
          {
            chave: 'tecnologias',
            titulo: 'Tecnologias',
            html: '<p>Python, PyTorch, Transformers e PEFT (LoRA), Ollama com o Qwen2.5, Pydantic, scikit-learn, FastAPI, pytest e GitHub Actions; o treino foi no Google Colab.</p>',
          },
          {
            chave: 'links',
            titulo: 'Links',
            html: `<ul><li>${externo(CASO.grifo.links.repositorio, 'Repositório no GitHub')}</li><li>${externo(CASO.grifo.links.video, 'Vídeo de 3 minutos entregue na disciplina')}</li></ul>`,
          },
          {
            chave: 'aprendi',
            titulo: 'O que aprendi',
            html: '<p>Numa tarefa bem definida, poucos exemplos já levam um modelo pequeno muito perto do grande. E a auditoria precisa vir junto com o treino: foi ela que mostrou o risco de treinar com o texto completo e mudou a recomendação para o produto.</p>',
          },
        ],
      },
      monitor: {
        nomeCurto: 'Monitor de ruído',
        frase:
          'Um microfone mede o ruído de uma linha de costura de bonés e, quando ele passa do limite da NR-15, uma câmera verifica se os trabalhadores estão com protetor auricular.',
        ficha: [
          { rotulo: 'Papel', html: 'O classificador da câmera, numa equipe de 5' },
          { rotulo: 'Quando', html: '2026' },
          { rotulo: 'Código', html: externo(CASO.monitor.links.repositorio, 'Repositório da equipe') },
        ],
        numeros: [
          {
            valor: '85,6%',
            texto: 'de acerto na validação cruzada. Nos recortes do SH17, o melhor resultado foi HOG com SVM.',
          },
          {
            valor: '76%',
            texto:
              'No enquadramento da webcam, o acerto cai para cerca de 76% (wavelet e cor com Random Forest). Por isso a decisão leva em conta vários quadros, e não um só.',
          },
        ],
        secoes: [
          {
            chave: 'problema',
            titulo: 'O problema',
            html: '<p>Na disciplina Análise de Sistemas Lineares (UTFPR, 2026), fizemos em uma equipe de 5 um estudo de caso que virou artigo no padrão IEEE. Quando o ruído passa de 85 dB(A), o limite da NR-15 para uma jornada de 8 horas, a câmera confere o protetor auricular e, se alguém estiver sem ele, o sistema avisa.</p>',
          },
          {
            chave: 'comoFunciona',
            titulo: 'Como funciona',
            html: '<p>O centro do estudo é o áudio. A ponderação A sai da função de transferência em Laplace, e o sinal passa por FFT, bandas de 1/3 de oitava, STFT e wavelet até chegar à dose da NR-15.</p><p>Na câmera, o YuNet encontra o rosto e as orelhas, e o classificador calcula a chance de cada orelha estar sem protetor. Um filtro de 1ª ordem, o mesmo da resposta SLOW do áudio, impede que um quadro errado mude a decisão, e o alerta só sai quando 6 dos últimos 10 quadros indicam “sem protetor”.</p>',
          },
          {
            chave: 'papel',
            titulo: 'Meu papel',
            html: '<p>Fiquei com o classificador da câmera e com a parte de dados dele. Montei os recortes de orelha do conjunto SH17 com as classes equilibradas e separei a validação cruzada por foto, para que recortes da mesma foto nunca caíssem ao mesmo tempo no treino e no teste.</p><p>Também comparei SVM e Random Forest com cinco tipos de característica (pixels, FFT 2D, wavelet, HOG e cor) e treinei o modelo de novo com recortes no enquadramento da webcam.</p>',
          },
          { chave: 'numeros', titulo: 'Números', html: '' },
          {
            chave: 'tecnologias',
            titulo: 'Tecnologias',
            html: '<p>Python, OpenCV (YuNet, HOG e os classificadores do cv2.ml), scikit-learn, NumPy, SciPy, PyWavelets, matplotlib e pytest.</p>',
          },
          {
            chave: 'links',
            titulo: 'Links',
            html: `<ul><li>${externo(CASO.monitor.links.repositorio, 'Repositório da equipe no GitHub')}</li></ul>`,
          },
          {
            chave: 'aprendi',
            titulo: 'O que aprendi',
            html: '<p>Aprendi a desconfiar de resultado bom demais: separei a validação por foto porque recortes da mesma foto no treino e no teste deixariam o acerto otimista. E vi na prática que um modelo perde acerto quando sai do conjunto de dados para a câmera real, por isso a decisão nunca depende de um quadro só.</p>',
          },
        ],
      },
    },
  },
};
