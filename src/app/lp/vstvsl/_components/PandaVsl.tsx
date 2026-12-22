"use client";

import { useEffect, useState, type ReactNode } from "react";
import { IFRAME_ID, PLAYER_SRC, SEGUNDO_DO_PITCH, VIDEO_ID } from "../_lib/vsl";
import { medir } from "../../_vst/medir";

const API_PANDA = "https://player.pandavideo.com.br/api.v2.js";
const CHAVE_JA_VIU = `vsl_pitch_visto_${IFRAME_ID}`;

type EventoPanda = { message?: string; currentTime?: number; isMutedIndicator?: boolean };

/**
 * Player da VSL + o botão que só aparece no pitch. Mesma lógica das VSLs da
 * Mentoria (lp/mentoria-d): o tempo vem do próprio player
 * (`panda_timeupdate`), o autoplay mudo é ignorado e, uma vez revelado, o
 * botão não some mais (nem ao voltar à página).
 *
 * Sem VIDEO_ID (vídeo ainda não entregue) não há pitch a esperar: o botão
 * aparece direto, pra página continuar vendendo.
 *
 * Os tipos de window.PandaPlayer são declarados em lp/blackdateacher.
 */
export default function PandaVsl({ oferta }: { oferta: ReactNode }) {
  const [revelado, setRevelado] = useState(!VIDEO_ID);

  useEffect(() => {
    medir("acesso");
    if (!VIDEO_ID) return;
    if (SEGUNDO_DO_PITCH <= 0 && process.env.NODE_ENV !== "production") {
      // Com o vídeo e sem o pitch marcado, o botão abriria no primeiro segundo.
      console.error("VSL do VST: VIDEO_ID preenchido, mas SEGUNDO_DO_PITCH ainda é 0 (lp/vstvsl/_lib/vsl.ts).");
    }

    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (localStorage.getItem(CHAVE_JA_VIU)) setRevelado(true);
    } catch {
      // Navegação privada sem localStorage: só não lembra entre visitas.
    }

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

  // Os botões do resto da página aparecem junto com o do pitch (vst.css).
  useEffect(() => {
    if (!revelado) return;
    document.documentElement.dataset.pitch = "1";
    return () => {
      delete document.documentElement.dataset.pitch;
    };
  }, [revelado]);

  return (
    <>
      <div className="vst-player-moldura">
        <div className="vst-player">
          {VIDEO_ID ? (
            <iframe
              id={IFRAME_ID}
              src={PLAYER_SRC}
              title="Vivendo Só de Turmas"
              allow="accelerometer;gyroscope;autoplay;encrypted-media;picture-in-picture"
              allowFullScreen
              // O React sabe renderizar fetchPriority, mas o tipo dele não prevê
              // o atributo em iframe.
              {...({ fetchPriority: "high" } as object)}
            />
          ) : (
            // Vídeo ainda não entregue: só a moldura, sem texto inventado.
            <div className="vst-player__vazio" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5.5v13l11-6.5-11-6.5Z" />
              </svg>
            </div>
          )}
        </div>
      </div>
      {revelado && <div className="vst-oferta">{oferta}</div>}
    </>
  );
}
