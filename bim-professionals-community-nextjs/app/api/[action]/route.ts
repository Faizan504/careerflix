/* JSON API used by every page: GET /api/state, /api/rev, /api/health; POST /api/sync, /api/login, /api/quote ... */
import { NextRequest, NextResponse } from 'next/server';
import { handle, ApiError, COOKIE, type Ctx } from '@/lib/server/api';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

function context(req: NextRequest): Ctx {
  const fwd = req.headers.get('x-forwarded-for') || '';
  return {
    token: req.cookies.get(COOKIE)?.value || null,
    ip: fwd.split(',')[0].trim() || req.headers.get('x-real-ip') || '0',
    https: req.nextUrl.protocol === 'https:' || req.headers.get('x-forwarded-proto') === 'https'
  };
}

async function respond(req: NextRequest, action: string) {
  const ctx = context(req);
  let body: Record<string, unknown> = {};
  if (req.method === 'POST') {
    /* a custom header that cross-site forms cannot send: blocks CSRF */
    if (req.headers.get('x-bpc') !== '1') return NextResponse.json({ ok: false, error: 'Missing request header.' }, { status: 403 });
    const raw = await req.text();
    if (raw.length > 6 * 1024 * 1024) return NextResponse.json({ ok: false, error: 'Request too large.' }, { status: 413 });
    if (raw) { try { body = JSON.parse(raw); } catch { return NextResponse.json({ ok: false, error: 'Bad request body.' }, { status: 400 }); } }
  }
  let res: NextResponse;
  try {
    res = NextResponse.json(await handle(action, req.method, ctx, body));
  } catch (e) {
    if (e instanceof ApiError) res = NextResponse.json({ ok: false, error: e.message }, { status: e.status });
    else { console.error('BPC API', action, e); res = NextResponse.json({ ok: false, error: 'The database is busy or unavailable. Try again in a moment.' }, { status: 500 }); }
  }
  if (ctx.setCookie) res.cookies.set(COOKIE, ctx.setCookie.value, { httpOnly: true, sameSite: 'lax', secure: ctx.https, path: '/', maxAge: ctx.setCookie.maxAge });
  res.headers.set('Cache-Control', 'no-store');
  return res;
}

type P = { params: Promise<{ action: string }> };
export async function GET(req: NextRequest, { params }: P) { return respond(req, (await params).action); }
export async function POST(req: NextRequest, { params }: P) { return respond(req, (await params).action); }
