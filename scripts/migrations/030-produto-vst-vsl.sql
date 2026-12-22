-- ============================================================
-- 030 — Produto da VSL do Vivendo Só de Turmas no painel
-- (riseeducacao.com.br/vstvsl).
--
-- Tipo captação, sem cobrança: só pra o painel mostrar o funil da VSL. Os
-- eventos vão pra `vsl_eventos` (migração 027) com campanha = 'vstvsl'. As
-- vendas continuam no produto 'vst', o do checkout.
--
-- Rodar no SQL Editor do Supabase.
-- ============================================================

insert into public.products
  (slug, title, price, accent_color, accent_color_hover, landing_url, tipo, tem_aula_ao_vivo)
select
  'vstvsl', 'Vivendo Só de Turmas (VSL)', 0, '#3A6DA6', '#1b3856',
  'https://www.riseeducacao.com.br/vstvsl', 'captacao', false
where not exists (select 1 from public.products where slug = 'vstvsl');
