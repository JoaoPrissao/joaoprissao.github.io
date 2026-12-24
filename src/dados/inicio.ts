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
  { tipo: 'pl', img: 'nextm', cor: '#173B32', proporcao: 34, destino: { abre: 'nextm' } },
  { tipo: 'en' },
  { tipo: 'pl', img: 'gerezin', cor: '#0B6BB0', proporcao: 34, destino: { abre: 'gerezin' } },
  { tipo: 'im', img: 'liga', cor: '#000', proporcao: 12.1, destino: { vai: 's-vid' } },
  { tipo: 'im', img: 'wavelet', cor: '#2C6FCB', proporcao: 31, destino: { abre: 'monitor' } },
  { tipo: 'im', img: 'trofeu', cor: '#999', proporcao: 22, destino: { abre: 'nextm' } },
  { tipo: 'pl', img: 'grifo', cor: '#CBB6E8', proporcao: 35, destino: { abre: 'grifo' } },
  { tipo: 'im', img: 'sala', cor: '#C9B68F', proporcao: 37, destino: { ir: 'programacao', ponto: 'p-ia' } },
];

// Telas dos 4 projetos exibidas na pilha interativa de Programação na página inicial.
export const TELAS: readonly ItemTela[] = [
  { id: 'gerezin', cor: '#0B6BB0' },
  { id: 'nextm', cor: '#173B32' },
  { id: 'grifo', cor: '#CBB6E8' },
  { id: 'monitor', cor: '#BFD6F2' },
];

// Linhas expansíveis da lista de trabalhos selecionados na página inicial.
export const LISTA: readonly ItemLista[] = [
  { id: 'nextm', img: 'nextm', cor: '#173B32', corTexto: '#fff' },
  { id: 'grifo', img: 'grifo', cor: '#CBB6E8', corTexto: '#121212' },
  { id: 'gerezin', img: 'gerezin', cor: '#0B6BB0', corTexto: '#fff' },
  { id: 'monitor', img: 'wavelet', cor: '#0A2A5E', corTexto: '#fff' },
];

// Metadados visuais dos 4 pares "Entra / Sai" da seção de sistemas.
export const ENTRA: readonly ItemEntra[] = [
  { chave: 'gerezin', img: 'gerezin', cor: '#0B6BB0' },
  { chave: 'nextm', img: 'ficha', cor: '#173B32' },
  { chave: 'grifo', img: 'grifo', cor: '#CBB6E8' },
  { chave: 'monitor', img: 'monitor', cor: '#BFD6F2' },
];

// Alturas percentuais das barras de som do painel "Entra" do Monitor de ruído (amostras de RUIDO com i % 5 === 2).
export const SOM_ENTRA: readonly string[] = RUIDO.filter((_, i) => i % 5 === 2).map(v =>
  (((v * v) / 99) * 0.8 + 5).toFixed(1),
);
