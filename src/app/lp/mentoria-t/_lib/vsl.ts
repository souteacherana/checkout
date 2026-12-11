/**
 * Configuração da VSL da Mentoria (riseeducacao.com.br/mentoria-t).
 */

/**
 * ID do vídeo no Panda (o `v=` do link de embed). Se ficar vazio, a página
 * mostra um aviso no lugar do player.
 */
export const VIDEO_ID: string = "c420f5fb-e73d-4b56-b4ed-98bdd397b4f5";

/** O iframe precisa do prefixo "panda-" no id. */
export const IFRAME_ID = `panda-${VIDEO_ID || "mentoria-t"}`;
export const PLAYER_ORIGIN = "https://player-vz-d89c3f63-7b0.tv.pandavideo.com.br";
export const PLAYER_SRC = `${PLAYER_ORIGIN}/embed/?v=${VIDEO_ID}`;

/** Segundo do vídeo em que o botão aparece: 12min06s. */
export const SEGUNDO_DO_PITCH = 13 * 60 + 3;

/** Número da equipe, com DDI e DDD, só dígitos. */
const WHATSAPP = "556791286394";

/**
 * Mensagem que já vem escrita no WhatsApp. É o mesmo número da campanha da
 * Black, então precisa citar a Mentoria pra equipe saber de onde a pessoa veio.
 */
const MENSAGEM = "Olá, teacher! Quero entender se a Mentoria (T) é pra mim.";

export const WHATSAPP_URL = `https://api.whatsapp.com/send/?phone=${WHATSAPP}&text=${encodeURIComponent(MENSAGEM)}&type=phone_number&app_absent=0`;
