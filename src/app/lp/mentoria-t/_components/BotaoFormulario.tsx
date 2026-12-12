"use client";

import FormularioMentoria from "../../_mentoria/FormularioMentoria";
import { CAMPANHA, medir, utms } from "../_lib/medir";

/**
 * Botão do pitch: abre o formulário da equipe, dentro da própria página.
 *
 * O clique entra no funil da VSL; o Lead da Meta sai no envio do formulário
 * (ver _mentoria/FormularioMentoria).
 */
export default function BotaoFormulario() {
  return <FormularioMentoria campanha={CAMPANHA} utms={utms} aoAbrir={() => medir("clique")} />;
}
