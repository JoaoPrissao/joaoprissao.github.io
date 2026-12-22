import { EN } from './en';
import { PT } from './pt';
import type { Lang } from './rotas';
import type { TextosIdioma } from './tipos';

export function textos(lang: Lang): TextosIdioma {
  return lang === 'en' ? EN : PT;
}

export * from './rotas';
export * from './tipos';
