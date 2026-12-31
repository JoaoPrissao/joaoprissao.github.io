import type { ProjetoDestaqueId } from '../../dados/inicio';
import type { ProjetoItemId } from '../../dados/projetos';

// Textos de Projetos e dos quatro destaques. Campos "html" aceitam marcação (<p>, <ul>, <ol>, <a>, <b>, <br>)
// e já trazem os links reais (href externo com target e rel, ou download do PDF).

// Chave de cada seção de um destaque: a marcação decide pela chave, e não pelo título (que muda com o idioma).
export type SecaoChave =
  | 'problema'
  | 'desafio'
  | 'pergunta'
  | 'solucao'
  | 'produto'
  | 'comoFunciona'
  | 'papel'
  | 'resultados'
  | 'numeros'
  | 'tecnologias'
  | 'demo'
  | 'links'
  | 'aprendi'
  | 'codigo';

export interface SecaoDestaque {
  readonly chave: SecaoChave;
  readonly titulo: string;
  // Vazio em 'numeros': o conteúdo vem de `numeros` e `notaNumeros`.
  readonly html: string;
}

export interface FichaLinha {
  readonly rotulo: string;
  readonly html: string;
}

export interface NumeroDestaque {
  readonly valor: string;
  readonly texto: string;
}

export interface CasoTextos {
  // Nome curto, usado na bancada, na cena do destaque e no "Próximo projeto".
  readonly nomeCurto: string;
  // Subtítulo do h1 (só o Grifo Lab).
  readonly subtitulo?: string;
  readonly frase: string;
  readonly ficha: readonly FichaLinha[];
  readonly secoes: readonly SecaoDestaque[];
  readonly numeros?: readonly NumeroDestaque[];
  readonly notaNumeros?: string;
  // Legenda da imagem de "fim" (só a Gerezin).
  readonly legendaFim?: string;
}

export interface TextosDestaques {
  readonly casos: Readonly<Record<ProjetoDestaqueId, CasoTextos>>;
  readonly proximo: string;
  // Nomes dos 6 passos de "A solução" da Gerezin, na ordem das telas.
  readonly passosGerezin: readonly string[];
  // "Meu papel" do NexTM: cabeçalho de 3 colunas e 3 linhas [exemplo, na planilha, depois de ler].
  readonly leitura: {
    readonly cabecalho: readonly [string, string, string];
    readonly linhas: readonly (readonly [string, string, string])[];
  };
  // "Resultados" do Grifo Lab.
  readonly curva: {
    readonly rotulos: readonly string[];
    readonly modelo: string;
    readonly legenda: string;
  };
  // "Como funciona" do Monitor de ruído.
  readonly quadros: {
    readonly semProtetor: string;
    readonly alerta: string;
    readonly legenda: string;
  };
}

// Cada destaque na página Projetos: na legenda da bancada e na cena dele.
export interface PainelCaso {
  readonly resumo: string;
  // Resultado que sustenta o resumo, só na cena do destaque.
  readonly prova?: string;
  // Papel de quem escreve e o período, no texto pequeno ("Fiz sozinho", "2025 até hoje").
  readonly papel: string;
  readonly periodo: string;
}

export interface TextoItemProjeto {
  readonly titulo: string;
  // Nome na bancada e na prateleira, quando o título é comprido demais (só a capacitação).
  readonly nomeCurto?: string;
  // Texto pequeno, antes do ano ("Equipe de 3", "Jogo em C").
  readonly oQue: string;
  // Uma frase, na legenda da bancada.
  readonly linha: string;
  readonly html: string;
}

export interface ExperienciaTexto {
  readonly cargo: string;
  readonly local: string;
  readonly periodo: string;
  readonly texto: string;
}

// O que a bancada diz e que não é de um projeto só.
export interface TextosBancada {
  readonly procuro: string;
  readonly lerSobre: string;
  // Título da prateleira de baixo; {n} vira o número por extenso.
  readonly mais: string;
  readonly tudo: string;
  // "1 de 14", na fila do celular.
  readonly de: string;
  readonly ariaFila: string;
  // Rótulos da cena do Monitor de ruído.
  readonly limite: string;
  readonly agora: string;
}

export interface TextosPagina {
  readonly bancada: TextosBancada;
  readonly apresentacao: string;
  readonly ariaAreas: string;
  // Nomes das 4 áreas do filtro, na ordem dos índices de AreaIndice.
  readonly areas: readonly [string, string, string, string];
  readonly casos: Readonly<Record<ProjetoDestaqueId, PainelCaso>>;
  readonly itens: Readonly<Record<ProjetoItemId, TextoItemProjeto>>;
  readonly emAndamento: string;
  readonly sobreTitulo: string;
  readonly sobre: string;
  readonly experienciaTitulo: string;
  readonly hoje: string;
  readonly experiencia: readonly ExperienciaTexto[];
  readonly verEstudo: string;
  readonly verProjeto: string;
  readonly curriculo: readonly { readonly titulo: string; readonly html: string }[];
}

export interface TextosProjetos {
  readonly pagina: TextosPagina;
  readonly destaques: TextosDestaques;
}
