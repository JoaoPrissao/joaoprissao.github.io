import { listarPaginas } from './paginas.mjs';

// Lê o valor de um atributo de uma tag, com aspas duplas, simples ou sem aspas.
function atributo(tag, nome) {
  const m = new RegExp(`\\s${nome}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i').exec(tag);
  return m ? (m[1] ?? m[2] ?? m[3]) : undefined;
}

const temAtributo = (tag, nome) => new RegExp(`\\s${nome}(?=[\\s=/>])`, 'i').test(tag);
const resumo = (tag) => (tag.length > 80 ? `${tag.slice(0, 80)}…` : tag);

// Guarda básica de acessibilidade: reprova o que é erro objetivo e só avisa o que mexeria em texto ou id aprovados.
export function guardaAcessibilidade() {
  return {
    name: 'guarda-acessibilidade',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const paginas = await listarPaginas(dir);
        const problemas = [];
        let avisos = 0;

        for (const { rota, html } of paginas) {
          const falha = (texto) => problemas.push(`${rota}: ${texto}`);
          const avisa = (texto) => {
            avisos += 1;
            logger.warn(`${rota}: ${texto}`);
          };
          const semCodigo = html
            .replace(/<script\b[\s\S]*?<\/script>/gi, '')
            .replace(/<style\b[\s\S]*?<\/style>/gi, '');

          // Erros: idioma, imagem sem alt, tabindex positivo, link sem destino.
          const tagHtml = /<html\b[^>]*>/i.exec(semCodigo)?.[0] ?? '';
          if (!atributo(tagHtml, 'lang')) falha('<html> sem lang');

          for (const [tag] of semCodigo.matchAll(/<img\b[^>]*>/gi)) {
            if (!temAtributo(tag, 'alt')) falha(`<img> sem alt: ${resumo(tag)}`);
          }
          for (const [tag] of semCodigo.matchAll(/<[a-z][a-z0-9-]*\b[^>]*>/gi)) {
            const indice = atributo(tag, 'tabindex');
            if (indice !== undefined && Number(indice) > 0) falha(`tabindex ${indice} maior que 0: ${resumo(tag)}`);
          }

          // Avisos: `<a>` e `<button>` sem nome acessível.
          for (const [, nome, atributos, miolo] of semCodigo.matchAll(/<(a|button)\b([^>]*)>([\s\S]*?)<\/\1>/gi)) {
            const tag = `<${nome}${atributos}>`;
            if (atributo(atributos, 'aria-hidden') === 'true') continue;
            const rotulo =
              atributo(atributos, 'aria-label')?.trim() ||
              atributo(atributos, 'aria-labelledby')?.trim() ||
              atributo(atributos, 'title')?.trim();
            const texto = miolo.replace(/<[^>]*>/g, '').trim();
            const imagemComAlt = [...miolo.matchAll(/<img\b[^>]*>/gi)].some((i) => atributo(i[0], 'alt')?.trim());
            if (!rotulo && !texto && !imagemComAlt) avisa(`<${nome}> sem nome acessível: ${resumo(tag)}`);
          }
          // Erro: link sem destino.
          for (const [tag] of semCodigo.matchAll(/<a\b[^>]*>/gi)) {
            if (!temAtributo(tag, 'href')) falha(`<a> sem href: ${resumo(tag)}`);
          }

          // Aviso: id repetido na mesma página.
          const vistos = new Map();
          for (const [tag] of semCodigo.matchAll(/<[a-z][a-z0-9-]*\b[^>]*>/gi)) {
            const id = atributo(tag, 'id');
            if (id) vistos.set(id, (vistos.get(id) ?? 0) + 1);
          }
          for (const [id, vezes] of vistos) if (vezes > 1) avisa(`id "${id}" repetido ${vezes} vezes`);
        }

        if (problemas.length) {
          throw new Error(`Guarda de acessibilidade reprovou:\n${problemas.join('\n')}`);
        }
        logger.info(`Acessibilidade: ${paginas.length} páginas conferidas, ${avisos} avisos`);
      },
    },
  };
}
