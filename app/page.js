import Link from 'next/link';

export default function HomePage() {
  const clientId = process.env.NEXT_PUBLIC_DISCORD_CLIENT_ID || '';
  const redirectUri = encodeURIComponent(process.env.NEXT_PUBLIC_DISCORD_REDIRECT_URI || '');
  const loginUrl = clientId
    ? `https://discord.com/oauth2/authorize?client_id=${clientId}&response_type=code&redirect_uri=${redirectUri}&scope=identify%20guilds`
    : '#';

  return (
    <main style={{ maxWidth: 960, margin: '0 auto', padding: '24px 0' }}>
      <p style={{ color: '#818cf8', fontWeight: 700, letterSpacing: 1, margin: 0 }}>
        PIXELCRAFT SOLUTIONS
      </p>
      <h1 style={{ fontSize: 40, margin: '8px 0 12px' }}>PCS Dashboard</h1>
      <p style={{ color: '#9ca3af', lineHeight: 1.6, maxWidth: 620 }}>
        Übersicht über aktuelle News, Ankündigungen, Bewerbungen und das PCS-Team – synchronisiert mit Discord.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 16,
          marginTop: 28,
        }}
      >
        <Link
          href="/news"
          style={{
            background: '#111622',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 12,
            padding: 20,
            textDecoration: 'none',
            color: '#f3f4f6',
          }}
        >
          <h2 style={{ margin: '0 0 8px', fontSize: 20 }}>News & Announcements</h2>
          <p style={{ margin: 0, color: '#9ca3af', fontSize: 14, lineHeight: 1.5 }}>
            Alle neuen Beiträge aus Discord (inkl. Autor & Zeitstempel).
          </p>
        </Link>

        <Link
          href="/teamlist"
          style={{
            background: '#111622',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 12,
            padding: 20,
            textDecoration: 'none',
            color: '#f3f4f6',
          }}
        >
          <h2 style={{ margin: '0 0 8px', fontSize: 20 }}>Teamlist</h2>
          <p style={{ margin: 0, color: '#9ca3af', fontSize: 14, lineHeight: 1.5 }}>
            Sky, Mr.Chill (Mitgründer), Anton, Abdu Malagi und alle Rollen.
          </p>
        </Link>

        <Link
          href="/applications"
          style={{
            background: '#111622',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 12,
            padding: 20,
            textDecoration: 'none',
            color: '#f3f4f6',
          }}
        >
          <h2 style={{ margin: '0 0 8px', fontSize: 20 }}>Applications</h2>
          <p style={{ margin: 0, color: '#9ca3af', fontSize: 14, lineHeight: 1.5 }}>
            Status und Übersicht zu offenen und eingereichten Bewerbungen.
          </p>
        </Link>
      </div>

      <div style={{ display: 'flex', gap: 12, marginTop: 28, flexWrap: 'wrap' }}>
        <a
          href={loginUrl}
          style={{
            background: '#5865f2',
            color: '#fff',
            padding: '10px 18px',
            borderRadius: 10,
            textDecoration: 'none',
            fontWeight: 600,
            fontSize: 14,
          }}
        >
          Mit Discord einloggen
        </a>
      </div>
    </main>
  );
}
