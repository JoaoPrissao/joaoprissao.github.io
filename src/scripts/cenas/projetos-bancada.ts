import { arranjoCompleto, arruma, type Coisa, type Lugar } from '../../dados/bancada';
import { registrarPouso } from '../bola';
import {
  $,
  $$,
  calmo,
  estadoMotor,
  lenis,
  lim,
  registrarMedida,
  registrarPasso,
  rolar,
  suave,
  topoDe,
} from '../motor';
import { RUIDO, em, nivel } from '../ruido';
import { cuidarDaCena, mistura, montarCena, trecho } from './projetos-cenas';

// A bancada da página Projetos: o mouse levanta cada coisa, o clique abre o projeto, e a rolagem entra no
// notebook, que vira a cena do primeiro. No celular a mesa não cabe: as coisas passam em fila debaixo da luminária.

interface Projeto {
  readonly id: string;
  readonly nome: string;
  readonly linha: string;
  readonly pe: string;
}
interface Dados {
  readonly projetos: readonly Projeto[];
  readonly ver: string;
  readonly ler: string;
  readonly de: string;
}

const dados = JSON.parse($('#pj-dados')!.textContent!) as Dados;
const projetos = new Map(dados.projetos.map((p) => [p.id, p]));
const estreita = matchMedia('(max-width: 760px)');

const oficina = $<HTMLElement>('.oficina')!;
const palco = $<HTMLElement>('.palco')!;
const zoom = $<HTMLElement>('.zoom', palco)!;
const bancada = $<SVGSVGElement>('.bancada', palco)!;
const parede = $<SVGGElement>('.parede', bancada)!;
const frente = $<SVGGElement>('.frente', bancada)!;
const tabuas = $<SVGGElement>('.tabuas', bancada)!;
const coisas = $$<SVGGElement>('.coisa', bancada);
const chamada = $<HTMLElement>('.chamada', palco)!;
const legenda = $<HTMLElement>('.legenda', palco)!;
const topo = $<HTMLElement>('.nv')!;
const primeira = montarCena($<HTMLElement>('.palco > .cena')!);
const outras = $$<HTMLElement>('.cartaz > .cena').map(montarCena);

const linkDe = (id: string) => $<HTMLAnchorElement>(`.cena-${id} .ver`);

/* ---------- a legenda ---------- */
let atual = '';
function mostrar(id: string) {
  const p = projetos.get(id);
  if (!p || id === atual) return;
  atual = id;
  for (const c of coisas) c.classList.toggle('on', c.dataset.projeto === id);
  const link = linkDe(id);
  $('h2', legenda)!.textContent = p.nome;
  $('p', legenda)!.textContent = p.linha;
  $('small', legenda)!.textContent = p.pe;
  const a = $<HTMLAnchorElement>('.ver', legenda)!;
  a.textContent = link ? dados.ver : dados.ler;
  a.setAttribute('href', link?.getAttribute('href') ?? `#r-${id}`);
  legenda.classList.toggle('longo', p.nome.length > 24);
  legenda.classList.remove('chega');
  void legenda.offsetWidth;
  legenda.classList.add('chega');
}

/* ---------- a prateleira de baixo: clicar numa coisa abre o texto dela embaixo da fila ---------- */
const prateleira = $<HTMLElement>('.prateleira')!;
const detalhe = $<HTMLElement>('.detalhe', prateleira)!;
const itens = $$<HTMLButtonElement>('.item', prateleira);
const naVista = () => itens.filter((x) => !x.hidden);

function fechar() {
  for (const x of itens) x.setAttribute('aria-expanded', 'false');
  detalhe.classList.remove('on');
}
function abrir(item: HTMLButtonElement) {
  const estava = item.getAttribute('aria-expanded') === 'true';
  fechar();
  setTimeout(() => lenis?.resize(), 640);
  if (estava) return;
  item.setAttribute('aria-expanded', 'true');
  const ultimo = naVista()
    .filter((x) => x.offsetTop === item.offsetTop)
    .at(-1);
  if (ultimo && ultimo.nextElementSibling !== detalhe) ultimo.after(detalhe);
  for (const d of $$<HTMLElement>('[data-de]', detalhe)) d.hidden = d.dataset.de !== item.dataset.projeto;
  void detalhe.offsetHeight;
  detalhe.classList.add('on');
  setTimeout(() => {
    const r = detalhe.getBoundingClientRect();
    if (r.bottom > innerHeight - 40) rolar(scrollY + r.bottom - innerHeight + 72);
  }, 660);
}
for (const x of itens) x.addEventListener('click', () => abrir(x));

/* o filtro por área: cada coisa desliza de onde estava para onde ficou */
const areas = $$<HTMLButtonElement>('.areas button');
function filtrar(area: string) {
  const escolhida = areas.find((b) => b.dataset.area === area);
  if (!escolhida || escolhida.getAttribute('aria-pressed') === 'true') return;
  for (const b of areas) b.setAttribute('aria-pressed', String(b === escolhida));
  const antes = new Map(naVista().map((x) => [x, x.getBoundingClientRect()]));
  fechar();
  for (const x of itens) x.hidden = area !== '' && !x.dataset.areas!.includes(area);
  if (!calmo) {
    for (const x of naVista()) {
      const a = antes.get(x);
      const d = x.getBoundingClientRect();
      const quadros = a
        ? [{ translate: `${a.left - d.left}px ${a.top - d.top}px` }, { translate: '0 0' }]
        : [
            { opacity: 0, translate: '0 26px' },
            { opacity: 1, translate: '0 0' },
          ];
      for (const e of x.children) e.animate(quadros, { duration: 520, easing: 'cubic-bezier(.2,.8,.2,1)' });
    }
  }
  lenis?.resize();
}
for (const b of areas) b.addEventListener('click', () => filtrar(b.dataset.area!));

/* quem tem página própria abre a página; os outros abrem o texto na prateleira de baixo */
function abrirProjeto(id: string) {
  const link = linkDe(id);
  if (link) return link.click();
  const item = $<HTMLButtonElement>(`#r-${id}`);
  if (!item) return;
  filtrar('');
  if (item.getAttribute('aria-expanded') !== 'true') abrir(item);
  rolar(topoDe(item) - innerHeight * (estreita.matches ? 0.14 : 0.2));
}
$<HTMLAnchorElement>('.ver', legenda)!.addEventListener('click', (e) => {
  if (linkDe(atual)) return;
  e.preventDefault();
  abrirProjeto(atual);
});
for (const a of $$<HTMLAnchorElement>('[data-abre]')) {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    abrirProjeto(a.dataset.abre!);
  });
}

/* ---------- a mesa responde ao mouse ---------- */
let emCima = false;
let mexeu = 0;
let ax = 0;
let ay = 0;
const coisaDe = (e: Event) => (e.target as Element).closest<SVGGElement>('.coisa');
bancada.addEventListener('pointerover', (e) => {
  const c = coisaDe(e);
  if (!c) return;
  emCima = true;
  mexeu = performance.now();
  mostrar(c.dataset.projeto!);
});
bancada.addEventListener('pointerout', (e) => {
  if (!coisaDe(e) || (e.relatedTarget as Element | null)?.closest?.('.coisa')) return;
  emCima = false;
  mexeu = performance.now();
});
bancada.addEventListener('click', (e) => {
  const c = coisaDe(e);
  if (c) abrirProjeto(c.dataset.projeto!);
});
addEventListener(
  'pointermove',
  (e) => {
    if (e.pointerType !== 'mouse') return;
    ax = e.clientX / innerWidth - 0.5;
    ay = e.clientY / innerHeight - 0.5;
  },
  { passive: true }
);

/* ---------- cada coisa no lugar, no tamanho da janela de quem abriu ---------- */
const arranjo = arranjoCompleto();
const por = (c: SVGGElement, { x, y, s }: Lugar) => {
  c.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${s.toFixed(3)})`;
};
function compor() {
  const W = palco.clientWidth;
  const H = palco.clientHeight;
  // O desenho tem 1600 x 716 e fica apoiado embaixo: `sobra` é o que ele ganha de cada lado, nas unidades dele.
  const s = Math.min(W / 1600, H / 716);
  const sobra = (W / s - 1600) / 2;
  const esquerda = chamada.offsetLeft / s - sobra;
  const { pos, tabuas: lista } = arruma(arranjo, {
    esquerda,
    direita: 1600 - esquerda,
    titulo: (chamada.offsetLeft + (chamada.lastElementChild as HTMLElement).offsetWidth) / s - sobra + 26,
    menu: (topo.offsetTop + topo.offsetHeight) / s - (H / s - 716),
  });
  for (const g of $$<SVGGElement>('.lado', bancada)) g.style.transform = `translate(${(esquerda - 124).toFixed(1)}px,0)`;
  while (tabuas.children.length < lista.length) tabuas.append(tabuas.firstElementChild!.cloneNode(true));
  [...tabuas.children].forEach((e, i) => {
    const g = e as SVGGElement;
    const t = lista[i];
    g.style.opacity = t ? '1' : '0';
    if (!t) return;
    const L = t.x1 - t.x0;
    g.style.transform = `translate(${t.x0.toFixed(1)}px,${t.y}px)`;
    for (const r of $$<SVGRectElement>('rect', g)) r.setAttribute('width', String(L));
    $<SVGPathElement>('path', g)!.setAttribute('d', `M34 13h11v24zM${(L - 34).toFixed(1)} 13h-11v24z`);
  });
  for (const c of coisas) {
    const lugar = pos[c.dataset.coisa as Coisa];
    c.classList.toggle('guardada', !lugar);
    if (!lugar) continue;
    const grupo = lugar.onde === 'mesa' ? frente : parede;
    if (c.parentNode !== grupo) grupo.append(c);
    c.classList.toggle('pendurada', lugar.onde === 'parede');
    por(c, lugar);
  }
}

// O fundo da página acompanha a cena: o menu e a barra de rolagem leem estes dois valores.
function pintar(naCena: boolean) {
  oficina.dataset.tom = naCena ? 'e' : 'c';
  oficina.dataset.cor = naCena ? 'var(--t4)' : 'var(--t1)';
}

// O print do notebook da bancada termina exatamente em cima do print da cena: `de` e `ate` são os dois lugares.
interface Quadro {
  x: number;
  y: number;
  w: number;
}
let de: Quadro | null = null;
let ate: Quadro = { x: 0, y: 0, w: 1 };
function medir() {
  de = null;
  if (estreita.matches) {
    // Quem veio de uma janela larga traz estilos que não valem aqui.
    for (const e of [primeira.el, chamada, legenda, topo]) e.style.opacity = '';
    zoom.style.transform = '';
    pintar(false);
    return;
  }
  zoom.classList.remove('pronta');
  compor();
  const antes = zoom.style.transform;
  zoom.style.transform = 'none';
  frente.style.translate = 'none';
  const b = palco.getBoundingClientRect();
  const a = $<SVGImageElement>('.print', bancada)!.getBoundingClientRect();
  de = { x: a.left - b.left, y: a.top - b.top, w: a.width };
  zoom.style.transform = antes;
  // Pelo layout, e não pelo retângulo na tela, porque a cena pode estar no meio de uma transição.
  const print = $<HTMLElement>('.tela img', primeira.el)!;
  ate = { x: 0, y: 0, w: print.offsetWidth };
  for (let e: HTMLElement | null = print; e && e !== palco; e = e.offsetParent as HTMLElement | null) {
    ate.x += e.offsetLeft;
    ate.y += e.offsetTop;
  }
  // Só depois de tudo no lugar as coisas voltam a se mexer com transição.
  requestAnimationFrame(() => requestAnimationFrame(() => zoom.classList.add('pronta')));
}
registrarMedida(medir);
void document.fonts.ready.then(medir);
medir();

/* ---------- a rolagem entra no notebook ---------- */
const ORDEM = dados.projetos.map((p) => p.id);
const ondas = $$<SVGPathElement>('.onda');
const marcadores = $$<SVGTextElement>('.letra-db');
let p = 0;
let vez = 0;
let tVez = 0;
let mx = 0;
let my = 0;

registrarPasso((t) => {
  const { H } = estadoMotor;
  const r = oficina.getBoundingClientRect();
  if (r.bottom > 0) {
    // O aparelho que mede o ruído está ligado.
    let d = 'M0 58';
    for (let i = 0; i <= 40; i++) d += `L${i * 2.5} ${(52 - (em(RUIDO, (calmo ? 0 : t) / 143 + i) / 91) * 40).toFixed(1)}`;
    for (const o of ondas) o.setAttribute('d', `${d}V58Z`);
    const db = `${Math.round(nivel(calmo ? 0 : t / 500))} dB`;
    for (const m of marcadores) if (m.textContent !== db) m.textContent = db;
  }

  if (estreita.matches) {
    p = 0;
    const b = cuidarDaCena(primeira, 0.7);
    primeira.perto = b.top < H * 0.45 && b.bottom > H * 0.5;
  } else if (r.bottom > 0 && de) {
    p = lim(-r.top / (H * 0.92));
    const e = suave(p);
    const s = Math.exp(mistura(0, Math.log(ate.w / de.w), e));
    const x = mistura(de.x, ate.x, e) - de.x * s;
    const y = mistura(de.y, ate.y, e) - de.y * s;
    if (!calmo) {
      zoom.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) scale(${s.toFixed(4)})`;
      // A parede anda menos que a mesa quando o mouse passeia: dá fundo ao desenho.
      const v = 1 - trecho(p, 0, 0.4);
      mx += (ax * v - mx) * 0.06;
      my += (ay * v - my) * 0.06;
      parede.style.translate = `${(-mx * 9).toFixed(2)}px ${(-my * 5).toFixed(2)}px`;
      frente.style.translate = `${(-mx * 24).toFixed(2)}px 0px`;
    }
    const some = String(1 - trecho(p, 0.02, 0.3));
    chamada.style.opacity = some;
    legenda.style.opacity = some;
    topo.style.opacity = some;
    const surge = trecho(p, 0.8, 0.97);
    primeira.el.style.opacity = String(surge);
    primeira.el.classList.toggle('pode', surge > 0);
    if (p > 0.86) primeira.entra();
    else if (p < 0.6) primeira.sai();
    primeira.passo();
    primeira.perto = p > 0.8 && r.bottom > H * 0.5;
    pintar(surge > 0.5);
    // Sem ninguém mexendo, a legenda passa sozinha de um projeto para outro; com mouse ou foco nela, espera.
    if (
      !emCima &&
      !calmo &&
      p < 0.1 &&
      t - mexeu > 2600 &&
      t - tVez > 3200 &&
      !legenda.matches(':hover') &&
      !legenda.contains(document.activeElement)
    ) {
      tVez = t;
      mostrar(ORDEM[vez++ % ORDEM.length]!);
    }
  }

  for (const cena of outras) {
    const b = cuidarDaCena(cena);
    cena.perto = estreita.matches ? b.top < H * 0.45 && b.bottom > H * 0.5 : Math.abs(b.top) < H * 0.55;
  }
});

/* quem anda com o teclado chega ao link de cada destaque, e a página vai junto */
for (const cena of [primeira, ...outras]) {
  const a = $<HTMLAnchorElement>('.ver', cena.el)!;
  a.addEventListener('focus', () => {
    if (!a.matches(':focus-visible')) return;
    if (cena !== primeira || estreita.matches) rolar(topoDe(a) - innerHeight * 0.72);
    else if (p < 0.8) rolar(topoDe(oficina) + estadoMotor.H * 0.96);
  });
}

/* ---------- a fila do celular: passa sozinha, e a luminária balança com o movimento ---------- */
const fila = $<HTMLElement>('.fila')!;
const naFila = $$<HTMLButtonElement>('button', fila);
const pendente = $<SVGSVGElement>('.pendente')!;
const facho = $<HTMLElement>('.facho')!;
const contador = $<HTMLElement>('.legenda-pe span', legenda)!;
let giro = 0;
let vGiro = 0;
let xAnt = 0;
let arrasto: { x: number; inicio: number; v: number; andou: boolean } | null = null;

// Sem ninguém mexendo, a fila anda um projeto de cada vez, para mostrar que há mais do lado. No último, volta.
const desfile = $<HTMLElement>('.desfile')!;
const PAUSA = 3400;
const DESCANSO = 8000;
let proxima = performance.now() + PAUSA;
let sozinhaAte = 0;
let sentido = 1;
const mexeramNaFila = () => {
  // Quem encosta para tudo ali: o projeto da legenda não pode trocar entre o toque e o clique.
  if (performance.now() < sozinhaAte) fila.scrollTo({ left: fila.scrollLeft, behavior: 'instant' });
  sozinhaAte = 0;
  proxima = performance.now() + DESCANSO;
};
for (const e of [desfile, legenda]) e.addEventListener('pointerdown', mexeramNaFila);

const meioDe = (f: HTMLElement) => f.offsetLeft + f.offsetWidth / 2;
const centrar = (f: HTMLElement) =>
  fila.scrollTo({ left: meioDe(f) - fila.clientWidth / 2, behavior: calmo ? 'instant' : 'smooth' });
const maisPerto = (x: number) =>
  naFila.reduce((a, b) => (Math.abs(meioDe(b) - x) < Math.abs(meioDe(a) - x) ? b : a));

registrarPasso(() => {
  if (!estreita.matches || oficina.getBoundingClientRect().bottom < 0) return;
  const meio = fila.scrollLeft + fila.clientWidth / 2;
  for (const f of naFila) {
    const d = Math.min(1, Math.abs(meioDe(f) - meio) / f.offsetWidth);
    f.style.setProperty('--z', (1 - d * 0.2).toFixed(3));
    f.style.setProperty('--o', (1 - d * 0.45).toFixed(3));
  }
  const f = maisPerto(meio);
  mostrar(f.dataset.projeto!);
  const texto = `${naFila.indexOf(f) + 1} ${dados.de} ${naFila.length}`;
  if (contador.textContent !== texto) contador.textContent = texto;
  if (calmo) return;
  const v = fila.scrollLeft - xAnt;
  xAnt = fila.scrollLeft;
  const agora = performance.now();
  if (agora > sozinhaAte) {
    // Andou sem ser a vez dela: foi o dedo, a roda do mouse ou o teclado.
    if (Math.abs(v) > 0.5) proxima = Math.max(proxima, agora + DESCANSO);
    const r = desfile.getBoundingClientRect();
    const naTela = r.top + r.height / 2 > 0 && r.top + r.height / 2 < estadoMotor.H;
    // Fora da tela, com a luz apagada, o menu aberto ou o foco do teclado aqui, espera.
    if (!naTela || escuro() || document.body.classList.contains('aberto') || $(':focus-visible', palco)) {
      proxima = Math.max(proxima, agora + PAUSA);
    } else if (agora > proxima) {
      const i = naFila.indexOf(f);
      if (i + sentido < 0 || i + sentido >= naFila.length) sentido = -sentido;
      sozinhaAte = agora + 1100;
      proxima = agora + PAUSA;
      centrar(naFila[i + sentido]!);
    }
  }
  vGiro += lim(v / 60, -1, 1) * 1.1 - giro * 0.045 - vGiro * 0.07;
  giro += vGiro;
  pendente.style.rotate = facho.style.rotate = `${lim(giro, -16, 16).toFixed(2)}deg`;
});
for (const f of naFila) {
  f.addEventListener('click', () => {
    if (arrasto?.andou) return;
    if (f.dataset.projeto === atual) abrirProjeto(atual);
    else centrar(f);
  });
}
// Numa janela estreita do computador, a fila também anda com o mouse.
fila.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'mouse') arrasto = { x: e.clientX, inicio: fila.scrollLeft, v: 0, andou: false };
});
addEventListener('pointermove', (e) => {
  if (!arrasto || !(e.buttons & 1)) return;
  const d = e.clientX - arrasto.x;
  if (Math.abs(d) > 5) {
    arrasto.andou = true;
    fila.classList.add('puxa');
  }
  arrasto.v = e.movementX;
  fila.scrollLeft = arrasto.inicio - d;
});
addEventListener('pointerup', () => {
  if (!arrasto) return;
  fila.classList.remove('puxa');
  if (arrasto.andou) centrar(maisPerto(fila.scrollLeft + fila.clientWidth / 2 - arrasto.v * 9));
  // Só depois do clique que vem com ele.
  setTimeout(() => (arrasto = null), 0);
});

/* ---------- a luz: a bola sai do pingo do j, entra na luminária e a mesa acende ---------- */
const raiz = document.documentElement;
const bola = $<HTMLElement>('#bola')!;
let quer = true;
let quando = performance.now() + 650;
const lampada = () => $<SVGCircleElement>(estreita.matches ? '#lampada-cel' : '#lampada')!.getBoundingClientRect();
const escuro = () => palco.classList.contains('noite');
const acender = (on: boolean) => {
  palco.classList.toggle('noite', !on);
  topo.classList.toggle('claro', !on);
};
// Clicar na luminária apaga e acende.
for (const e of [$('.luminaria', bancada)!, pendente]) {
  e.addEventListener('click', () => {
    quer = escuro();
    quando = performance.now();
    if (!quer) acender(false);
  });
}
registrarPasso(() => {
  if (!escuro()) return;
  // Quem já rolou não espera a luz.
  if (p > 0.02 || estadoMotor.y > estadoMotor.H * 0.5) {
    quer = true;
    return acender(true);
  }
  // A saudação e a cortina cobrem a página: a luz espera elas saírem.
  if (raiz.classList.contains('saudacao') || raiz.classList.contains('entrando')) quando = performance.now() + 450;
  if (!quer || performance.now() < quando) return;
  const b = bola.getBoundingClientRect();
  const l = lampada();
  const longe = Math.hypot(b.left + b.width / 2 - l.left - l.width / 2, b.top + b.height / 2 - l.top - l.height / 2);
  if (longe < 16 || performance.now() - quando > 1700) acender(true);
});

/* ---------- onde a bola pousa ---------- */
registrarPouso(() => {
  if (p > 0.06) return null;
  if (escuro() && (!quer || performance.now() < quando)) return null;
  const l = lampada();
  const casa = { x: l.left + l.width / 2, y: l.top + l.height / 2, r: l.width * 0.62 };
  if (estreita.matches || !emCima || escuro()) return casa;
  // Com o mouse numa coisa, a bola fica em cima dela.
  const c = coisas.find((x) => x.dataset.projeto === atual && !x.classList.contains('guardada'));
  if (!c) return casa;
  const r = c.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top - 16, r: 10 };
});
let itemEmCima: HTMLElement | null = null;
prateleira.addEventListener('pointerover', (e) => {
  itemEmCima = (e.target as Element).closest<HTMLElement>('.item');
});
prateleira.addEventListener('pointerleave', () => {
  itemEmCima = null;
});
registrarPouso(() => {
  if (!itemEmCima || itemEmCima.hidden) return null;
  const r = $<SVGGElement>('svg > g', itemEmCima)!.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top - 18, r: 10 };
});

mostrar(ORDEM[0]!);
