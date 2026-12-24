// Opções do exercício de frase (em inglês nas duas línguas).
export const OPCOES_FRASE: readonly string[] = ['work', 'worked', 'have worked', 'am working'];

// Opção correta do exercício de frase.
export const RESPOSTA_FRASE = 'have worked';

export interface EtapaAula {
  readonly minutos: number;
  // Posição vertical da etapa no desenho da aula (fração da altura).
  readonly y: number;
}

// Etapas da aula de 60 minutos: duração e posição.
export const ETAPAS_AULA: readonly EtapaAula[] = [
  { minutos: 5, y: 0.096 },
  { minutos: 15, y: 0.167 },
  { minutos: 15, y: 0.376 },
  { minutos: 20, y: 0.692 },
  { minutos: 5, y: 0.866 },
];

export interface PlanoIngles {
  readonly aulas: number;
  // Valor mensal em reais por aluno: sozinho, em dupla e em trio.
  readonly valores: readonly number[];
}

// Planos de aulas por mês e seus valores.
export const PLANOS: readonly PlanoIngles[] = [
  { aulas: 4, valores: [160, 145, 135] },
  { aulas: 8, valores: [320, 305, 295] },
];

// Aulas em cada módulo do programa de 24 aulas.
export const AULAS_POR_MODULO = 8;