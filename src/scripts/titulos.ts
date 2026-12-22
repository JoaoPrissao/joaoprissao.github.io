import { $$ } from './motor';

const verOlho = new IntersectionObserver(
  (es) => {
    for (const e of es) {
      if (e.isIntersecting) {
        e.target.classList.add('vi');
        verOlho.unobserve(e.target);
      }
    }
  },
  { rootMargin: '0px 0px -12% 0px' }
);

export function quebrar(h: HTMLElement) {
  const t = h.dataset.t || (h.dataset.t = h.textContent?.trim() || '');
  if (!t) return;
  h.innerHTML = t
    .split(' ')
    .map((w) => `<span style="display:inline-block">${w}</span>`)
    .join(' ');
  const linhas: string[][] = [];
  let y: number | null = null;
  for (const w of [...h.children] as HTMLElement[]) {
    if (y === null || Math.abs(w.offsetTop - y) > 6) {
      linhas.push([]);
      y = w.offsetTop;
    }
    linhas.at(-1)!.push(w.textContent || '');
  }
  h.innerHTML = linhas
    .map((x, i) => `<span class="ml" style="--i:${i}"><span>${x.join(' ')}</span></span> `)
    .join('');
}

export function prepararTitulos() {
  for (const h of $$<HTMLElement>('main [data-sobe]')) {
    const ja = h.classList.contains('vi');
    quebrar(h);
    if (!ja) verOlho.observe(h);
  }
  for (const e of $$<HTMLElement>('main .su')) {
    if (!e.classList.contains('vi')) verOlho.observe(e);
  }
}

export function iniciarTitulos() {
  for (const e of $$<HTMLElement>('.ch, .sc')) {
    e.classList.add('su');
  }
  prepararTitulos();

  let larg = innerWidth;
  addEventListener('resize', () => {
    if (innerWidth !== larg) {
      larg = innerWidth;
      for (const h of $$<HTMLElement>('main [data-sobe]')) quebrar(h);
    }
  });

  document.fonts?.ready.then(() => {
    for (const h of $$<HTMLElement>('main [data-sobe]')) quebrar(h);
  });
}
