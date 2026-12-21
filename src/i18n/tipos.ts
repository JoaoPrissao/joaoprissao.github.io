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
}
