import Image from "next/image";
import type { ReactNode } from "react";
import Acabamento from "./Acabamento";
import { DEPOIMENTOS } from "./depoimentos";

const FOTO_ANA =
  "https://uf1zryrgsgn1eqk8.public.blob.vercel-storage.com/fotos/grande/DSC01434-drdT4xo73jDtBgTzpCPpSogFMmCagE.jpg";

const TEXTO_BOTAO = "Quero entrar na Partiu 10k";

const DORES = [
  "Os alunos novos chegam quase sempre por indicação.",
  "O faturamento cai sem você conseguir prever.",
  "Você saiu da CLT, ou quer sair, e descobriu que precisa construir um negócio.",
  "Já tentou Instagram, mensagens e calls, sem um processo por trás.",
  "Você se sente professor, não vendedor.",
];

/** Traço dos ícones (viewBox 24, linha). */
const ICONES = {
  trilha: "M4 5h11a3 3 0 0 1 3 3v11H7a3 3 0 0 1-3-3V5Zm14 3h2v11M8 9h6M8 13h6",
  aovivo: "M3 7h12v10H3zM15 10l6-3v10l-6-3M7 11h4",
  ana: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0",
  duvida: "M4 5h16v11H9l-5 4V5Zm6.5 4a1.5 1.5 0 1 1 2 1.4c-.5.2-.5.6-.5 1.1M12 13.5v.01",
  convidado: "M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM2 20a6 6 0 0 1 12 0m-2-5a6 6 0 0 1 10 5",
  clube: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v5l3 2",
  individual: "M12 3v3m0 12v3M3 12h3m12 0h3M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
  vendas: "M3 17l6-6 4 4 8-8M15 7h6v6",
} as const;

/** O que você recebe: ícone, rótulo da arte, título, etiqueta e texto. */
const ITENS: [keyof typeof ICONES, string, string, string, string][] = [
  ["trilha", "10 módulos", "Trilha de aprendizagem", "Gravado", "10 módulos gravados, com acesso imediato e material autêntico."],
  ["aovivo", "2 por mês", "Encontros ao vivo", "Ao vivo", "Dois por mês, de 2 a 3 horas, em um grupo de professores no mesmo patamar que você."],
  ["ana", "Com a Ana", "Encontro com a Ana", "Ao vivo", "Conteúdo para o seu crescimento e dúvidas direto com ela."],
  ["duvida", "Sem roteiro", "Tira-dúvidas", "Ao vivo", "Sem roteiro: a sua dúvida vira a pauta."],
  ["convidado", "Especialistas", "Convidados", "Todo mês", "Todo mês um especialista: tráfego pago, valorização profissional, imagem estratégica e mais."],
  ["clube", "No YouTube", "Clube do Meio-Dia", "Seg. a qui. · 12h15", "De segunda a quinta, às 12h15, live da Teacher Ana no YouTube."],
  ["individual", "Individual", "Acompanhamento individual", "A cada 45 dias", "A cada 45 dias, um encontro com alguém da equipe. Suas dúvidas chegam à Ana, que fala com você no WhatsApp."],
  ["vendas", "Consultoria", "Reforço em vendas e divulgação", "1 hora", "Travou nas vendas ou na divulgação? Você tem direito a uma consultoria individual de uma hora."],
];
/** Cards escuros: xadrez quando a grade tem duas colunas. */
const ITENS_ESCUROS = new Set([0, 3, 4, 7]);

const FASES: [string, string[]][] = [
  ["Estruture", ["Pilares de um Professor Valorizado", "Precificação no Sistema VHS", "Busca pela Free Friday"]],
  [
    "Divulgue e venda",
    ["Sete formas de divulgar suas aulas", "Instagram", "Reunião de Negócios", "Técnicas de Vendas", "Contrato e Retenção"],
  ],
  ["Escale", ["Como escalar seus ganhos", "Primeiros passos de um infoproduto"]],
];

/** Casos: nome, texto, "de ... para" e o valor de chegada. */
const CASOS: [string, string, string, string][] = [
  ["Gabriel Borba", "Trabalhava 35 horas na CLT. Em 6 meses, passou de R$ 13 mil e pediu demissão.", "De R$ 2 mil para", "mais de R$ 13 mil"],
  ["Teacher Emily", "Reorganizou uma escola sem estrutura em cerca de 4 meses.", "De cerca de R$ 7 mil para", "quase R$ 18 mil"],
  ["Teacher Thay", "Estruturou o Instagram, aprendeu a divulgar e fez a Smart Choice crescer.", "De quase R$ 9 mil para", "R$ 22 mil"],
];

const PERFIS: [string, string, string][] = [
  ["M4 8h16v11H4zM9 8V5h6v3", "Está na CLT", "E quer construir o próprio negócio de aulas."],
  ["M4 16h16M4 16l4-4 3 3 5-6", "Está estagnado", "Trabalha bastante e o faturamento não sai do lugar."],
  ["M4 20V10m5 10V6m5 14v-8m5 8V4", "Já fatura bem", "Mas cresceu sem estrutura."],
];

const PASSOS = [
  ["Assista ao vídeo", "O botão aparece no final."],
  ["Preencha o formulário", "É rapidinho."],
  ["Aguarde o contato", "O nosso time fala com você."],
];

const BRILHOS = [
  [8, 18, 0],
  [86, 14, -1],
  [18, 78, -2],
  [78, 70, -0.5],
  [50, 8, -1.6],
  [93, 46, -2.6],
  [4, 50, -3],
];

function Icone({ d, largura = 1.9 }: { d: string; largura?: number }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="none" stroke="currentColor" strokeWidth={largura} strokeLinecap="round" strokeLinejoin="round" d={d} />
    </svg>
  );
}

const SETA = "M5 12h14m-6-6 6 6-6 6";

/** Botão que abre o formulário. Só aparece depois do pitch (ver landing.css). */
function Cta({ texto }: { texto?: string }) {
  return (
    <div className="lp-cta">
      <button type="button" className="lp-botao" data-abrir-formulario>
        {TEXTO_BOTAO}
        <Icone d={SETA} largura={2.6} />
      </button>
      {texto && <small>{texto}</small>}
    </div>
  );
}

function Titulo({ numero, olho, children }: { numero: string; olho: string; children: ReactNode }) {
  return (
    <>
      <div className="lp-rotulo surge">
        {numero} <span>/</span> {olho}
      </div>
      <h2 className="surge">{children}</h2>
    </>
  );
}

/**
 * Landing das VSLs da Mentoria Partiu 10k: o que muda entre D, U e T é a
 * headline e o vídeo; o resto da página é este.
 */
export default function Landing({
  chamada,
  destaque,
  video,
}: {
  chamada: string;
  destaque: string;
  video: ReactNode;
}) {
  return (
    <>
      <main>
        <div className="lp-progresso" aria-hidden="true" />

        <section className="lp-noite lp-hero">
          <div className="lp-wrap">
            <div className="lp-topo">
              <span className="lp-marca">
                Mentoria <b>Partiu 10k</b>
              </span>
              <span className="lp-prova">
                <i aria-hidden="true">✓</i>
                <span>Mais de 2 mil professores já foram ajudados pela Teacher Ana</span>
              </span>
            </div>
            <h1>
              {chamada} <em>{destaque}</em>
            </h1>
            <p className="lp-lead">
              Conheça a Mentoria Partiu 10k: o passo a passo da <strong>Teacher Ana de Araújo</strong> para professores
              particulares de idiomas organizarem, divulgarem, venderem e escalarem as suas aulas.
            </p>
            {video}
            <p className="lp-dica">Dê o próximo passo. Preencha a aplicação e o nosso time entra em contato.</p>
          </div>
        </section>

        <section className="lp-creme">
          <div className="lp-estreito lp-centro">
            <Titulo numero="01" olho="Você se reconhece?">
              Ensinar bem não basta quando a agenda vive de <em>indicação</em>
            </Titulo>
            <ul className="lp-dores lp-grade">
              {DORES.map((dor, i) => (
                <li key={dor} className="surge">
                  <b>{String(i + 1).padStart(2, "0")}</b>
                  {dor}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="lp-faixa">
          <p className="surge">
            Não é falta de capacidade. <span>É falta de conhecimento sobre empreendedorismo.</span>
          </p>
        </div>

        {DEPOIMENTOS.length > 0 && (
          <section className="lp-noite">
            <div className="lp-wrap">
              <div className="lp-centro">
                <Titulo numero="02" olho="Depoimentos">
                  O que dizem os <em>teachers</em>
                </Titulo>
              </div>
              <div className="lp-trilho" role="region" aria-label="Depoimentos" tabIndex={0}>
                {DEPOIMENTOS.map((d) => (
                  <figure key={d.src} className="lp-print">
                    <Image {...d} alt={d.alt} sizes="(max-width: 699px) 80vw, 400px" />
                  </figure>
                ))}
              </div>
              <div className="lp-navegar">
                <div className="lp-barra-trilho" aria-hidden="true">
                  <i />
                </div>
                <div className="lp-setas">
                  <button type="button" data-seta="-1" aria-label="Depoimento anterior">
                    <Icone d="M19 12H5m6-6-6 6 6 6" largura={2.2} />
                  </button>
                  <button type="button" data-seta="1" aria-label="Próximo depoimento">
                    <Icone d={SETA} largura={2.2} />
                  </button>
                </div>
              </div>
              <Cta />
            </div>
          </section>
        )}

        <section className="lp-creme">
          <div className="lp-wrap">
            <div className="lp-centro">
              <Titulo numero="03" olho="O que você recebe">
                Você não vai fazer isso <em>sozinho</em>
              </Titulo>
            </div>
            <div className="lp-itens lp-grade">
              {ITENS.map(([icone, sobre, titulo, chip, texto], i) => (
                <article key={titulo} className={`lp-item surge${ITENS_ESCUROS.has(i) ? " lp-escuro" : ""}`}>
                  <div className="lp-arte">
                    <span className="lp-num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="lp-icone">
                      <Icone d={ICONES[icone]} />
                    </span>
                    <strong>
                      <small>{sobre}</small>
                      {titulo}
                    </strong>
                  </div>
                  <div className="lp-corpo">
                    <span className="lp-chip">{chip}</span>
                    <p>{texto}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="lp-noite">
          <div className="lp-wrap">
            <div className="lp-centro">
              <Titulo numero="04" olho="A trilha">
                Do preço certo à <em>escala</em>
              </Titulo>
            </div>
            <div className="lp-fases lp-grade">
              {FASES.map(([nome, modulos], i) => (
                <article key={nome} className="lp-fase surge">
                  <span>Fase {i + 1}</span>
                  <h3>{nome}</h3>
                  <ul>
                    {modulos.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="lp-creme">
          <div className="lp-wrap">
            <div className="lp-centro">
              <Titulo numero="05" olho="Casos">
                Eles aplicaram. Olha onde <em>chegaram.</em>
              </Titulo>
            </div>
            <div className="lp-casos lp-grade">
              {CASOS.map(([nome, texto, de, para]) => (
                <article key={nome} className="lp-caso surge">
                  <div className="lp-quem">
                    <span className="lp-avatar" aria-hidden="true">
                      {nome.replace("Teacher ", "")[0]}
                    </span>
                    <strong>{nome}</strong>
                  </div>
                  <p>{texto}</p>
                  <div className="lp-metrica">
                    <span>{de}</span>
                    <strong>
                      <Icone d={SETA} largura={2.4} />
                      {para}
                    </strong>
                  </div>
                </article>
              ))}
            </div>
            <div className="lp-placas surge">
              <b>60+</b>
              <span>plaquinhas de reconhecimento por aumento de faturamento.</span>
            </div>
            <Cta />
          </div>
        </section>

        <section className="lp-noite">
          <div className="lp-wrap">
            <div className="lp-garantia surge">
              <div className="lp-selo">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                    d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Z"
                  />
                  <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="m8.5 12 2.5 2.5 4.5-5" />
                </svg>
              </div>
              <div>
                <div className="lp-rotulo">
                  06 <span>/</span> Garantia
                </div>
                <h3>
                  Risco <em>zero</em>
                </h3>
                <p>
                  Se você não alcançar o seu objetivo dentro do prazo da mentoria, devolvemos o seu dinheiro. Garantia em
                  contrato.
                </p>
              </div>
            </div>

            <div className="lp-sobre">
              <figure className="lp-foto surge">
                <Image src={FOTO_ANA} alt="Teacher Ana de Araújo" fill sizes="(max-width: 899px) 320px, 340px" />
                <figcaption>
                  <b>Desde 2021</b>ajuda professores particulares de idiomas
                </figcaption>
              </figure>
              <div>
                <Titulo numero="07" olho="Quem conduz">
                  Teacher <em>Ana de Araújo</em>
                </Titulo>
                <p className="surge">
                  Mãe, esposa e empresária, Ana foi professora particular antes de tudo. Começou dando aulas em casa para
                  ficar perto das filhas, e o que era um jeito de ganhar um extra virou um negócio que cresceu e sustentou a
                  família.
                </p>
                <p className="surge">
                  No caminho, percebeu que dar uma boa aula não bastava: faltavam método, estrutura e coragem de cobrar o
                  que o trabalho valia. Desde 2021, ajuda professores particulares de idiomas a construir um negócio que não
                  dependa só de uma agenda lotada.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="lp-creme">
          <div className="lp-wrap">
            <div className="lp-centro">
              <Titulo numero="08" olho="Para quem é">
                Para teachers que querem <em>mudar</em>
              </Titulo>
            </div>
            <div className="lp-perfis lp-grade">
              {PERFIS.map(([d, nome, texto], i) => (
                <div key={nome} className={`lp-perfil surge${i === 1 ? " lp-destaque" : ""}`}>
                  <i>
                    <Icone d={d} largura={2} />
                  </i>
                  <strong>{nome}</strong>
                  <p>{texto}</p>
                </div>
              ))}
            </div>

            <div className="lp-centro" style={{ marginTop: 80 }}>
              <Titulo numero="09" olho="Próximo passo">
                Como é a <em>aplicação</em>
              </Titulo>
            </div>
            <ol className="lp-passos lp-grade">
              {PASSOS.map(([nome, texto]) => (
                <li key={nome} className="surge">
                  <div>
                    <strong>{nome}</strong>
                    <span>{texto}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="lp-creme lp-final">
          <div className="lp-cartao-final surge">
            <div className="lp-brilhos" aria-hidden="true">
              {BRILHOS.map(([x, y, atraso]) => (
                <i key={`${x}-${y}`} style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${atraso}s` }} />
              ))}
            </div>
            <span className="lp-marca">
              Mentoria <b>Partiu 10k</b>
            </span>
            <h2>
              Uma meta é um sonho com um prazo. <em>Qual é o seu?</em>
            </h2>
            <p className="lp-lead">Mais de 2 mil professores já foram ajudados pela Teacher Ana. O próximo pode ser você.</p>
            <p className="lp-apoio lp-antes">Assista até o final para liberar a sua aplicação.</p>
            <Cta texto="Preencha a aplicação e o nosso time entra em contato com você." />
          </div>
        </section>
      </main>

      <footer className="lp-rodape">Teacher Ana de Araújo · Mentoria Partiu 10k</footer>

      <div className="lp-barra">
        <button type="button" className="lp-botao" data-abrir-formulario>
          {TEXTO_BOTAO}
          <Icone d={SETA} largura={2.6} />
        </button>
      </div>
      <Acabamento />
    </>
  );
}
