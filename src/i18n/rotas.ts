export type Lang = 'pt' | 'en';
export type Grupo = 's' | 'p';
export type PaginaId =
  | 'inicio'
  | 'programacao'
  | 'ingles'
  | 'video'
  | 'projetos'
  | 'gerezin'
  | 'nextm'
  | 'grifo'
  | 'monitor';

export interface RotaInfo {
  id: PaginaId;
  grupo: Grupo;
  pt: string;
  en: string;
  cortina: Record<Lang, string>;
}

export const SITE_URL = 'https://joaoprissao.github.io';

export const ROTAS: Record<PaginaId, RotaInfo> = {
  inicio: {
    id: 'inicio',
    grupo: 's',
    pt: '/',
    en: '/en/',
    cortina: { pt: 'Início', en: 'Home' },
  },
  programacao: {
    id: 'programacao',
    grupo: 's',
    pt: '/programacao/',
    en: '/en/programming/',
    cortina: { pt: 'Programação', en: 'Programming' },
  },
  ingles: {
    id: 'ingles',
    grupo: 's',
    pt: '/ingles/',
    en: '/en/english-lessons/',
    cortina: { pt: 'Aulas de inglês', en: 'English lessons' },
  },
  video: {
    id: 'video',
    grupo: 's',
    pt: '/video/',
    en: '/en/video/',
    cortina: { pt: 'Vídeo', en: 'Video' },
  },
  projetos: {
    id: 'projetos',
    grupo: 'p',
    pt: '/projetos/',
    en: '/en/projects/',
    cortina: { pt: 'Projetos', en: 'Projects' },
  },
  gerezin: {
    id: 'gerezin',
    grupo: 'p',
    pt: '/projetos/gerezin-crm/',
    en: '/en/projects/gerezin-crm/',
    cortina: { pt: 'Gerezin', en: 'Gerezin' },
  },
  nextm: {
    id: 'nextm',
    grupo: 'p',
    pt: '/projetos/nextm/',
    en: '/en/projects/nextm/',
    cortina: { pt: 'NexTM', en: 'NexTM' },
  },
  grifo: {
    id: 'grifo',
    grupo: 'p',
    pt: '/projetos/grifo-lab/',
    en: '/en/projects/grifo-lab/',
    cortina: { pt: 'Grifo Lab', en: 'Grifo Lab' },
  },
  monitor: {
    id: 'monitor',
    grupo: 'p',
    pt: '/projetos/monitor-de-ruido/',
    en: '/en/projects/noise-monitor/',
    cortina: { pt: 'Monitor de ruído', en: 'Noise monitor' },
  },
};

export const LISTA_ROTAS: readonly RotaInfo[] = Object.values(ROTAS);

export function caminho(id: PaginaId, lang: Lang, hash?: string): string {
  const base = ROTAS[id][lang];
  return hash ? `${base}#${hash}` : base;
}

export function outroIdioma(lang: Lang): Lang {
  return lang === 'pt' ? 'en' : 'pt';
}

export function urlAbsoluta(pathname: string): string {
  return new URL(pathname, SITE_URL).href;
}

export function mapaCortina(): Record<string, string> {
  const mapa: Record<string, string> = {};
  for (const r of LISTA_ROTAS) {
    mapa[r.pt] = r.cortina.pt;
    mapa[r.en] = r.cortina.en;
  }
  return mapa;
}
