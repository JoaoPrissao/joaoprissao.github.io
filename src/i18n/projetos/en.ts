import { CASO, ITENS, type ProjetoItemId } from '../../dados/projetos';
import { baixar, externo } from './links';
import type { TextosProjetos } from './tipos';

// Links externos de cada projeto sem página própria, por id.
const ITEM = Object.fromEntries(ITENS.map(i => [i.id, i.links])) as Record<
  ProjetoItemId,
  Readonly<Record<string, string>>
>;

// Textos aprovados de Projetos em inglês (conteudo/projetos/pagina-projetos-en.md e conteudo/textos-do-prototipo-en.md).
// A estrutura espelha a de pt.ts, campo por campo.
export const PROJETOS_EN: TextosProjetos = {
  pagina: {
    bancada: {
      procuro: 'Looking for an internship.',
      lerSobre: 'Read about it',
      mais: 'And {n} more',
      tudo: 'All',
      de: 'of',
      ariaFila: 'Drag to see the other things on the bench',
      limite: '85 dB(A), the legal limit in Brazil (NR-15)',
      agora: 'now',
    },
    apresentacao: 'João Vitor Prissão Oliveira. Computer Engineering at UTFPR, focused on data and AI.',
    ariaAreas: 'Areas',
    areas: ['Data and AI', 'Systems and product', 'Financial markets', 'Other projects'],
    emAndamento: 'In progress',
    casos: {
      gerezin: {
        resumo: 'From quote to receipt, with inventory, finance and a mobile view for the technician in the field.',
        prova: 'In use every day, with more than 1,700 automated tests.',
        papel: 'Built on my own',
        periodo: '2025 to present',
      },
      nextm: {
        resumo: 'Reads the time spreadsheet and the demand and calculates the process sheet for a sewing operation.',
        prova: '1st place at the 2026 Karsten/UTFPR Hackathon.',
        papel: 'Data ingestion, team of 5',
        periodo: '2026',
      },
      grifo: {
        resumo: 'A small model that learned from a large one how to read court rulings.',
        prova: '92% accuracy. The large model reached 89.25%.',
        papel: 'The model, team of 3',
        periodo: '2026',
      },
      monitor: {
        resumo: 'The microphone measures the noise of a sewing line. If it goes over the limit, the camera checks for hearing protection.',
        papel: 'The camera, team of 5',
        periodo: '2026',
      },
    },
    itens: {
      alpha: {
        titulo: 'Alpha Asymmetry Screener',
        oQue: 'Data engineering, team of 7',
        linha: 'Each statement only goes in on the day it was filed. The model never sees the future.',
        html: '<p>Ranks micro and small caps from B3, the Brazilian stock exchange, and from the US by operating growth, for UTFPR’s Financial Markets League. In the team of 7, I’m part of the data engineering squad and develop the pipelines that bring in the financial statements from the SEC and from the CVM, its Brazilian counterpart, and the prices from B3 and the US. Each piece of data only enters the dataset as of its official filing date, so the model doesn’t “see the future”. I audited 47 quarterly SEC files, with 77,000 valid statements.</p><p>Technologies: Python, Polars, Parquet, Pydantic and pytest. Private code.</p>',
      },
      financas: {
        titulo: 'AI-powered personal finance app',
        oQue: 'Solo',
        linha: 'You send the expense on WhatsApp, and it becomes organized data.',
        html: `<p>You send an expense on WhatsApp, the way you’d say it, and a language model turns the message into organized data. It’s a solo project, built for multiple users, with each one’s data isolated by Row-Level Security in PostgreSQL, and it has more than 150 tests. It isn’t live yet.</p><p>Technologies: FastAPI, PostgreSQL, Next.js, WhatsApp API and OpenAI API. ${externo(ITEM.financas.repositorio, 'GitHub repository')}</p>`,
      },
      leme: {
        titulo: 'Leme',
        oQue: 'Solo',
        linha: 'The day becomes a sea with islands. The boat shows what to do now.',
        html: '<p>A Windows app that brings calendar, tasks and projects into one window and answers “what should I do now?”. It keeps everything on the computer and syncs between two machines, even after being offline. In development.</p><p>Technologies: Python, FastAPI, React, Tauri, SQLite and PostgreSQL. Private code.</p>',
      },
      quant: {
        titulo: 'Itaú Asset Quant AI Challenge 2026',
        oQue: 'Team of 3',
        linha: 'The signal from the research didn’t hold up in the test, and the report rejected the thesis.',
        html: `<p>A short-term reversal strategy on nine US sector ETFs. The approval criterion and the placebo tests were registered before the test period was opened. The signal that was significant in the research (p = 0.005) didn’t hold up out of sample (p = 0.90), and the report rejected the thesis. In a team of 3, each of us did a bit of everything: strategy code, data, statistical validation and report. We received a certificate of participation.</p><p>Technologies: Python, a permutation test with 5,000 draws and out-of-sample validation. ${externo(ITEM.quant.repositorio, 'GitHub repository')}</p>`,
      },
      capacitacao: {
        titulo: 'AI Tools Training for Teachers',
        nomeCurto: 'AI training for teachers',
        oQue: 'Instructor',
        linha: 'I was one of the AI instructors for more than 900 public school teachers, in 10 groups.',
        html: '<p>I was one of the instructors in an AI training program for more than 900 teachers from Apucarana’s public schools, run by UTFPR Apucarana with the Municipal Education Authority (AME) in 10 groups, from August to October 2026. It brought together teachers from preschool to 5th grade and teachers of Physical Education, English, Spanish and Libras (Brazilian Sign Language). We showed in practice how AI helps plan lessons, create activities and adapt content, and how to use these tools with good judgment. In the evaluation by the August 12 group, 53 of the 57 answers were “Very Good”.</p>',
      },
      decibeis: {
        titulo: 'Decibéis',
        oQue: 'Game in Python',
        linha: 'Hitting the beat multiplies the damage.',
        html: `<p>A turn-based RPG about a rock band on tour against “The Manager”, with a rhythm minigame that multiplies the damage. I built it on my own as the final project for Object-Oriented Programming (UTFPR, 2026), in Python with pywebview. The README records 361 tests and 95% coverage. ${externo(ITEM.decibeis.repositorio, 'GitHub repository')}</p>`,
      },
      trunfo: {
        titulo: 'Pokémon Top Trumps',
        oQue: 'Game in C',
        linha: 'Two cards, one attribute. The higher one wins.',
        html: `<p>A card game in the terminal, in C, with the cards read from a CSV and saved to a binary file. I built it on my own as a project for Programming Fundamentals. ${externo(ITEM.trunfo.repositorio, 'GitHub repository')}</p>`,
      },
      mips: {
        titulo: 'MIPS pipeline simulator',
        oQue: 'Python, team of 2',
        linha: 'Five stages. The instruction that depends on another waits one cycle.',
        html: `<p>A visual simulator of a 32-bit MIPS processor with a 5-stage pipeline, hazard detection and data forwarding, in Python with Tkinter. I built it with a classmate for Computer Architecture and Organization (2025). ${externo(ITEM.mips.repositorio, 'GitHub repository')}</p>`,
      },
      so: {
        titulo: 'Process concurrency in C',
        oQue: 'C, team of 2',
        linha: 'Five philosophers, five forks, and nobody gets stuck.',
        html: `<p>Producer-consumer and dining philosophers using processes (fork), shared memory and semaphores, with no deadlock. I built it with a classmate for Operating Systems (2026). ${externo(ITEM.so.repositorio, 'GitHub repository')} and ${externo(ITEM.so.video, 'video')}</p>`,
      },
      ordenacao: {
        titulo: 'Sorting algorithm comparison',
        oQue: 'Paper and C',
        linha: 'Three ways to sort the same list, compared by time and memory.',
        html: `<p>A solo paper in SBC format (Brazilian Computer Society) comparing Bubble Sort, Insertion Sort and Quick Sort in C, by time and memory, on four types of input. Quick Sort with a naive pivot didn’t finish sorting already sorted lists of 500,000 and 1 million elements within the time limit. Written for Data Structures 2 (2026). ${baixar(ITEM.ordenacao.pdf, 'Download the PDF')}.</p>`,
      },
    },
    sobreTitulo: 'About me',
    sobre:
      '<p>I study Computer Engineering at UTFPR, in Apucarana, Brazil, focused on data and AI. I built from scratch the management system that Gerezin Refrigeração uses every day, including the pipeline that turns supplier invoices in PDF into inventory and margin data in PostgreSQL. At UTFPR’s Financial Markets League, I work on financial data engineering (SEC, CVM and B3), and I led a project that distilled a language model for legal documents.</p><p>I’m looking for an internship in data, AI and technology: on-site (in Apucarana and nearby, as far as Londrina and Maringá), hybrid or remote.</p>',
    experienciaTitulo: 'Experience',
    hoje: 'Today',
    verEstudo: 'See the case study',
    verProjeto: 'See the project',
    experiencia: [
      {
        cargo: 'Systems Analyst and Developer',
        local: 'Gerezin Refrigeração, Apucarana, Brazil',
        periodo: 'Jun 2025 to present',
        texto:
          'I built from scratch the management system the company uses every day, including the pipeline that reads supplier invoices in PDF and updates inventory, cost and margin in PostgreSQL. I also take care of deployment, backups and monitoring.',
      },
      {
        cargo: 'Operations Assistant',
        local: 'Gerezin Refrigeração, Apucarana, Brazil',
        periodo: 'Jul 2023 to Jun 2025',
        texto:
          'Inventory, customer service and service order routines: the same ones I later turned into a system and into data.',
      },
      {
        cargo: 'Member, Quantitative Research & Data Science',
        local: 'Financial Markets League, UTFPR',
        periodo: 'May 2026 to present',
        texto:
          'In the selection process, which included a quantamental thesis and the GROWY immersion, I was among the top 20% of more than 120 candidates. I was a trainee until September 2026. On the data engineering squad of the Alpha Asymmetry Screener, I develop the pipelines for the SEC and CVM financial statements and for the prices.',
      },
      {
        cargo: 'AI Instructor',
        local: 'AI Tools Training for Teachers, UTFPR Apucarana',
        periodo: 'Aug to Oct 2026',
        texto:
          'With the UTFPR team, I taught Apucarana public school teachers to use AI tools in their daily work.',
      },
      {
        cargo: 'English Teacher',
        local: 'Yázigi, Apucarana, Brazil',
        periodo: 'Jan 2026 to present',
        texto: 'Classes for teenagers and adults, from beginner to advanced.',
      },
      {
        cargo: 'Administrative Assistant Intern',
        local: 'Apucarana City Hall, Brazil',
        periodo: 'Jun 2022 to Jun 2023',
        texto: 'Serving the public, supporting hiring processes and managing physical and digital records.',
      },
    ],
    curriculo: [
      {
        titulo: 'Education',
        html: '<p>Computer Engineering · Federal University of Technology - Paraná (UTFPR), Apucarana · 2024 to 2028</p>',
      },
      {
        titulo: 'Skills',
        html: '<ul><li><b>Data:</b> SQL, PostgreSQL, relational modeling, ETL, Pandas, Polars, Parquet and Excel (OpenPyXL).</li><li><b>AI and machine learning:</b> language models (OpenAI API and Ollama), LoRA fine-tuning (Hugging Face Transformers, PEFT and TRL), scikit-learn (SVM and Random Forest) and OpenCV.</li><li><b>Statistics and validation:</b> permutation testing, out-of-sample validation, F1, AUC, look-ahead bias and survivorship bias.</li><li><b>Engineering:</b> Python, FastAPI, Pydantic, pytest, TypeScript, React, Docker, Git, GitHub Actions, Linux, Claude Code and Codex.</li></ul>',
      },
      {
        titulo: 'Certifications',
        html: '<ul><li>SQL · Alura · July 2026</li><li>Mathematics for Data Science · Alura · July 2026</li><li>Python: Applied Artificial Intelligence · Alura · March 2026</li><li>NDG Linux Unhatched · Cisco Networking Academy · April 2024</li><li>Back-End Java Development Career Track · Alura · December 2025</li><li>Introduction to IoT · Cisco · August 2025</li></ul>',
      },
      {
        titulo: 'Languages',
        html: '<ul><li>English: fluent. Completed the advanced course at Yázigi in July 2026 (C1 level), where I now teach.</li><li>Portuguese: native.</li></ul>',
      },
    ],
  },
  destaques: {
    proximo: 'Next project',
    passosGerezin: ['Quote', 'Service order', 'Field technician', 'Inventory', 'Receipt', 'Finance'],
    leitura: {
      cabecalho: ['Example', 'In the spreadsheet', 'After reading'],
      linhas: [
        ['Thousands separator', '5,000', '5000'],
        ['Similar codes', '1.10 and 1.1', 'two codes'],
        ['Comma or point', '0.031 and 0,031', 'the same number'],
      ],
    },
    curva: {
      rotulos: ['No training', 'With 50 examples', 'With 150 examples', 'With the court’s official sector'],
      modelo: 'Large model: 89.25%',
      legenda: 'Average accuracy across the four fields, on 100 ruling summaries kept for testing.',
    },
    quadros: {
      semProtetor: 'of 10 frames without protection',
      alerta: 'Alert',
      legenda: 'Sample sequence.',
    },
    casos: {
      gerezin: {
        nomeCurto: 'Gerezin',
        frase:
          'Management system in production at Gerezin Refrigeração, an HVAC and appliance repair company, from quote to receipt: service orders, a mobile view for the technician in the field, inventory and finance.',
        ficha: [
          { rotulo: 'Role', html: 'Everything, from the database to the screens' },
          { rotulo: 'When', html: '2025 to present' },
          { rotulo: 'Code', html: 'Private' },
        ],
        numeros: [
          { valor: '969', texto: 'automated tests on the back end' },
          { valor: '796', texto: 'on the front end (December 2026)' },
        ],
        notaNumeros: 'Daily backups, with a tested restore.',
        legendaFim: 'The supplier’s invoice, read by the system.',
        secoes: [
          {
            chave: 'problema',
            titulo: 'The problem',
            html: '<p>I’ve worked at Gerezin since July 2023, in operations: inventory, customer service and service orders. Those routines were done on paper. I started programming in 2024 and, in 2025, together with the owner and the technicians, I mapped how each one worked, to turn them into business rules and a system. Today the owner and the technicians use it every day.</p>',
          },
          {
            chave: 'solucao',
            titulo: 'The solution',
            html: '<p>The system follows each job from start to finish. An approved quote becomes a service order with its parts. The technician gets the checklist on the phone and records the before and after photos and the signature there. When the job is done, the parts leave inventory and the receipt comes out as a PDF. Everything reaches finance and the dashboard the owner follows.</p><p>Around that flow, the system reads the supplier’s electronic invoice when parts come in and updates inventory, cost and margin with no typing. A WhatsApp bot helps with customer retention, and everything each user does in the system is logged.</p><p>Under the hood, the database is PostgreSQL with raw SQL: a normalized relational model, versioned migrations, Row-Level Security and an audit trail of every change. The FastAPI API has JWT login and role-based permissions. The revenue, overdue payment, expense and margin reports come from SQL queries and Pandas, with export to Excel.</p>',
          },
          {
            chave: 'papel',
            titulo: 'My role',
            html: '<p>I’m the only developer, from the database to the screens, and I also run operations: deployment, backups and monitoring. I work with harness engineering and AI agent orchestration (Claude Code). I define the project’s rules and context (AGENTS.md and CLAUDE.md), write the spec and the plan for each phase before the code and only approve a delivery after I’ve reviewed it and it has passed the automated tests in CI. The code also goes through regular audits.</p>',
          },
          { chave: 'numeros', titulo: 'Numbers', html: '' },
          {
            chave: 'tecnologias',
            titulo: 'Technologies',
            html: '<p>React, TypeScript, FastAPI (Python), PostgreSQL with raw SQL, Supabase, Docker, GitHub Actions, Render and Sentry.</p>',
          },
          {
            chave: 'aprendi',
            titulo: 'What I learned',
            html: '<p>Knowing the operation before writing code made a difference: the routines I already did became the system’s business rules. I also learned that keeping a system in production is as much work as building it. The tests in CI, the tested backup and the monitoring are what let me change the code while the company is using it.</p>',
          },
          {
            chave: 'codigo',
            titulo: 'Code and images',
            html: '<p>The code is private. The screenshots are from a demo account, with no customer data.</p>',
          },
        ],
      },
      nextm: {
        nomeCurto: 'NexTM',
        frase:
          'A time and motion tool that reads the reference spreadsheets and the demand for a sewing operation and generates the operational process sheet with the times. 1st place at the Karsten/UTFPR Hackathon 2026.',
        ficha: [
          { rotulo: 'Role', html: 'Data ingestion, in a team of 5' },
          { rotulo: 'When', html: 'November 2026' },
          { rotulo: 'Demo', html: externo(CASO.nextm.links.demo, 'nex-tm.vercel.app') },
        ],
        numeros: [
          { valor: '14', texto: 'test cases for data ingestion' },
          { valor: '0.9409', texto: 'min of standard time. Same result as the kit’s official answer key' },
          { valor: '1st', texto: 'place at the Karsten/UTFPR Hackathon 2026' },
        ],
        secoes: [
          {
            chave: 'desafio',
            titulo: 'The challenge',
            html: '<p>In November 2026, in a team of 5, we built NexTM in just over a week for a real-world time and motion challenge from Karsten, a Brazilian textile manufacturer, and took 1st place. The input is the spreadsheets of standard times (MTM) and machines, plus the sewing demand. The output is the operational process sheet, with the times calculated.</p>',
          },
          {
            chave: 'solucao',
            titulo: 'The solution',
            html: '<p>NexTM calculates the times, shows how it got to each one and generates the sheet on screen and in ODS. It also has a scenario simulator with a target, field measurement and an AI Copilot that suggests actions, always reviewed and confirmed by the user. The calculation matches the official answer key in the challenge kit.</p>',
          },
          {
            chave: 'papel',
            titulo: 'My role',
            html: '<p>My part was data ingestion. I turned the reference spreadsheet (ODS or XLSX) and the demand (TXT, CSV or spreadsheet) into reliable data for the calculation: each value keeps track of where it came from, and each error points to the exact cell or line.</p><p>I covered the hard cases in the real file with tests, such as repeated cells in the ODS format, “5,000” that has to become 5000, codes 1.10 and 1.1 that can’t become the same number, decimal commas or points, different line breaks and files that are invalid or too large.</p><p>In the final phase, I built the library of saved sheets, first on the computer (IndexedDB) and, with a login, in the cloud (Supabase), without deleting or overwriting anything. In the final presentation, I ran the system live.</p>',
          },
          { chave: 'numeros', titulo: 'Numbers', html: '' },
          {
            chave: 'tecnologias',
            titulo: 'Technologies',
            html: '<p>TypeScript, React, Vite, Zod, decimal.js, SheetJS, Vitest and Playwright; in the final phase, IndexedDB and Supabase.</p>',
          },
          {
            chave: 'demo',
            titulo: 'Try the demo',
            html: `<p>The public demo is at ${externo(CASO.nextm.links.demo, 'nex-tm.vercel.app')}. The code is private.</p><ol><li>In Início (home), click “Carregar kit oficial” (load the official kit).</li><li>In Revisão MTM (MTM review), see the sequence the ingestion read (2.1, 1.1, 3.1) and go on to the calculation.</li><li>In Ficha PO (process sheet), check the components and the source of each value and download the sheet in ODS.</li></ol>`,
          },
          {
            chave: 'aprendi',
            titulo: 'What I learned',
            html: '<p>Real data never arrives clean: much of my work was handling cases that only show up in the real file, and each one became a test. I also learned that an error pointing to the exact cell is worth a lot to the user, because they can fix the file without depending on me.</p>',
          },
        ],
      },
      grifo: {
        nomeCurto: 'Grifo Lab',
        subtitulo: 'LLM distillation for legal documents',
        frase:
          'A small model that runs on an ordinary computer learns from a large one how to extract data from court rulings, and an audit measures whether it memorized the texts used in training.',
        ficha: [
          { rotulo: 'Role', html: 'Led the team of 3, and built the model' },
          { rotulo: 'When', html: '2026' },
          {
            rotulo: 'Links',
            html: `${externo(CASO.grifo.links.repositorio, 'Repository')} and ${externo(CASO.grifo.links.video, 'video')}`,
          },
        ],
        secoes: [
          {
            chave: 'pergunta',
            titulo: 'The question',
            html: '<p>In the Integration Workshop course (UTFPR, 2026), our team of 3 did a reverse engineering study. We treated a large model (Qwen2.5, with 7.6 billion parameters) as a black box and used its answers to train a model with 0.5 billion. From summaries of appeals court rulings, this small model extracts the outcome of the appeal, whether moral damages were awarded, the compensation amount and the company’s sector.</p><p>We wanted to know two things: how close the small model gets to the large one and whether it memorizes the texts used in training. We chose the legal field because the corpus is open and confidentiality is a real concern there.</p>',
          },
          {
            chave: 'papel',
            titulo: 'My role',
            html: '<p>I led the team and took on the model. I built the queries to the large model, with the JSON answers validated and cached, and trained the versions of the small model with LoRA: with 50, 150 and 400 examples, and one version with the court’s official sector. I also organized the team’s work with AI agents (the rules in AGENTS.md, the data contract between the workstreams and each person’s tasks) and took care of the integration, the video and the report.</p>',
          },
          {
            chave: 'resultados',
            titulo: 'Results',
            html: '<p>On 100 test summaries, with an answer key reviewed by people:</p><ul><li>With no training, the small model got 47% right (average of the four fields). With 50 examples it reached 84.5%, and with 150, 87.5%, close to the large model’s 89.25%.</li><li>With the court’s official sector in the training, it reached 92%, above the large model. That version hasn’t gone through the audit yet.</li><li>Audit: trained only on the answers, the model shows no sign of having memorized the training texts (AUC of 0.49, the same as the untrained model). Trained on the full text, the sign appears (AUC of 0.84), but it didn’t reproduce any of the 10 secret codes planted in the training. That’s why, for the product, the recommendation is to train only on the answers.</li><li>Cost: 1,000 summaries in 40 minutes, with R$0.05 of electricity, on a PC with a graphics card, 2.5 times faster than the large model. On the processor alone, it takes just over 2 hours. Through commercial APIs, the same work would cost from R$0.63 to R$50.08.</li><li>165 automated tests, which run on GitHub Actions with every change.</li></ul>',
          },
          {
            chave: 'produto',
            titulo: 'The product',
            html: '<p>We also built a web application. You paste a summary or upload a TXT or PDF, and Grifo Lab returns the fields along with the passages that support them. It also has a legal analytics dashboard covering 2,116 summaries.</p>',
          },
          {
            chave: 'tecnologias',
            titulo: 'Technologies',
            html: '<p>Python, PyTorch, Transformers and PEFT (LoRA), Ollama with Qwen2.5, Pydantic, scikit-learn, FastAPI, pytest and GitHub Actions; training ran on Google Colab.</p>',
          },
          {
            chave: 'links',
            titulo: 'Links',
            html: `<ul><li>${externo(CASO.grifo.links.repositorio, 'GitHub repository')}</li><li>${externo(CASO.grifo.links.video, '3-minute video submitted for the course')}</li></ul>`,
          },
          {
            chave: 'aprendi',
            titulo: 'What I learned',
            html: '<p>On a well-defined task, a few examples already bring a small model very close to the large one. And the audit has to come along with the training: it was the audit that showed the risk of training on the full text and changed the recommendation for the product.</p>',
          },
        ],
      },
      monitor: {
        nomeCurto: 'Noise monitor',
        frase:
          'A microphone measures the noise of a cap sewing line and, when it goes over the limit set by Brazilian regulation NR-15, a camera checks whether the workers are wearing hearing protection.',
        ficha: [
          { rotulo: 'Role', html: 'The camera classifier, in a team of 5' },
          { rotulo: 'When', html: '2026' },
          { rotulo: 'Code', html: externo(CASO.monitor.links.repositorio, 'Team repository') },
        ],
        numeros: [
          {
            valor: '85.6%',
            texto: 'accuracy in cross-validation. On the SH17 crops, the best result was HOG with SVM.',
          },
          {
            valor: '76%',
            texto:
              'With webcam framing, accuracy drops to about 76% (wavelet and color with Random Forest). That’s why the decision looks at several frames, not just one.',
          },
        ],
        secoes: [
          {
            chave: 'problema',
            titulo: 'The problem',
            html: '<p>In the Linear Systems Analysis course (UTFPR, 2026), our team of 5 did a case study that became a paper in IEEE format. When the noise goes over 85 dB(A), the NR-15 limit for an 8-hour shift, the camera checks for hearing protection and, if someone isn’t wearing it, the system gives a warning.</p>',
          },
          {
            chave: 'comoFunciona',
            titulo: 'How it works',
            html: '<p>The core of the study is the audio. The A-weighting comes from its transfer function in the Laplace domain, and the signal goes through FFT, 1/3-octave bands, STFT and wavelet on the way to the NR-15 dose.</p><p>On the camera side, YuNet finds the face and the ears, and the classifier estimates the chance that each ear is unprotected. A first-order filter, the same one as the audio’s SLOW response, keeps one wrong frame from changing the decision, and the alert only goes out when 6 of the last 10 frames say “no protection”.</p>',
          },
          {
            chave: 'papel',
            titulo: 'My role',
            html: '<p>I took on the camera classifier and its data. I put together the ear crops from the SH17 dataset with balanced classes and split the cross-validation by photo, so that crops from the same photo never landed in training and test at the same time.</p><p>I also compared SVM and Random Forest with five types of features (pixels, 2D FFT, wavelet, HOG and color) and trained the model again with crops in webcam framing.</p>',
          },
          { chave: 'numeros', titulo: 'Numbers', html: '' },
          {
            chave: 'tecnologias',
            titulo: 'Technologies',
            html: '<p>Python, OpenCV (YuNet, HOG and the cv2.ml classifiers), scikit-learn, NumPy, SciPy, PyWavelets, matplotlib and pytest.</p>',
          },
          {
            chave: 'links',
            titulo: 'Links',
            html: `<ul><li>${externo(CASO.monitor.links.repositorio, 'Team repository on GitHub')}</li></ul>`,
          },
          {
            chave: 'aprendi',
            titulo: 'What I learned',
            html: '<p>I learned to distrust results that look too good: I split the validation by photo because crops from the same photo in training and test would make the accuracy look better than it is. And I saw in practice that a model loses accuracy when it leaves the dataset for a real camera, which is why the decision never depends on a single frame.</p>',
          },
        ],
      },
    },
  },
};
