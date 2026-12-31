import { obterSob, registrarPouso, type AlvoBola } from '../bola';
import { $, $$, calmo, espera, estadoMotor, lim, registrarCena } from '../motor';

/* ---------- entra e sai ---------- */
let sis = 0;
let tSis = 0;
const troca = $<HTMLButtonElement>('#troca');
const gs = [
  $$<HTMLElement>('#entra>div'),
  $$<HTMLElement>('#sai>div'),
  $$<HTMLElement>('#lentra span'),
  $$<HTMLElement>('#lsai>span'),
];
const barrasSom = $$<HTMLElement>('.som u');

const trocar = (n: number) => {
  const total = gs[0].length;
  if (!total) return;
  n = (n + total) % total;
  if (n === sis) return;
  const era = sis;
  sis = n;
  tSis = performance.now();
  gs.forEach((c, w) =>
    c.forEach((e, j) => {
      if (w > 1) {
        e.classList.toggle('on', j === n);
        return;
      }
      if (j === era) {
        e.classList.remove('on');
        e.classList.add('ja');
      } else {
        e.style.transition = 'none';
        e.classList.remove('on', 'ja');
        void e.offsetWidth;
        e.style.transition = '';
        if (j === n) e.classList.add('on');
      }
    })
  );
};

if (troca) {
  troca.addEventListener('click', () => trocar(sis + 1));
}

/* ---------- conversa ---------- */
{
  const c = $<HTMLElement>('#chat');
  if (c) {
    const ps = $$<HTMLElement>('p', c);
    new IntersectionObserver(
      (es, o) =>
        es.forEach(async (e) => {
          if (!e.isIntersecting) return;
          o.disconnect();
          for (const p of ps) {
            await espera(calmo ? 0 : 620);
            p.classList.add('on');
          }
        }),
      { threshold: 0.35 }
    ).observe(c);
  }
}

/* ---------- cenas de rolagem ---------- */
let pLei = 0;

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

const org = $<HTMLElement>('#p-org .px');
const gg = org ? $$<HTMLElement>('img', org) : [];
const lei = $<HTMLElement>('#leitura');
const ia = $<HTMLElement>('#sala');
const foto = ia ? $<HTMLElement>('.ph', ia) : null;
const abre = $<HTMLElement>('#p-abre');

if (org && gg.length >= 3) {
  const [g0, g1, g2] = gg;
  registrarCena(org, (r) => {
    const { W, H } = estadoMotor;
    const c = ((r.top + r.height / 2 - H / 2) / H) * (W > 760 ? 1 : 0.8);
    // Passado o meio da tela os celulares param: se continuassem descendo, cobririam o texto de baixo.
    const k = Math.max(0, c);
    g0.style.transform = `translate3d(0,${(c * 3).toFixed(2)}vw,0)`;
    g1.style.transform = `translate3d(0,${(k * -6).toFixed(2)}vw,0)`;
    g2.style.transform = `translate3d(0,${(k * -11).toFixed(2)}vw,0)`;
  });
}

if (lei) {
  registrarCena(lei, (r) => {
    const { H } = estadoMotor;
    pLei = lim((H * 0.74 - r.top) / (r.height * 0.9));
    lei.style.setProperty('--p', pLei.toFixed(4));
  });
}

if (ia && foto) {
  registrarCena(ia, (r) => {
    const { H } = estadoMotor;
    const c = (r.top + r.height / 2 - H / 2) / (H + r.height);
    foto.style.transform = `translate3d(0,${(c * -13).toFixed(2)}%,0)`;
  });
}

for (const s of PS) {
  registrarCena(s.el, (r) => {
    const { W, H } = estadoMotor;
    s.p = lim((H * 0.78 - r.top) / (W > 760 ? H * 0.46 : r.height * 1.05));
    s.li.forEach((e, i) => e.classList.toggle('on', s.p >= i / s.li.length - 0.001));
  });
}

if (abre) {
  registrarCena(abre, (_r, t) => {
    const sob = obterSob();
    if (!tSis) tSis = t;
    if (!calmo && t - tSis > 4600 && !(sob && sob.id === 'troca')) trocar(sis + 1);
    if (sis === 3 && !calmo) {
      barrasSom.forEach((e, j) => {
        e.style.transform = `scaleY(${(0.72 + 0.28 * Math.sin(t / 130 + j * 1.7)).toFixed(3)})`;
      });
    }
  });
}

/* ---------- pousos da bola ---------- */
const pousoPasso =
  (s: Passo | undefined) =>
  (): AlvoBola | null => {
    if (!s?.tri) return null;
    const r = s.tri.getBoundingClientRect();
    return r.width > r.height
      ? { e: s.tri, x: r.left + r.width * s.p, y: r.top, r: 11 }
      : { e: s.tri, x: r.left, y: r.top + r.height * s.p, r: 8 };
  };

registrarPouso((): AlvoBola | null => {
  if (!lei) return null;
  const r = lei.getBoundingClientRect();
  return { e: lei, x: r.left, y: r.top + r.height * pLei, r: estadoMotor.W > 760 ? 13 : 9 };
});

registrarPouso(pousoPasso(PS[0]));

/* ---------- clique na foto do Gerezin ---------- */
document.addEventListener(
  'click',
  (e) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const alvo = (e.target as Element | null)?.closest<HTMLElement>('[data-href]');
    const href = alvo?.dataset.href;
    if (!alvo || !href) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    const link = document.createElement('a');
    link.href = href;
    link.hidden = true;
    document.body.appendChild(link);
    link.click();
    link.remove();
  },
  true
);
