import { registrarPouso, type AlvoBola } from '../bola';
import { $, $$, estadoMotor, lim, registrarCena, suave } from '../motor';
import { CURVA_VALORES, QUADROS } from '../../dados/projetos';

const preso = (r: DOMRect) => lim(-r.top / Math.max(1, r.height - estadoMotor.H));

/* ---------- painéis: o print inteiro, que anda um pouco com a rolagem ---------- */
$$<HTMLElement>('.hci, .fim2>div').forEach((e) =>
  registrarCena(e, (r) => {
    const { H } = estadoMotor;
    const c = (r.top + r.height / 2 - H / 2) / (H + r.height);
    $$<HTMLElement>('img', e).forEach((i, k) => (i.style.translate = `0 ${(c * (k ? -26 : 34)).toFixed(1)}px`));
  })
);

/* ---------- gerezin: a tela de cada passo cobre a anterior ---------- */
const gz = $<HTMLElement>('#caminho');
const gzO = $<HTMLElement>('#gz-passos');
const gzP = gzO ? $$<HTMLElement>('li', gzO) : [];
const gzT = $$<HTMLElement>('#gz-telas>span');
let gzN = 0;
if (gz && gzO) {
  registrarCena(gz, (r) => {
    const q = preso(r) * 5.7;
    const t = gzT.map((_, i) => (i ? suave(lim((q - i + 0.46) / 0.46)) : 1));
    let n = 0;
    gzT.forEach((e, i) => {
      e.style.transform = `translate3d(0,${((1 - (t[i] ?? 1)) * 101 - (t[i + 1] ?? 0) * 9).toFixed(2)}%,0)`;
      if ((t[i] ?? 1) > 0.5) n = i;
    });
    if (n !== gzN) {
      gzN = n;
      gzP.forEach((e, i) => e.classList.toggle('on', i === n));
    }
  });
}

/* ---------- visuais dos casos ---------- */
$$<HTMLElement>('.le3>div:not(.cb)').forEach((d) =>
  registrarCena(d, (r) => d.style.setProperty('--w', suave(lim((estadoMotor.H * 0.8 - r.top) / (estadoMotor.H * 0.22))).toFixed(3)))
);

const crv = $<HTMLElement>('#curva');
const crvL = $$<HTMLElement>('#curva>div');
let pCurva = 0;
registrarCena(crv, (r) => {
  const { H } = estadoMotor;
  pCurva = 4 * lim((H * 0.82 - r.top) / (H * 0.5 + r.height * 0.4));
  crvL.forEach((e, i) => e.style.setProperty('--p', suave(lim(pCurva - i)).toFixed(4)));
});

const qdr = $<HTMLElement>('#quadros');
const qi = qdr ? $$<HTMLElement>('i', qdr) : [];
const qn = qdr ? $<HTMLElement>('.vg span', qdr) : null;
let qAgora = 0;
registrarCena(qdr, (r) => {
  if (!qdr) return;
  qAgora = Math.min(10, Math.floor(11 * lim((estadoMotor.H * 0.78 - r.top) / (estadoMotor.H * 0.5))));
  let n = 0;
  qi.forEach((e, i) => {
    const v = i < qAgora;
    e.classList.toggle('v', v);
    e.classList.toggle('s', v && !!QUADROS[i]);
    if (v && QUADROS[i]) n++;
  });
  if (qn && qn.textContent !== String(n)) qn.textContent = String(n);
  qdr.classList.toggle('al', n >= 6);
});

/* ---------- pousos da bola ---------- */
// Gerezin: o passo aceso na lista.
registrarPouso((): AlvoBola | null => {
  const li = gzP[gzN];
  if (!gzO || !li) return null;
  const o = gzO.getBoundingClientRect();
  const f = parseFloat(getComputedStyle(li).fontSize);
  return {
    e: gzO,
    bx: o.left,
    by: o.top,
    x: o.left + li.offsetLeft + f * 0.18,
    y: o.top + li.offsetTop + li.offsetHeight / 2,
    r: Math.max(5, f * 0.16),
    k: 300,
    c: 30,
  };
});

// Grifo Lab: a ponta da barra que está enchendo.
registrarPouso((): AlvoBola | null => {
  if (!crv) return null;
  const i = Math.min(3, Math.floor(pCurva));
  const barra = crvL[i] ? $<HTMLElement>('i', crvL[i]) : null;
  if (!barra) return null;
  const r = barra.getBoundingClientRect();
  const q = crv.getBoundingClientRect();
  return {
    e: crv,
    bx: q.left,
    by: q.top,
    x: r.left + ((r.width * (CURVA_VALORES[i] ?? 0)) / 100) * suave(lim(pCurva - i)),
    y: r.top + r.height / 2,
    r: estadoMotor.W > 760 ? 12 : 8,
    k: 300,
    c: 30,
  };
});

// Monitor de ruído: o último quadro lido e, com o alerta aceso, o aviso.
registrarPouso((): AlvoBola | null => {
  if (!qdr) return null;
  const quadro = qi[Math.max(0, qAgora - 1)];
  const aviso = $<HTMLElement>('.alerta', qdr);
  if (!quadro || !aviso) return null;
  const r = quadro.getBoundingClientRect();
  const q = qdr.getBoundingClientRect();
  const z = aviso.getBoundingClientRect();
  return qdr.classList.contains('al')
    ? { e: qdr, bx: q.left, by: q.top, x: z.left - 16, y: z.top + z.height / 2, r: 8 }
    : { e: qdr, bx: q.left, by: q.top, x: r.left + r.width / 2, y: r.top + r.height / 2, r: r.width / 2 + 0.5, k: 260, c: 26 };
});
