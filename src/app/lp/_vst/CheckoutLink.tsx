"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { CHECKOUT_URL, PRODUCT } from "./config";
import { track } from "@/lib/pixel";
import { medir } from "./medir";

/** A query da visita não muda enquanto a página está aberta: nunca notifica. */
const naoAssina = () => () => {};
const queryNoCliente = () => window.location.search;
const queryNoServidor = () => "";

type Props = {
  children: ReactNode;
  className?: string;
  /** Identifica qual botão gerou o clique nos relatórios da Meta. */
  location: string;
  /** Na VSL, o clique também entra no funil (acesso → play → pitch → clique). */
  vsl?: boolean;
};

/**
 * Botão de compra, no mesmo molde do TNP (lp/tnp/_components/CheckoutLink):
 * leva ao checkout próprio repassando a query da visita (UTMs, fbclid,
 * gclid), que se perderia na troca de domínio, e registra InitiateCheckout no
 * Pixel e na CAPI, sem dado pessoal.
 */
export default function CheckoutLink({ children, className, location, vsl }: Props) {
  const query = useSyncExternalStore(naoAssina, queryNoCliente, queryNoServidor).slice(1);
  const href = query ? `${CHECKOUT_URL}?${query}` : CHECKOUT_URL;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => {
        if (vsl) medir("clique");
        track("InitiateCheckout", {
          content_ids: PRODUCT.id,
          content_name: PRODUCT.name,
          content_type: "product",
          value: PRODUCT.value,
          currency: PRODUCT.currency,
          cta_location: location,
        });
      }}
    >
      {children}
    </a>
  );
}
