// Links dos textos de Projetos: externos abrem em outra aba, e o PDF do artigo é baixado.

export function externo(url: string | undefined, texto: string): string {
  if (!url) throw new Error(`Link externo sem endereço: "${texto}"`);
  return `<a href="${url}" target="_blank" rel="noopener noreferrer">${texto}</a>`;
}

export function baixar(url: string | undefined, texto: string): string {
  if (!url) throw new Error(`Link de download sem endereço: "${texto}"`);
  return `<a href="${url}" download>${texto}</a>`;
}
