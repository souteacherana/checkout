import PandaVsl from "./_components/PandaVsl";
import BotaoWhatsApp from "./_components/BotaoWhatsApp";

/**
 * VSL da Mentoria: headline, vídeo e, a partir do pitch, o botão do WhatsApp.
 *
 * A headline é provisória, até chegar o texto definitivo.
 */
export default function MentoriaVsl() {
  return (
    <main className="vsl-pagina">
      <div className="vsl-coluna">
        <h1 className="vsl-titulo">
          Assista ao vídeo e conheça a<span className="vsl-destaque">Mentoria</span>
        </h1>
        <div className="vsl-divisor" aria-hidden="true">
          <span />
        </div>
        <PandaVsl oferta={<BotaoWhatsApp />} />
      </div>
      {/*
        Captura de UTMs do Panda (Analytics > UTM). Vai no HTML pra já estar
        escutando quando o player avisar PANDA_READY.
      */}
      <script async src="https://player.pandavideo.com.br/embed.js" />
    </main>
  );
}
