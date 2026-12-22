/**
 * Configuração da VSL do Vivendo Só de Turmas (riseeducacao.com.br/vstvsl).
 */

/** ID do vídeo no Panda (o `v=` do link de embed). */
export const VIDEO_ID: string = "c6c6e634-bafb-4d54-b151-be95b90e93bb";

/** O iframe precisa do prefixo "panda-" no id. */
export const IFRAME_ID = `panda-${VIDEO_ID || "vst"}`;
export const PLAYER_ORIGIN = "https://player-vz-d89c3f63-7b0.tv.pandavideo.com.br";
export const PLAYER_SRC = `${PLAYER_ORIGIN}/embed/?v=${VIDEO_ID}`;

/**
 * Segundo do vídeo em que o botão de compra aparece: 11:05 (de 11:30), quando
 * a Ana faz o convite ("Vem comigo no dia 23 de janeiro...").
 */
export const SEGUNDO_DO_PITCH = 11 * 60 + 5;
