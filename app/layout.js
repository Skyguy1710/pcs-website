import Link from 'next/link';

export const metadata = {
  title: 'Pixelcraft Solutions (PCS)',
  description: 'Offizielle Website & Bot-Dashboard von Pixelcraft Solutions',
};

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body style={{ margin: 0, fontFamily: 'system-ui, sans-serif', background: '#0b0d12', color: '#f3f4f6' }}>
        <header
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 24px',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            background: '#111622',
          }}
        >
          <Link href="/" style={{ color: '#f3f4f6', fontWeight: 700, textDecoration: 'none' }}>
            PCS
          </Link>
          <nav style={{ display: 'flex', gap: '20px' }}>
            <Link href="/teamlist" style={{ color: '#e5e7eb', textDecoration: 'none' }}>
              Teamlist
            </Link>
            <Link href="/applications" style={{ color: '#e5e7eb', textDecoration: 'none' }}>
              Applications
            </Link>
            <Link href="/news" style={{ color: '#e5e7eb', textDecoration: 'none' }}>
              News
            </Link>
          </nav>
        </header>
        <main style={{ padding: '24px' }}>{children}</main>
      </body>
    </html>
  );
}
