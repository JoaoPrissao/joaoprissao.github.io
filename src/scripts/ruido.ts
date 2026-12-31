import { RUIDO } from '../dados/ondas';
import { lim } from './motor';

// O som do Monitor de ruído como função contínua: a série real, as médias dela e o nível em 5 minutos.
const N = RUIDO.length;
const volta = (i: number) => ((i % N) + N) % N;
const media = (a: readonly number[], n: number) =>
  a.map((_, i) => {
    let s = 0;
    for (let k = -n; k <= n; k++) s += a[volta(i + k)]!;
    return s / (2 * n + 1);
  });

export const MEDIA_CURTA = media(RUIDO, 2);
export const MEDIA_LONGA = media(RUIDO, 14);
// O contorno de cima do som, por onde a bola anda.
export const CRISTA = media(
  RUIDO.map((_, i) => Math.max(...[-3, -2, -1, 0, 1, 2, 3].map((k) => RUIDO[volta(i + k)]!))),
  2
);
export { RUIDO };

// O valor da série em qualquer ponto, entre uma amostra e outra.
export function em(a: readonly number[], j: number): number {
  const x = volta(j);
  const q = Math.floor(x);
  return a[q]! + (a[(q + 1) % N]! - a[q]!) * (x - q);
}

// O nível em dB(A) do ensaio de 8 minutos: muda a cada minuto, em 5 segundos.
const NIVEL: readonly (readonly [number, number])[] = [
  [0, 78],
  [60, 83],
  [120, 86],
  [180, 83],
  [240, 88],
  [300, 86],
  [360, 93],
  [420, 78],
];
export function nivel(segundos: number): number {
  const s = ((segundos % 480) + 480) % 480;
  const i = NIVEL.findLastIndex(([t]) => t <= s);
  const [t0, para] = NIVEL[i]!;
  const de = NIVEL[(i + NIVEL.length - 1) % NIVEL.length]![1];
  return de + (para - de) * lim((s - t0) / 5);
}
