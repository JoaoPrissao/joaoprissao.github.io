import Lenis from 'lenis';

export const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document): T | null =>
  r.querySelector<T>(s);

export const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document): T[] => [
  ...r.querySelectorAll<T>(s),
];

export const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const lim = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const suave = (t: number) => t * t * (3 - 2 * t);
export const espera = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
export const ico = (n: string) => `<svg aria-hidden="true"><use href="#i-${n}"/></svg>`;

export const lenis = !calmo
  ? new Lenis({ lerp: 0.115, wheelMultiplier: 1, smoothWheel: true, autoRaf: false })
  : null;

export const rolar = (y: number, ja = false) => {
  if (lenis) {
    lenis.scrollTo(y, {
      immediate: !!ja,
      force: true,
      duration: ja ? 0 : 1.5,
      easing: (t) => 1 - Math.pow(1 - t, 4),
    });
  } else {
    scrollTo({ top: y, behavior: ja || calmo ? 'auto' : 'smooth' });
  }
};

export const topoDe = (e: Element) => e.getBoundingClientRect().top + scrollY;

export const estadoMotor = {
  W: innerWidth,
  H: innerHeight,
  y: scrollY,
  ds: 0,
  vs: 0,
  dir: 1,
  entrouEm: performance.now(),
  ocupado: false,
};

interface Cena {
  el: Element;
  f: (r: DOMRect, t: number, dt: number) => void;
  on: boolean;
}

const cenas: Cena[] = [];
const antesDasCenas: Array<(t: number) => void> = [];
const passos: Array<(t: number, dt: number) => void> = [];
const passosFinais: Array<(t: number, dt: number) => void> = [];
const medidas: Array<() => void> = [];

const olho = new IntersectionObserver(
  (es) => {
    for (const e of es) {
      const c = cenas.find((item) => item.el === e.target);
      if (c) c.on = e.isIntersecting;
    }
  },
  { rootMargin: '25% 0px 25% 0px' }
);

export function registrarCena(el: Element | null, f: (r: DOMRect, t: number, dt: number) => void) {
  if (!el) return;
  const c: Cena = { el, f, on: false };
  cenas.push(c);
  olho.observe(el);
}

export function registrarAntesDasCenas(f: (t: number) => void) {
  antesDasCenas.push(f);
}

export function registrarPasso(f: (t: number, dt: number) => void) {
  passos.push(f);
}

export function registrarPassoFinal(f: (t: number, dt: number) => void) {
  passosFinais.push(f);
}

export function registrarMedida(f: () => void) {
  medidas.push(f);
}

export function medirTudo() {
  estadoMotor.W = innerWidth;
  estadoMotor.H = innerHeight;
  for (const f of medidas) f();
}

const raiz = document.documentElement;
let corBarra = '';

export function barra(c: string) {
  if (c === corBarra) return;
  corBarra = c;
  raiz.style.backgroundColor = c;
  raiz.style.scrollbarColor = 'var(--md) ' + c;
}

function tomEm(y: number): string {
  let t = 'c';
  for (const s of $$<HTMLElement>('main [data-tom]')) {
    const r = s.getBoundingClientRect();
    if (r.top <= y && r.bottom > y) t = s.dataset.tom || 'c';
  }
  return t;
}

function corEm(y: number): string {
  let c = 'var(--bg)';
  for (const s of $$<HTMLElement>('main [data-tom]')) {
    const r = s.getBoundingClientRect();
    if (r.top <= y && r.bottom > y) {
      c = s.dataset.cor || (s.dataset.tom === 'e' ? 'var(--ink)' : 'var(--bg)');
    }
  }
  return c;
}

export function iniciarLaco() {
  const corpo = document.body;
  const menu = $<HTMLButtonElement>('#menu');
  const zap = $<HTMLAnchorElement>('#zap');
  const aoTopo = $<HTMLButtonElement>('#ao-topo');

  let ant = scrollY;
  let tAnt = performance.now();
  let tTom = 0;

  const passo = (t: number) => {
    const dt = Math.min(0.05, Math.max(0.001, (t - tAnt) / 1000));
    tAnt = t;

    lenis?.raf(t);

    const y = scrollY;
    const ds = y - ant;
    ant = y;

    estadoMotor.y = y;
    estadoMotor.ds = ds;
    if (Math.abs(ds) > 0.5) estadoMotor.dir = ds > 0 ? 1 : -1;
    estadoMotor.vs += (Math.min(9, Math.abs(ds) / dt / 300) - estadoMotor.vs) * Math.min(1, dt * 6);

    for (const f of antesDasCenas) {
      f(t);
    }

    // Lê todas as medidas primeiro, depois escreve.
    const lidos: Array<[Cena, DOMRect]> = [];
    for (const c of cenas) {
      if (c.on) lidos.push([c, c.el.getBoundingClientRect()]);
    }
    for (const [c, r] of lidos) {
      c.f(r, t, dt);
    }

    for (const f of passos) {
      f(t, dt);
    }

    for (const f of passosFinais) {
      f(t, dt);
    }

    if (t - tTom > 120) {
      tTom = t;
      const { W, H } = estadoMotor;
      if (menu) {
        menu.classList.toggle('vi2', W <= 1000 || y > H * 0.55);
        menu.classList.toggle('es2', tomEm(W <= 1000 ? 46 : 62) === 'e');
      }
      if (zap) {
        const co = $('.co');
        const cTop = co ? co.getBoundingClientRect().top : H + 100;
        zap.classList.toggle('vi2', y > H * 0.5 && cTop > H * 0.8);
        zap.classList.toggle('es2', tomEm(H - 48) === 'e');
      }
      if (aoTopo) {
        const r = aoTopo.getBoundingClientRect();
        aoTopo.classList.toggle('vi2', y > H * 0.9);
        aoTopo.classList.toggle('es2', tomEm(r.top + r.height / 2) === 'e');
      }
      const coberto =
        raiz.classList.contains('saudacao') ||
        raiz.classList.contains('entrando') ||
        corpo.classList.contains('aberto');
      barra(coberto ? 'var(--ink)' : estadoMotor.ocupado ? corBarra : corEm(H * 0.5));
    }

    requestAnimationFrame(passo);
  };

  addEventListener('resize', medirTudo);
  addEventListener('load', medirTudo);
  medirTudo();
  requestAnimationFrame(passo);
}
