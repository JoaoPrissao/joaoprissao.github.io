import './projetos-bancada';
import { registrarPouso, type AlvoBola } from '../bola';
import { $, $$, estadoMotor, registrarCena } from '../motor';
import { eixoCarreira } from '../../dados/projetos';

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

// A bola pousa no dia de hoje.
registrarPouso((): AlvoBola | null => {
  const h = $<HTMLElement>('#hoje');
  if (!h) return null;
  const r = h.getBoundingClientRect();
  return { e: h, x: r.left, y: r.top, r: estadoMotor.W > 760 ? 9 : 7 };
});
