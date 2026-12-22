import type { Metadata } from "next";
import { interTight } from "../_vst/fontes";
import { PLAYER_ORIGIN } from "./_lib/vsl";
import "../_vst/vst.css";

export const metadata: Metadata = {
  // O título de aba do vst10.html (a copy não define um).
  title: "Workshop Vivendo só de Turmas · Teacher Ana",
  description: "Aprenda a faturar R$ 10k/mês dando apenas 10h de aula por semana!",
  // Público em riseeducacao.com.br/vstvsl (rewrite do proxy).
  alternates: { canonical: "https://www.riseeducacao.com.br/vstvsl" },
};

/**
 * Layout da VSL do VST. Sem <html>/<body>, que são do layout raiz (Pixel,
 * GTM e PageView já vêm de lá).
 */
export default function VstVslLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      {/* O player é o elemento principal da dobra: abre a conexão já. */}
      <link rel="preconnect" href={PLAYER_ORIGIN} />
      <link rel="preconnect" href="https://player.pandavideo.com.br" />
      <div className={interTight.variable}>{children}</div>
    </>
  );
}
