'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

function getCookie(name) {
  const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
  return match ? decodeURIComponent(match[2]) : null;
}

export default function Navbar() {
  const pathname = usePathname();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const raw = getCookie('pcs_user');
    if (raw) {
      try {
        setUser(JSON.parse(raw));
      } catch {
        setUser(null);
      }
    }
  }, []);

  const handleLogout = () => {
    document.cookie = 'pcs_user=; path=/; max-age=0';
    setUser(null);
    window.location.href = '/';
  };

  const clientId = process.env.NEXT_PUBLIC_DISCORD_CLIENT_ID || '';
  const redirectUri = encodeURIComponent(
    process.env.NEXT_PUBLIC_DISCORD_REDIRECT_URI || ''
  );
  const loginUrl = clientId
    ? `https://discord.com/oauth2/authorize?client_id=${clientId}&response_type=code&redirect_uri=${redirectUri}&scope=identify%20guilds`
    : '#';

  const navItems = [
    { href: '/', label: 'Dashboard' },
    { href: '/news', label: 'News' },
    { href: '/teamlist', label: 'Teamlist' },
    { href: '/applications', label: 'Applications' },
  ];

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'rgba(9, 9, 11, 0.78)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <div
        style={{
          maxWidth: 1180,
          margin: '0 auto',
          padding: '0 24px',
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        <Link
          href="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            textDecoration: 'none',
            color: '#fff',
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: 'linear-gradient(135deg, #5865F2, #4f46e5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: 13,
              boxShadow: '0 0 18px rgba(88,101,242,0.35)',
            }}
          >
            PCS
          </div>
          <div style={{ lineHeight: 1.1 }}>
            <div style={{ fontWeight: 700, fontSize: 14 }}>PixelCraft</div>
            <div style={{ fontSize: 10, color: '#a1a1aa', letterSpacing: 1.5, textTransform: 'uppercase' }}>
              Solutions
            </div>
          </div>
        </Link>

        <nav
          style={{
            display: 'flex',
            gap: 4,
            padding: 4,
            borderRadius: 12,
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  padding: '6px 14px',
                  borderRadius: 8,
                  fontSize: 13,
                  fontWeight: active ? 600 : 500,
                  textDecoration: 'none',
                  color: active ? '#fff' : '#a1a1aa',
                  background: active ? 'rgba(255,255,255,0.1)' : 'transparent',
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div>
          {user ? (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '5px 12px 5px 6px',
                borderRadius: 12,
                background: 'rgba(15, 17, 26, 0.8)',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              <img
                src={user.avatar}
                alt={user.username}
                width={28}
                height={28}
                style={{ borderRadius: '50%', objectFit: 'cover' }}
              />
              <span style={{ fontSize: 13, fontWeight: 600, color: '#f4f4f5' }}>
                {user.username}
              </span>
              <button
                onClick={handleLogout}
                title="Ausloggen"
                style={{
                  marginLeft: 4,
                  background: 'transparent',
                  border: 'none',
                  color: '#a1a1aa',
                  cursor: 'pointer',
                  fontSize: 12,
                }}
              >
                ✕
              </button>
            </div>
          ) : (
            <a
              href={loginUrl}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '8px 16px',
                borderRadius: 10,
                background: '#5865F2',
                color: '#fff',
                textDecoration: 'none',
                fontSize: 13,
                fontWeight: 600,
                boxShadow: '0 0 20px rgba(88,101,242,0.4)',
              }}
            >
              Mit Discord einloggen
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
