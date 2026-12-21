import { $, $$, calmo, estadoMotor, ico, registrarAntesDasCenas, registrarPassoFinal } from './motor';

export interface AlvoBola {
  e?: Element;
  bx?: number;
  by?: number;
  x: number;
  y: number;
  r: number;
  t?: string;
  g?: boolean;
  k?: number;
  c?: number;
}

export type PousoFn = () => AlvoBola | null;

const pousos: PousoFn[] = [];

export function registrarPouso(fn: PousoFn) {
  pousos.push(fn);
}

const B = { x: innerWidth * 0.09, y: -90, r: 3, vx: 0, vy: 0, vr: 0 };

export function resetarBolaEntrada() {
  B.y = -90;
  B.vy = 0;
}

let mx = -1;
let my = -1;
let sob: HTMLElement | null = null;
let tSob = 0;
let rotAtual = '';
let eAnt: Element | null = null;
let bxA = 0;
let byA = 0;

export function obterSob(): HTMLElement | null {
  return sob;
}

export function iniciarBola() {
  const bola = $<HTMLElement>('#bola');
  const disco = bola ? $<HTMLElement>('i', bola) : null;
  const rot = bola ? $<HTMLElement>('span', bola) : null;
  if (!bola || !disco || !rot) return;

  addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX;
      my = e.clientY;
      sob = (e.target as Element | null)?.closest<HTMLElement>('[data-bola],.bt,.nb') || null;
    },
    { passive: true }
  );

  document.documentElement.addEventListener('pointerleave', () => {
    sob = null;
    mx = -1;
    my = -1;
  });

  const seta = () => ico(estadoMotor.W > 760 ? 'arrow-right' : 'arrow-down');

  const rotulo = (t: string, g?: boolean, ehGrande?: boolean) => {
    if (t === rotAtual) return;
    rotAtual = t;
    rot.classList.remove('on');
    if (!t) return;
    rot.innerHTML = t === 'seta' ? seta() : t;
    const gr1 =
      !!ehGrande ||
      t === 'Fale comigo' ||
      t === 'Get in touch' ||
      t.includes('projetos') ||
      t.includes('projects') ||
      t.includes('aula gr') ||
      t.includes('free lesson') ||
      t.includes('orçamento') ||
      t.includes('quote');
    rot.classList.toggle('gr1', gr1);
    rot.classList.toggle('gr2', !!g);
  };

  const destino = (t: number): Required<Pick<AlvoBola, 'x' | 'y' | 'r' | 'k' | 'c'>> & AlvoBola => {
    const { W, H, entrouEm } = estadoMotor;
    const im = (r: DOMRect, f = 0.3): [number, number] =>
      mx < 0 ? [0, 0] : [(mx - r.left - r.width / 2) * f, (my - r.top - r.height / 2) * f];

    const main = $('main');
    if (sob && main && !main.contains(sob)) sob = null;

    if (sob && mx >= 0 && !sob.classList.contains('nb')) {
      if (sob.classList.contains('bt')) {
        const r = sob.getBoundingClientRect();
        const m = im(r, 0.22);
        const x = r.left + r.width / 2;
        const y = r.top + r.height / 2;
        return {
          e: sob,
          bx: x,
          by: y,
          x: x + m[0],
          y: y + m[1],
          r: (r.width / 2) * 1.07,
          t: sob.firstElementChild?.innerHTML || '',
          k: 230,
          c: 27,
        };
      }
      return {
        x: mx,
        y: my,
        r: Math.max(46, Math.min(62, W * 0.037)),
        t: sob.dataset.bola || '',
        k: 260,
        c: 30,
      };
    }

    for (const n of $$<HTMLElement>('main .nb').reverse()) {
      const r = n.getBoundingClientRect();
      const cy = r.top + r.height / 2;
      const x = r.left + r.width / 2;
      if (n.id === 'troca' && t - entrouEm < 900) continue;
      if (cy < -r.height * 0.2 || cy > H + r.height * 0.1) continue;
      const dentro = sob === n;
      const m = dentro ? im(r, 0.28) : ([0, 0] as [number, number]);
      return {
        e: n,
        bx: x,
        by: cy,
        x: x + m[0],
        y: cy + m[1],
        r: (r.width / 2) * (dentro ? 1.07 : 1),
        t: n.dataset.ninho || '',
        k: 130,
        c: 17,
      };
    }

    let melhor: AlvoBola | null = null;
    let longe = 1e9;
    for (const f of pousos) {
      const a = f();
      if (!a) continue;
      if (a.y < 24 || a.y > H * 0.985) continue;
      const d = Math.abs(a.y - H * 0.5);
      if (d < longe) {
        longe = d;
        melhor = a;
      }
    }
    if (melhor) return { t: '', k: 120, c: 17, ...melhor };

    const logo = $('main .lg svg');
    if (logo) {
      const q = logo.getBoundingClientRect();
      const k = q.width / 1330;
      const jx = q.left + 161.3 * k;
      const jy = q.top + 79 * k;
      if (jy > -60) return { e: logo, x: jx, y: jy, r: 72 * k, t: '', k: 170, c: 15 };
      return { x: jx, y: -70, r: 72 * k, t: '', k: 90, c: 18 };
    }

    return { x: W * 0.09, y: -70, r: 3, t: '', k: 90, c: 18 };
  };

  registrarAntesDasCenas((t) => {
    if (Math.abs(estadoMotor.ds) > 0.5 && mx >= 0 && t - tSob > 90) {
      tSob = t;
      sob = document.elementFromPoint(mx, my)?.closest<HTMLElement>('[data-bola],.bt,.nb') || null;
    }
  });

  registrarPassoFinal((t, dt) => {
    const a = destino(t);
    const bx = a.bx ?? a.x;
    const by = a.by ?? a.y;
    if (a.e && a.e === eAnt) {
      B.x += bx - bxA;
      B.y += by - byA;
    }
    eAnt = a.e || null;
    bxA = bx;
    byA = by;

    const n = Math.ceil(dt / 0.009);
    const h = dt / n;
    for (let i = 0; i < n; i++) {
      B.vx += (a.k * (a.x - B.x) - a.c * B.vx) * h;
      B.vy += (a.k * (a.y - B.y) - a.c * B.vy) * h;
      B.vr += (a.k * (a.r - B.r) - a.c * 1.25 * B.vr) * h;
      B.x += B.vx * h;
      B.y += B.vy * h;
      B.r += B.vr * h;
    }

    if (calmo) {
      B.x = a.x;
      B.y = a.y;
      B.r = a.r;
    }

    const r = Math.max(0, B.r);
    bola.style.transform = `translate3d(${B.x.toFixed(2)}px,${B.y.toFixed(2)}px,0)`;
    disco.style.transform = `scale(${(r / 150).toFixed(4)})`;
    const ehGrande = Boolean(
      a.e && (a.e.classList.contains('gd') || (a.e.classList.contains('nb') && a.e.closest('.rr')))
    );
    rotulo(a.t || '', a.g, ehGrande);
    rot.classList.toggle('on', !!a.t && r > 20 && r > a.r * 0.62);
  });
}
