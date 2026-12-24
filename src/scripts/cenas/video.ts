import { registrarPouso, type AlvoBola } from '../bola';
import {
  $,
  $$,
  calmo,
  estadoMotor,
  lim,
  registrarCena,
  registrarMedida,
  registrarPasso,
  rolar,
  suave,
  topoDe,
} from '../motor';
import { BRUTO, DURA, FINAL, TRECHOS } from '../../dados/jornal';
import { PARTES_VIDEO } from '../../dados/video';

const preso = (r: DOMRect) => lim(-r.top / Math.max(1, r.height - estadoMotor.H));

/* ---------- a abertura toca o Jornal Semanal, com a bola no lugar de quem fala ---------- */
const abreV = $<HTMLElement>('#abre');
const puA = abreV ? $<HTMLElement>('.pu', abreV) : null;
const tcV = $<HTMLElement>('#tcv');
let qA = 0;

const nivelFinal = (q: number) => {
  const T = TRECHOS.find((x) => q >= x[3] && q < x[3] + x[2] - x[1]);
  if (!T) return 0;
  const x = (T[1] + q - T[3]) * 8;
  const i = Math.floor(x);
  const B = BRUTO[T[0]];
  return (B[i] || 0) + ((B[i + 1] || 0) - (B[i] || 0)) * (x - i);
};

if (abreV && puA && tcV) {
  registrarCena($<HTMLElement>('#v-abre'), (_r, _t, dt) => {
    if (calmo) return;
    qA = (qA + dt) % FINAL;
    abreV.classList.toggle('voz', qA >= 3.05 && qA < 77.55);
    puA.style.transform = `scale(${(0.3 + (nivelFinal(qA) / 99) * 1.2).toFixed(3)})`;
    const s = Math.floor(qA);
    const x = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    if (tcV.textContent !== x) tcV.textContent = x;
  });
}

/* ---------- antes e depois ---------- */
const mtg = $<HTMLElement>('#montagem');
const segs = mtg ? $$<HTMLElement>('.sg', mtg) : [];
const saidas = mtg ? $$<HTMLElement>('.sai', mtg) : [];
const vins = mtg ? $$<HTMLElement>('.vi3', mtg) : [];
const fasesV = $$<HTMLElement>('#fases>div');
const prevV = $<HTMLElement>('#previa');
const puV = prevV ? $<HTMLElement>('.pu', prevV) : null;
const cab = mtg ? $<HTMLElement>('.cab', mtg) : null;

interface MedidaEd {
  L: number;
  A: number;
  s: number;
  g: number;
  h: number;
  fl: number;
}

let gEd: MedidaEd | null = null;
let qB = 0;
let qF = 0;
let nAnt = 0;

const medirEd = () => {
  if (!mtg || !prevV || !cab) return;
  const L = mtg.clientWidth;
  const A = mtg.clientHeight;
  const fl = estadoMotor.W > 760 ? 1 : 2;
  if (!L || (gEd && gEd.L === L && gEd.A === A)) return;
  const s = L / FINAL;
  const g = A * 0.07;
  const h = (A - 2 * g) / 3;
  gEd = { L, A, s, g, h, fl };
  prevV.style.setProperty('--h', 2 * h + g + 'px');
  segs.forEach((e, i) => {
    const [, a, b] = TRECHOS[i];
    e.style.width = Math.max(1, (b - a) * s - 1.5) + 'px';
    e.style.height = h + 'px';
  });
  saidas.forEach((e) => (e.style.height = h + 'px'));
  cab.style.height = h + 14 + 'px';
  vins.forEach((e, i) => {
    const w = (i ? FINAL - 77.55 : 3.05) * s - 1.5;
    e.style.width = w + 'px';
    e.style.height = h + 'px';
    e.style.transform = `translate(${i ? 77.55 * s : 0}px,${fl * (h + g)}px)`;
  });
};

registrarMedida(medirEd);

/* a cabeça de leitura toca o som: na pausa a bola quase some */
if (mtg && prevV && puV && cab) {
  registrarCena($<HTMLElement>('#v-antes'), (r, _t, dt) => {
    medirEd();
    if (!gEd) return;
    const p = preso(r);
    const p1 = suave(lim((p - 0.16) / 0.28));
    const p2 = suave(lim((p - 0.56) / 0.26));
    const p3 = lim((p - 0.8) / 0.08);
    const { s, g, h, fl } = gEd;
    const py = (k: number) => (k * (1 - p2) + fl * p2) * (h + g);
    let u = 0;
    const ini: number[] = [];
    const xs: number[] = [];
    const por = (x: number, y: number, l: number) => {
      const e = saidas[u++];
      if (!e) return;
      e.style.width = l * s + 'px';
      e.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) scaleX(${(1 - p1).toFixed(3)})`;
    };
    TRECHOS.forEach(([k, a, b, f], i) => {
      const novo = !i || TRECHOS[i - 1][0] !== k;
      if (novo) ini[k] = f;
      const compacto = f - ini[k];
      const x1 = a + (compacto - a) * p1;
      const x = (x1 + (f - x1) * p2) * s;
      const y = py(k);
      xs[i] = x;
      segs[i].style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)`;
      if (novo) por(0, y, a);
      const ult = i === TRECHOS.length - 1 || TRECHOS[i + 1][0] !== k;
      por(x + (b - a) * s, y, (ult ? DURA[k] : TRECHOS[i + 1][1]) - b);
    });
    vins.forEach((v) => (v.style.opacity = String(p3)));
    const n = p2 > 0.5 ? 2 : p1 > 0.5 ? 1 : 0;
    fasesV.forEach((e, i) => e.classList.toggle('on', i === n));
    if (calmo) {
      cab.style.display = 'none';
      return;
    }
    if (n === 2 && nAnt !== 2) qF = 0;
    if (n < 2 && nAnt === 2) qB = 0;
    nAnt = n;
    let x: number;
    let y: number;
    let v = 0;
    let vin = false;
    if (n < 2) {
      qB = (qB + dt * 2.2) % DURA.reduce((a, b) => a + b, 0);
      let c = 0;
      let q = qB;
      while (c < 2 && q > DURA[c]) q -= DURA[c++];
      v = BRUTO[c][Math.floor(q * 8)] || 0;
      y = py(c);
      let i = -1;
      TRECHOS.forEach((T, j) => {
        if (T[0] === c && T[1] <= q) i = j;
      });
      x =
        i < 0
          ? q * s * (1 - p1)
          : xs[i] + (Math.min(q, TRECHOS[i][2]) - TRECHOS[i][1]) * s + Math.max(0, q - TRECHOS[i][2]) * s * (1 - p1);
    } else {
      qF = (qF + dt * 2.2) % FINAL;
      vin = qF < 3.05 || qF >= 77.55;
      const T = TRECHOS.find((x2) => qF >= x2[3] && qF < x2[3] + x2[2] - x2[1]);
      if (T) v = BRUTO[T[0]][Math.floor((T[1] + qF - T[3]) * 8)] || 0;
      x = qF * s;
      y = fl * (h + g);
    }
    cab.style.opacity = (n < 2 ? 1 - p2 * 2 : p3).toFixed(2);
    cab.style.transform = `translate3d(${x.toFixed(2)}px,${(y - 7).toFixed(2)}px,0)`;
    prevV.classList.toggle('voz', !vin);
    puV.style.transform = `scale(${(0.2 + (v / 99) * 1.25).toFixed(3)})`;
  });
}

/* ---------- o que entra ---------- */
const pals = $$<HTMLElement>('#legenda span');
const somT = $$<HTMLElement>('#trilha u');

registrarCena($<HTMLElement>('#v-entra .q4'), (_r, t) => {
  if (calmo) {
    pals[1]?.classList.add('on');
    return;
  }
  const n = Math.floor(t / 430) % (pals.length + 2);
  pals.forEach((e, i) => e.classList.toggle('on', i === n));
  somT.forEach((e, i) => {
    e.style.transform = `scaleY(${(0.55 + 0.45 * Math.sin(t / 190 + i * 1.3) * Math.cos(t / 530 + i * 0.4)).toFixed(3)})`;
  });
});

/* ---------- a página como linha do tempo ---------- */
const lnh = $<HTMLElement>('#linha');
const clipsP = lnh ? $$<HTMLElement>('button', lnh) : [];
const agP = lnh ? $<HTMLElement>('.ag', lnh) : null;
let xLinha = 0;
let marcos: number[] = [];
let altD = 0;

if (lnh && agP && clipsP.length === PARTES_VIDEO.length) {
  // Cena sempre ligada: roda a cada quadro, como a do protótipo (on: true).
  registrarPasso(() => {
    const { H } = estadoMotor;
    const d = document.documentElement.scrollHeight - H;
    if (d !== altD || !marcos.length) {
      altD = d;
      marcos = PARTES_VIDEO.map((id) => {
        const el = document.getElementById(id);
        return el ? Math.min(d, topoDe(el)) : 0;
      });
      marcos.push(d);
      clipsP.forEach((c, i) => (c.style.flex = Math.max(marcos[i + 1] - marcos[i], H * 0.5) + ' 1 0px'));
    }
    const y = scrollY;
    let i = 0;
    marcos.forEach((m, k) => {
      if (k < PARTES_VIDEO.length && y >= m - H * 0.35) i = k;
    });
    clipsP.forEach((c, k) => c.classList.toggle('am', k === i));
    let j = 0;
    for (let k = 0; k < PARTES_VIDEO.length; k++) if (y >= marcos[k] - 1) j = k;
    const q = clipsP[j].getBoundingClientRect();
    const z = (lnh.firstElementChild as HTMLElement).getBoundingClientRect();
    const f = marcos[j + 1] > marcos[j] ? lim((y - marcos[j]) / (marcos[j + 1] - marcos[j])) : 1;
    xLinha = q.left - z.left + q.width * f;
    agP.style.transform = `translateX(${xLinha.toFixed(2)}px)`;
  });

  // Clique numa parte: rola até a seção, como o `data-vai` do protótipo.
  lnh.addEventListener('click', (e) => {
    const b = (e.target as Element | null)?.closest<HTMLElement>('button[data-vai]');
    const alvo = b?.dataset.vai ? document.getElementById(b.dataset.vai) : null;
    if (!alvo) return;
    e.preventDefault();
    rolar(topoDe(alvo));
  });
}

/* ---------- passos de "Como funciona" ---------- */
interface Passo {
  el: HTMLElement;
  tri: HTMLElement | null;
  li: HTMLElement[];
  p: number;
}

const PS: Passo[] = $$<HTMLElement>('.ps').map((el) => ({
  el,
  tri: $<HTMLElement>('.tri', el),
  li: $$<HTMLElement>('li', el),
  p: 0,
}));

for (const s of PS) {
  registrarCena(s.el, (r) => {
    const { W, H } = estadoMotor;
    s.p = lim((H * 0.78 - r.top) / (W > 760 ? H * 0.46 : r.height * 1.05));
    s.li.forEach((e, i) => e.classList.toggle('on', s.p >= i / s.li.length - 0.001));
  });
}

/* ---------- pousos da bola ---------- */
// O cursor da linha do tempo da página.
registrarPouso((): AlvoBola | null => {
  if (!lnh?.firstElementChild) return null;
  const r = lnh.firstElementChild.getBoundingClientRect();
  return { e: lnh, x: r.left + xLinha, y: r.top - 3, r: estadoMotor.W > 760 ? 8 : 7, k: 420, c: 36 };
});

// O passo de "Como funciona".
registrarPouso((): AlvoBola | null => {
  const s = PS[0];
  if (!s?.tri) return null;
  const r = s.tri.getBoundingClientRect();
  return r.width > r.height
    ? { e: s.tri, x: r.left + r.width * s.p, y: r.top, r: 11 }
    : { e: s.tri, x: r.left, y: r.top + r.height * s.p, r: 8 };
});
