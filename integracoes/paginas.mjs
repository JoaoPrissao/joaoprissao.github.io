import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Lista as páginas HTML geradas no build: `index.html` de cada pasta (menos `_astro`) e, se existir, `404.html`.
// `dirUrl` é a URL da pasta de saída que o Astro entrega em `astro:build:done`.
export async function listarPaginas(dirUrl) {
  const raiz = fileURLToPath(dirUrl);
  const paginas = [];

  async function percorrer(pasta, rotaPasta) {
    const entradas = await readdir(pasta, { withFileTypes: true });
    for (const entrada of entradas) {
      const caminho = path.join(pasta, entrada.name);
      if (entrada.isDirectory()) {
        if (entrada.name === '_astro') continue;
        await percorrer(caminho, `${rotaPasta}${entrada.name}/`);
      } else if (entrada.name === 'index.html') {
        paginas.push({ rota: rotaPasta, arquivo: caminho, html: await readFile(caminho, 'utf8') });
      } else if (entrada.name === '404.html' && rotaPasta === '/') {
        paginas.push({ rota: '/404.html', arquivo: caminho, html: await readFile(caminho, 'utf8') });
      }
    }
  }

  await percorrer(raiz, '/');
  return paginas.sort((a, b) => (a.rota < b.rota ? -1 : a.rota > b.rota ? 1 : 0));
}
