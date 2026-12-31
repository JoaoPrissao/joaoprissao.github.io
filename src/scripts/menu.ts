import { $, lenis, rolar } from './motor';

const corpo = document.body;

export function fecharMenu() {
  if (!corpo.classList.contains('aberto')) return;
  const menu = $<HTMLButtonElement>('#menu');
  const painel = $<HTMLElement>('#painel');
  corpo.classList.remove('aberto');
  if (menu) {
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', menu.dataset.labelAbrir || 'Abrir o menu');
  }
  if (painel) painel.inert = true;
  lenis?.start();
}

export function abrirMenu() {
  const menu = $<HTMLButtonElement>('#menu');
  const painel = $<HTMLElement>('#painel');
  corpo.classList.add('aberto');
  if (menu) {
    menu.setAttribute('aria-expanded', 'true');
    menu.setAttribute('aria-label', menu.dataset.labelFechar || 'Fechar o menu');
  }
  if (painel) painel.inert = false;
  lenis?.stop();
}

export function iniciarMenu() {
  const menu = $<HTMLButtonElement>('#menu');
  const sombra = $<HTMLElement>('#sombra');

  menu?.addEventListener('click', () => (corpo.classList.contains('aberto') ? fecharMenu() : abrirMenu()));
  sombra?.addEventListener('click', fecharMenu);
  $('#ao-topo')?.addEventListener('click', () => rolar(0));
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') fecharMenu();
  });
}
