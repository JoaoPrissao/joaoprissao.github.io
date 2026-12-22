export const EMAIL = 'jvprissoliver@gmail.com';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/joao-vpo';
export const GITHUB_URL = 'https://github.com/JoaoPrissao';

// Número de WhatsApp exclusivo para os serviços (preencher antes da publicação na Etapa 7).
// Enquanto estiver vazio, os botões de serviço mantêm "#whatsapp" e o conferir.mjs bloqueia a publicação.
export const WHATSAPP_SERVICOS = '';

// Número de WhatsApp aprovado para Projetos (recrutadores).
export const WHATSAPP_PROJETOS = '5543999684348';

// Contagem centralizada de projetos (será derivada do catálogo completo na Etapa 4).
export const TOTAL_PROJETOS = 13;

export function linkWhatsappServicos(mensagem: string): string {
  if (!WHATSAPP_SERVICOS) return '#whatsapp';
  return `https://wa.me/${WHATSAPP_SERVICOS}?text=${encodeURIComponent(mensagem)}`;
}

export function linkWhatsappProjetos(): string {
  return `https://wa.me/${WHATSAPP_PROJETOS}`;
}
