'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function DashboardPage() {
  const [stats, setStats] = useState({
    staffTotal: 4,
    staffOnline: 4,
    openPositions: 0,
    lastSyncAt: null,
  });
  const [latest, setLatest] = useState(null);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await fetch('/api/discord-stats', { cache: 'no-store' });
        const data = await res.json();
        if (active && data.ok) {
          setStats({
            staffTotal: data.stats?.staffTotal ?? 4,
            staffOnline: data.stats?.staffOnline ?? 4,
            openPositions: data.stats?.openPositions ?? 0,
            lastSyncAt: data.stats?.lastSyncAt ?? null,
          });
          setLatest(data.latestAnnouncement || null);
        }
      } catch {
        // Fallback bleibt aktiv
      }
    }
    load();
    const timer = setInterval(load, 20000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, []);

  const clientId = process.env.NEXT_PUBLIC_DISCORD_CLIENT_ID || '';
  const redirectUri = encodeURIComponent(process.env.NEXT_PUBLIC_DISCORD_REDIRECT_URI || '');
  const loginUrl = clientId
    ? `https://discord.com/oauth2/authorize?client_id=${clientId}&response_type=code&redirect_uri=${redirectUri}&scope=identify%20guilds`
    : '#';

  const cardStyle = {
    background: 'rgba(15, 17, 26, 0.72)',
    backdropFilter: 'blur(16px)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: 16,
    padding: 22,
    textDecoration: 'none',
    color: '#f4f4f5',
  };

  return (
    <section style={{ maxWidth: 1240, margin: '0 auto' }}>
      <h1 style={{ margin: 0, fontSize: 44, fontWeight: 800, letterSpacing: '-0.02em' }}>
        PCS Dashboard
      </h1>
      <p style={{ color: '#a1a1aa', margin: '10px 0 24px', fontSize: 16, maxWidth: 680 }}>
        Übersicht über aktuelle News, Ankündigungen, Bewerbungen und das PCS-Team – synchronisiert mit Discord.
      </p>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 28 }}>
        <a
          href={loginUrl}
          style={{
            background: '#5865F2',
            color: '#fff',
            padding: '11px 20px',
            borderRadius: 11,
            textDecoration: 'none',
            fontWeight: 600,
            fontSize: 14,
            boxShadow: '0 0 22px rgba(88,101,242,0.4)',
          }}
        >
          Mit Discord einloggen
        </a>
        <Link
          href="/teamlist"
          style={{
            ...cardStyle,
            padding: '11px 20px',
            borderRadius: 11,
            fontWeight: 600,
            fontSize: 14,
          }}
        >
          Team ansehen
        </Link>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 16,
          marginBottom: 34,
        }}
      >
        <div style={cardStyle}>
          <div style={{ fontSize: 11, color: '#a1a1aa', letterSpacing: 1.2, textTransform: 'uppercase' }}>
            Teammitglieder online
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 8 }}>
            <span style={{ fontSize: 30, fontWeight: 800 }}>{stats.staffOnline}</span>
            <span style={{ fontSize: 13, color: '#34d399', fontWeight: 600 }}>
              ● {stats.staffOnline} von {stats.staffTotal} Staff online
            </span>
          </div>
        </div>

        <div style={cardStyle}>
          <div style={{ fontSize: 11, color: '#a1a1aa', letterSpacing: 1.2, textTransform: 'uppercase' }}>
            Offene Stellen
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 8 }}>
            <span style={{ fontSize: 30, fontWeight: 800 }}>{stats.openPositions ?? 0}</span>
            <span style={{ fontSize: 13, color: '#a1a1aa', fontWeight: 600 }}>Aktuell keine</span>
          </div>
        </div>

        <div style={cardStyle}>
          <div style={{ fontSize: 11, color: '#a1a1aa', letterSpacing: 1.2, textTransform: 'uppercase' }}>
            Letzte Discord-Sync
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, marginTop: 8 }}>
            {stats.lastSyncAt
              ? new Date(stats.lastSyncAt).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })
              : 'Aktiv'}
          </div>
        </div>
      </div>

      <div
        style={{
          fontSize: 12,
          color: '#a1a1aa',
          fontWeight: 700,
          letterSpacing: 1.6,
          textTransform: 'uppercase',
          marginBottom: 14,
        }}
      >
        Bereiche entdecken
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 18,
          marginBottom: 26,
        }}
      >
        <Link href="/news" style={cardStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
            <span style={{ fontWeight: 700, fontSize: 18 }}>News & Announcements</span>
            <span
              style={{
                fontSize: 11,
                padding: '3px 9px',
                borderRadius: 999,
                color: '#34d399',
                background: 'rgba(16,185,129,0.14)',
                border: '1px solid rgba(16,185,129,0.3)',
              }}
            >
              Neu
            </span>
          </div>
          <p style={{ margin: '0 0 18px', color: '#a1a1aa', fontSize: 14 }}>
            Alle neuen Beiträge aus Discord (inkl. Autor & Zeitstempel).
          </p>
          <span style={{ color: '#818cf8', fontSize: 13, fontWeight: 600 }}>Beiträge lesen →</span>
        </Link>

        <Link href="/teamlist" style={cardStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
            <span style={{ fontWeight: 700, fontSize: 18 }}>Teamlist</span>
            <span style={{ fontSize: 11, color: '#a5b4fc' }}>Staff-Rollen</span>
          </div>
          <p style={{ margin: '0 0 18px', color: '#a1a1aa', fontSize: 14 }}>
            Sky, Mr.Chill (Mitgründer), Anton, Abdu Malagi und alle Rollen.
          </p>
          <span style={{ color: '#818cf8', fontSize: 13, fontWeight: 600 }}>Team ansehen →</span>
        </Link>

        <Link href="/applications" style={cardStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
            <span style={{ fontWeight: 700, fontSize: 18 }}>Applications</span>
            <span
              style={{
                fontSize: 11,
                padding: '3px 9px',
                borderRadius: 999,
                color: '#a1a1aa',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.12)',
              }}
            >
              {stats.openPositions ?? 0} Offen
            </span>
          </div>
          <p style={{ margin: '0 0 18px', color: '#a1a1aa', fontSize: 14 }}>
            Status und Übersicht zu offenen Stellen und eingereichten Bewerbungen.
          </p>
          <span style={{ color: '#818cf8', fontSize: 13, fontWeight: 600 }}>Bewerbungen öffnen →</span>
        </Link>
      </div>

      <div
        style={{
          ...cardStyle,
          borderLeft: '4px solid #5865F2',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                padding: '3px 9px',
                borderRadius: 6,
                background: 'rgba(88,101,242,0.22)',
                color: '#c7d2fe',
              }}
            >
              #ANNOUNCEMENTS
            </span>
            <span style={{ fontSize: 12, color: '#a1a1aa' }}>
              {latest?.createdAt
                ? new Date(latest.createdAt).toLocaleString('de-DE')
                : 'Live-Sync bereit'}
            </span>
          </div>
          <Link href="/news" style={{ fontSize: 12, color: '#818cf8', textDecoration: 'none' }}>
            Alle News anzeigen ›
          </Link>
        </div>
        <div style={{ fontWeight: 700, fontSize: 16 }}>
          {latest?.author?.displayName
            ? `${latest.author.displayName}: ${latest.content || 'Neue Ankündigung'}`
            : 'Noch keine Ankündigung aus Discord empfangen.'}
        </div>
      </div>
    </section>
  );
}
