-- ============================================================
-- 029 — Respostas do formulário das VSLs da Mentoria (D, T e U).
--
-- O botão do pitch deixou de abrir o WhatsApp: agora abre um formulário na
-- própria página (nome, telefone, Instagram, nº de alunos, faturamento e carga
-- horária) e a equipe entra em contato.
--
-- `campanha` é o slug da página (mentoria-d, mentoria-t, mentoria-u), como em
-- `leads` e `vsl_eventos`, pra cruzar com o funil do painel.
--
-- Telefone fica só com dígitos e é único por campanha: quem envia de novo
-- ATUALIZA as respostas em vez de duplicar (a rota usa upsert nessa chave).
--
-- Nº de alunos, faturamento e carga horária são texto livre: a pessoa escreve
-- como pensa ("R$ 5 mil por mês", "20h por semana") e o time lê assim mesmo.
--
-- Rodar no SQL Editor do Supabase ANTES de publicar o código.
-- ============================================================

create table if not exists public.mentoria_respostas (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  campanha      text        not null,
  nome          text        not null,
  telefone      text        not null,
  instagram     text        not null,
  num_alunos    text        not null,
  faturamento   text        not null,
  carga_horaria text        not null,
  utm_source    text,
  utm_medium    text,
  utm_campaign  text,
  utm_content   text,
  utm_term      text,
  fbclid        text,
  gclid         text,
  deleted_at    timestamptz,
  constraint mentoria_respostas_campanha_telefone_uniq unique (campanha, telefone)
);

create index if not exists mentoria_respostas_campanha_created_idx
  on public.mentoria_respostas (campanha, created_at desc)
  where deleted_at is null;

-- Escrita e leitura só pela API (service role). RLS sem policy fecha a chave
-- anônima: ninguém lê nome e telefone pelo cliente.
alter table public.mentoria_respostas enable row level security;
