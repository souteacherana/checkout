import PandaVsl from "./_components/PandaVsl";
import BotaoFormulario from "./_components/BotaoFormulario";

/**
 * VSL da Mentoria: headline, vídeo e, a partir do pitch, o botão que abre o formulário.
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
        <PandaVsl oferta={<BotaoFormulario />} />
      </div>
      {/*
        Captura de UTMs do Panda (Analytics > UTM). Vai no HTML pra já estar
        escutando quando o player avisar PANDA_READY.
      */}
      <script async src="https://player.pandavideo.com.br/embed.js" />
    </main>
  );
}
