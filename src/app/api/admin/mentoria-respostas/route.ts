import { NextResponse } from 'next/server';
import { getRoleFromRequest } from '@/lib/api-auth';
import { supabaseAdmin } from '@/lib/supabase-admin';
import { CAMPANHAS_MENTORIA } from '@/lib/mentoria-form';
import type { MentoriaRespostaRow } from '@/lib/database.types';

/**
 * Respostas do formulário de uma VSL da Mentoria, pro painel do produto.
 *
 * A tabela não tem policy de leitura: nome e telefone só saem por aqui, depois
 * de conferir o papel de quem pede (mesmo critério de /api/admin/leads).
 */
const PAPEIS_COM_ACESSO = ['EMMY', 'ANA', 'ADMIN', 'SUPERADMIN'];

/** O Supabase devolve no máximo 1000 linhas por consulta. */
const TAMANHO_DA_PAGINA = 1000;

export async function GET(request: Request) {
  const role = await getRoleFromRequest(request);
  if (!role) return NextResponse.json({ erro: 'Não autenticado.' }, { status: 401 });
  if (!PAPEIS_COM_ACESSO.includes(role)) {
    return NextResponse.json({ erro: 'Sem permissão.' }, { status: 403 });
  }

  const campanha = new URL(request.url).searchParams.get('campanha')?.toLowerCase() ?? '';
  if (!CAMPANHAS_MENTORIA.includes(campanha)) {
    return NextResponse.json({ erro: 'Campanha desconhecida.' }, { status: 400 });
  }

  const respostas: MentoriaRespostaRow[] = [];
  for (let inicio = 0; ; inicio += TAMANHO_DA_PAGINA) {
    const { data, error } = await supabaseAdmin
      .from('mentoria_respostas')
      .select('*')
      .eq('campanha', campanha)
      .is('deleted_at', null)
      .order('created_at', { ascending: false })
      .range(inicio, inicio + TAMANHO_DA_PAGINA - 1);

    if (error) {
      console.error('Erro ao listar respostas da Mentoria:', error);
      return NextResponse.json({ erro: 'Não foi possível carregar as respostas.' }, { status: 500 });
    }
    respostas.push(...(data ?? []));
    if (!data || data.length < TAMANHO_DA_PAGINA) break;
  }

  return NextResponse.json({ respostas });
}
