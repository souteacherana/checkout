"use client";

import { useEffect } from "react";

/** Evento que o FormularioMentoria escuta para abrir a janela. */
export const ABRIR_FORMULARIO = "mentoria:abrir-formulario";

/**
 * O que a landing precisa de JavaScript: botões das seções, barra de progresso,
 * entrada ao rolar e barra fixa do celular. Sem isto a página continua inteira
 * e legível.
 */
export default function Acabamento() {
  useEffect(() => {
    const raiz = document.querySelector<HTMLElement>(".lp-mentoria");
    if (!raiz) return;
    const desfazer: (() => void)[] = [];

    const aoClicar = (e: Event) => {
      if ((e.target as Element).closest("[data-abrir-formulario]")) {
        window.dispatchEvent(new Event(ABRIR_FORMULARIO));
      }
    };
    raiz.addEventListener("click", aoClicar);
    desfazer.push(() => raiz.removeEventListener("click", aoClicar));

    if ("IntersectionObserver" in window) {
      const calmo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!calmo) {
        const entrada = new IntersectionObserver(
          (itens) =>
            itens.forEach((i) => {
              if (!i.isIntersecting) return;
              i.target.classList.add("in");
              entrada.unobserve(i.target);
            }),
          { rootMargin: "0px 0px -8% 0px" }
        );
        raiz.classList.add("animar");
        raiz.querySelectorAll(".surge").forEach((el) => entrada.observe(el));
        desfazer.push(() => {
          entrada.disconnect();
          raiz.classList.remove("animar");
        });
      }

      // Barra fixa: depois do pitch, quando nenhum outro botão está na tela.
      const barra = raiz.querySelector(".lp-barra");
      const naTela = new Set<Element>();
      const atualizarBarra = () =>
        barra?.classList.toggle("on", !!document.documentElement.dataset.pitch && naTela.size === 0);
      const botoes = new IntersectionObserver((itens) => {
        itens.forEach((i) => (i.isIntersecting ? naTela.add(i.target) : naTela.delete(i.target)));
        atualizarBarra();
      });
      raiz.querySelectorAll(".lp-acao, .lp-cta").forEach((el) => botoes.observe(el));
      const pitch = new MutationObserver(atualizarBarra);
      pitch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-pitch"] });
      desfazer.push(() => {
        botoes.disconnect();
        pitch.disconnect();
      });
    }

    const progresso = raiz.querySelector<HTMLElement>(".lp-progresso");
    const rolar = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (progresso) progresso.style.transform = `scaleX(${total > 0 ? window.scrollY / total : 0})`;
    };
    window.addEventListener("scroll", rolar, { passive: true });
    rolar();
    desfazer.push(() => window.removeEventListener("scroll", rolar));

    // Carrossel de depoimentos: barra de progresso e setas.
    const trilho = raiz.querySelector<HTMLElement>(".lp-trilho");
    const indicador = raiz.querySelector<HTMLElement>(".lp-barra-trilho i");
    if (trilho && indicador) {
      const medirTrilho = () => {
        const visivel = trilho.clientWidth / trilho.scrollWidth;
        const resto = trilho.scrollWidth - trilho.clientWidth;
        const andou = resto > 0 ? trilho.scrollLeft / resto : 0;
        indicador.style.width = `${visivel * 100}%`;
        indicador.style.transform = `translateX(${andou * ((1 - visivel) / visivel) * 100}%)`;
      };
      const calmo = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const aoSeta = (e: Event) => {
        const seta = (e.target as Element).closest<HTMLElement>("[data-seta]");
        const card = trilho.firstElementChild;
        if (!seta || !card) return;
        const passo = card.getBoundingClientRect().width + 14;
        trilho.scrollBy({ left: passo * Number(seta.dataset.seta), behavior: calmo() ? "auto" : "smooth" });
      };
      trilho.addEventListener("scroll", medirTrilho, { passive: true });
      window.addEventListener("resize", medirTrilho);
      raiz.addEventListener("click", aoSeta);
      medirTrilho();
      // As imagens chegam depois e mudam a largura total.
      const aoCarregar = () => medirTrilho();
      trilho.querySelectorAll("img").forEach((img) => img.addEventListener("load", aoCarregar));
      desfazer.push(() => {
        trilho.removeEventListener("scroll", medirTrilho);
        window.removeEventListener("resize", medirTrilho);
        raiz.removeEventListener("click", aoSeta);
        trilho.querySelectorAll("img").forEach((img) => img.removeEventListener("load", aoCarregar));
      });
    }

    return () => desfazer.forEach((f) => f());
  }, []);

  return null;
}
