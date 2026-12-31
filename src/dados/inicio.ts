import type { PaginaId } from '../i18n/rotas';
import type { NomeImagem } from './imagens';
import { RUIDO } from './ondas';

export type ProjetoDestaqueId = 'gerezin' | 'nextm' | 'grifo' | 'monitor';

export type DestinoFita =
  | { readonly abre: ProjetoDestaqueId }
  | { readonly vai: string }
  | { readonly ir: PaginaId; readonly ponto: string };

export type ItemFita =
  | {
      readonly tipo: 'pl' | 'im';
      readonly img: NomeImagem;
      readonly cor: string;
      readonly proporcao: number;
      readonly destino: DestinoFita;
    }
  | { readonly tipo: 'en' };

export interface ItemTela {
  readonly id: ProjetoDestaqueId;
  readonly cor: string;
}

export interface ItemLista {
  readonly id: ProjetoDestaqueId;
  readonly img: NomeImagem;
  readonly cor: string;
  readonly corTexto: string;
}

export interface ItemEntra {
  readonly chave: ProjetoDestaqueId;
  readonly img: NomeImagem;
  readonly cor: string;
}

// Cartões da fita horizontal da abertura, na ordem exata do protótipo.
export const FITA: readonly ItemFita[] = [
  { tipo: 'pl', img: 'nextm', cor: 'var(--t5)', proporcao: 34, destino: { abre: 'nextm' } },
  { tipo: 'en' },
  { tipo: 'pl', img: 'gerezin', cor: 'var(--t4)', proporcao: 34, destino: { abre: 'gerezin' } },
  { tipo: 'im', img: 'liga', cor: 'var(--ink)', proporcao: 12.1, destino: { vai: 's-vid' } },
  { tipo: 'im', img: 'wavelet', cor: 'var(--t4)', proporcao: 31, destino: { abre: 'monitor' } },
  { tipo: 'im', img: 'trofeu', cor: '#999', proporcao: 22, destino: { abre: 'nextm' } },
  { tipo: 'pl', img: 'grifo', cor: 'var(--t2)', proporcao: 35, destino: { abre: 'grifo' } },
  { tipo: 'im', img: 'sala', cor: 'var(--t3)', proporcao: 37, destino: { ir: 'programacao', ponto: 'p-ia' } },
];

// Telas dos 4 projetos exibidas na pilha interativa de Programação na página inicial.
export const TELAS: readonly ItemTela[] = [
  { id: 'gerezin', cor: 'var(--t4)' },
  { id: 'nextm', cor: 'var(--t5)' },
  { id: 'grifo', cor: 'var(--t2)' },
  { id: 'monitor', cor: 'var(--t1)' },
];

// Linhas expansíveis da lista de trabalhos selecionados na página inicial.
export const LISTA: readonly ItemLista[] = [
  { id: 'nextm', img: 'nextm', cor: 'var(--t5)', corTexto: '#fff' },
  { id: 'grifo', img: 'grifo', cor: 'var(--t2)', corTexto: 'var(--ink)' },
  { id: 'gerezin', img: 'gerezin', cor: 'var(--t4)', corTexto: '#fff' },
  { id: 'monitor', img: 'wavelet', cor: 'var(--t5)', corTexto: '#fff' },
];

// Metadados visuais dos 4 pares "Entra / Sai" da seção de sistemas.
export const ENTRA: readonly ItemEntra[] = [
  { chave: 'gerezin', img: 'gerezin', cor: 'var(--t4)' },
  { chave: 'nextm', img: 'ficha', cor: 'var(--t5)' },
  { chave: 'grifo', img: 'grifo', cor: 'var(--t2)' },
  { chave: 'monitor', img: 'monitor', cor: 'var(--t1)' },
];

// Alturas percentuais das barras de som do painel "Entra" do Monitor de ruído (amostras de RUIDO com i % 5 === 2).
export const SOM_ENTRA: readonly string[] = RUIDO.filter((_, i) => i % 5 === 2).map(v =>
  (((v * v) / 99) * 0.8 + 5).toFixed(1),
);
