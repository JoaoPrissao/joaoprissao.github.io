import { RUIDO } from './ondas';
import { BRUTO, TRECHOS } from './jornal';

// Ids das partes da página de Vídeo, na ordem do índice lateral.
export const PARTES_VIDEO: readonly string[] = ['v-abre', 'v-antes', 'v-entra', 'v-como', 'v-contato'];

// Alturas (em %) das 23 barras da trilha: 12 + RUIDO[(i * 11 + 4) % 240] * 0.62, convertidas com String() como o protótipo faz ao interpolar (sem toFixed).
export const ALTURAS_TRILHA: readonly string[] = Array.from({ length: 23 }, (_, i) =>
  String(12 + RUIDO[(i * 11 + 4) % 240] * 0.62),
);

export interface SegmentoMontagem {
  // Atributo d do path do segmento.
  readonly d: string;
  // Largura do viewBox (0 0 n 100).
  readonly n: number;
}

// Para cada trecho de TRECHOS, o d do path e o n do viewBox do SVG do segmento da montagem (amostras a 8 por segundo).
export function segmentosMontagem(): readonly SegmentoMontagem[] {
  return TRECHOS.map(([g, a, b]) => {
    const i = Math.round(a * 8),
      f = Math.round(b * 8),
      n = Math.max(1, f - i);
    const d = BRUTO[g]
      .slice(i, f)
      .map((v, k) => `M${k + 0.5} ${(50 - v * 0.44).toFixed(1)}V${(50 + v * 0.44 + 0.8).toFixed(1)}`)
      .join('');
    return { d, n };
  });
}