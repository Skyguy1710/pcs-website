import { NextResponse } from 'next/server';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');

  if (!code) {
    return NextResponse.json(
      { ok: false, message: 'Kein OAuth2-Code erhalten. Bitte über den Discord-Login starten.' },
      { status: 400 }
    );
  }

  return NextResponse.json({
    ok: true,
    message: 'Discord-Code empfangen. Im nächsten Schritt tauschen wir ihn serverseitig gegen ein Token aus.',
  });
}
