// Letras de coluna da planilha fictícia exibida na página de Programação.
export const COLUNAS_PLANILHA: readonly string[] = ['', 'A', 'B', 'C', 'D', 'E', 'F'];

// Cabeçalho da primeira linha da planilha fictícia de operações de costura.
export const PLANILHA_CABECALHO: readonly string[] = [
  '1',
  'Código',
  'Operação',
  'Tempo',
  'Freq.',
  'Máquina',
  'Observação',
];

// Máquinas distribuídas entre as linhas da planilha fictícia.
export const MAQUINAS: readonly string[] = ['Interlock', 'Reta', 'Overloque'];

const OPS = [
  'Posicionar a peça',
  'Pegar a peça',
  'Costurar um lado',
  'Cortar a linha',
  'Virar a peça',
  'Costurar o outro lado',
  'Conferir a costura',
  'Empilhar',
] as const;

const CDS = ['1.10', '1.1', '2.1', '3.1', '1.2', '2.2', '4.1', '5.1'] as const;

// TMP[1] mantém '0.018' com ponto exatamente como no protótipo.
const TMP = ['0,031', '0.018', '0,455', '0,027', '0,022', '0,448', '0,06', '0,035'] as const;

const OBS = [
  '',
  'conferir',
  '',
  '5,000 por lote',
  '',
  '',
  'ver com o setor',
  '',
] as const;

// 15 linhas de dados da planilha fictícia de tempos e operações de costura.
export const PLANILHA_LINHAS: readonly (readonly string[])[] = Array.from({ length: 15 }, (_, i) => {
  const j = i % 8;
  return [
    String(i + 2),
    CDS[j],
    OPS[j],
    TMP[j],
    String(1 + ((i * 3) % 2)),
    MAQUINAS[i % 3],
    OBS[j],
  ];
});
