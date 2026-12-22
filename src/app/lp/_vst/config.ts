/**
 * Configuração do workshop Vivendo Só de Turmas, compartilhada pela landing
 * (riseeducacao.com.br/vst) e pela VSL (riseeducacao.com.br/vstvsl).
 */

/**
 * Checkout próprio. O produto `vst` já existe na tabela products (R$ 49,90,
 * aula ao vivo em 23/01/2027 às 15h de Brasília).
 */
export const CHECKOUT_URL = "https://checkout.riseeducacao.com.br/vst";

/** Dados do produto enviados junto ao InitiateCheckout (Pixel + CAPI). */
export const PRODUCT = {
  id: "VST",
  name: "Vivendo Só de Turmas",
  value: 49.9,
  currency: "BRL",
} as const;

export const LOGO = "/lp/vst/logo.svg";
