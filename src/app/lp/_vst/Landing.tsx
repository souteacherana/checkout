import Image from "next/image";
import type { ReactNode } from "react";
import CheckoutLink from "./CheckoutLink";
import { LOGO } from "./config";

/**
 * Página do workshop Vivendo Só de Turmas, usada pela landing (/vst) e pela
 * VSL (/vstvsl).
 *
 * O TEXTO É O DA COPY (VST – Copy.docx), sem edição. Só entra aqui o que está
 * na copy: o que existia no vst10.html e não foi para a copy ficou de fora.
 * Única correção: "ao invés 30h" → "ao invés de 30h" (item 02).
 *
 * Fora da copy, só o texto do botão ("Quero participar", o mesmo do
 * vst10.html), que a copy não define.
 *
 * "Quem é a Teacher Ana?" também não vem do docx: foi pedida depois, e o texto
 * é o das páginas /black e /pht, palavra por palavra, mais o parágrafo final
 * (Rise Educação, 2 mil professores e Imersão Rise), pedido para esta página.
 *
 * O desenho segue a página de referência da campanha
 * (comunicadoresmagneticos.com.br/downsell-vnds-cm-c07/v1), sem nada
 * natalino: hero de foto inteira, papel quadriculado alternando com seções
 * escuras, destaque em degradê, cards com foto e número e um cartão grande no
 * fim. As cores são as do VST (navy, azul, creme e o dourado no botão).
 *
 * Com `video` (a VSL), o hero troca a foto pelo player e os botões do resto
 * da página só aparecem depois do pitch (ver vst.css, html[data-pitch]).
 */

/** Galeria de fotos no Vercel Blob (host liberado no next.config.ts). */
const FOTOS = "https://uf1zryrgsgn1eqk8.public.blob.vercel-storage.com/fotos/grande";
const FOTO_CRENCAS = `${FOTOS}/2024D2-107-oeTbjZmEFlEDbBo5NBuEnJdOy8UYyr.jpg`;

const FOTO_BIO = `${FOTOS}/DSC09545-1DYlzR5rM0Gx9Thsnz4teKxcIhHMih.jpg`;

/** Os 5 passos da copy, em título + descrição, cada um com a sua foto. */
const PASSOS: { titulo: string; descricao: string; foto: string; foco: string }[] = [
  {
    titulo: "Atrair",
    descricao: "leads qualificados e dispostos a entrar nas suas turmas",
    foto: `${FOTOS}/2025D1-6940-rZFPxTttN7OECI7W5ksXqrQwmW7wtQ.jpg`,
    foco: "50% 40%",
  },
  {
    titulo: "Estruturar",
    descricao: "e precificar corretamente suas turmas para garantir alto lucro",
    foto: "/lp/vst/passo-estruturar.webp",
    foco: "50% 40%",
  },
  {
    titulo: "Vender",
    descricao: "turmas sem ouvir objeções e sem perder alunos no processo",
    foto: `${FOTOS}/DSC09562-diILgSqNVbaXgrfQ7f0To7xnX3uDb1.jpg`,
    foco: "50% 35%",
  },
  {
    titulo: "Transformar",
    descricao: "sua realidade e alcançar um faturamento previsível",
    foto: "/lp/vst/passo-transformar.webp",
    foco: "50% 45%",
  },
  {
    titulo: "Viver",
    descricao: "de turmas sem precisar se matar de trabalhar",
    foto: "/lp/vst/turma.webp",
    foco: "50% 60%",
  },
];

/** "MANTER OS PONTOS": as crenças da página anterior (vst10.html), sem mudança. */
const CRENCAS = [
  "É difícil encaixar alunos no mesmo horário",
  '"Os alunos só querem aula individual"',
  '"Não sei precificar nem estruturar minhas turmas"',
  '"Postei sobre turmas e ninguém apareceu"',
  '"Tenho medo de perder prospectos e ficar sem aluno"',
];

const CONQUISTAS: [string, string][] = [
  [
    "Previsibilidade de renda",
    "Um fluxo que gera uma renda de R$\u00a010k/mês ou mais sem depender de sorte ou indicação aleatória.",
  ],
  [
    "Agenda enxuta",
    "Trabalhar 10h/semana ao invés de 30h ou mais matando sua paz com aulas individuais.",
  ],
  [
    "Vendas com naturalidade",
    "Oferecer turmas sem ouvir objeção, com método validado de oferta e fechamento.",
  ],
  [
    "Captação ativa",
    "Ter um sistema rodando que encontra alunos qualificados toda semana sem deixar suas turmas desfalcadas.",
  ],
  [
    "Posicionamento de autoridade",
    "Virar referência no seu nicho sem precisar ser blogueirinha de Instagram para atrair aluno.",
  ],
  [
    "Clareza do método",
    "Sair do achismo: você terá um passo a passo testado com mais de 1.000 teachers, sem reinventar a roda.",
  ],
];

const dois = (n: number) => String(n).padStart(2, "0");

function Seta() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function BotaoCompra({ location, vsl }: { location: string; vsl?: boolean }) {
  return (
    <CheckoutLink className="vst-btn" location={location} vsl={vsl}>
      <span>Quero participar</span>
      <Seta />
    </CheckoutLink>
  );
}

function Paragrafo() {
  return (
    <p className="vst-hero__sub">
      Se você é teacher e sente que formar TURMAS é um desafio que trava o seu crescimento, chegou a hora de mudar
      isso! No workshop <b>&quot;Vivendo Só de Turmas&quot;</b>, você vai aprender o método prático para estruturar
      turmas de forma estratégica e transformar sua carreira.
    </p>
  );
}

function Titulo() {
  return (
    <h1>
      Aprenda a faturar <em>R$&nbsp;10k/mês</em> dando apenas <em>10h de aula</em> por semana!
    </h1>
  );
}

function Logo() {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- SVG local, sem ganho com next/image
    <img className="vst-logo" src={LOGO} alt="Vivendo Só de Turmas" width={351} height={123} />
  );
}

export default function Landing({ video }: { video?: ReactNode }) {
  const vsl = Boolean(video);

  return (
    <div className="vst" data-vsl={vsl ? "1" : undefined}>
      {vsl ? (
        <section className="vst-hero vst-hero--vsl vst-escuro">
          <div className="wrap">
            <Logo />
            <Titulo />
            {video}
            <Paragrafo />
          </div>
        </section>
      ) : (
        <section className="vst-hero vst-hero--foto">
          {/* Enquadramentos diferentes por tela, daí o <picture>. */}
          <picture>
            <source media="(min-width: 900px)" srcSet="/lp/vst/hero-azul.webp" width={2000} height={1250} />
            <img
              className="vst-hero__foto"
              src="/lp/vst/hero-azul-mobile.webp"
              alt="Teacher Ana no palco"
              width={860}
              height={1006}
              fetchPriority="high"
            />
          </picture>
          <div className="wrap">
            <div className="vst-hero__texto">
              <Logo />
              <Titulo />
              <Paragrafo />
              <div className="vst-cta">
                <BotaoCompra location="hero" />
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="vst-sec vst-papel">
        <div className="wrap">
          <div className="vst-topo">
            <h2>
              Por que teachers não conseguem <em>formar turmas?</em>
            </h2>
            <p>Porque eles carregam crenças como:</p>
          </div>
          <div className="vst-crencas">
            <div className="vst-crencas__foto">
              <Image src={FOTO_CRENCAS} alt="" fill sizes="(min-width: 900px) 540px, 92vw" />
            </div>
            <ul role="list">
              {CRENCAS.map((c) => (
                <li className="vst-cartao" key={c}>
                  <span className="vst-x" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M7 7l10 10M17 7 7 17" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
                    </svg>
                  </span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <p className="vst-virada">
            <b>Se identificou?</b>{" "}
            <span>
              O problema não são os alunos.{" "}
              <strong>O problema é a forma como você está vendendo suas turmas!</strong>
            </span>
          </p>
        </div>
      </section>

      <section className="vst-sec vst-escuro">
        <div className="wrap">
          <div className="vst-topo">
            <h2>
              O método em <em>5 passos</em>
            </h2>
            <p>
              O que eu entrego no workshop é o caminho completo para você formar sua TURMA, que vai do primeiro lead
              à sua primeira turma rodando no primeiro mês!
            </p>
          </div>
          <ol role="list" className="vst-passos">
            {PASSOS.map(({ titulo, descricao, foto, foco }, i) => (
              <li className="vst-passo" key={titulo}>
                <div className="vst-passo__foto">
                  <Image
                    src={foto}
                    alt=""
                    fill
                    sizes="(min-width: 900px) 560px, 92vw"
                    style={{ objectPosition: foco }}
                  />
                  <span className="vst-num" aria-hidden="true">
                    {dois(i + 1)}
                  </span>
                </div>
                <div className="vst-passo__texto">
                  <h3>{titulo}</h3>
                  <p>{descricao}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="vst-cta vst-cta--centro">
            <BotaoCompra location="metodo" vsl={vsl} />
          </div>
        </div>
      </section>

      <section className="vst-sec vst-papel">
        <div className="wrap">
          <div className="vst-topo">
            <h2>
              O que você <em>conquista</em>
            </h2>
            <p>Cinco mudanças concretas na sua rotina depois do workshop.</p>
          </div>
          <ol role="list" className="vst-conquistas">
            {CONQUISTAS.map(([titulo, descricao], i) => (
              <li className="vst-cartao" key={titulo}>
                <span className="vst-num" aria-hidden="true">
                  {dois(i + 1)}
                </span>
                <h3>{titulo}</h3>
                <p>{descricao}</p>
              </li>
            ))}
          </ol>

          <div className="vst-final">
            <Logo />
            <h2>
              Faça parte da <em>edição 2027</em>
            </h2>
            <div className="vst-cta vst-cta--centro">
              <BotaoCompra location="final" vsl={vsl} />
              <span className="vst-seguro">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="2" />
                  <path d="M8 11V8a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                pagamento seguro
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="vst-sec vst-escuro">
        <div className="wrap vst-bio">
          <div className="vst-bio__foto">
            <Image src={FOTO_BIO} alt="Teacher Ana de Araújo" fill sizes="(min-width: 900px) 460px, 92vw" />
          </div>
          <div className="vst-bio__texto">
            <h2>
              Quem é a <em>Teacher Ana?</em>
            </h2>
            <p className="vst-bio__abertura">Ana é esposa, mãe, empresária e mentora.</p>
            <p>
              Começou a viver de aulas particulares para se tornar mãe e poder passar mais tempo com suas filhas. Essa
              mudança de vida a fez estruturar um negócio de aulas particulares que se tornou sustentável e crescente
              ao longo dos anos.
            </p>
            <p>
              Desde 2021 no digital, ela auxilia professores particulares a estruturarem e se organizarem para crescer
              como professores empreendedores e poderem viver fazendo aquilo que mais amam sendo bem pagos por isso!
            </p>
            <p>
              Fundadora da Rise Educação, por onde já passaram <b>mais de 2 mil professores</b>, Ana também realiza a
              Imersão Rise, hoje o <b>maior evento presencial para professores de idiomas do Brasil</b>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
