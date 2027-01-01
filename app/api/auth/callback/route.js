import { NextResponse } from 'next/server';

export async function GET(request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');

  if (!code) {
    return NextResponse.redirect(`${origin}/?auth=error`);
  }

  const clientId = process.env.NEXT_PUBLIC_DISCORD_CLIENT_ID;
  const clientSecret = process.env.DISCORD_CLIENT_SECRET;
  const redirectUri =
    process.env.NEXT_PUBLIC_DISCORD_REDIRECT_URI || `${origin}/api/auth/callback`;

  try {
    // 1. Code gegen Access-Token tauschen
    const tokenRes = await fetch('https://discord.com/api/oauth2/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        grant_type: 'authorization_code',
        code,
        redirect_uri: redirectUri,
      }),
    });

    if (!tokenRes.ok) {
      return NextResponse.redirect(`${origin}/?auth=token_error`);
    }

    const tokenData = await tokenRes.json();

    // 2. Discord-Profil abrufen (Name, Avatar, ID)
    const userRes = await fetch('https://discord.com/api/users/@me', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });

    if (!userRes.ok) {
      return NextResponse.redirect(`${origin}/?auth=user_error`);
    }

    const user = await userRes.json();
    const avatarUrl = user.avatar
      ? `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=128`
      : `https://cdn.discordapp.com/embed/avatars/0.png`;

    const profile = {
      id: user.id,
      username: user.global_name || user.username,
      avatar: avatarUrl,
    };

    const response = NextResponse.redirect(`${origin}/`);
    response.cookies.set('pcs_user', JSON.stringify(profile), {
      httpOnly: false, // damit die Navbar Avatar & Name direkt lesen kann
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 7, // 7 Tage eingeloggt bleiben
    });

    return response;
  } catch {
    return NextResponse.redirect(`${origin}/?auth=error`);
  }
}
