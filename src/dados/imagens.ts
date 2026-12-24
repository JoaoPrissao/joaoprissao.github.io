import type { ImageMetadata } from 'astro';

export type NomeImagem =
  | 'gerezin'
  | 'gerezin-cel'
  | 'gerezin-cel-escuro'
  | 'nextm'
  | 'nextm-painel'
  | 'grifo'
  | 'monitor'
  | 'wavelet'
  | 'trofeu'
  | 'sala'
  | 'liga'
  | 'ficha'
  | 'apostila'
  | 'dose'
  | 'gz-assinatura'
  | 'gz-estoque'
  | 'gz-financeiro'
  | 'gz-nota'
  | 'gz-orcamentos'
  | 'gz-ordens'
  | 'gz-recibo'
  | 'gz-roteiro'
  | 'joao'
  | 'jurimetria'
  | 'nx-revisao';

const arquivos = import.meta.glob<ImageMetadata>('../assets/img/*.webp', {
  eager: true,
  import: 'default',
});

// Mapa das imagens de src/assets/img/ indexadas pelo nome do arquivo sem extensão.
export const IMAGENS: Readonly<Record<string, ImageMetadata>> = Object.freeze(
  Object.fromEntries(
    Object.entries(arquivos).map(([caminho, meta]) => [
      caminho.replace(/^.*\//, '').replace(/\.webp$/, ''),
      meta,
    ]),
  ),
);

// Devolve os metadados da imagem pelo nome sem extensão e falha no build se ela não existir.
export function imagem(nome: NomeImagem | (string & {})): ImageMetadata {
  const meta = Object.hasOwn(IMAGENS, nome) ? IMAGENS[nome] : undefined;
  if (!meta) {
    throw new Error(`Imagem não encontrada em src/assets/img/: "${nome}"`);
  }
  return meta;
}
