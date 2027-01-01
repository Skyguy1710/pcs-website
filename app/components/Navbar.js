'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

function getCookie(name) {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
  return match ? decodeURIComponent(match[2]) : null;
}

function DiscordIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028z" />
    </svg>
  );
}

export default function Navbar({ openApplications = 3 }) {
  const pathname = usePathname();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const raw = getCookie('pcs_user');
    if (!raw) return;
    try {
      setUser(JSON.parse(raw));
    } catch {
      setUser(null);
    }
  }, []);

  const handleLogout = () => {
    document.cookie = 'pcs_user=; path=/; max-age=0';
    setUser(null);
    window.location.href = '/';
  };

  const clientId = process.env.NEXT_PUBLIC_DISCORD_CLIENT_ID || '';
  const redirectUri = encodeURIComponent(process.env.NEXT_PUBLIC_DISCORD_REDIRECT_URI || '');
  const loginUrl = clientId
    ? `https://discord.com/oauth2/authorize?client_id=${clientId}&response_type=code&redirect_uri=${redirectUri}&scope=identify%20guilds`
    : '#';

  const navItems = [
    { href: '/', label: 'Dashboard' },
    { href: '/news', label: 'News' },
    { href: '/teamlist', label: 'Teamlist' },
    { href: '/applications', label: 'Applications', badge: openApplications },
  ];

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'rgba(9, 9, 11, 0.78)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <div
        style={{
          maxWidth: 1240,
          margin: '0 auto',
          padding: '0 24px',
          height: 68,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', color: '#fff' }}>
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 11,
              background: 'linear-gradient(135deg, #5865F2, #4f46e5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: 13,
              boxShadow: '0 0 22px rgba(88,101,242,0.45)',
            }}
          >
            PCS
          </div>
          <div style={{ lineHeight: 1.15 }}>
            <div style={{ fontWeight: 700, fontSize: 15 }}>PixelCraft</div>
            <div style={{ fontSize: 10, color: '#a1a1aa', letterSpacing: 1.8, textTransform: 'uppercase' }}>
              Solutions
            </div>
          </div>
        </Link>

        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            padding: 5,
            borderRadius: 14,
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          {navItems.map((item) => {
            const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '7px 14px',
                  borderRadius: 10,
                  fontSize: 13,
                  fontWeight: active ? 600 : 500,
                  textDecoration: 'none',
                  color: active ? '#fff' : '#a1a1aa',
                  background: active ? 'rgba(255,255,255,0.1)' : 'transparent',
                }}
              >
                <span>{item.label}</span>
                {typeof item.badge === 'number' && (
                  <span
                    style={{
                      padding: '1px 7px',
                      borderRadius: 999,
                      fontSize: 11,
                      fontWeight: 700,
                      color: '#fbbf24',
                      background: 'rgba(245, 158, 11, 0.16)',
                      border: '1px solid rgba(245, 158, 11, 0.3)',
                    }}
                  >
                    {item.badge}
                  </span>
                )}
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
                padding: '6px 12px 6px 7px',
                borderRadius: 12,
                background: 'rgba(15, 17, 26, 0.85)',
                border: '1px solid rgba(255,255,255,0.12)',
              }}
            >
              <img
                src={user.avatar}
                alt={user.username}
                width={28}
                height={28}
                style={{ borderRadius: '50%', objectFit: 'cover' }}
              />
              <span style={{ fontSize: 13, fontWeight: 600, color: '#f4f4f5' }}>{user.username}</span>
              <button
                onClick={handleLogout}
                title="Ausloggen"
                style={{
                  marginLeft: 2,
                  background: 'transparent',
                  border: 'none',
                  color: '#a1a1aa',
                  cursor: 'pointer',
                  fontSize: 13,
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
                padding: '10px 18px',
                borderRadius: 12,
                background: '#5865F2',
                color: '#fff',
                textDecoration: 'none',
                fontSize: 13,
                fontWeight: 600,
                boxShadow: '0 0 24px rgba(88,101,242,0.45)',
              }}
            >
              <DiscordIcon />
              <span>Mit Discord einloggen</span>
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
