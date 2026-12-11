-- ============================================================
-- 028 — Produto da VSL da Mentoria no painel (riseeducacao.com.br/mentoria-d).
--
-- Tipo captação, sem cobrança. Os eventos vão pra `vsl_eventos` (migração 027)
-- com campanha = 'mentoria-d'.
--
-- Rodar no SQL Editor do Supabase.
-- ============================================================

insert into public.products
  (slug, title, price, accent_color, accent_color_hover, landing_url, tipo, tem_aula_ao_vivo)
select
  'mentoria-d', 'Mentoria (VSL)', 0, '#a8832a', '#8a6b1f',
  'https://www.riseeducacao.com.br/mentoria-d', 'captacao', false
where not exists (select 1 from public.products where slug = 'mentoria-d');
