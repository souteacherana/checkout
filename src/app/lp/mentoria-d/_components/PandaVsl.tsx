"use client";

import { useEffect, useState, type ReactNode } from "react";
import { IFRAME_ID, PLAYER_SRC, SEGUNDO_DO_PITCH, VIDEO_ID } from "../_lib/vsl";
import { medir } from "../_lib/medir";

const API_PANDA = "https://player.pandavideo.com.br/api.v2.js";
const CHAVE_JA_VIU = `vsl_pitch_visto_${IFRAME_ID}`;

type EventoPanda = { message?: string; currentTime?: number; isMutedIndicator?: boolean };

/**
 * Player da VSL + o bloco que só aparece no pitch. Mesma lógica da VSL da Black
 * (lp/blackdateacher): o tempo vem do próprio player (`panda_timeupdate`), o
 * autoplay mudo é ignorado e, uma vez revelado, o botão não some mais.
 *
 * Os tipos de window.PandaPlayer são declarados lá.
 */
export default function PandaVsl({ oferta }: { oferta: ReactNode }) {
  const [revelado, setRevelado] = useState(false);

  useEffect(() => {
    medir("acesso");
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (localStorage.getItem(CHAVE_JA_VIU)) setRevelado(true);
    } catch {
      // Navegação privada sem localStorage: só não lembra entre visitas.
    }

    if (!VIDEO_ID) return;

    if (!document.querySelector(`script[src='${API_PANDA}']`)) {
      const script = document.createElement("script");
      script.src = API_PANDA;
      script.async = true;
      document.head.appendChild(script);
    }

    let ativo = true;
    const iniciar = () => {
      if (!window.PandaPlayer) return;
      const player = new window.PandaPlayer(IFRAME_ID, {
        onReady() {
          player.onEvent((e: EventoPanda) => {
            if (!ativo || e.message !== "panda_timeupdate" || e.isMutedIndicator) return;
            // Primeiro tempo com som = a pessoa deu play de verdade.
            medir("play");
            if ((e.currentTime ?? 0) >= SEGUNDO_DO_PITCH) {
              medir("pitch");
              setRevelado(true);
              try {
                localStorage.setItem(CHAVE_JA_VIU, "1");
              } catch {}
            }
          });
        },
      });
    };
    // A fila `pandascripttag` só é lida quando a API carrega. Se ela já
    // carregou (navegação interna), inicia direto.
    if (window.PandaPlayer) {
      iniciar();
    } else {
      window.pandascripttag = window.pandascripttag || [];
      window.pandascripttag.push(iniciar);
    }

    return () => {
      ativo = false;
    };
  }, []);

  // Os botões do resto da landing e a barra fixa aparecem junto com o do pitch.
  useEffect(() => {
    if (!revelado) return;
    document.documentElement.dataset.pitch = "1";
    return () => {
      delete document.documentElement.dataset.pitch;
    };
  }, [revelado]);

  return (
    <>
      <div className="vsl-moldura">
        <div className="vsl-player">
          {VIDEO_ID ? (
            <iframe
              id={IFRAME_ID}
              src={PLAYER_SRC}
              title="Vídeo da Mentoria"
              allow="accelerometer;gyroscope;autoplay;encrypted-media;picture-in-picture"
              allowFullScreen
              // O React sabe renderizar fetchPriority, mas o tipo dele não prevê
              // o atributo em iframe.
              {...({ fetchPriority: "high" } as object)}
            />
          ) : (
            <p className="vsl-em-breve">Vídeo em breve</p>
          )}
        </div>
      </div>
      <div className="lp-acao">
        {revelado ? (
          <div className="vsl-oferta">{oferta}</div>
        ) : (
          <p className="vsl-apoio">Assista até o final para liberar a sua aplicação.</p>
        )}
      </div>
    </>
  );
}
