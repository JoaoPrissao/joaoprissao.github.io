import type { NomeImagem } from '../dados/imagens';
import type { ProjetoDestaqueId } from '../dados/inicio';
import type { PaginaId } from './rotas';

export interface SeoPagina {
  titulo: string;
  descricao: string;
}

export interface ContatoPagina {
  titulo: string;
  botao: string;
  botaoHtml: string;
  zap?: string;
  assinatura?: string;
  curto?: boolean;
  tituloPequeno?: boolean;
}

export interface TelaInicio {
  readonly titulo: string;
  readonly resumo: string;
  readonly detalhe: string;
}

export interface TrabalhoInicio {
  readonly titulo: string;
  readonly papel: string;
  readonly ano: string;
  readonly resumo: string;
  readonly nota: string;
}

export interface SistemaEntraSai {
  readonly entra: string;
  readonly sai: string;
  readonly legenda: string;
}

export interface CampoOrdemServico {
  readonly rotulo: string;
  readonly valor: string;
}

export interface CelulaMiniPlanilha {
  readonly texto: string;
  readonly destaque?: boolean;
}

export type LinhaMiniPlanilha = readonly [
  CelulaMiniPlanilha,
  CelulaMiniPlanilha,
  CelulaMiniPlanilha,
  CelulaMiniPlanilha,
];

export interface FalaWhatsapp {
  readonly quem: 'cliente' | 'ia';
  readonly rotulo: string;
  readonly texto: string;
}

export interface NivelManutencao {
  readonly nivel: string;
  // descricao aceita HTML inline (<em>)
  readonly descricao: string;
}

export interface DuvidaItem {
  readonly pergunta: string;
  readonly resposta: string;
}

export interface EtapaAula {
  readonly nome: string;
  readonly texto: string;
}

export interface NotaPlano {
  readonly b: string;
  readonly texto: string;
}

// [original em português, ao pé da letra, como João escreve]
export type FraseCurriculo = readonly [string, string, string];

export interface PrecoCurriculo {
  readonly valor: string;
  readonly rotulo: string;
}

export interface FaseVideo {
  readonly b: string;
  readonly texto: string;
}

// pedido de ajuste inventado do desenho: tempo, o pedido e a resposta ("Feito.")
export interface AjusteVideo {
  readonly tempo: string;
  readonly pedido: string;
  readonly resposta: string;
}

export interface TextosIdioma {
  htmlLang: 'pt-BR' | 'en';
  saudacao: readonly [string, string];
  seo: Record<PaginaId, SeoPagina> & {
    erro404: {
      titulo: string;
      botao: string;
    };
  };
  titulosH1: Record<PaginaId, string>;
  nav: {
    inicio: string;
    programacao: string;
    ingles: string;
    video: string;
    projetos: string;
    sobre: string;
    experiencia: string;
    contato: string;
    navegacao: string;
    tituloContato: string;
    ariaLogoServicos: string;
    ariaLogoProjetos: string;
    ariaPaginas: string;
    ariaAbrirMenu: string;
    ariaFecharMenu: string;
    ariaMenu: string;
    ariaWhatsapp: string;
    ariaOutroIdioma: string;
  };
  rodape: {
    horaLocal: string;
    paginas: string;
    nestaPagina: string;
    idioma: string;
    versao: string;
    queroSite: string;
    zapQueroSite: string;
  };
  contato: {
    emailCopiado: string;
    whatsapp: string;
    linkedin: string;
    github: string;
    zapPadraoServicos: string;
    porPagina: Record<PaginaId, ContatoPagina>;
  };
  bola: {
    ver: string;
    abrir: string;
  };
  alts: Record<NomeImagem, string>;
  inicio: {
    // abertura: chamada e alcance aceitam HTML (<br>)
    abertura: {
      chamada: string;
      alcance: string;
    };
    programacao: {
      titulo: string;
      telas: Record<ProjetoDestaqueId, TelaInicio>;
      botao: string;
    };
    // ingles: nota aceita HTML (<i lang="en">, <br>)
    ingles: {
      titulo: string;
      nota: string;
      legendaTitulo: string;
      legendaTexto: string;
      botao: string;
    };
    video: {
      titulo: string;
      legendaTitulo: string;
      legendaTexto: string;
      botao: string;
      ariaLinhaTempo: string;
    };
    // trabalhos: botao aceita HTML (<br>)
    trabalhos: {
      titulo: string;
      itens: Record<ProjetoDestaqueId, TrabalhoInicio>;
      botao: string;
    };
  };
  programacao: {
    abre: {
      assinatura: string;
      ariaProximo: string;
      placaEntra: string;
      placaSai: string;
      sistemas: Record<ProjetoDestaqueId, SistemaEntraSai>;
      ordemServico: {
        titulo: string;
        campos: readonly [
          CampoOrdemServico,
          CampoOrdemServico,
          CampoOrdemServico,
          CampoOrdemServico,
        ];
      };
      miniPlanilha: readonly [
        LinhaMiniPlanilha,
        LinhaMiniPlanilha,
        LinhaMiniPlanilha,
        LinhaMiniPlanilha,
        LinhaMiniPlanilha,
        LinhaMiniPlanilha,
        LinhaMiniPlanilha,
      ];
      decisaoJudicial: string;
    };
    // org: detalhe aceita HTML (<br>)
    org: {
      titulo: string;
      chamada: string;
      detalhe: string;
      itens: readonly [string, string];
    };
    // auto: detalhe aceita HTML (<br>)
    auto: {
      titulo: string;
      ariaLeitura: string;
      chamada: string;
      detalhe: string;
      itens: readonly [string, string, string];
    };
    ia: {
      titulo: string;
      chamada: string;
      detalhe: string;
      itens: readonly [string];
    };
    // zap: detalhe aceita HTML (<br>)
    zap: {
      ariaChat: string;
      falas: readonly [FalaWhatsapp, FalaWhatsapp, FalaWhatsapp, FalaWhatsapp];
      avisoFinal: string;
      chamada: string;
      detalhe: string;
      itens: readonly [string];
    };
    // manter: niveis[].descricao aceita HTML (<em>)
    manter: {
      titulo: string;
      niveis: readonly [NivelManutencao, NivelManutencao, NivelManutencao];
      nota: string;
    };
    como: {
      titulo: string;
      passos: readonly [string, string, string, string];
    };
    duvidas: {
      titulo: string;
      itens: readonly [DuvidaItem, DuvidaItem, DuvidaItem];
    };
  };
  ingles: {
    // abre: retornoInicial, retornoErro, retornoAcerto e botao aceitam HTML (<i lang="en">, <br>)
    abre: {
      descricao: string;
      ariaOpcoes: string;
      retornoInicial: string;
      retornoErro: string;
      retornoAcerto: string;
      botao: string;
      zap: string;
    };
    aula: {
      titulo: string;
      etapas: readonly [EtapaAula, EtapaAula, EtapaAula, EtapaAula, EtapaAula];
      sufixoMinutos: string;
    };
    // planos: textoPreco* e avulsa/experimental.texto sao texto puro; marcadores {n}, {plano}, {jeito} e {valor}
    planos: {
      titulo: string;
      legendaTabela: string;
      jeitos: readonly [string, string, string];
      jeitosAria: readonly [string, string, string];
      nomes: readonly [string, string];
      aulasPorMes: string;
      textoPrecoSozinho: string;
      textoPrecoGrupo: string;
      ariaPreco: string;
      avulsa: NotaPlano;
      experimental: NotaPlano;
    };
    // programa: detalhe aceita HTML (<br>)
    programa: {
      titulo: string;
      modulos: readonly [string, string, string];
      chamada: string;
      detalhe: string;
    };
    curriculo: {
      titulo: string;
      frases: readonly [FraseCurriculo, FraseCurriculo, FraseCurriculo];
      nota: string;
      precos: readonly [PrecoCurriculo, PrecoCurriculo];
      texto: string;
      botao: string;
      zap: string;
    };
    como: {
      titulo: string;
      passos: readonly [string, string, string];
    };
    duvidas: {
      titulo: string;
      itens: readonly [DuvidaItem, DuvidaItem, DuvidaItem, DuvidaItem];
    };
  };
  video: {
    // abre: botao aceita HTML (<br>)
    abre: {
      chamada: string;
      detalhe: string;
      botao: string;
      zap: string;
      legenda: string;
    };
    antes: {
      titulo: string;
      fases: readonly [FaseVideo, FaseVideo, FaseVideo];
      vinheta: string;
      ariaMontagem: string;
    };
    // entra: legenda traz uma palavra por span, em 3 linhas
    entra: {
      titulo: string;
      legenda: readonly [readonly string[], readonly string[], readonly string[]];
      figuras: readonly [string, string, string, string];
      capa: string;
      ajustes: readonly [AjusteVideo, AjusteVideo];
      chamada: string;
      detalhe: string;
    };
    como: {
      titulo: string;
      passos: readonly [string, string, string];
    };
    duvidas: {
      titulo: string;
      itens: readonly [DuvidaItem, DuvidaItem];
    };
    linha: {
      ariaLinha: string;
      partes: readonly [string, string, string, string, string];
    };
  };
}
