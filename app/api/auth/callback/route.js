import { NextResponse } from 'next/server';

export async function GET(request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');

  if (!code) {
    return NextResponse.json(
      { ok: false, message: 'Kein OAuth2-Code erhalten. Bitte über den Discord-Login starten.' },
      { status: 400 }
    );
  }

  const response = NextResponse.redirect(`${origin}/?auth=success`);

  response.cookies.set('pcs_oauth_code', code, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 15,
  });

  return response;
}
