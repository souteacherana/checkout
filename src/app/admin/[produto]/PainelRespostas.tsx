"use client";

import { useMemo, useState } from "react";
import { Download, Search } from "lucide-react";
import { dataBR, horaBR } from "@/lib/datas";
import type { MentoriaRespostaRow } from "@/lib/database.types";

/** Quantas linhas a tabela desenha. A exportação leva todas as filtradas. */
const LIMITE_DA_TABELA = 200;

const SEM_ORIGEM = "(sem UTM)";

/** Dia de Brasília como "AAAA-MM-DD". */
const chaveDoDia = (data: Date | string) =>
  new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "America/Sao_Paulo",
  }).format(new Date(data));

/** 67912345678 → (67) 91234-5678. */
function formatarTelefone(digitos: string) {
  const d = digitos.startsWith("55") && digitos.length > 11 ? digitos.slice(2) : digitos;
  if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  if (d.length === 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return digitos;
}

/** Número pro wa.me: 10 ou 11 dígitos são brasileiros sem o 55. */
const linkWhatsApp = (digitos: string) =>
  `https://wa.me/${digitos.length <= 11 ? `55${digitos}` : digitos}`;

const linkInstagram = (usuario: string) => `https://instagram.com/${usuario.replace(/^@/, "")}`;

/**
 * As respostas vêm de um formulário público: um valor começando com "=" viraria
 * fórmula ao abrir no Excel. O apóstrofo faz o Excel tratar como texto.
 */
const celula = (valor: string | null | undefined) => {
  const texto = valor ?? "";
  const seguro = /^[=+\-@\t\r]/.test(texto) ? `'${texto}` : texto;
  return /[;"\n]/.test(seguro) ? `"${seguro.replace(/"/g, '""')}"` : seguro;
};

function exportarCsv(linhas: MentoriaRespostaRow[], slug: string) {
  const corpo = linhas.map((r) =>
    [
      dataBR(r.created_at),
      horaBR(r.created_at),
      celula(r.nome),
      // Os dígitos vão como texto pra o Excel não virar notação científica.
      celula(formatarTelefone(r.telefone)),
      // O @ do início é o do Instagram, não uma fórmula: mantém sem apóstrofo.
      r.instagram.replace(/[^\w.@]/g, ""),
      celula(r.num_alunos),
      celula(r.faturamento),
      celula(r.carga_horaria),
      celula(r.utm_source),
      celula(r.utm_medium),
      celula(r.utm_campaign),
      celula(r.utm_content),
      celula(r.utm_term),
    ].join(";")
  );
  const cabecalho =
    "Data;Hora;Nome;Telefone;Instagram;Nº de alunos;Faturamento;Carga horária;UTM Source;UTM Medium;UTM Campaign;UTM Content;UTM Term";
  // O BOM faz o Excel reconhecer os acentos, e ";" é o separador do Excel pt-BR.
  const arquivo = new Blob([`﻿${[cabecalho, ...corpo].join("\n")}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(arquivo);
  const link = document.createElement("a");
  link.href = url;
  link.download = `Respostas_${slug}_${chaveDoDia(new Date())}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

/** Tabela das respostas do formulário da VSL (já filtradas pelo período). */
export default function PainelRespostas({ slug, respostas }: { slug: string; respostas: MentoriaRespostaRow[] }) {
  const [busca, setBusca] = useState("");

  const filtradas = useMemo(() => {
    const q = busca.trim().toLowerCase();
    const digitos = q.replace(/\D/g, "");
    if (!q) return respostas;
    return respostas.filter(
      (r) =>
        [r.nome, r.instagram, r.num_alunos, r.faturamento, r.carga_horaria].some((c) => c.toLowerCase().includes(q)) ||
        (digitos.length >= 3 && r.telefone.includes(digitos))
    );
  }, [respostas, busca]);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-100 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wide">Respostas do formulário</h2>
          <p className="text-xs text-gray-400 mt-0.5">Quem enviou o formulário do botão do pitch</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 flex-1 justify-end min-w-[260px]">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar por nome, Instagram ou telefone"
              className="w-full border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-sm text-gray-900 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => exportarCsv(filtradas, slug)}
            disabled={filtradas.length === 0}
            className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-300 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
          >
            <Download size={16} /> Exportar CSV ({filtradas.length})
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-xs uppercase text-gray-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Data</th>
              <th className="px-4 py-3 font-semibold">Nome</th>
              <th className="px-4 py-3 font-semibold">Telefone</th>
              <th className="px-4 py-3 font-semibold">Instagram</th>
              <th className="px-4 py-3 font-semibold">Alunos</th>
              <th className="px-4 py-3 font-semibold">Faturamento</th>
              <th className="px-4 py-3 font-semibold">Carga horária</th>
              <th className="px-4 py-3 font-semibold">Origem</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-gray-700">
            {filtradas.slice(0, LIMITE_DA_TABELA).map((r) => (
              <tr key={r.id}>
                <td className="px-4 py-3 whitespace-nowrap">{dataBR(r.created_at)} {horaBR(r.created_at)}</td>
                <td className="px-4 py-3 font-medium text-gray-900">{r.nome}</td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <a href={linkWhatsApp(r.telefone)} target="_blank" rel="noopener noreferrer" className="text-emerald-700 font-medium hover:underline">
                    {formatarTelefone(r.telefone)}
                  </a>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <a href={linkInstagram(r.instagram)} target="_blank" rel="noopener noreferrer" className="text-emerald-700 font-medium hover:underline">
                    {r.instagram}
                  </a>
                </td>
                <td className="px-4 py-3">{r.num_alunos}</td>
                <td className="px-4 py-3">{r.faturamento}</td>
                <td className="px-4 py-3">{r.carga_horaria}</td>
                <td className="px-4 py-3">{r.utm_source || SEM_ORIGEM}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtradas.length === 0 && <p className="p-8 text-center text-sm text-gray-400">Nenhuma resposta no período.</p>}
      </div>
      {filtradas.length > LIMITE_DA_TABELA && (
        <p className="p-3 text-center text-xs text-gray-500 border-t border-gray-100">
          Mostrando as {LIMITE_DA_TABELA} mais recentes de {filtradas.length}. O CSV traz todas.
        </p>
      )}
    </div>
  );
}
