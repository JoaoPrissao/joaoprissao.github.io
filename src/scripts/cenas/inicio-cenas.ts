import { CORTES, DUR, SOM } from '../../dados/jornal';
import { registrarPouso, type AlvoBola } from '../bola';
import {
  $,
  $$,
  calmo,
  estadoMotor,
  lim,
  registrarCena,
  registrarMedida,
  suave,
} from '../motor';

/* ---------- linha do tempo ---------- */
let seg = calmo ? 12 : 0;
let mao = false;
let largTl = 1;

const tl = $<HTMLElement>('#tempo');

const ponto = (s: number): number => {
  let a = 0;
  let atual = 0;
  CORTES.forEach((c, i) => {
    if (s >= a) atual = i;
    a += c[0];
  });
  return atual;
};

let pintarTempo = () => {};
let medirTl = () => {};

if (tl) {
  const ag = $<HTMLElement>('.ag', tl);
  const clipes = $$<HTMLElement>('.cs i', tl);
  const dig = $$<HTMLElement>('[data-tc] span');
  const mon = $<HTMLElement>('.mon');
  const pu = $<HTMLElement>('.pu');

  pintarTempo = () => {
    const s = Math.min(seg, DUR - 0.01);
    const q = Math.floor(s);
    const t = [Math.floor(q / 60), ':', Math.floor((q % 60) / 10), q % 10];
    const c = ponto(s);
    const x = (s / DUR) * 240;
    const i = Math.floor(x);
    const v = (SOM[i] || 0) + ((SOM[i + 1] || 0) - (SOM[i] || 0)) * (x - i);
    dig.forEach((e, n) => {
      const texto = String(t[n]);
      if (e.textContent !== texto) e.textContent = texto;
    });
    if (ag) ag.style.transform = `translateX(${(s / DUR) * largTl}px)`;
    clipes.forEach((e, n) => e.classList.toggle('am', n === c));
    mon?.classList.toggle('voz', c > 0 && c < 4);
    if (pu) pu.style.transform = `scale(${(0.42 + (v / 99) * 1.05).toFixed(3)})`;
  };

  const arrastar = (e: PointerEvent) => {
    const r = tl.getBoundingClientRect();
    seg = lim((e.clientX - r.left) / r.width) * DUR;
  };

  tl.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse' || e.buttons) {
      mao = true;
      arrastar(e);
    }
  });
  tl.addEventListener('pointerdown', (e) => {
    mao = true;
    arrastar(e);
  });
  tl.addEventListener('pointerleave', () => {
    mao = false;
  });
  tl.addEventListener('pointerup', (e) => {
    if (e.pointerType !== 'mouse') mao = false;
  });

  medirTl = () => {
    largTl = tl.clientWidth || largTl;
  };
  registrarMedida(medirTl);
}

/* ---------- cenas presas à rolagem ---------- */
const prog = $<HTMLElement>('#s-prog');
const paineis = $$<HTMLElement>('#telas .pl');
const legendas = $$<HTMLElement>('#lprog p');
const ing = $<HTMLElement>('#s-ing');
const vid = $<HTMLElement>('#s-vid');
const cx = vid ? $<HTMLElement>('.bx', vid) : null;

const preso = (r: DOMRect) => lim(-r.top / Math.max(1, r.height - estadoMotor.H));

if (prog) {
  registrarCena(prog, (r) => {
    const { W } = estadoMotor;
    const p = preso(r);
    const g = W > 760;
    const c = g ? suave(lim(p / 0.13)) : 1;
    const k = $<HTMLElement>('.ck', prog);
    const tit = $<HTMLElement>('h2', prog);
    let n = 0;
    k?.style.setProperty('--c', c.toFixed(4));
    if (tit) {
      tit.style.transform = g
        ? `scale(${(1 - c * (1 - Math.min(44, Math.max(28, W * 0.0235)) / (W * 0.114))).toFixed(4)})`
        : '';
    }
    paineis.forEach((e, i) => {
      const u = i ? suave(lim((p - (0.02 + i * 0.25)) / 0.13)) : 1;
      const s = i < 3 ? suave(lim((p - (0.27 + i * 0.25)) / 0.13)) : 0;
      if (i) e.style.clipPath = u >= 1 ? 'none' : `inset(${((1 - u) * 100).toFixed(2)}% 0 0 0)`;
      e.style.visibility = s >= 1 || u <= 0 ? 'hidden' : '';
      e.style.pointerEvents = u > 0.5 && s < 0.5 ? '' : 'none';
      const filho = e.firstElementChild;
      if (filho instanceof HTMLElement) {
        filho.style.transform = `translate3d(0,calc(${((1 - u) * 16 - s * 9).toFixed(2)}% + ${((1 - c) * 13.6).toFixed(3)}vw),0)`;
      }
      if (u > 0.5) n = i;
    });
    legendas.forEach((e, i) => e.classList.toggle('on', i === n));
  });
}

if (ing) {
  registrarCena(ing, (r) => {
    const p = preso(r);
    const k = $<HTMLElement>('.ck', ing);
    if (!k) return;
    k.style.setProperty('--r', lim((p - 0.1) / 0.16).toFixed(3));
    k.style.setProperty('--w', suave(lim((p - 0.3) / 0.22)).toFixed(3));
    k.style.setProperty('--s', lim((p - 0.56) / 0.18).toFixed(3));
  });
}

if (tl && vid) {
  registrarCena(vid, (r, _t, dt) => {
    const { H } = estadoMotor;
    cx?.style.setProperty('--a', suave(lim((H * 1.02 - r.top) / (H * 0.8))).toFixed(3));
    if (!mao && !calmo) seg = (seg + dt * 3) % DUR;
    pintarTempo();
  });
}

/* ---------- pousos da bola ---------- */
const final = $<HTMLElement>('#s-ing .pf');

registrarPouso((): AlvoBola | null => {
  if (!final) return null;
  const r = final.getBoundingClientRect();
  return { e: final, x: r.left + r.width / 2, y: r.top + r.height / 2, r: r.width / 2 };
});

registrarPouso((): AlvoBola | null => {
  if (!tl) return null;
  const r = tl.getBoundingClientRect();
  return {
    e: tl,
    x: r.left + (seg / DUR) * r.width,
    y: r.top + 26,
    r: mao ? 12 : 9,
    k: 420,
    c: 36,
  };
});

registrarPouso((): AlvoBola | null => {
  const n = $<HTMLElement>('#lista .rw.on .rh > span');
  const pai = n?.parentElement;
  if (!n || !pai) return null;
  const r = pai.getBoundingClientRect();
  const f = parseFloat(getComputedStyle(n).fontSize);
  const o = Math.max(4, f * 0.088);
  const q = n.getBoundingClientRect();
  return { e: n, x: r.left + o, y: q.top + q.height * 0.54, r: o };
});

medirTl();
