export default function HomePage() {
  const clientId = process.env.NEXT_PUBLIC_DISCORD_CLIENT_ID || '';
  const redirectUri = encodeURIComponent(process.env.NEXT_PUBLIC_DISCORD_REDIRECT_URI || '');
  const loginUrl = clientId
    ? `https://discord.com/oauth2/authorize?client_id=${clientId}&response_type=code&redirect_uri=${redirectUri}&scope=identify%20guilds`
    : '#';

  return (
    <main style={{ maxWidth: 880, margin: '0 auto', padding: '48px 20px' }}>
      <p style={{ color: '#818cf8', fontWeight: 700, letterSpacing: 1 }}>PIXELCRAFT SOLUTIONS</p>
      <h1 style={{ fontSize: 40, margin: '8px 0 12px' }}>PCS Bot & Dashboard</h1>
      <p style={{ color: '#9ca3af', lineHeight: 1.6 }}>
        Multi-Kategorie-Tickets, KI-Zusammenfassungen und Team-Verwaltung – entwickelt von Skyguy1710.
      </p>

      <div style={{ display: 'flex', gap: 12, marginTop: 28, flexWrap: 'wrap' }}>
        <a
          href={loginUrl}
          style={{
            background: '#5865f2',
            color: '#fff',
            padding: '12px 20px',
            borderRadius: 10,
            textDecoration: 'none',
            fontWeight: 600,
          }}
        >
          Mit Discord einloggen
        </a>
        <a
          href="/api/auth/callback"
          style={{
            border: '1px solid #374151',
            color: '#e5e7eb',
            padding: '12px 20px',
            borderRadius: 10,
            textDecoration: 'none',
          }}
        >
          Callback-Status prüfen
        </a>
      </div>
    </main>
  );
}
