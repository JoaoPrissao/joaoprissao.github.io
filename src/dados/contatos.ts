export const EMAIL = 'jvprissoliver@gmail.com';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/joao-vpo';
export const GITHUB_URL = 'https://github.com/JoaoPrissao';

// Número de WhatsApp dos serviços. É o número pessoal do João, usado por enquanto com a autorização
// dele; trocar aqui quando houver o de trabalho. Vazio, os botões de serviço mantêm "#whatsapp".
export const WHATSAPP_SERVICOS: string = '5543999684348';

// O número só entra no build de publicação (`astro build --mode publicacao`). Nos outros builds os
// botões ficam com "#whatsapp", porque o scripts/conferir.mjs reprova página de serviço que carregue
// o número de Projetos e, por ora, os dois números são o mesmo.
export const ZAP_SERVICOS_ATIVO = __PUBLICACAO__ && WHATSAPP_SERVICOS !== '';

// Número de WhatsApp aprovado para Projetos (recrutadores).
export const WHATSAPP_PROJETOS = '5543999684348';

// Contagem centralizada de projetos, derivada do catálogo em projetos.ts.
export { TOTAL_PROJETOS } from './projetos';

export function linkWhatsappServicos(mensagem: string): string {
  if (!ZAP_SERVICOS_ATIVO) return '#whatsapp';
  return `https://wa.me/${WHATSAPP_SERVICOS}?text=${encodeURIComponent(mensagem)}`;
}

export function linkWhatsappProjetos(): string {
  return `https://wa.me/${WHATSAPP_PROJETOS}`;
}
