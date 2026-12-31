import { mapaCortina } from '../i18n/rotas';
import { resetarBolaEntrada } from './bola';
import { fecharMenu } from './menu';
import { $, barra, calmo, espera, estadoMotor, lenis, rolar, topoDe } from './motor';

const NOMES_POR_CAMINHO = mapaCortina();

export function iniciarCortina() {
  const cortina = $<HTMLElement>('#cortina');
  const txCort = $<HTMLElement>('#cortina p');
  if (!cortina || !txCort) return;

  const raiz = document.documentElement;

  const mover = (de: number, para: number, ms: number, ease: string) => {
    cortina.style.visibility = 'visible';
    if (!para) barra('var(--ink)');
    const a = cortina.animate(
      [{ transform: `translateY(${de}%)` }, { transform: `translateY(${para}%)` }],
      { duration: ms, easing: ease, fill: 'forwards' }
    );
    return a.finished.catch(() => {});
  };

  const palavra = (t: string, ms = 460) => {
    const span = document.createElement('span');
    span.textContent = t;
    txCort.replaceChildren(span);
    span.animate([{ transform: 'translateY(110%)' }, { transform: 'none' }], {
      duration: ms,
      easing: 'cubic-bezier(.2,.7,.1,1)',
    });
  };

  const esconderCortina = () => {
    raiz.classList.remove('entrando', 'saudacao');
    for (const anim of cortina.getAnimations()) anim.cancel();
    cortina.style.visibility = 'hidden';
    estadoMotor.ocupado = false;
    lenis?.start();
  };

  // Botão voltar (bfcache): garante que a página restaurada não fique presa na cortina fechada.
  addEventListener('pageshow', (e) => {
    if (e.persisted) esconderCortina();
  });

  // Intercepta links internos para fechar a cortina antes de navegar.
  document.addEventListener('click', async (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href]');
    if (!a) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;

    const raw = a.getAttribute('href') || '';
    if (!raw || raw === '#whatsapp' || raw.startsWith('mailto:') || raw.startsWith('tel:')) return;

    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    if (url.pathname.startsWith('/documentos/')) return;

    if (a.dataset.lingua) {
      try {
        localStorage.setItem('lingua', a.dataset.lingua);
      } catch {}
    }

    // Mesma página: rola até a âncora ou topo sem cortina.
    if (url.pathname === location.pathname) {
      e.preventDefault();
      fecharMenu();
      if (url.hash) {
        const alvo = document.getElementById(url.hash.slice(1));
        if (alvo) rolar(topoDe(alvo));
      } else {
        rolar(0);
      }
      return;
    }

    if (calmo) {
      fecharMenu();
      return;
    }

    e.preventDefault();
    fecharMenu();
    if (estadoMotor.ocupado) return;
    estadoMotor.ocupado = true;
    lenis?.stop();

    const destinoNome = NOMES_POR_CAMINHO[url.pathname] || '';
    try {
      sessionStorage.setItem('cortina', destinoNome || '1');
    } catch {}

    palavra(destinoNome, 900);
    await mover(130, 0, 540, 'cubic-bezier(.7,0,.2,1)');
    location.href = url.href;
  });

  // Abertura na chegada: transição entre páginas ou saudação da primeira visita.
  const comecar = async () => {
    let entrando: string | null = null;
    let jaOi = false;
    try {
      entrando = sessionStorage.getItem('cortina');
      jaOi = sessionStorage.getItem('jvp-oi') === '1';
      sessionStorage.setItem('jvp-oi', '1');
      if (entrando) sessionStorage.removeItem('cortina');
    } catch {}

    if (calmo) {
      esconderCortina();
      return;
    }

    if (entrando) {
      lenis?.stop();
      if (entrando !== '1') {
        const span = document.createElement('span');
        span.textContent = entrando;
        txCort.replaceChildren(span);
      }
      await espera(230);
      raiz.classList.remove('entrando');
      lenis?.start();
      estadoMotor.entrouEm = performance.now();
      await mover(0, -130, 640, 'cubic-bezier(.7,0,.2,1)');
      cortina.style.visibility = 'hidden';
      return;
    }

    if (jaOi) {
      esconderCortina();
      return;
    }

    const oi1 = cortina.dataset.oi1 || 'Olá';
    const oi2 = cortina.dataset.oi2 || 'Hello';
    lenis?.stop();
    palavra(oi1, 420);
    await espera(620);
    palavra(oi2, 360);
    await espera(600);
    lenis?.start();
    estadoMotor.entrouEm = performance.now();
    resetarBolaEntrada();
    raiz.classList.remove('saudacao');
    await mover(0, -130, 850, 'cubic-bezier(.7,0,.2,1)');
    cortina.style.visibility = 'hidden';
  };

  comecar();
}
