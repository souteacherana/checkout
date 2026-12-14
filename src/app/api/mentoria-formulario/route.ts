import { NextResponse, type NextRequest } from 'next/server';
import * as Sentry from '@sentry/nextjs';
import { supabaseAdmin } from '@/lib/supabase-admin';
import { sendLeadCapi } from '@/lib/capi';
import { gravarCookiesMeta, lerParamsMeta, urlDaPaginaInteira } from '@/lib/meta-params';
import { CAMPANHAS_MENTORIA } from '@/lib/mentoria-form';

/**
 * Formulário do pitch das VSLs da Mentoria (D, T e U).
 *
 * Grava no Supabase e só depois avisa a Meta, como em /api/lead: o banco é
 * nosso, a Meta é de terceiros. Quem já enviou o mesmo telefone na mesma página
 * atualiza as respostas e não conta como lead novo.
 */

const texto = (v: unknown, max = 200): string | null => {
  if (typeof v !== 'string') return null;
  const t = v.trim().slice(0, max);
  return t === '' ? null : t;
};

const ORIGEM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid'] as const;

/** @usuario, com ou sem @, ou o link do perfil: guarda só o usuário. */
function usuarioDoInstagram(valor: string | null): string | null {
  if (!valor) return null;
  const limpo = valor
    .replace(/^https?:\/\/(www\.)?instagram\.com\//i, '')
    .replace(/[/?#].*$/, '')
    .replace(/^@+/, '')
    .trim();
  return /^[A-Za-z0-9._]{1,30}$/.test(limpo) ? `@${limpo}` : null;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ erro: 'Corpo inválido.' }, { status: 400 });
    }

    // Campo invisível preenchido: robô. Responde como sucesso e não grava.
    if (texto(body.site)) return NextResponse.json({ ok: true, novo: false });

    const campanha = texto(body.campanha, 40)?.toLowerCase() ?? '';
    if (!CAMPANHAS_MENTORIA.includes(campanha)) {
      return NextResponse.json({ erro: 'Página desconhecida.' }, { status: 400 });
    }

    const nome = texto(body.nome, 120);
    const telefone = (texto(body.telefone, 40) ?? '').replace(/\D/g, '');
    const instagram = usuarioDoInstagram(texto(body.instagram, 120));
    const numAlunos = texto(body.num_alunos, 60);
    const faturamento = texto(body.faturamento, 80);
    const cargaHoraria = texto(body.carga_horaria, 80);

    if (!nome) return NextResponse.json({ erro: 'Informe seu nome.' }, { status: 400 });
    if (telefone.length < 10 || telefone.length > 13) {
      return NextResponse.json({ erro: 'Informe seu telefone com DDD.' }, { status: 400 });
    }
    if (!instagram) return NextResponse.json({ erro: 'Informe seu Instagram (ex.: @seuperfil).' }, { status: 400 });
    if (!numAlunos) return NextResponse.json({ erro: 'Informe quantos alunos você tem.' }, { status: 400 });
    if (!faturamento) return NextResponse.json({ erro: 'Informe seu faturamento.' }, { status: 400 });
    if (!cargaHoraria) return NextResponse.json({ erro: 'Informe sua carga horária.' }, { status: 400 });

    // Só as origens que vieram preenchidas: no upsert, um null apagaria a UTM de
    // quem voltou por um link sem parâmetros.
    const origem = Object.fromEntries(
      ORIGEM.flatMap((coluna) => {
        const valor = texto(body[coluna]);
        return valor ? [[coluna, valor]] : [];
      })
    );

    const { data: existente } = await supabaseAdmin
      .from('mentoria_respostas')
      .select('id')
      .eq('campanha', campanha)
      .eq('telefone', telefone)
      .maybeSingle();
    const novo = !existente;

    const { error } = await supabaseAdmin
      .from('mentoria_respostas')
      .upsert(
        {
          campanha,
          nome,
          telefone,
          instagram,
          num_alunos: numAlunos,
          faturamento,
          carga_horaria: cargaHoraria,
          ...origem,
          deleted_at: null,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'campanha,telefone' }
      );

    if (error) {
      Sentry.captureException(error, { tags: { area: 'mentoria-formulario' } });
      console.error('Erro ao gravar respostas da Mentoria:', error);
      return NextResponse.json({ erro: 'Não conseguimos salvar suas respostas. Tente de novo.' }, { status: 500 });
    }

    const eventSourceUrl = urlDaPaginaInteira(body.eventSourceUrl);
    const meta = lerParamsMeta(request, eventSourceUrl);

    // O navegador dispara o mesmo Lead com este eventId; a Meta junta os dois.
    if (novo) {
      await sendLeadCapi({
        eventId: texto(body.eventId, 100),
        eventSourceUrl,
        telefone,
        nome,
        campanhaTitulo: 'Mentoria',
        fbp: meta.fbp,
        fbc: meta.fbc,
        clientIp: meta.ip,
        userAgent: request.headers.get('user-agent'),
      });
    }

    return gravarCookiesMeta(NextResponse.json({ ok: true, novo }), meta.cookies);
  } catch (error) {
    Sentry.captureException(error, { tags: { area: 'mentoria-formulario' } });
    console.error('Erro inesperado no formulário da Mentoria:', error);
    return NextResponse.json({ erro: 'Erro inesperado. Tente de novo.' }, { status: 500 });
  }
}
