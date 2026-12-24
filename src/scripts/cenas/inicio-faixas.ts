import { obterSob } from '../bola';
import { fecharMenu } from '../menu';
import {
  $,
  $$,
  calmo,
  espera,
  estadoMotor,
  registrarMedida,
  registrarPasso,
  rolar,
  topoDe,
} from '../motor';

interface Faixa {
  el: HTMLElement;
  d: number;
  x: number;
  w: number;
  v: number;
  s: number;
}

/* ---------- seta da frase em inglês ---------- */
const st = $<SVGSVGElement>('#s-ing .st');
const stPath = st ? $<SVGPathElement>('path', st) : null;
if (st) {
  st.setAttribute('viewBox', '0 0 100 100');
  st.setAttribute('preserveAspectRatio', 'none');
}
if (stPath) {
  stPath.setAttribute('d', 'M88 98C94 62 72 30 22 8M22 8L52 4M22 8L34 38');
  stPath.setAttribute('vector-effect', 'non-scaling-stroke');
}

/* ---------- faixas e nota da frase em inglês ---------- */
const faixas: Faixa[] = $$<HTMLElement>('[data-mq]').map((el) => ({
  el,
  d: Number(el.dataset.mq ?? 0),
  x: 0,
  w: 1,
  v: 60,
  s: 1,
}));
const copias = [5, 2];

const notar = () => {
  const c = $<HTMLElement>('#s-ing');
  if (!c) return;
  const ck = $<HTMLElement>('.ck', c);
  const mark = $<HTMLElement>('mark', c);
  const l2 = $$<HTMLElement>('.l', c)[1];
  const fz = $<HTMLElement>('.fz', c);
  const n = $<HTMLElement>('.nt', c);
  const s = $<SVGSVGElement>('.st', c);
  if (!ck || !mark || !l2 || !fz || !n || !s) return;

  const k = ck.getBoundingClientRect();
  const m = mark.getBoundingClientRect();
  const l = l2.getBoundingClientRect();
  const f = fz.getBoundingClientRect();
  const { W } = estadoMotor;

  if (W > 1000) {
    const x = l.right - k.left + W * 0.055;
    const y = l.top - k.top + l.height * 0.42;
    n.style.left = Math.min(x, W - n.offsetWidth - W * 0.0778) + 'px';
    n.style.top = y + 'px';
    s.style.display = '';
    s.style.width = W * 0.06 + 'px';
    s.style.height = Math.max(30, y - (m.bottom - k.top) - 16) + 'px';
    s.style.left = m.right - k.left - W * 0.05 + 'px';
    s.style.top = m.bottom - k.top + 8 + 'px';
  } else {
    n.style.left = f.left - k.left + (W > 760 ? 4 : 0) + 'px';
    n.style.top = f.bottom - k.top + 24 + 'px';
    s.style.display = 'none';
  }
};

const medir = () => {
  const { W } = estadoMotor;
  faixas.forEach((f, i) => {
    f.w = f.el.scrollWidth / (copias[i] ?? 1) || f.w;
    f.v = i ? W * 0.045 + 12 : parseFloat(getComputedStyle(f.el).fontSize) * 0.56;
  });
  notar();
};

registrarMedida(medir);

registrarPasso((_, dt) => {
  const { y, dir, vs, H } = estadoMotor;
  if (!calmo && y < H * 1.2) {
    const sob = obterSob();
    for (const f of faixas) {
      f.s += (dir - f.s) * Math.min(1, dt * 4);
      const lenta = f.d < 0 && sob && sob.closest('.t') ? 0.18 : 1;
      f.x = (f.x + f.d * f.v * f.s * (1 + vs) * lenta * dt) % f.w;
      f.el.style.transform = `translate3d(${-(f.x < 0 ? f.x + f.w : f.x)}px,0,0)`;
    }
  }
});

/* ---------- lista que abre ---------- */
const linhas = $$<HTMLElement>('#lista .rw');

const abrirLinha = (r: HTMLElement) => {
  if (r.classList.contains('on')) return;
  linhas.forEach((l) => {
    const v = l === r;
    l.classList.toggle('on', v);
    $<HTMLElement>('.rh', l)?.setAttribute('aria-expanded', v ? 'true' : 'false');
  });
};

linhas.forEach((r) => {
  let m = 0;
  $<HTMLElement>('.rh', r)?.addEventListener('click', () => abrirLinha(r));
  r.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || !(e.movementX || e.movementY)) return;
    if (++m > 3) abrirLinha(r);
  });
  r.addEventListener('pointerleave', () => {
    m = 0;
  });
});

/* ---------- cliques de rolagem (data-abre e data-vai) ---------- */
document.addEventListener(
  'click',
  async (e) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[data-abre], a[data-vai]');
    if (!a) return;

    const { abre, vai } = a.dataset;
    if (abre) {
      const r = $<HTMLElement>(`#t-${abre}`);
      const lista = $<HTMLElement>('#lista');
      const rh = r ? $<HTMLElement>('.rh', r) : null;
      if (!r || !lista || !rh) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      abrirLinha(r);
      await espera(30);
      const { W, H } = estadoMotor;
      fecharMenu();
      rolar(
        topoDe(lista) +
          linhas.indexOf(r) * (rh.offsetHeight + 1) -
          (W > 760 ? Math.max(96, H * 0.14) : 92)
      );
      return;
    }

    if (vai) {
      const alvo = $<HTMLElement>(`#${vai}`);
      if (!alvo) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      fecharMenu();
      rolar(topoDe(alvo) + (vai === 's-ing' ? innerHeight * 1.05 : 0));
    }
  },
  true
);

medir();
document.fonts?.ready.then(medir);
