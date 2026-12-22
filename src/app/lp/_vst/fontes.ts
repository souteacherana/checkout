import { Inter_Tight } from "next/font/google";

// Declarada aqui, e não no layout raiz, pra só carregar nas páginas do VST.
export const interTight = Inter_Tight({ variable: "--font-inter-tight", subsets: ["latin"] });
