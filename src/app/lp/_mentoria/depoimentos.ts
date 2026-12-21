/**
 * Prints de depoimentos das páginas da Mentoria (D, U e T).
 *
 * Enquanto a lista estiver vazia, a seção não aparece. Para publicar: coloque os
 * arquivos em public/lp/mentoria/depoimentos/ e adicione uma linha por print,
 * com o tamanho real da imagem em pixels.
 *
 *   { src: "/lp/mentoria/depoimentos/nome.webp", width: 1080, height: 1920, alt: "Depoimento de Nome" },
 */
export const DEPOIMENTOS: { src: string; width: number; height: number; alt: string }[] = [
  { src: "/lp/mentoria/depoimentos/evelyn-lisboa.webp", width: 720, height: 1331, alt: "Depoimento de Evelyn Lisboa" },
  { src: "/lp/mentoria/depoimentos/ana-tereza.webp", width: 720, height: 809, alt: "Depoimento de Ana Tereza" },
  { src: "/lp/mentoria/depoimentos/ruan-lisboa.webp", width: 720, height: 766, alt: "Depoimento de Ruan Lisboa" },
  { src: "/lp/mentoria/depoimentos/paty-hayne.webp", width: 720, height: 1350, alt: "Depoimento de Paty Hayne" },
  { src: "/lp/mentoria/depoimentos/mariana-zanelli.webp", width: 720, height: 638, alt: "Depoimento de Mariana Zanelli" },
  { src: "/lp/mentoria/depoimentos/mariangela-carvalho.webp", width: 720, height: 427, alt: "Depoimento de Mariângela de Carvalho" },
  { src: "/lp/mentoria/depoimentos/youshine.webp", width: 720, height: 704, alt: "Depoimento de Youshine English" },
];
