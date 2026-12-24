import { registrarPouso, type AlvoBola } from '../bola';
import { $, $$, calmo, espera, estadoMotor, lim, registrarCena, suave } from '../motor';
import { ETAPAS_AULA, PLANOS, RESPOSTA_FRASE } from '../../dados/ingles';

/* ---------- a frase ---------- */
{
  const f = $<HTMLElement>('#frase');
  const w = f ? $<HTMLElement>('.w', f) : null;
  const ret = $<HTMLElement>('#retorno');
  const ops = $$<HTMLButtonElement>('#opcoes button');
  // Os textos do retorno vêm do HTML (data-*), para sair no idioma da página.
  const erro = ret?.dataset.erro ?? '';
  const acerto = ret?.dataset.acerto ?? '';
  let vez = 0;
  if (f && w && ret) {
    ops.forEach((b) =>
      b.addEventListener('click', async () => {
        const o = b.dataset.op ?? '';
        const n = ++vez;
        const ok = o === RESPOSTA_FRASE;
        ops.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        f.classList.remove('certo', 'errado');
        void f.offsetWidth;
        if (!ok) {
          f.classList.add('errado');
          w.innerHTML = `<s>${o}<i></i></s>`;
          ret.innerHTML = erro;
          await espera(calmo ? 0 : 1250);
          if (n !== vez) return;
        }
        f.classList.add('certo');
        w.innerHTML = `<mark>${RESPOSTA_FRASE}</mark>`;
        if (ok) ret.innerHTML = acerto;
      })
    );
  }
}

/* ---------- a aula ---------- */
const preso = (r: DOMRect) => lim(-r.top / Math.max(1, r.height - estadoMotor.H));

const aula = $<HTMLElement>('#i-aula');
const folha = $<HTMLElement>('.ap img');
const caixa = $<HTMLElement>('.ap');
const tempos = $$<HTMLElement>('#relogio i');
const etapas = $$<HTMLElement>('#etapas>div');
let minuto = 0;

if (aula && folha && caixa) {
  registrarCena(aula, (r) => {
    minuto = 60 * lim((preso(r) - 0.03) / 0.94);
    let ac = 0;
    let k = 0;
    let y = ETAPAS_AULA[0].y;
    ETAPAS_AULA.forEach((e, i) => {
      const f = lim((minuto - ac) / e.minutos);
      tempos[i]?.style.setProperty('--f', f.toFixed(4));
      if (minuto >= ac) k = i;
      if (i) y += (e.y - ETAPAS_AULA[i - 1].y) * suave(lim((minuto - ac + 1) / 2));
      ac += e.minutos;
    });
    tempos.forEach((e, i) => e.classList.toggle('on', i === k));
    etapas.forEach((e, i) => e.classList.toggle('on', i === k));
    const hf = folha.offsetHeight;
    const hc = caixa.offsetHeight;
    folha.style.transform = `translate3d(0,${Math.max(hc - hf - 28, 28 - y * hf).toFixed(1)}px,0)`;
  });
}

/* ---------- os planos ---------- */
const botoesPlano = $$<HTMLButtonElement>('[data-pl]');
let plano = $<HTMLElement>('[data-pl="00"]');
let vAtual = PLANOS[0].valores[0];
let vAlvo = vAtual;
const valor = $<HTMLElement>('#valor');
const valtx = $<HTMLElement>('#valtx');

const escolher = (b: HTMLElement) => {
  plano = b;
  botoesPlano.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  const i = Number((b.dataset.pl ?? '00')[0]);
  const j = Number((b.dataset.pl ?? '00')[1]);
  vAlvo = PLANOS[i].valores[j];
  if (valtx) {
    const modelo = (j ? valtx.dataset.grupo : valtx.dataset.sozinho) ?? '';
    valtx.textContent = modelo.replace('{n}', String(PLANOS[i].aulas));
  }
};

if (plano) escolher(plano);
botoesPlano.forEach((b) => b.addEventListener('click', () => escolher(b)));

registrarCena($<HTMLElement>('#i-planos'), (_r, _t, k) => {
  if (vAtual === vAlvo) return;
  vAtual += (vAlvo - vAtual) * (calmo ? 1 : Math.min(1, k * 9));
  if (Math.abs(vAlvo - vAtual) < 0.5) vAtual = vAlvo;
  if (valor) valor.textContent = String(Math.round(vAtual));
});

/* ---------- 24 aulas e as frases do currículo ---------- */
const bolas24 = $$<HTMLElement>('#aulas24 i');
let aula24 = 0;
registrarCena($<HTMLElement>('#aulas24'), (r) => {
  const { H } = estadoMotor;
  aula24 = Math.min(23, Math.floor(24 * lim((H * 0.82 - r.top) / (H * 0.34 + r.height * 0.5))));
  bolas24.forEach((e, i) => e.classList.toggle('on', i < aula24));
});

$$<HTMLElement>('#traduz>div').forEach((d) =>
  registrarCena(d, (r) => {
    const { H } = estadoMotor;
    const p = lim((H * 0.84 - r.top) / (H * 0.3));
    d.style.setProperty('--r', lim(p / 0.45).toFixed(3));
    d.style.setProperty('--w', suave(lim((p - 0.4) / 0.6)).toFixed(3));
  })
);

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
// O vão da frase (e, depois, o ponto final).
registrarPouso((): AlvoBola | null => {
  const f = $<HTMLElement>('#frase');
  if (!f) return null;
  const certo = f.classList.contains('certo') || f.classList.contains('errado');
  const e = certo ? $<HTMLElement>('.pf', f) : $<HTMLElement>('.vao', f);
  if (!e) return null;
  const r = e.getBoundingClientRect();
  const h = parseFloat(getComputedStyle(f).fontSize);
  return certo
    ? { e, x: r.left + r.width / 2, y: r.top + r.height / 2, r: r.width / 2 }
    : { e, x: r.left + h * 0.2, y: r.bottom - h * 0.215, r: h * 0.1 };
});

// O minuto da aula.
registrarPouso((): AlvoBola | null => {
  const rel = $<HTMLElement>('#relogio');
  if (!rel || !tempos.length) return null;
  const r = rel.getBoundingClientRect();
  let ac = 0;
  let x = r.left;
  tempos.forEach((e, i) => {
    const q = e.getBoundingClientRect();
    if (minuto >= ac) x = q.left + q.width * lim((minuto - ac) / ETAPAS_AULA[i].minutos);
    ac += ETAPAS_AULA[i].minutos;
  });
  return { e: tempos[0], x, y: r.top, r: estadoMotor.W > 760 ? 11 : 8 };
});

// O plano escolhido.
registrarPouso((): AlvoBola | null => {
  if (!plano) return null;
  const r = plano.getBoundingClientRect();
  return {
    e: plano,
    x: r.left + r.width / 2,
    y: r.top + r.height / 2,
    r: Math.min(r.width, r.height) * 0.46,
    t: plano.textContent ?? '',
    g: true,
    k: 170,
    c: 20,
  };
});

// A aula de agora, entre as 24.
registrarPouso((): AlvoBola | null => {
  const z = $<HTMLElement>('#aulas24');
  const b = bolas24[aula24];
  if (!z || !b) return null;
  const r = b.getBoundingClientRect();
  const q = z.getBoundingClientRect();
  return { e: z, bx: q.left, by: q.top, x: r.left + r.width / 2, y: r.top + r.height / 2, r: r.width / 2 + 0.5, k: 260, c: 26 };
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
