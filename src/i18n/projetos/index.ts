import type { Lang } from '../rotas';
import { PROJETOS_PT } from './pt';
import type { TextosProjetos } from './tipos';

// Textos de Projetos e dos destaques. A versão em inglês entra na Etapa 5; até lá o inglês devolve o português.
export function textosProjetos(lang: Lang): TextosProjetos {
  void lang;
  return PROJETOS_PT;
}

export * from './tipos';
