import type { Lang } from '../i18n';

// Letras de coluna da planilha fictícia exibida na página de Programação.
export const COLUNAS_PLANILHA: readonly string[] = ['', 'A', 'B', 'C', 'D', 'E', 'F'];

// Cabeçalho da primeira linha da planilha fictícia de operações de costura.
const CABECALHO: Record<Lang, readonly string[]> = {
  pt: ['1', 'Código', 'Operação', 'Tempo', 'Freq.', 'Máquina', 'Observação'],
  en: ['1', 'Code', 'Operation', 'Time', 'Freq.', 'Machine', 'Notes'],
};

// Máquinas distribuídas entre as linhas da planilha fictícia.
const MAQUINAS: Record<Lang, readonly string[]> = {
  pt: ['Interlock', 'Reta', 'Overloque'],
  en: ['Interlock', 'Lockstitch', 'Overlock'],
};

const OPS: Record<Lang, readonly string[]> = {
  pt: [
    'Posicionar a peça',
    'Pegar a peça',
    'Costurar um lado',
    'Cortar a linha',
    'Virar a peça',
    'Costurar o outro lado',
    'Conferir a costura',
    'Empilhar',
  ],
  en: [
    'Position the piece',
    'Pick up the piece',
    'Sew one side',
    'Cut the thread',
    'Turn the piece over',
    'Sew the other side',
    'Check the seam',
    'Stack',
  ],
};

const CDS = ['1.10', '1.1', '2.1', '3.1', '1.2', '2.2', '4.1', '5.1'] as const;

// TMP[1] mantém '0.018' com ponto exatamente como no protótipo. Os tempos são
// iguais nas duas línguas: a mistura de vírgula e ponto é o que o desenho mostra.
const TMP = ['0,031', '0.018', '0,455', '0,027', '0,022', '0,448', '0,06', '0,035'] as const;

const OBS: Record<Lang, readonly string[]> = {
  pt: ['', 'conferir', '', '5,000 por lote', '', '', 'ver com o setor', ''],
  en: ['', 'check', '', '5,000 per batch', '', '', 'ask the floor', ''],
};

// Cabeçalho e 15 linhas de dados da planilha fictícia de tempos e operações de costura.
export function planilha(lang: Lang): {
  readonly cabecalho: readonly string[];
  readonly linhas: readonly (readonly string[])[];
} {
  const linhas = Array.from({ length: 15 }, (_, i) => {
    const j = i % 8;
    return [
      String(i + 2),
      CDS[j],
      OPS[lang][j],
      TMP[j],
      String(1 + ((i * 3) % 2)),
      MAQUINAS[lang][i % 3],
      OBS[lang][j],
    ];
  });
  return { cabecalho: CABECALHO[lang], linhas };
}
