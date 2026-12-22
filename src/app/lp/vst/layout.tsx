import type { Metadata } from "next";
import { interTight } from "../_vst/fontes";
import "../_vst/vst.css";

export const metadata: Metadata = {
  // O título de aba do vst10.html (a copy não define um).
  title: "Workshop Vivendo só de Turmas · Teacher Ana",
  description: "Aprenda a faturar R$ 10k/mês dando apenas 10h de aula por semana!",
  // Público em riseeducacao.com.br/vst (rewrite do proxy).
  alternates: { canonical: "https://www.riseeducacao.com.br/vst" },
};

/**
 * Layout da landing do VST. Sem <html>/<body>, que são do layout raiz (que
 * também já carrega o Pixel da Meta e dispara o PageView).
 */
export default function VstLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className={interTight.variable}>{children}</div>;
}
