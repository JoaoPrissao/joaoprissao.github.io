import { registrarPouso, type AlvoBola } from '../bola';
import { $, $$, espera, estadoMotor, lenis, registrarCena, rolar, topoDe } from '../motor';
import { eixoCarreira } from '../../dados/projetos';

/* ---------- as duas formas de ver, o filtro e as linhas ---------- */
const verDest = $<HTMLElement>('#ver-dest');
const verArea = $<HTMLElement>('#ver-area');

$$<HTMLButtonElement>('[data-ver]').forEach((b) =>
  b.addEventListener('click', () => {
    const area = b.dataset.ver === 'area';
    $$<HTMLElement>('[data-ver]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    if (verDest) verDest.hidden = area;
    if (verArea) verArea.hidden = !area;
    lenis?.resize();
  })
);

const filtrar = (n: string) => {
  $$<HTMLButtonElement>('#filtro button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.fa === n)));
  $$<HTMLElement>('#porarea .rx').forEach((r) => {
    r.hidden = !(r.dataset.a ?? '').includes(n);
  });
  lenis?.resize();
};
filtrar('0');
$$<HTMLButtonElement>('#filtro button').forEach((b) => b.addEventListener('click', () => filtrar(b.dataset.fa ?? '0')));

let linhaAberta: HTMLElement | null = null;
$$<HTMLButtonElement>('.rx button.rh').forEach((b) =>
  b.addEventListener('click', () => {
    const r = b.parentElement as HTMLElement;
    const on = !r.classList.contains('on');
    $$<HTMLElement>('.rx.on').forEach((x) => {
      x.classList.remove('on');
      $<HTMLElement>('.rh', x)?.setAttribute('aria-expanded', 'false');
    });
    r.classList.toggle('on', on);
    b.setAttribute('aria-expanded', String(on));
    linhaAberta = on ? r : null;
  })
);

/* ---------- da experiência para o projeto, já aberto na lista ---------- */
$$<HTMLElement>('[data-card]').forEach((a) =>
  a.addEventListener('click', async (e) => {
    e.preventDefault();
    $<HTMLElement>('[data-ver=dest]')?.click();
    const todas = $$<HTMLElement>('#cards .rx');
    const r = todas.find((x) => $<HTMLElement>('.rh>span', x)?.textContent === a.dataset.card);
    if (!r) return;
    if (!r.classList.contains('on')) $<HTMLElement>('.rh', r)?.click();
    await espera(30);
    const cards = $<HTMLElement>('#cards');
    if (!cards) return;
    rolar(
      topoDe(cards) +
        todas.slice(0, todas.indexOf(r)).reduce((s, x) => s + ($<HTMLElement>('.rh', x)?.offsetHeight ?? 0) + 1, 0) -
        estadoMotor.H * 0.2
    );
  })
);

/* ---------- painéis: o print inteiro, que anda um pouco com a rolagem ---------- */
$$<HTMLElement>('.t1 .pn').forEach((e) =>
  registrarCena(e, (r) => {
    const { H } = estadoMotor;
    const c = (r.top + r.height / 2 - H / 2) / (H + r.height);
    $$<HTMLElement>('img', e).forEach((i, k) => (i.style.translate = `0 ${(c * (k ? -26 : 34)).toFixed(1)}px`));
  })
);

/* ---------- experiência ---------- */
$$<HTMLElement>('.xr').forEach((x) =>
  registrarCena(x, (r) => x.classList.toggle('on', r.top < estadoMotor.H * 0.84))
);

// O "Hoje" é o dia em que a página é aberta: o HTML já sai com o do build, e aqui ele é recalculado.
// Depois de uma virada de ano sem build novo, o eixo ganha um ano a mais: o rótulo que falta é criado aqui.
{
  const eixo = eixoCarreira(new Date());
  const hoje = $<HTMLElement>('#hoje');
  if (hoje) hoje.style.left = `${eixo.hoje}%`;
  const eixoEl = $<HTMLElement>('#carreira .eixo');
  const rotulos = $$<HTMLElement>('#carreira .eixo span');
  eixo.anos.forEach((a, i) => {
    let s = rotulos[i];
    if (!s && eixoEl) {
      s = document.createElement('span');
      s.textContent = String(a.ano);
      eixoEl.append(s);
    }
    if (s) s.style.left = `${a.left}%`;
  });
  $$<HTMLElement>('#carreira .xr .tp i').forEach((b, i) => {
    const barra = eixo.barras[i];
    if (!barra) return;
    b.style.left = `${barra.left}%`;
    b.style.width = `${barra.width}%`;
  });
}

/* ---------- pousos da bola ---------- */
// O nome da linha aberta.
registrarPouso((): AlvoBola | null => {
  if (!linhaAberta || !linhaAberta.isConnected) return null;
  const n = $<HTMLElement>('.rh>span', linhaAberta);
  if (!n) return null;
  const q = n.getBoundingClientRect();
  const r = linhaAberta.getBoundingClientRect();
  const f = parseFloat(getComputedStyle(n).fontSize);
  const o = Math.max(4, f * 0.12);
  return { e: n, x: r.left + o, y: r.height ? q.top + Math.min(q.height, f * 1.2) * 0.54 : -99, r: o };
});

// O dia de hoje na experiência.
registrarPouso((): AlvoBola | null => {
  const h = $<HTMLElement>('#hoje');
  if (!h) return null;
  const r = h.getBoundingClientRect();
  return { e: h, x: r.left, y: r.top, r: estadoMotor.W > 760 ? 9 : 7 };
});
