'use client';

import { useEffect, useState } from 'react';

const TEAM_MEMBERS = [
  {
    id: 1,
    discordId: '808699041243725854',
    name: 'Sky',
    initials: 'SK',
    avatarBg: 'linear-gradient(135deg, #f43f5e, #f97316)',
    fallbackStatus: 'online',
    badge: 'Mitgründer / CTO',
    badgeStyle: {
      background: 'rgba(244, 63, 94, 0.15)',
      color: '#fda4af',
      border: '1px solid rgba(244, 63, 94, 0.3)',
    },
    categories: ['leadership', 'development'],
    roles: [
      'Mitgründer',
      'Project Lead',
      'Chief of Technology Officer',
      'Director of Development/Technical',
      'Lead Developer',
    ],
    bio: 'Visionär und Hauptentwickler hinter PixelCraft Solutions. Verantwortlich für Strategie, Infrastruktur und die komplette technische Leitung.',
    joined: 'Seit Gründung',
  },
  {
    id: 2,
    discordId: '1245262015275073546',
    name: 'Mr.Chill',
    initials: 'MC',
    avatarBg: 'linear-gradient(135deg, #a855f7, #6366f1)',
    fallbackStatus: 'online',
    badge: 'Mitgründer / CEO',
    badgeStyle: {
      background: 'rgba(168, 85, 247, 0.15)',
      color: '#d8b4fe',
      border: '1px solid rgba(168, 85, 247, 0.3)',
    },
    categories: ['leadership'],
    roles: [
      'Mitgründer',
      'Chief Executive Officer',
      'Operations/Community Director',
      'Project Lead',
    ],
    bio: 'Co-Founder & CEO. Leitet die operativen Abläufe, Community-Strukturen und koordiniert Projekte bei PixelCraft Solutions.',
    joined: 'Seit Gründung',
  },
  {
    id: 3,
    discordId: '1518575567245672558',
    name: 'Anton',
    initials: 'AN',
    avatarBg: 'linear-gradient(135deg, #06b6d4, #2563eb)',
    fallbackStatus: 'idle',
    badge: 'COO / Leitung',
    badgeStyle: {
      background: 'rgba(6, 182, 212, 0.15)',
      color: '#67e8f9',
      border: '1px solid rgba(6, 182, 212, 0.3)',
    },
    categories: ['leadership'],
    roles: [
      'COO [Chief Operating Officer]',
      'Project Lead',
      'UI/UX Designer',
      'QA-Tester (Quality Assurance)',
    ],
    bio: 'Unterstützt in der Leitungsebene bei Koordination, Design und Qualitätssicherung.',
    joined: '31.12.2026',
  },
  {
    id: 4,
    discordId: '1376183882021339247',
    name: 'Abdu Malagi',
    initials: 'AM',
    avatarBg: 'linear-gradient(135deg, #10b981, #0d9488)',
    fallbackStatus: 'online',
    badge: 'Management',
    badgeStyle: {
      background: 'rgba(16, 185, 129, 0.15)',
      color: '#6ee7b7',
      border: '1px solid rgba(16, 185, 129, 0.3)',
    },
    categories: ['management'],
    roles: ['Project Manager', 'Product Manager', 'Kunden'],
    bio: 'Ansprechpartner für die Community, Kundenbetreuung und Projektkoordination bei PixelCraft Solutions.',
    joined: 'ca. November 2026',
  },
];

const FILTERS = [
  { id: 'all', label: 'Alle' },
  { id: 'leadership', label: 'Gründer & Leitung' },
  { id: 'development', label: 'Development' },
  { id: 'management', label: 'Management' },
];

const STATUS_COLORS = {
  online: '#10b981',
  idle: '#fbbf24',
  dnd: '#f43f5e',
  offline: '#71717a',
};

const STATUS_LABELS = {
  online: 'Online',
  idle: 'Abwesend',
  dnd: 'Bitte nicht stören',
  offline: 'Offline',
};

export default function TeamlistPage() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [presences, setPresences] = useState({});
  const [avatars, setAvatars] = useState({});

  useEffect(() => {
    let active = true;
    async function loadPresences() {
      try {
        const res = await fetch('/api/discord-stats', { cache: 'no-store' });
        const data = await res.json();
        if (active && data?.ok && data.stats) {
          setPresences(data.stats.presences || {});
          setAvatars(data.stats.avatars || {});
        }
      } catch {
        // Fallback-Status bleibt erhalten
      }
    }
    loadPresences();
    const timer = setInterval(loadPresences, 30_000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, []);

  const query = search.trim().toLowerCase();
  const filtered = TEAM_MEMBERS.filter((m) => {
    const matchesFilter = filter === 'all' || m.categories.includes(filter);
    const matchesSearch =
      !query ||
      m.name.toLowerCase().includes(query) ||
      m.discordId.includes(query) ||
      m.badge.toLowerCase().includes(query) ||
      m.bio.toLowerCase().includes(query) ||
      m.roles.some((r) => r.toLowerCase().includes(query));
    return matchesFilter && matchesSearch;
  });

  return (
    <section style={{ maxWidth: 1180, margin: '0 auto' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: 16,
          marginBottom: 24,
        }}
      >
        <div>
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: '#818cf8',
              textTransform: 'uppercase',
              letterSpacing: 1.2,
              marginBottom: 6,
            }}
          >
            PixelCraft Solutions Team
          </div>
          <h1 style={{ margin: 0, fontSize: 36, fontWeight: 800, letterSpacing: '-0.02em' }}>
            Teamlist
          </h1>
          <p style={{ color: '#a1a1aa', margin: '6px 0 0', fontSize: 15 }}>
            Lerne die Köpfe hinter PixelCraft Solutions und ihre aktuellen Rollen kennen.
          </p>
        </div>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Mitglied, ID oder Rolle suchen..."
          style={{
            width: 280,
            maxWidth: '100%',
            padding: '10px 14px',
            borderRadius: 12,
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            color: '#f4f4f5',
            fontSize: 14,
            outline: 'none',
          }}
        />
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
        {FILTERS.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              style={{
                padding: '7px 16px',
                borderRadius: 999,
                fontSize: 12,
                fontWeight: 600,
                cursor: 'pointer',
                border: active
                  ? '1px solid rgba(88,101,242,0.7)'
                  : '1px solid rgba(255,255,255,0.08)',
                background: active ? '#5865F2' : 'rgba(15, 17, 26, 0.65)',
                color: active ? '#ffffff' : '#a1a1aa',
                boxShadow: active ? '0 0 18px rgba(88,101,242,0.35)' : 'none',
                transition: 'all 0.2s ease',
              }}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div
          style={{
            background: 'rgba(15, 17, 26, 0.65)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 16,
            padding: 40,
            textAlign: 'center',
            color: '#a1a1aa',
            fontSize: 14,
          }}
        >
          Keine Teammitglieder gefunden.
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: 20,
          }}
        >
          {filtered.map((m) => {
            const status = presences[m.discordId] || m.fallbackStatus || 'offline';
            const avatarUrl = avatars[m.discordId];

            return (
              <article
                key={m.id}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  background: 'rgba(15, 17, 26, 0.65)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 16,
                  padding: 22,
                  boxShadow: '0 10px 30px -15px rgba(0,0,0,0.7)',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
                    <div style={{ position: 'relative', flexShrink: 0 }}>
                      {avatarUrl ? (
                        <img
                          src={avatarUrl}
                          alt={m.name}
                          width={54}
                          height={54}
                          style={{
                            width: 54,
                            height: 54,
                            borderRadius: 14,
                            objectFit: 'cover',
                            border: '1px solid rgba(255,255,255,0.15)',
                            boxShadow: '0 8px 20px rgba(0,0,0,0.35)',
                          }}
                        />
                      ) : (
                        <div
                          style={{
                            width: 54,
                            height: 54,
                            borderRadius: 14,
                            background: m.avatarBg,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: 18,
                            fontWeight: 800,
                            color: '#fff',
                            border: '1px solid rgba(255,255,255,0.15)',
                            boxShadow: '0 8px 20px rgba(0,0,0,0.35)',
                          }}
                        >
                          {m.initials}
                        </div>
                      )}
                      <span
                        title={`Status: ${STATUS_LABELS[status] || 'Offline'}`}
                        style={{
                          position: 'absolute',
                          bottom: -3,
                          right: -3,
                          width: 14,
                          height: 14,
                          borderRadius: '50%',
                          background: STATUS_COLORS[status] || STATUS_COLORS.offline,
                          border: '2px solid #0f111a',
                        }}
                      />
                    </div>

                    <div style={{ minWidth: 0 }}>
                      <h2
                        style={{
                          margin: 0,
                          fontSize: 19,
                          fontWeight: 700,
                          color: '#fff',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {m.name}
                      </h2>
                      <span
                        style={{
                          display: 'inline-block',
                          marginTop: 5,
                          padding: '2px 8px',
                          borderRadius: 6,
                          fontSize: 11,
                          fontWeight: 600,
                          ...m.badgeStyle,
                        }}
                      >
                        {m.badge}
                      </span>
                    </div>
                  </div>

                  <p style={{ margin: '0 0 14px', fontSize: 13, color: '#a1a1aa', lineHeight: 1.55 }}>
                    {m.bio}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
                    {m.roles.map((role) => (
                      <span
                        key={role}
                        style={{
                          fontSize: 11,
                          padding: '3px 8px',
                          borderRadius: 6,
                          background: 'rgba(255,255,255,0.05)',
                          border: '1px solid rgba(255,255,255,0.08)',
                          color: '#e4e4e7',
                        }}
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    paddingTop: 12,
                    borderTop: '1px solid rgba(255,255,255,0.06)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: 12,
                    color: '#71717a',
                  }}
                >
                  <span>Dabei: {m.joined}</span>
                  <span
                    style={{
                      color: STATUS_COLORS[status] || STATUS_COLORS.offline,
                      fontWeight: 600,
                    }}
                  >
                    {STATUS_LABELS[status] || 'Offline'}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
