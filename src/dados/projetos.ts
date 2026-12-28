import type { NomeImagem } from './imagens';
import type { ProjetoDestaqueId } from './inicio';

// Dados de Projetos e dos quatro destaques, só o que não é texto. Os textos vivem em src/i18n/projetos/.

// Ordem dos destaques na página Projetos e no "Próximo projeto" (circular).
export const CASOS: readonly ProjetoDestaqueId[] = ['gerezin', 'nextm', 'grifo', 'monitor'];

export interface CasoDados {
  // Cor do fundo do destaque (`--c`) e do texto sobre ela (`--f`).
  readonly cor: string;
  readonly corTexto: string;
  // [imagem do topo e do cartão, imagem de "A solução"/"O produto"/"O problema"].
  readonly imagens: readonly [NomeImagem, NomeImagem];
  readonly ano: string;
  // Links externos citados nos textos do destaque.
  readonly links: Readonly<Record<string, string>>;
}

export const CASO: Readonly<Record<ProjetoDestaqueId, CasoDados>> = {
  gerezin: {
    cor: '#0B6BB0',
    corTexto: '#fff',
    imagens: ['gerezin', 'gz-nota'],
    ano: '2025',
    links: {},
  },
  nextm: {
    cor: '#173B32',
    corTexto: '#fff',
    imagens: ['nextm', 'nx-revisao'],
    ano: '2026',
    links: { demo: 'https://nex-tm.vercel.app' },
  },
  grifo: {
    cor: '#CBB6E8',
    corTexto: '#121212',
    imagens: ['grifo', 'jurimetria'],
    ano: '2026',
    links: {
      repositorio: 'https://github.com/JoaoPrissao/oficina-destilacao-juridica',
      video: 'https://youtu.be/kTD4k7NPU8s',
    },
  },
  monitor: {
    cor: '#BFD6F2',
    corTexto: '#121212',
    imagens: ['monitor', 'dose'],
    ano: '2026',
    links: { repositorio: 'https://github.com/Caruzz0o/monitor-ruido-epi' },
  },
};

// Telas de "A solução" da Gerezin, uma lista de imagens por passo (os nomes dos passos ficam nos textos).
export const PASSOS_GEREZIN: readonly (readonly NomeImagem[])[] = [
  ['gz-orcamentos'],
  ['gz-ordens'],
  ['gz-roteiro', 'gz-assinatura'],
  ['gz-estoque'],
  ['gz-recibo'],
  ['gz-financeiro'],
];

// Acerto médio de cada barra da curva do Grifo Lab, em % (a vírgula decimal é da marcação).
export const CURVA_VALORES: readonly number[] = [47, 84.5, 87.5, 92];

// Quadros da sequência de exemplo do Monitor de ruído: 1 = com protetor, 0 = sem.
export const QUADROS: readonly number[] = [1, 1, 0, 1, 1, 0, 1, 0, 0, 1];

// Áreas do filtro "Por área", por índice: 0 Dados e IA, 1 Sistemas e produto, 2 Mercado financeiro, 3 Outros projetos.
export const AREAS_N = 4;
export type AreaIndice = 0 | 1 | 2 | 3;

export const AREA_CASO: Readonly<Record<ProjetoDestaqueId, readonly AreaIndice[]>> = {
  gerezin: [1, 0],
  nextm: [0, 1],
  grifo: [0],
  monitor: [0],
};

export type ProjetoItemId =
  | 'alpha'
  | 'financas'
  | 'leme'
  | 'quant'
  | 'capacitacao'
  | 'decibeis'
  | 'trunfo'
  | 'mips'
  | 'so'
  | 'ordenacao';

export interface ItemProjeto {
  readonly id: ProjetoItemId;
  readonly areas: readonly AreaIndice[];
  // Vazio quando o item está em andamento (a coluna mostra "Em andamento").
  readonly ano: string;
  readonly emAndamento: boolean;
  // Links externos citados no texto do item.
  readonly links: Readonly<Record<string, string>>;
}

export const CARDS: readonly ItemProjeto[] = [
  { id: 'alpha', areas: [2, 0], ano: '', emAndamento: true, links: {} },
  {
    id: 'financas',
    areas: [1, 0],
    ano: '',
    emAndamento: true,
    links: { repositorio: 'https://github.com/JoaoPrissao/Projeto-Financas' },
  },
  { id: 'leme', areas: [1], ano: '', emAndamento: true, links: {} },
  {
    id: 'quant',
    areas: [2, 0],
    ano: '2026',
    emAndamento: false,
    links: { repositorio: 'https://github.com/01110100chony/Quant_AI_Itau_Challenge' },
  },
  { id: 'capacitacao', areas: [0], ano: '2026', emAndamento: false, links: {} },
];

export const OUTROS: readonly ItemProjeto[] = [
  {
    id: 'decibeis',
    areas: [3],
    ano: '2026',
    emAndamento: false,
    links: { repositorio: 'https://github.com/JoaoPrissao/Projeto-POO' },
  },
  {
    id: 'trunfo',
    areas: [3],
    ano: '2024',
    emAndamento: false,
    links: { repositorio: 'https://github.com/JoaoPrissao/Projeto-Super-Trunfo-Pokemon' },
  },
  {
    id: 'mips',
    areas: [3],
    ano: '2025',
    emAndamento: false,
    links: { repositorio: 'https://github.com/JoaoPrissao/Projeto-MIPS' },
  },
  {
    id: 'so',
    areas: [3],
    ano: '2026',
    emAndamento: false,
    links: {
      repositorio: 'https://github.com/JoaoPrissao/Projeto-SO',
      video: 'https://youtu.be/hSMgGdatXO0',
    },
  },
  {
    id: 'ordenacao',
    areas: [3],
    ano: '2026',
    emAndamento: false,
    links: { pdf: '/documentos/Artigo_ED2_ordenacao.pdf' },
  },
];

// Contagem de projetos do menu, do rodapé e da página: destaques + cards + outros.
export const TOTAL_PROJETOS = CASOS.length + CARDS.length + OUTROS.length;

// Quantas linhas de "Por área" têm a área `i` (os 4 casos, os cards e os outros).
export function contagemArea(i: AreaIndice): number {
  const listas: readonly (readonly AreaIndice[])[] = [
    ...CASOS.map(id => AREA_CASO[id]),
    ...CARDS.map(c => c.areas),
    ...OUTROS.map(o => o.areas),
  ];
  return listas.filter(areas => areas.includes(i)).length;
}

// Itens da Experiência que levam a um estudo de caso ou a um card, na ordem de EXPER (null = sem link).
export type LigaExperiencia =
  | { readonly caso: ProjetoDestaqueId }
  | { readonly card: ProjetoItemId }
  | null;

export const LIGA_EXPERIENCIA: readonly LigaExperiencia[] = [
  { caso: 'gerezin' },
  null,
  { card: 'alpha' },
  { card: 'capacitacao' },
];

// Início e fim de cada barra da Experiência, em anos decimais (mês/12). Fim 0 = até hoje.
export const PERIODO: readonly (readonly [number, number])[] = [
  [2025 + 5 / 12, 0],
  [2023 + 6 / 12, 2025 + 5 / 12],
  [2026 + 4 / 12, 0],
  [2026 + 7 / 12, 2026 + 10 / 12],
  [2026, 0],
  [2022 + 5 / 12, 2023 + 5.5 / 12],
];

const A0 = 2022;

export interface EixoCarreira {
  readonly hoje: number;
  readonly anos: readonly { readonly ano: number; readonly left: number }[];
  readonly barras: readonly { readonly left: number; readonly width: number }[];
}

// Posições, em % do eixo, do "Hoje", dos anos e das barras da Experiência. O "Hoje" é a data de `agora`
// no fuso de São Paulo, em fração de ano (mês + fração do mês, sobre 12).
export function eixoCarreira(agora: Date): EixoCarreira {
  const partes = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Sao_Paulo',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(agora);
  const campo = (tipo: string): number => Number(partes.find(p => p.type === tipo)?.value);
  const ano = campo('year');
  const mes0 = campo('month') - 1;
  const dia = campo('day');
  const diasNoMes = new Date(Date.UTC(ano, mes0 + 1, 0)).getUTCDate();
  // O dia 1 conta 0 e o último dia do mês conta 1: em 19/12 dá 0,6, o 11,6/12 que o protótipo escreve à mão.
  const hoje = ano + (mes0 + (dia - 1) / (diasNoMes - 1)) / 12;
  const A1 = ano + 1;
  const px = (a: number): number => ((a - A0) / (A1 - A0)) * 100;
  return {
    hoje: px(hoje),
    anos: Array.from({ length: A1 - A0 }, (_, i) => ({ ano: A0 + i, left: px(A0 + i) })),
    barras: PERIODO.map(([inicio, fim]) => ({
      left: px(inicio),
      width: px(fim || hoje) - px(inicio),
    })),
  };
}
