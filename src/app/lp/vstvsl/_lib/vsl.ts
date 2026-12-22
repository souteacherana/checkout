/**
 * Configuração da VSL do Vivendo Só de Turmas (riseeducacao.com.br/vstvsl).
 */

/**
 * ID do vídeo no Panda (o `v=` do link de embed).
 *
 * PENDENTE: o vídeo ainda não existe. Vazio, a página mostra a moldura do
 * player sem vídeo e os botões aparecem direto (sem vídeo não há pitch pra
 * esperar). Preencher junto com SEGUNDO_DO_PITCH.
 */
export const VIDEO_ID: string = "";

/** O iframe precisa do prefixo "panda-" no id. */
export const IFRAME_ID = `panda-${VIDEO_ID || "vst"}`;
export const PLAYER_ORIGIN = "https://player-vz-d89c3f63-7b0.tv.pandavideo.com.br";
export const PLAYER_SRC = `${PLAYER_ORIGIN}/embed/?v=${VIDEO_ID}`;

/**
 * Segundo do vídeo em que o botão de compra aparece.
 *
 * PENDENTE: trocar pelo momento do pitch quando o vídeo chegar.
 */
export const SEGUNDO_DO_PITCH = 0;
