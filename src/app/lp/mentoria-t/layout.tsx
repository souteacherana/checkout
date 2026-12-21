import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { PLAYER_ORIGIN } from "./_lib/vsl";
import "../_mentoria/landing.css";
import "../_mentoria/formulario.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Mentoria Partiu 10k",
  description: "Estruture, venda e escale as suas aulas particulares de idiomas com a Teacher Ana de Araújo.",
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
