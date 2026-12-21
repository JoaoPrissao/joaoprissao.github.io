import { traco } from '../dados/ondas';
import { $, $$, calmo, estadoMotor, lim, registrarCena, suave } from './motor';

export function iniciarOndas() {
  const secoes = $$<HTMLElement>('[data-onda]');
  secoes.forEach((s, i) => {
    let p = $<SVGPathElement>('.on1 path', s);
    if (!p) {
      s.insertAdjacentHTML(
        'afterbegin',
        '<svg class="on1" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path/></svg>'
      );
      p = $<SVGPathElement>('.on1 path', s);
    }
    if (!p) return;
    p.setAttribute('d', traco(1, 60));
    const pathEl = p;
    const rawIndice = s.dataset.onda;
    const indice = rawIndice !== undefined && rawIndice !== '' ? Number(rawIndice) : i;
    registrarCena(s, (r, t) => {
      const { W, H } = estadoMotor;
      if (r.top > H + W * 0.16 || r.top < -60) return;
      pathEl.setAttribute(
        'd',
        traco(suave(lim((r.top - H * 0.1) / (H * 0.78))), 60 + indice * 70 + (calmo ? 0 : (t / 1000) * 7))
      );
    });
  });

  const o1 = $<SVGPathElement>('#cortina .o1 path');
  const o2 = $<SVGPathElement>('#cortina .o2 path');
  if (o1 && !o1.getAttribute('d')) o1.setAttribute('d', traco(0.9, 40));
  if (o2 && !o2.getAttribute('d')) o2.setAttribute('d', traco(0.9, 130));
}
