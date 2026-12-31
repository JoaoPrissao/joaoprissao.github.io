import { registrarPouso, type AlvoBola } from '../bola';
import { $, calmo, estadoMotor, lim, suave } from '../motor';
import { CRISTA, MEDIA_CURTA, MEDIA_LONGA, RUIDO, em, nivel } from '../ruido';

// Os quatro destaques da página Projetos em cena: o que acontece quando cada um entra e onde a bola pousa.

export const mistura = (a: number, b: number, t: number) => a + (b - a) * t;
export const trecho = (t: number, a: number, b: number) => suave(lim((t - a) / (b - a)));

const NS = 'http://www.w3.org/2000/svg';
const estreita = matchMedia('(max-width: 760px)');

interface Jeito {
  // `t` são os segundos desde que a cena entrou.
  passo(t: number): void;
  pouso(t: number): AlvoBola | null;
}

const JEITOS: Record<string, (el: HTMLElement) => Jeito> = {
  /* a bola aperta o botão do celular, e o recibo sai */
  gerezin: (el) => {
    const botao = $<HTMLElement>('.celular b', el);
    return {
      passo: (t) => void el.classList.toggle('agiu', t > 1.75),
      pouso: (t) => {
        if (!botao || t < 0.9) return null;
        const q = botao.getBoundingClientRect();
        return { x: q.left + q.width / 2, y: q.top + q.height / 2, r: 12 };
      },
    };
  },

  /* a bola é a agulha: costura do começo da tela até o resultado */
  nextm: (el) => {
    const svg = $<SVGSVGElement>('.fio', el)!;
    const linha = $<SVGPathElement>('path', svg)!;
    if (estreita.matches) linha.setAttribute('d', 'M-80 -24C220 -52 420 -4 640 -22S940 -42 1080 -24');
    const total = linha.getTotalLength();
    // A linha é pontilhada, então quem a revela é uma máscara com o mesmo caminho.
    const mascara = document.createElementNS(NS, 'mask');
    mascara.id = 'costura';
    mascara.setAttribute('maskUnits', 'userSpaceOnUse');
    for (const [nome, v] of [['x', -700], ['y', -100], ['width', 1900], ['height', 900]] as const) {
      mascara.setAttribute(nome, String(v));
    }
    const rastro = linha.cloneNode() as SVGPathElement;
    rastro.style.cssText = `stroke:#fff;stroke-width:14;stroke-dasharray:${total}`;
    mascara.append(rastro);
    svg.prepend(mascara);
    linha.setAttribute('mask', 'url(#costura)');
    let v = 0;
    return {
      passo(t) {
        v = suave(lim((t - 0.45) / 2.3));
        rastro.style.strokeDashoffset = String(total * (1 - v));
      },
      pouso(t) {
        const c = svg.getScreenCTM();
        if (t < 0.3 || !c) return null;
        const q = linha.getPointAtLength(total * v);
        return { x: c.a * q.x + c.e, y: c.d * q.y + c.f, r: 11 };
      },
    };
  },

  /* a bola grifa o nome */
  grifo: (el) => {
    const grifo = $<HTMLElement>('mark', el)!;
    let w = 0;
    return {
      passo(t) {
        w = trecho(t, 0.75, 1.55);
        grifo.style.setProperty('--w', String(w));
      },
      pouso(t) {
        if (t < 0.4) return null;
        const q = grifo.getBoundingClientRect();
        return { x: q.left + q.width * w, y: q.top + q.height * 0.56, r: Math.max(12, q.height * 0.1) };
      },
    };
  },

  /* a bola anda por cima do ruído, e o número é o nível daquele ponto */
  monitor: (el) => {
    const mar = $<SVGSVGElement>('.mar', el)!;
    const [m1, m2, m3, m4] = ['.m1', '.m2', '.m3', '.m4'].map((s) => $<SVGPathElement>(s, mar)!);
    const numero = $<HTMLElement>('.decibel b', el)!;
    const W = 1525;
    const H = 400;
    const AMP = 230;
    const JANELA = 64;
    // Onde a bola anda na largura da tela, e a altura da linha de 85 dB(A).
    const ONDE = 0.62;
    const LIMITE = 54 + (85 - 79.5) / 0.375;
    const base = 140 + ((LIMITE - 8) / 91) * AMP;
    const altura = (v: number) => base - ((v - 8) / 91) * AMP;
    const onda = (a: readonly number[], inicio: number, janela: number, desce: number) => {
      let d = `M0 ${H + 20}`;
      for (let i = 0; i <= 150; i++) {
        d += `L${((i / 150) * W).toFixed(1)} ${(altura(em(a, inicio + (janela * i) / 150)) + desce).toFixed(1)}`;
      }
      return `${d}V${H + 20}Z`;
    };
    let inicio = 92;
    return {
      passo(t) {
        inicio = 92 + (calmo ? 0 : t) * 5.2;
        m1!.setAttribute('d', onda(MEDIA_LONGA, inicio * 0.55 + 60, JANELA * 0.55, -34));
        m2!.setAttribute('d', onda(MEDIA_CURTA, inicio * 0.8 + 26, JANELA * 0.8, -6));
        const d = onda(RUIDO, inicio, JANELA, 0);
        m3!.setAttribute('d', d);
        m4!.setAttribute('d', d);
        const db = String(Math.round(nivel((inicio + JANELA * ONDE) * 2)));
        if (numero.textContent !== db) numero.textContent = db;
      },
      pouso() {
        const q = mar.getBoundingClientRect();
        const y = altura(em(CRISTA, inicio + JANELA * ONDE));
        return { x: q.left + q.width * ONDE, y: q.top + (y / H) * q.height - 12, r: 12 };
      },
    };
  },
};

export interface Cena {
  readonly el: HTMLElement;
  // Perto do meio da tela: só aí a bola pousa nela.
  perto: boolean;
  entra(): void;
  sai(): void;
  passo(): void;
}

export function montarCena(el: HTMLElement): Cena {
  const jeito = JEITOS[el.dataset.cena ?? '']!(el);
  let entrou = 0;
  let viva = false;
  // Com menos movimento, a cena já aparece no fim.
  const t = () => (calmo ? 9 : (performance.now() - entrou) / 1000);
  const cena: Cena = {
    el,
    perto: false,
    entra() {
      if (viva) return;
      viva = true;
      entrou = performance.now();
      el.classList.add('on');
    },
    sai() {
      if (!viva) return;
      viva = false;
      el.classList.remove('on', 'agiu');
    },
    passo() {
      if (viva) jeito.passo(t());
    },
  };
  registrarPouso(() => (viva && cena.perto ? jeito.pouso(t()) : null));

  // A cena inteira leva ao projeto, e não só o link.
  const link = $<HTMLAnchorElement>('.ver', el)!;
  el.addEventListener('click', (e) => {
    if (!(e.target as Element).closest('a')) link.click();
  });
  return cena;
}

/** Entra quando aparece, sai quando some da tela. */
export function cuidarDaCena(cena: Cena, topo = 0.6): DOMRect {
  const { H } = estadoMotor;
  const r = cena.el.getBoundingClientRect();
  if (r.top < H * topo && r.bottom > H * 0.2) cena.entra();
  else if (r.top > H || r.bottom < 0) cena.sai();
  cena.passo();
  return r;
}
