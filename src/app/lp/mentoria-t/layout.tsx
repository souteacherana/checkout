import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { PLAYER_ORIGIN } from "./_lib/vsl";
import "./mentoria.css";
import "../_mentoria/formulario.css";

// Itálico extra-negrito (800) é o destaque dourado dos criativos.
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Mentoria",
  description: "Assista ao vídeo e conheça a Mentoria.",
  // Público em riseeducacao.com.br/mentoria-t (rewrite do proxy).
  alternates: { canonical: "https://www.riseeducacao.com.br/mentoria-t" },
};

/**
 * Layout da VSL. Sem <html>/<body>, que são do layout raiz; todo o CSS fica
 * em .lp-mentoria.
 *
 * Pixel da Meta, GTM e Contentsquare já vêm do layout raiz, então não entram
 * aqui.
 */
export default function MentoriaLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      {/* O player é o elemento principal da dobra: abre a conexão já. */}
      <link rel="preconnect" href={PLAYER_ORIGIN} />
      <link rel="preconnect" href="https://player.pandavideo.com.br" />
      <div className={`lp-mentoria ${montserrat.variable}`}>{children}</div>
    </>
  );
}
