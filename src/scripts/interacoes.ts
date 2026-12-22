import { EMAIL } from '../dados/contatos';
import { fecharMenu } from './menu';
import { $, $$ } from './motor';

let tAv: ReturnType<typeof setTimeout> | undefined;

export function avisar(t: string) {
  const aviso = $<HTMLElement>('#aviso');
  if (!aviso) return;
  aviso.textContent = t;
  aviso.classList.add('on');
  if (tAv) clearTimeout(tAv);
  tAv = setTimeout(() => aviso.classList.remove('on'), 5200);
}

export function iniciarInteracoes() {
  const aviso = $<HTMLElement>('#aviso');
  const msgCopiado = aviso?.dataset.copiado || 'E-mail copiado.';

  document.addEventListener('click', (e) => {
    const mail = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[data-mail]');
    if (mail) {
      // Só cancela o mailto: quando dá para copiar; sem clipboard, o link segue normal.
      if (!navigator.clipboard) return;
      e.preventDefault();
      navigator.clipboard.writeText(EMAIL).then(
        () => avisar(msgCopiado),
        () => {
          window.location.href = mail.href;
        }
      );
      return;
    }

    const zapPlaceholder = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href="#whatsapp"]');
    if (zapPlaceholder) {
      e.preventDefault();
      fecharMenu();
      return;
    }

    const trocaLingua = (e.target as Element | null)?.closest<HTMLElement>('[data-lingua]');
    if (trocaLingua?.dataset.lingua) {
      try {
        localStorage.setItem('lingua', trocaLingua.dataset.lingua);
      } catch {}
    }
  });

  // Relógio GMT-3 e ano dinâmico (respeita Date mockado pelo comparador).
  const atualizarTempo = () => {
    try {
      const agora = new Date();
      const h = new Intl.DateTimeFormat('pt-BR', {
        timeZone: 'America/Sao_Paulo',
        hour: '2-digit',
        minute: '2-digit',
      }).format(agora);
      for (const el of $$<HTMLElement>('[data-hora]')) el.textContent = h;
      const ano = String(agora.getFullYear());
      for (const el of $$<HTMLElement>('[data-ano]')) {
        if (el.textContent !== ano) el.textContent = ano;
      }
    } catch {}
  };
  atualizarTempo();
  setInterval(atualizarTempo, 5000);
}
