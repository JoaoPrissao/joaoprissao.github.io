import type { Lang } from '../rotas';
import { PROJETOS_EN } from './en';
import { PROJETOS_PT } from './pt';
import type { TextosProjetos } from './tipos';

// Textos de Projetos e dos destaques, por idioma.
export function textosProjetos(lang: Lang): TextosProjetos {
  return lang === 'en' ? PROJETOS_EN : PROJETOS_PT;
}

export * from './tipos';
