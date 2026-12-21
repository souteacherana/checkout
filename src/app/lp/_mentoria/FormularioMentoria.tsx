"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { newEventId } from "@/lib/pixel";
import { ABRIR_FORMULARIO } from "./Acabamento";

/**
 * Botão do pitch + formulário em janela, usados pelas três VSLs da Mentoria
 * (mentoria-d, mentoria-t e mentoria-u).
 *
 * O envio vai pra /api/mentoria-formulario. A conversão é o envio: o Lead sai
 * pelo navegador (Pixel) e pelo servidor (Conversions API, com telefone e nome),
 * com o mesmo eventId, uma vez por pessoa. Quem reenvia o mesmo telefone só
 * atualiza as respostas (a rota devolve `novo: false`).
 */

type Props = {
  /** Slug da página: mentoria-d, mentoria-t ou mentoria-u. */
  campanha: string;
  /** UTMs guardadas pela página (cada uma tem a sua chave de sessão). */
  utms: () => Record<string, string>;
  /** Avisa o funil da VSL que a pessoa clicou no botão. */
  aoAbrir: () => void;
};

type Campos = {
  nome: string;
  telefone: string;
  instagram: string;
  num_alunos: string;
  faturamento: string;
  carga_horaria: string;
};

const VAZIO: Campos = {
  nome: "",
  telefone: "",
  instagram: "",
  num_alunos: "",
  faturamento: "",
  carga_horaria: "",
};

/** (67) 91234-5678 enquanto digita; aceita o +55 colado. */
function mascaraTelefone(valor: string) {
  let d = valor.replace(/\D/g, "");
  if (d.startsWith("55") && d.length > 11) d = d.slice(2);
  d = d.slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

export default function FormularioMentoria({ campanha, utms, aoAbrir }: Props) {
  const janela = useRef<HTMLDialogElement>(null);
  const [campos, setCampos] = useState<Campos>(VAZIO);
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  // O mesmo id vai pro Pixel e pro servidor, pra Meta contar um Lead só.
  const eventId = useRef(newEventId());

  // O fundo não rola enquanto a janela está aberta.
  useEffect(() => {
    const el = janela.current;
    if (!el) return;
    const aoFechar = () => {
      document.body.style.overflow = "";
    };
    el.addEventListener("close", aoFechar);
    return () => {
      el.removeEventListener("close", aoFechar);
      document.body.style.overflow = "";
    };
  }, []);

  const abrir = () => {
    aoAbrir();
    document.body.style.overflow = "hidden";
    janela.current?.showModal();
  };

  // Os botões das seções e da barra fixa pedem a abertura por este evento.
  const abrirRef = useRef(abrir);
  useEffect(() => {
    abrirRef.current = abrir;
  });
  useEffect(() => {
    const aoPedir = () => abrirRef.current();
    window.addEventListener(ABRIR_FORMULARIO, aoPedir);
    return () => window.removeEventListener(ABRIR_FORMULARIO, aoPedir);
  }, []);

  const definir = (campo: keyof Campos) => (e: { target: { value: string } }) =>
    setCampos((atual) => ({
      ...atual,
      [campo]: campo === "telefone" ? mascaraTelefone(e.target.value) : e.target.value,
    }));

  const enviar = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (enviando) return;
    setEnviando(true);
    setErro(null);
    try {
      const resposta = await fetch("/api/mentoria-formulario", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...campos,
          campanha,
          ...utms(),
          eventId: eventId.current,
          eventSourceUrl: window.location.href,
          // Campo invisível: só robô preenche.
          site: new FormData(e.currentTarget).get("site") ?? "",
        }),
      });
      const corpo = await resposta.json().catch(() => null);
      if (!resposta.ok) {
        setErro(corpo?.erro ?? "Não foi possível enviar. Tente de novo.");
        return;
      }
      if (corpo?.novo) {
        window.fbq?.("track", "Lead", { content_name: "Mentoria" }, { eventID: eventId.current });
      }
      setEnviado(true);
    } catch {
      setErro("Sem conexão. Confira sua internet e tente de novo.");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <>
      <button type="button" className="botao-oferta" onClick={abrir}>
        Quero entrar na Partiu 10k
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
        </svg>
      </button>

      <dialog ref={janela} className="mf-janela" aria-labelledby={`mf-titulo-${campanha}`}>
        <button type="button" className="mf-fechar" aria-label="Fechar" onClick={() => janela.current?.close()}>
          ×
        </button>

        {enviado ? (
          <div className="mf-pronto" role="status">
            <span className="mf-selo" aria-hidden="true">✓</span>
            <h2 id={`mf-titulo-${campanha}`}>Aplicação recebida!</h2>
            <p>O nosso time vai entrar em contato com você.</p>
            <button type="button" className="mf-enviar" onClick={() => janela.current?.close()}>
              Fechar
            </button>
          </div>
        ) : (
          <form onSubmit={enviar} noValidate={false}>
            <h2 id={`mf-titulo-${campanha}`}>Sua aplicação para a Partiu 10k</h2>
            <p className="mf-intro">É rapidinho. Depois, o nosso time entra em contato com você.</p>

            <label>
              Nome
              <input type="text" name="nome" autoComplete="name" required maxLength={120} value={campos.nome} onChange={definir("nome")} />
            </label>
            <label>
              Telefone (com DDD)
              <input type="tel" name="telefone" autoComplete="tel" inputMode="tel" required placeholder="(00) 00000-0000" value={campos.telefone} onChange={definir("telefone")} />
            </label>
            <label>
              Instagram
              <input type="text" name="instagram" autoComplete="off" autoCapitalize="none" required maxLength={120} placeholder="@seuperfil" value={campos.instagram} onChange={definir("instagram")} />
            </label>
            <label>
              Quantos alunos você tem hoje?
              <input type="text" name="num_alunos" inputMode="numeric" autoComplete="off" required maxLength={60} placeholder="Ex.: 25" value={campos.num_alunos} onChange={definir("num_alunos")} />
            </label>
            <label>
              Faturamento mensal com aulas
              <input type="text" name="faturamento" autoComplete="off" required maxLength={80} placeholder="Ex.: R$ 5.000 por mês" value={campos.faturamento} onChange={definir("faturamento")} />
            </label>
            <label>
              Carga horária semanal
              <input type="text" name="carga_horaria" autoComplete="off" required maxLength={80} placeholder="Ex.: 20 horas por semana" value={campos.carga_horaria} onChange={definir("carga_horaria")} />
            </label>

            {/* Armadilha pra robô: invisível e fora da ordem de tabulação. */}
            <input type="text" name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" className="mf-armadilha" />

            {erro && (
              <p className="mf-erro" role="alert">
                {erro}
              </p>
            )}
            <button type="submit" className="mf-enviar" disabled={enviando}>
              {enviando ? "Enviando..." : "Enviar minha aplicação"}
            </button>
          </form>
        )}
      </dialog>
    </>
  );
}
