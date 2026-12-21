import Landing from "../_mentoria/Landing";
import PandaVsl from "./_components/PandaVsl";
import BotaoFormulario from "./_components/BotaoFormulario";

export default function MentoriaVsl() {
  return (
    <>
      <Landing
        chamada="O seu plano para chegar aos"
        destaque="R$ 10 mil"
        video={<PandaVsl oferta={<BotaoFormulario />} />}
      />
      {/*
        Captura de UTMs do Panda (Analytics > UTM). Vai no HTML pra já estar
        escutando quando o player avisar PANDA_READY.
      */}
      <script async src="https://player.pandavideo.com.br/embed.js" />
    </>
  );
}
