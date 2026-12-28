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
  // Nome curto, usado no cartão de Projetos, na linha "Por área" e no "Próximo projeto".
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

// Painel de cada destaque na página Projetos.
export interface PainelCaso {
  // Frase do cartão em "Destaques".
  readonly resumo: string;
  // Papel de quem escreve, no rótulo da linha "Por área" e no começo do texto pequeno do cartão.
  readonly papel: string;
  // Papel do texto pequeno do cartão, quando difere do rótulo da linha "Por área" (só a Gerezin em inglês).
  readonly papelCartao?: string;
  // Período mostrado depois do papel no cartão ("2026", "2025 até hoje").
  readonly periodo: string;
}

export interface TextoItemProjeto {
  readonly titulo: string;
  // Coluna do meio da linha ("Equipe de 3", "Jogo em C").
  readonly oQue: string;
  readonly html: string;
}

export interface ExperienciaTexto {
  readonly cargo: string;
  readonly local: string;
  readonly periodo: string;
  readonly texto: string;
}

export interface TextosPagina {
  readonly ariaVer: string;
  readonly destaques: string;
  readonly porArea: string;
  readonly apresentacao: string;
  readonly ariaAreas: string;
  // Nomes das 4 áreas do filtro, na ordem dos índices de AreaIndice.
  readonly areas: readonly [string, string, string, string];
  readonly outros: string;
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
