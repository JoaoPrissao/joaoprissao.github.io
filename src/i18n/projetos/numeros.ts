import type { Lang } from '../rotas';

const ATE_19: Readonly<Record<Lang, readonly string[]>> = {
  pt: ['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze', 'treze', 'catorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove'],
  en: ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'],
};
const DEZENAS: Readonly<Record<Lang, readonly string[]>> = {
  pt: ['', '', 'vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta', 'oitenta', 'noventa'],
  en: ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'],
};

// Número por extenso, de 0 a 99 ("E mais dez").
export function porExtenso(n: number, lang: Lang): string {
  if (n < 20) return ATE_19[lang][n] ?? String(n);
  const dezena = DEZENAS[lang][Math.floor(n / 10)] ?? String(n);
  if (n % 10 === 0) return dezena;
  return dezena + (lang === 'pt' ? ' e ' : '-') + (ATE_19[lang][n % 10] ?? '');
}
