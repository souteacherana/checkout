import Landing, { BotaoCompra } from "../_vst/Landing";
import PandaVsl from "./_components/PandaVsl";

/**
 * VSL do workshop Vivendo Só de Turmas (riseeducacao.com.br/vstvsl): a mesma
 * página da landing, com o vídeo no lugar da foto do hero e os botões de
 * compra liberados no pitch.
 */
export default function VstVsl() {
  return (
    <>
      <Landing
        video={
          <PandaVsl
            oferta={
              <div className="vst-cta">
                <BotaoCompra location="vsl-pitch" vsl />
              </div>
            }
          />
        }
      />
      {/*
        Captura de UTMs do Panda (Analytics > UTM). Vai no HTML pra já estar
        escutando quando o player avisar PANDA_READY.
      */}
      <script async src="https://player.pandavideo.com.br/embed.js" />
    </>
  );
}
