import type { ProjetoDestaqueId } from './inicio';
import { CASOS, ITENS, type ProjetoItemId } from './projetos';

// A bancada da página Projetos: que coisa representa cada projeto e onde ela fica.
//
// Para reorganizar, troque a ordem dos nomes em ARRANJO: a ordem da lista é a ordem na tela.
// Para acrescentar um projeto:
//   1. ponha o nome dele em ProjetoItemId e os dados em ITENS (projetos.ts), e escreva os textos em
//      i18n/projetos/pt.ts e en.ts (`npm run tipos` avisa o que faltar);
//   2. escolha uma peça pronta em PECA, aqui embaixo (sem isso, ele vira uma caixa);
//   3. se quiser um lugar específico, escreva o nome dele em ARRANJO (sem isso, vai para o fim da prateleira).
// As posições saem da conta de `arruma`: ninguém mede nada à mão. Cabem de 19 a 23 projetos, conforme a janela.
// Passando disso, ficam na bancada os primeiros da lista, e todos continuam nas filas de baixo.

export type ProjetoId = ProjetoDestaqueId | ProjetoItemId;

export type PecaPronta = 'robo' | 'globo' | 'discos' | 'cartucho' | 'camera' | 'terminal' | 'livros' | 'caixa';

export type Peca =
  | 'notebook'
  | 'recibo'
  | 'trofeu'
  | 'nextm'
  | 'grifo'
  | 'monitor'
  | 'financas'
  | 'alpha'
  | 'leme'
  | 'quant'
  | 'capacitacao'
  | 'decibeis'
  | 'trunfo'
  | 'mips'
  | 'so'
  | 'ordenacao'
  | PecaPronta;

// Uma coisa da bancada tem o nome do projeto dela ou é uma destas, que são de um projeto de outro nome.
// O notebook mostra sempre o projeto principal, e é nele que a rolagem entra.
type Extra = 'notebook' | 'recibo' | 'trofeu';
export type Coisa = Extra | ProjetoId;
const DONO: Readonly<Record<Extra, ProjetoId>> = { notebook: 'gerezin', recibo: 'gerezin', trofeu: 'nextm' };

export interface Arranjo {
  // Em cima da mesa, da esquerda para a direita.
  readonly mesa: readonly Coisa[];
  // Na prateleira. Quando enche, aparece a segunda.
  readonly prateleira: readonly Coisa[];
  // Na parede: o primeiro é a folha ao lado da prateleira; os outros são os quadros embaixo dela.
  readonly parede: readonly Coisa[];
}

export const ARRANJO: Arranjo = {
  mesa: ['financas', 'alpha', 'notebook', 'recibo', 'nextm', 'monitor'],
  prateleira: ['trofeu', 'capacitacao', 'decibeis', 'trunfo', 'mips', 'so', 'ordenacao'],
  parede: ['grifo', 'quant', 'leme'],
};

// Peça de cada projeto sem desenho próprio. Prontas: robo (IA), globo (site), discos (dados), cartucho (jogo),
// camera (visão computacional), terminal (sistema), livros (artigo ou estudo) e caixa (qualquer outro).
const PECA: Readonly<Partial<Record<ProjetoId, Peca>>> = { gerezin: 'notebook' };

interface Medida {
  // Largura, altura e o tamanho natural da coisa na bancada.
  readonly w: number;
  readonly h: number;
  readonly e: number;
  // Bordas esquerda e direita, quando o desenho não é simétrico.
  readonly b0?: number;
  readonly b1?: number;
  readonly parede?: true;
}

export const MEDIDAS: Readonly<Record<Peca, Medida>> = {
  notebook: { w: 404, h: 236, e: 0.94 },
  recibo: { w: 104, h: 128, e: 0.94 },
  nextm: { w: 312, h: 194, e: 0.86, b0: -158, b1: 151 },
  trofeu: { w: 104, h: 134, e: 1 },
  grifo: { w: 100, h: 134, e: 0.98, parede: true },
  monitor: { w: 262, h: 140, e: 0.76, b0: -140, b1: 130 },
  financas: { w: 170, h: 176, e: 0.98, b0: -46, b1: 46 },
  alpha: { w: 92, h: 82, e: 0.9 },
  leme: { w: 180, h: 126, e: 0.9, parede: true },
  quant: { w: 100, h: 94, e: 0.9, parede: true },
  capacitacao: { w: 48, h: 122, e: 0.98 },
  decibeis: { w: 78, h: 118, e: 0.9 },
  trunfo: { w: 116, h: 96, e: 0.94, b0: -52, b1: 50 },
  mips: { w: 82, h: 90, e: 0.86 },
  so: { w: 84, h: 122, e: 0.92 },
  ordenacao: { w: 100, h: 100, e: 0.94 },
  robo: { w: 78, h: 112, e: 0.96 },
  globo: { w: 84, h: 112, e: 0.96 },
  discos: { w: 80, h: 100, e: 0.96 },
  cartucho: { w: 86, h: 90, e: 0.96 },
  camera: { w: 100, h: 82, e: 0.96 },
  terminal: { w: 108, h: 98, e: 0.94 },
  livros: { w: 110, h: 60, e: 0.98 },
  caixa: { w: 96, h: 80, e: 0.96 },
};

export const donoDe = (c: Coisa): ProjetoId => (c in DONO ? DONO[c as Extra] : (c as ProjetoId));
export const pecaDe = (c: Coisa): Peca => PECA[c as ProjetoId] ?? (c in MEDIDAS ? (c as Peca) : 'caixa');

export interface Bordas extends Medida {
  readonly b0: number;
  readonly b1: number;
}
export function medidaDe(c: Coisa): Bordas {
  const m = MEDIDAS[pecaDe(c)];
  return { ...m, b0: m.b0 ?? -m.w / 2, b1: m.b1 ?? m.w / 2 };
}

// O arranjo com todos os projetos: quem ainda não tem lugar escolhido entra no fim da prateleira.
export function arranjoCompleto(a: Arranjo = ARRANJO): Arranjo {
  const naTela = new Set([...a.mesa, ...a.prateleira, ...a.parede].map(donoDe));
  const todos: ProjetoId[] = [...CASOS, ...ITENS.map((x) => x.id)];
  return { ...a, prateleira: [...a.prateleira, ...todos.filter((id) => !naTela.has(id))] };
}

export interface Lugar {
  readonly x: number;
  readonly y: number;
  readonly s: number;
  readonly onde: 'mesa' | 'prateleira' | 'parede';
}
export interface Arrumacao {
  readonly pos: Partial<Record<Coisa, Lugar>>;
  // As prateleiras: começo, fim e altura.
  readonly tabuas: readonly { readonly x0: number; readonly x1: number; readonly y: number }[];
}
export interface Janela {
  // Bordas esquerda e direita da área útil, o fim do título e a base do menu, nas unidades do desenho (1600 x 716).
  readonly esquerda: number;
  readonly direita: number;
  readonly titulo: number;
  readonly menu: number;
}

const JANELA: Janela = { esquerda: 124, direita: 1475, titulo: 750, menu: 84 };
// Altura da mesa, da prateleira única e das duas prateleiras, e a espessura da tábua.
const MESA = 566;
const UMA = 262;
const ALTA = 220;
const BAIXA = 370;
const TABUA = 13;

/** Onde cada coisa fica, para qualquer janela e qualquer número de projetos. */
export function arruma(a: Arranjo, { esquerda, direita: R, titulo: P, menu }: Janela = JANELA): Arrumacao {
  const pos: Partial<Record<Coisa, Lugar>> = {};
  const tabuas: { x0: number; x1: number; y: number }[] = [];
  const m = new Map<Coisa, Bordas>([...a.mesa, ...a.prateleira, ...a.parede].map((c) => [c, medidaDe(c)]));
  const o = (c: Coisa) => m.get(c)!;
  // A escala de uma coisa: a natural, vezes a da fila, sem passar da altura livre.
  const escala = (c: Coisa, k: number, hMax: number) => Math.min(o(c).e * k, hMax / o(c).h);
  const largura = (l: readonly Coisa[], k: number, hMax: number) =>
    l.reduce((t, c) => t + (o(c).b1 - o(c).b0) * escala(c, k, hMax), 0);
  const cabe = (l: readonly Coisa[], vao: number, k: number, hMax: number, folga = 7) =>
    largura(l, k, hMax) + folga * (l.length - 1) <= vao;

  // Uma fila encostada na direita, com o mesmo espaço entre todas. Devolve onde ela começa.
  const fila = (
    l: readonly Coisa[],
    x0: number,
    x1: number,
    y: number,
    k: number,
    hMax: number,
    folgaMax: number,
    onde: Lugar['onde']
  ) => {
    const total = largura(l, k, hMax);
    const g = l.length > 1 ? Math.min(folgaMax, (x1 - x0 - total) / (l.length - 1)) : 0;
    const inicio = x1 - total - g * (l.length - 1);
    let x = inicio;
    for (const c of l) {
      const s = escala(c, k, hMax);
      pos[c] = { x: x - o(c).b0 * s, y, s, onde };
      x += (o(c).b1 - o(c).b0) * s + g;
    }
    return inicio;
  };

  // A mesa: se encher demais, tudo diminui um pouco, e o que ainda não couber sobe para a prateleira.
  const mesa = [...a.mesa];
  const prat = [...a.prateleira];
  const x0 = esquerda + 179;
  let k = 1;
  while (!cabe(mesa, R - x0, k, 230, 8)) {
    if (k > 0.72) k -= 0.02;
    else prat.unshift(mesa.pop()!);
  }
  fila(mesa, x0, R, MESA, k, 230, Infinity, 'mesa');
  // O ponto mais alto da mesa entre dois x.
  const topo = (e: number, d: number) =>
    Math.min(
      MESA,
      ...mesa
        .filter((c) => pos[c]!.x + o(c).b1 * pos[c]!.s > e && pos[c]!.x + o(c).b0 * pos[c]!.s < d)
        .map((c) => MESA - o(c).h * pos[c]!.s)
    );

  const [folha, ...quadros] = a.parede;
  const vaoFolha = folha ? o(folha).w * 0.98 + 24 : 0;
  const poeFolha = (x: number, y: number) => {
    if (folha) pos[folha] = { x: x - 18 - o(folha).w * 0.49, y, s: 0.98, onde: 'parede' };
  };

  // Uma prateleira só, com os quadros embaixo dela.
  const uma = () => {
    let q = 1;
    while (!cabe(prat, R - P - vaoFolha - 24, q, 150)) {
      q -= 0.03;
      if (q < 0.84) return false;
    }
    const inicio = prat.length ? fila(prat, P + vaoFolha + 12, R - 12, UMA, q, 150, 15, 'prateleira') - 12 : R;
    const alto = UMA + TABUA + 22;
    const postos: [number, number][] = [];
    for (const [j, c] of quadros.entries()) {
      const s = o(c).e;
      const w = o(c).w * s;
      const h = o(c).h * s;
      // O primeiro quadro vai para a esquerda, o último para a direita e os outros para o meio.
      const alvo = j === quadros.length - 1 ? 1e9 : j === 0 ? -1e9 : (inicio + R) / 2;
      let melhor: Lugar | null = null;
      for (let x = P + 22 + w / 2; x <= R - w / 2 + 0.5; x += 4) {
        const y = topo(x - w / 2 - 10, x + w / 2 + 10) - 14;
        if (y - h < alto || postos.some(([e, d]) => x + w / 2 + 22 > e && x - w / 2 - 22 < d)) continue;
        if (!melhor || Math.abs(x - alvo) < Math.abs(melhor.x - alvo)) {
          melhor = { x, y: Math.min(y, alto + h + 16), s, onde: 'parede' };
        }
      }
      if (!melhor) return false;
      pos[c] = melhor;
      postos.push([melhor.x - w / 2, melhor.x + w / 2]);
    }
    if (prat.length) tabuas.push({ x0: inicio, x1: R, y: UMA });
    poeFolha(inicio, 250);
    return true;
  };

  // Com mais projetos aparece uma segunda prateleira, e os quadros vão para ela.
  const duas = () => {
    const vaoA = R - P - vaoFolha;
    const hA = ALTA - menu - 16;
    const hB = BAIXA - ALTA - TABUA - 16;
    // A de baixo ocupa o maior trecho em que nada da mesa chega na altura dela.
    let [ini, fim] = [R, R];
    let e = P;
    for (let x = P; ; x += 4) {
      const acabou = x >= R;
      if (acabou || topo(x, x + 4) < BAIXA + TABUA + 10) {
        const d = acabou ? R : x;
        if (d - e > fim - ini) [ini, fim] = [e, d];
        e = x + 4;
      }
      if (acabou) break;
    }
    const vaoB = fim - ini > 180 ? fim - ini : 0;
    for (;;) {
      const l = [...prat, ...quadros];
      for (let q = 1; q >= 0.76; q -= 0.04) {
        let melhor: { d: number; x: Coisa[]; y: Coisa[] } | null = null;
        for (let j = 0; j <= l.length; j++) {
          const x = l.slice(0, j);
          const y = l.slice(j);
          if ((x.length && !cabe(x, vaoA - 24, q, hA)) || (y.length && !cabe(y, vaoB - 24, q, hB))) continue;
          const d = Math.abs(largura(x, q, hA) - largura(y, q, hB));
          if (!melhor || d < melhor.d) melhor = { d, x, y };
        }
        if (!melhor) continue;
        const { x, y } = melhor;
        const inicio = x.length ? fila(x, R - vaoA + 12, R - 12, ALTA, q, hA, 15, 'prateleira') - 12 : R;
        if (x.length) tabuas.push({ x0: inicio, x1: R, y: ALTA });
        if (y.length) {
          tabuas.push({ x0: fila(y, ini + 12, fim - 12, BAIXA, q, hB, 15, 'prateleira') - 12, x1: fim, y: BAIXA });
        }
        poeFolha(inicio, 238);
        return;
      }
      // Ainda não coube: sai da bancada o último da prateleira e, sem prateleira, o último quadro.
      if (prat.length) prat.pop();
      else quadros.pop();
    }
  };

  if (!uma()) {
    tabuas.length = 0;
    for (const c of [...quadros, ...prat]) delete pos[c];
    duas();
  }
  return { pos, tabuas };
}
