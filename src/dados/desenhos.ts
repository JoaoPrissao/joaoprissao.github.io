import type { Peca } from './bancada';

// Os desenhos das coisas da bancada (SVG). Cada um está apoiado em y = 0 e centrado em x = 0, então serve na mesa,
// na prateleira e na parede. As medidas ficam em bancada.ts, porque o navegador só precisa delas.
// Cores: f1 a f5 (a família do azul, do claro ao escuro), f-tinta, f-papel e f-mel. Estilos em styles/projetos.css.
export const DESENHOS: Readonly<Record<Peca, string>> = {
  // o notebook, sempre com o projeto principal na tela
  notebook: `
    <rect class="f-tinta" x="-169" y="-233" width="338" height="222" rx="12"/><image class="print" href="%TELA%" x="-160" y="-224" width="320" height="200" preserveAspectRatio="xMidYMid slice"/><path class="f2" d="M-201 -13H201V-7A8 8 0 0 1 193 0H-193A8 8 0 0 1 -201 -7Z"/><path class="f3" d="M-201 -7H201A8 8 0 0 1 193 0H-193A8 8 0 0 1 -201 -7Z"/><rect class="f4" x="-35" y="-13" width="70" height="5" rx="2"/>`,
  // a impressora de recibo do Gerezin
  recibo: `
    <svg x="-34" y="-128" width="68" height="72" viewBox="-34 -128 68 72"><g class="papel"><path class="f-papel" d="M-31 -44V-124l5.2 4.5 5.2 -4.5 5.2 4.5 5.2 -4.5 5.2 4.5 5.2 -4.5 5.2 4.5 5.2 -4.5 5.2 4.5 5.2 -4.5 5.2 4.5 5.2 -4.5V-44Z"/><path class="linhas" d="M-22 -108h26M-22 -99h42M-22 -90h34"/><text class="letra-p" x="-22" y="-69">R$ 280</text></g></svg>
    <path class="f4" d="M-44 -58H44A8 8 0 0 1 52 -50V0H-52V-50A8 8 0 0 1 -44 -58Z"/><path class="f5" d="M30 -58H44A8 8 0 0 1 52 -50V0H30Z"/><rect class="f-tinta" x="-38" y="-59" width="76" height="6" rx="3"/>
    <path class="f3" d="M-42 -40h34v5h-34z"/><circle class="f-mel" cx="41" cy="-37" r="3.6"/>`,
  // a máquina de costura
  nextm: `
    <path class="f-papel" d="M-160 0C-158 -21 -150 -31 -130 -33H44V-26H-126C-140 -24 -144 -14 -145 0Z"/><path class="risco" d="M-158 -8h12M-155 -16h13"/>
    <rect class="f5" x="-134" y="-27" width="262" height="27" rx="6"/><rect class="f-tinta" x="-134" y="-9" width="262" height="9" rx="4.5"/>
    <path class="f4" d="M52 -27V-104H-68V-66A10 10 0 0 1 -78 -56H-106A10 10 0 0 1 -116 -66V-138A22 22 0 0 1 -94 -160H94A22 22 0 0 1 116 -138V-27Z"/>
    <path class="f5" d="M88 -160H94A22 22 0 0 1 116 -138V-27H88Z"/><path class="f5" d="M-68 -104H52V-97H-68Z"/>
    <rect class="f3" x="-70" y="-142" width="104" height="18" rx="9"/><circle class="f2" cx="70" cy="-86" r="13"/><path class="traco" d="M70 -86V-94" stroke-width="3"/><circle class="f2" cx="70" cy="-54" r="7"/>
    <circle class="f-tinta" cx="126" cy="-126" r="25"/><circle class="f3" cx="126" cy="-126" r="17"/><circle class="f-tinta" cx="126" cy="-126" r="6"/>
    <rect class="f2" x="40" y="-192" width="26" height="32" rx="2"/><path class="f-mel" d="M42 -188h22v24h-22z"/><path class="f5" d="M36 -196h34v5h-34zM36 -163h34v5h-34z"/>
    <path class="linha-mel" d="M42 -178C-4 -196 -62 -184 -86 -158M-92 -98V-34"/><g class="agulha"><rect class="f-tinta" x="-97" y="-60" width="10" height="17"/><path class="traco" d="M-92 -44V-30" stroke-width="2.4"/></g>
    <path class="f-tinta" d="M-101 -35h18v4h-18z"/><path class="costura" d="M-84 -29.5H42"/>`,
  // o troféu do hackathon
  trofeu: `
    <rect class="f-tinta" x="-52" y="-27" width="104" height="27" rx="2"/><rect class="f-mel" x="-42" y="-20" width="84" height="13" rx="1"/><text class="letra-placa" x="-23" y="-10">1º LUGAR</text>
    <path class="f3" d="M-40 -27V-134H-14V-91L20 -134H51L13 -85L50 -27H20L-6 -66L-14 -56V-27Z"/><path class="f4" d="M-40 -27V-134H-33V-27ZM20 -27L-6 -66L-1 -71.5L29 -27Z"/>`,
  // a decisão grifada, presa na parede
  grifo: `
    <g transform="rotate(-2 0 -67)"><rect class="f-papel" x="-50" y="-134" width="100" height="134" rx="2"/><path class="marca-texto" d="M-40 -88h54M-40 -68h74M-40 -38h40"/><path class="linhas" d="M-40 -108h64M-40 -98h75.2M-40 -88h68.8M-40 -78h51.2M-40 -68h75.2M-40 -58h72M-40 -48h59.2M-40 -38h75.2M-40 -28h38.4"/><circle class="f5" cx="0" cy="-125" r="4.5"/></g>`,
  // o abafador e o aparelho que mede o ruído
  monitor: `
    <g transform="translate(-72 0)"><path class="traco" d="M-47 -46V-86A47 47 0 0 1 47 -86V-46" stroke-width="10"/><path class="traco traco-4" d="M-36 -106A47 47 0 0 1 20 -127" stroke-width="4"/>
    <rect class="f4" x="-68" y="-68" width="35" height="68" rx="15"/><rect class="f4" x="33" y="-68" width="35" height="68" rx="15"/><path class="f5" d="M52 -68h1a15 15 0 0 1 15 15v38a15 15 0 0 1 -15 15h-1z"/><rect class="f2" x="-38" y="-60" width="10" height="52" rx="5"/><rect class="f2" x="28" y="-60" width="10" height="52" rx="5"/></g>
    <g transform="translate(74 0)"><rect class="f-tinta" x="-56" y="-98" width="112" height="98" rx="9"/><rect class="f1" x="-47" y="-89" width="94" height="56" rx="4"/><svg x="-47" y="-89" width="94" height="56" viewBox="0 0 100 58" preserveAspectRatio="none"><path class="onda"/></svg><circle class="f-mel led" cx="-39" cy="-16.5" r="4.5"/><text class="letra-clara letra-db" x="-27" y="-11.5">86 dB</text><path class="linhas" d="M20 -16h24"/></g>`,
  // o celular que recebe a mensagem
  financas: `
    <rect class="f4" x="-46" y="-9" width="92" height="9" rx="4.5"/><rect class="f5" x="0" y="-9" width="46" height="9" rx="4.5"/>
    <rect class="f-tinta" x="-37" y="-140" width="74" height="134" rx="12"/><rect class="f1" x="-31" y="-133" width="62" height="119" rx="7"/>
    <rect class="f3" x="-3" y="-91" width="28" height="11" rx="5.5"/><rect class="f2" x="-25" y="-75" width="43" height="22" rx="6"/><path class="risco" d="M-19 -68h24M-19 -61h31"/>
    <rect class="f3" x="-9" y="-47" width="34" height="11" rx="5.5"/><rect class="f2" x="-25" y="-31" width="36" height="11" rx="5.5"/>
    <g class="balao"><path class="f-papel" d="M8 -176h92a8 8 0 0 1 8 8v26a8 8 0 0 1 -8 8H18L4 -123V-168a8 8 0 0 1 4 -8z"/><text x="18" y="-149.5">uber 14 pix</text></g>`,
  // o calendário: o dado só entra no dia em que foi entregue
  alpha: `
    <path class="f5" d="M34 -70L46 0H24Z"/><rect class="f-papel" x="-42" y="-70" width="78" height="70" rx="3"/><path class="f4" d="M-39 -70H33a3 3 0 0 1 3 3v15H-42v-15a3 3 0 0 1 3 -3z"/>
    <path class="traco" d="M-24 -76v12M18 -76v12" stroke-width="3.4"/><circle class="f-mel" cx="11" cy="-22" r="8.5"/>
    <path class="dias" d="M-34 -38h5M-19.6 -38h5M-5.2 -38h5M9.2 -38h5M23.6 -38h5M-34 -22.5h5M-19.6 -22.5h5M-5.2 -22.5h5M9.2 -22.5h5M23.6 -22.5h5M-34 -7h5M-19.6 -7h5M-5.2 -7h5M9.2 -7h5M23.6 -7h5"/>`,
  // o quadro do mar
  leme: `
    <rect class="f-tinta" x="-90" y="-126" width="180" height="126" rx="3"/><rect class="f-papel" x="-83" y="-119" width="166" height="112"/><svg x="-75" y="-111" width="150" height="96" viewBox="0 0 150 96"><rect class="f1" width="150" height="96"/><circle class="f-mel" cx="42" cy="25" r="10"/><path class="f2" d="M0 58Q38 34 76 54T150 44V96H0Z"/><path class="f3" d="M0 66Q42 56 84 66T150 62V96H0Z"/><g class="barco"><path class="f-tinta" d="M66 68h28l-5 8H72z"/><path class="f-papel" d="M79 65V38l15 27z"/><path class="f5" d="M76 65V46l-10 19z"/></g><path class="f4" d="M0 78Q42 69 84 78T150 75V96H0Z"/></svg>`,
  // o relatório: na pesquisa subia, no teste não
  quant: `
    <rect class="f-tinta" x="-50" y="-94" width="100" height="94" rx="3"/><rect class="f-papel" x="-42" y="-86" width="84" height="78" rx="1"/><path class="linhas" d="M-34 -76h30M-34 -68h19"/>
    <path class="corte" d="M8 -76V-16"/><path class="traco" d="M-34 -22L-26 -31L-20 -27L-11 -46L-5 -42L3 -57L8 -59L14 -53L20 -57L26 -50L34 -54" stroke-width="2.8"/>`,
  // o microfone das aulas
  capacitacao: `
    <rect class="f-tinta" x="-23" y="-9" width="46" height="9" rx="4.5"/><path class="traco" d="M0 -9V-28" stroke-width="5"/><path class="f5" d="M-9.5 -74H9.5L6.5 -25H-6.5Z"/><path class="f-tinta" d="M2 -74H9.5L6.5 -25H1Z"/><rect class="f4" x="-11" y="-78" width="22" height="7" rx="2"/>
    <rect class="f3" x="-17" y="-122" width="34" height="46" rx="17"/><path class="f4" d="M4 -122C12 -119 17 -113 17 -105V-93C17 -84 12 -78 4 -76Z"/><path class="traco" d="M-16 -110h32M-17 -99.5h34M-16 -89h32" stroke-width="1.5"/>`,
  // o metrônomo
  decibeis: `
    <path class="f4" d="M-33 -8L-19 -100A5 5 0 0 1 -14 -104H14A5 5 0 0 1 19 -100L33 -8Z"/><path class="f5" d="M8 -104H14A5 5 0 0 1 19 -100L33 -8H18Z"/><path class="f-tinta" d="M-22 -16L-11.5 -92H11.5L22 -16Z"/>
    <path class="escala" d="M-6 -82h12M-7 -72h14M-8 -62h16M-9 -52h18M-10 -42h20"/><g class="pendulo"><path class="traco traco-claro" d="M0 -20V-116" stroke-width="2.6"/><path class="f-mel" d="M-8 -88h16l-3 14h-10z"/></g><circle class="f3" cx="0" cy="-20" r="4.5"/><rect class="f5" x="-38" y="-9" width="76" height="9" rx="3"/>`,
  // as duas cartas
  trunfo: `
    <g transform="rotate(-11 -20 0) translate(-19 -1)"><rect class="f5" x="-27" y="-82" width="54" height="80" rx="5"/><path class="borda" d="M-19 -74h38v64h-38z"/><path class="f4" d="M0 -60l13 18l-13 18l-13 -18z"/></g>
    <g transform="rotate(8 22 0) translate(19 -1)"><rect class="f-papel" x="-28" y="-84" width="56" height="83" rx="5"/><rect class="f2" x="-22" y="-78" width="44" height="32" rx="2.5"/><path class="f4" d="M-22 -49L-8 -65L2 -55L10 -62L22 -50V-48.5A2.5 2.5 0 0 1 19.5 -46H-19.5A2.5 2.5 0 0 1 -22 -48.5Z"/>
    <path class="linhas" d="M-22 -37h34M-22 -19h28M-22 -10h40"/><path class="linha-mel grossa" d="M-22 -28h42" stroke-width="4"/></g>`,
  // o processador
  mips: `
    <rect class="f5" x="-5" y="-20" width="10" height="14"/><rect class="f4" x="-28" y="-8" width="56" height="8" rx="3"/><path class="pinos" d="M-22 -84v68M-41 -72h82M-11 -84v68M-41 -61h82M0 -84v68M-41 -50h82M11 -84v68M-41 -39h82M22 -84v68M-41 -28h82"/>
    <rect class="f-tinta" x="-32" y="-82" width="64" height="64" rx="5"/><text class="letra-clara letra-chip" x="-19.5" y="-50">MIPS</text><g class="etapas"><rect class="f3" x="-22" y="-39" width="7" height="7" rx="1.5"/><rect class="f3 e1" x="-12.8" y="-39" width="7" height="7" rx="1.5"/><rect class="f3 e2" x="-3.6" y="-39" width="7" height="7" rx="1.5"/><rect class="f3 e3" x="5.6" y="-39" width="7" height="7" rx="1.5"/><rect class="f3 e4" x="14.8" y="-39" width="7" height="7" rx="1.5"/></g><circle class="f3" cx="-24" cy="-74" r="3"/>`,
  // cinco garfos para cinco filósofos
  so: `
    <g transform="translate(-13 -30) rotate(-19)"><path class="f3" d="M-2.4 0L-1.9 -46C-7 -48 -8.6 -52 -8.6 -58V-74h3v14h2.7v-14h5.8v14h2.7v-14h3v16C8.6 -52 7 -48 1.9 -46L2.4 0Z"/></g><g transform="translate(13 -30) rotate(19)"><path class="f3" d="M-2.4 0L-1.9 -46C-7 -48 -8.6 -52 -8.6 -58V-74h3v14h2.7v-14h5.8v14h2.7v-14h3v16C8.6 -52 7 -48 1.9 -46L2.4 0Z"/></g><g transform="translate(-6 -34) rotate(-9)"><path class="f5" d="M-2.4 0L-1.9 -46C-7 -48 -8.6 -52 -8.6 -58V-74h3v14h2.7v-14h5.8v14h2.7v-14h3v16C8.6 -52 7 -48 1.9 -46L2.4 0Z"/></g><g transform="translate(7 -34) rotate(10)"><path class="f-papel" d="M-2.4 0L-1.9 -46C-7 -48 -8.6 -52 -8.6 -58V-74h3v14h2.7v-14h5.8v14h2.7v-14h3v16C8.6 -52 7 -48 1.9 -46L2.4 0Z"/></g><g transform="translate(0 -40) rotate(1)"><path class="f-tinta" d="M-2.4 0L-1.9 -46C-7 -48 -8.6 -52 -8.6 -58V-74h3v14h2.7v-14h5.8v14h2.7v-14h3v16C8.6 -52 7 -48 1.9 -46L2.4 0Z"/></g>
    <path class="f4" d="M-27 -54H27L22 -4A4.5 4.5 0 0 1 18 0H-18A4.5 4.5 0 0 1 -22 -4Z"/><path class="f5" d="M10 -54H27L22 -4A4.5 4.5 0 0 1 18 0H8Z"/><path class="f3" d="M-29 -58H29v7h-58z"/>`,
  // os livros em ordem de altura
  ordenacao: `
    <g class="livro"><rect class="f5" x="-49" y="-46" width="13" height="46" rx="1.6"/><path class="lombada" d="M-49 -37h13M-49 -33h13M-49 -9h13"/></g><g class="livro"><rect class="f3" x="-35.6" y="-54" width="15" height="54" rx="1.6"/><path class="lombada" d="M-35.6 -45h15M-35.6 -41h15M-35.6 -9h15"/></g><g class="livro"><rect class="f-papel" x="-20.2" y="-62" width="12" height="62" rx="1.6"/><path class="lombada" d="M-20.2 -53h12M-20.2 -49h12M-20.2 -9h12"/></g><g class="livro l3"><rect class="f4" x="-7.8" y="-72" width="16" height="72" rx="1.6"/><path class="lombada" d="M-7.8 -63h16M-7.8 -59h16M-7.8 -9h16"/></g><g class="livro l4"><rect class="f2" x="8.6" y="-80" width="14" height="80" rx="1.6"/><path class="lombada" d="M8.6 -71h14M8.6 -67h14M8.6 -9h14"/></g><g class="livro"><rect class="f-tinta" x="23" y="-90" width="13" height="90" rx="1.6"/><path class="lombada" d="M23 -81h13M23 -77h13M23 -9h13"/></g><g class="livro"><rect class="f3" x="36.4" y="-100" width="15" height="100" rx="1.6"/><path class="lombada" d="M36.4 -91h15M36.4 -87h15M36.4 -9h15"/></g>`,
  // peça pronta: projetos de IA
  robo: `
    <path class="traco" d="M0 -92V-104" stroke-width="3"/><circle class="f-mel led" cx="0" cy="-107" r="5"/><path class="traco" d="M-31 -46C-39 -42 -39 -32 -37 -24M31 -46C39 -42 39 -32 37 -24" stroke-width="5.5"/>
    <rect class="f4" x="-26" y="-94" width="52" height="38" rx="9"/><path class="f5" d="M14 -94h3a9 9 0 0 1 9 9v20a9 9 0 0 1 -9 9h-3z"/><rect class="f-tinta" x="-19" y="-85" width="38" height="18" rx="9"/><g class="olhos"><circle class="f1" cx="-8" cy="-76" r="3.8"/><circle class="f1" cx="8" cy="-76" r="3.8"/></g>
    <rect class="f-tinta" x="-7" y="-57" width="14" height="6"/><rect class="f3" x="-31" y="-53" width="62" height="40" rx="8"/><path class="f4" d="M18 -53h5a8 8 0 0 1 8 8v24a8 8 0 0 1 -8 8h-5z"/><rect class="f-papel" x="-20" y="-43" width="29" height="17" rx="2"/><path class="risco" d="M-15 -30v-4M-9 -30v-9M-3 -30v-6M3 -30v-10" stroke-width="3"/>
    <rect class="f5" x="-22" y="-14" width="16" height="14" rx="3"/><rect class="f5" x="6" y="-14" width="16" height="14" rx="3"/>`,
  // peça pronta: sites
  globo: `
    <rect class="f5" x="-26" y="-9" width="52" height="9" rx="4.5"/><path class="traco" d="M0 -9V-20" stroke-width="6"/><path class="traco arco" d="M27 -92A42 42 0 1 1 -29 -29" stroke-width="5"/>
    <circle class="f3" cx="0" cy="-62" r="35"/><path class="f4" d="M8 -96A35 35 0 0 1 8 -28A44 44 0 0 0 8 -96Z"/><path class="f1" d="M-20 -87C-8 -92 0 -86 -5 -79S-17 -76 -20 -68S-28 -62 -31 -70S-27 -84 -20 -87ZM2 -66C12 -72 22 -66 19 -56S8 -50 6 -43S-2 -45 -3 -53S-4 -62 2 -66ZM-22 -48C-16 -51 -11 -46 -13 -41S-20 -39 -23 -42Z"/>`,
  // peça pronta: projetos de dados
  discos: `
    <path class="f4" d="M-38 -22V-8A38 8 0 0 0 38 -8V-22Z"/><path class="f5" d="M16 -22V-0.8A38 8 0 0 0 38 -8V-22Z"/><ellipse class="f3" cx="0" cy="-22" rx="38" ry="8"/><circle class="f2" cx="-26" cy="-9" r="3"/><path class="risco traco-claro" d="M-17 -7h12" stroke-width="2.6"/><path class="f4" d="M-38 -53V-39A38 8 0 0 0 38 -39V-53Z"/><path class="f5" d="M16 -53V-31.8A38 8 0 0 0 38 -39V-53Z"/><ellipse class="f3" cx="0" cy="-53" rx="38" ry="8"/><circle class="f-mel led" cx="-26" cy="-40" r="3"/><path class="risco traco-claro" d="M-17 -38h12" stroke-width="2.6"/><path class="f4" d="M-38 -84V-70A38 8 0 0 0 38 -70V-84Z"/><path class="f5" d="M16 -84V-62.8A38 8 0 0 0 38 -70V-84Z"/><ellipse class="f3" cx="0" cy="-84" rx="38" ry="8"/><circle class="f2" cx="-26" cy="-71" r="3"/><path class="risco traco-claro" d="M-17 -69h12" stroke-width="2.6"/><ellipse class="f2" cx="0" cy="-84" rx="24" ry="4.5"/>`,
  // peça pronta: jogos
  cartucho: `
    <path class="f4" d="M-42 -84A5 5 0 0 1 -37 -89H37A5 5 0 0 1 42 -84V-12H34V0H-34V-12H-42Z"/><path class="f5" d="M30 -89H37A5 5 0 0 1 42 -84V-12H34V0H30Z"/><path class="borda" d="M-36 -82h64M-36 -77h64" stroke-width="2"/><rect class="f-papel" x="-31" y="-69" width="56" height="44" rx="3"/><rect class="f2" x="-27" y="-65" width="48" height="26" rx="1.5"/><path class="f5" d="M-27 -39L-14 -54L-4 -44L6 -58L21 -41V-39Z"/><circle class="f-mel" cx="-16" cy="-58" r="4"/><path class="linhas" d="M-25 -32h26"/><path class="f-tinta" d="M-26 -12h8v12h-8zM-12 -12h8v12h-8zM2 -12h8v12H2zM16 -12h8v12h-8z"/>`,
  // peça pronta: visão computacional
  camera: `
    <path class="f5" d="M-20 -80H14L22 -66H-28Z"/><rect class="f4" x="-49" y="-68" width="98" height="68" rx="9"/><path class="f5" d="M-49 -46H49V-9A9 9 0 0 1 40 0H-40A9 9 0 0 1 -49 -9Z"/><rect class="f2" x="26" y="-61" width="16" height="9" rx="2"/><circle class="f-mel led" cx="-39" cy="-57" r="3.6"/>
    <circle class="f2" cx="-3" cy="-33" r="27"/><circle class="f-tinta" cx="-3" cy="-33" r="22"/><circle class="f4" cx="-3" cy="-33" r="14"/><circle class="f-tinta" cx="-3" cy="-33" r="8"/><circle class="f-papel" cx="-10" cy="-41" r="3.4"/>`,
  // peça pronta: sistemas
  terminal: `
    <path class="f5" d="M-15 -18H15L21 -5H-21Z"/><rect class="f-tinta" x="-30" y="-7" width="60" height="7" rx="3.5"/><rect class="f4" x="-54" y="-96" width="108" height="80" rx="8"/><path class="f5" d="M42 -96h4a8 8 0 0 1 8 8v64a8 8 0 0 1 -8 8h-4z"/><rect class="f-tinta" x="-46" y="-88" width="84" height="60" rx="4"/>
    <path class="risco traco-claro" d="M-38 -77h10M-22 -77h30M-32 -67h26M-32 -57h38M-38 -47h16" stroke-width="3"/><rect class="f-mel cursor" x="-17" y="-51" width="6" height="9"/>`,
  // peça pronta: artigos e estudos
  livros: `
    <rect class="f5" x="-54" y="-19" width="104" height="19" rx="2.5"/><path class="f-papel" d="M-48 -15H50V-4H-48A5.5 5.5 0 0 1 -48 -15Z"/><path class="lombada" d="M-46 -11.5H50M-46 -7.5H50"/>
    <rect class="f3" x="-44" y="-38" width="98" height="19" rx="2.5"/><path class="lombada" d="M-30 -38v19M-25 -38v19M40 -38v19"/><rect class="f-papel" x="-14" y="-32" width="40" height="7" rx="1"/>
    <rect class="f4" x="-50" y="-55" width="86" height="17" rx="2.5"/><path class="lombada" d="M-38 -55v17M-33 -55v17M24 -55v17"/><path class="f-mel" d="M10 -56h8v24l-4 -4l-4 4z"/>`,
  // peça pronta: qualquer outro
  caixa: `
    <rect class="f3" x="-44" y="-66" width="88" height="66" rx="3"/><path class="f4" d="M24 -66H41A3 3 0 0 1 44 -63V-3A3 3 0 0 1 41 0H24Z"/><rect class="f4" x="-48" y="-80" width="96" height="18" rx="3"/><path class="f5" d="M26 -80H45A3 3 0 0 1 48 -77V-65A3 3 0 0 1 45 -62H26Z"/><rect class="f-tinta" x="-13" y="-54" width="26" height="8" rx="4"/><rect class="f-papel" x="-32" y="-37" width="48" height="25" rx="2"/><path class="linhas" d="M-26 -29h34M-26 -20h22"/>`,
};
