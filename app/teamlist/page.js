'use client';

import { useState } from 'react';

const TEAM_MEMBERS = [
  {
    id: 1,
    name: 'Sky',
    initials: 'SK',
    avatarBg: 'linear-gradient(135deg, #f43f5e, #f97316)',
    status: 'online',
    badge: 'Mitgründer / CTO',
    badgeStyle: {
      background: 'rgba(244, 63, 94, 0.15)',
      color: '#fda4af',
      border: '1px solid rgba(244, 63, 94, 0.3)',
    },
    categories: ['leadership'],
    roles: [
      'Mitgründer',
      'Project Lead',
      'Chief of Technology Officer',
      'Director of Development/Technical',
      'Lead Developer',
    ],
    bio: 'Visionär und Hauptentwickler hinter PixelCraft Solutions. Verantwortlich für Strategie, Infrastruktur und technische Leitung.',
    joined: 'Jan. 2024',
  },
  {
    id: 2,
    name: 'Paul',
    initials: 'PA',
    avatarBg: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    status: 'online',
    badge: 'CEO / Project Lead',
    badgeStyle: {
      background: 'rgba(99, 102, 241, 0.15)',
      color: '#a5b4fc',
      border: '1px solid rgba(99, 102, 241, 0.3)',
    },
    categories: ['leadership'],
    roles: [
      'Chief Executive Officer',
      'Operations/Community Director',
      'Project Lead',
    ],
    bio: 'Leitet die operativen Abläufe, Community-Strukturen und koordiniert Projekte bei PixelCraft Solutions.',
    joined: 'Jan. 2024',
  },
  {
    id: 3,
    name: 'Mr.Chill',
    initials: 'MC',
    avatarBg: 'linear-gradient(135deg, #a855f7, #6366f1)',
    status: 'online',
    badge: 'Mitgründer / Co-Owner',
    badgeStyle: {
      background: 'rgba(168, 85, 247, 0.15)',
      color: '#d8b4fe',
      border: '1px solid rgba(168, 85, 247, 0.3)',
    },
    categories: ['leadership'],
    roles: ['Mitgründer'],
    bio: 'Co-Founder & Leitung der internen Abläufe. Sorgt dafür, dass im Team und auf dem Discord alles entspannt rund läuft.',
    joined: 'Jan. 2024',
  },
  {
    id: 4,
    name: 'Anton',
    initials: 'AN',
    avatarBg: 'linear-gradient(135deg, #06b6d4, #2563eb)',
    status: 'idle',
    badge: 'COO / Leitung & Tech',
    badgeStyle: {
      background: 'rgba(6, 182, 212, 0.15)',
      color: '#67e8f9',
      border: '1px solid rgba(6, 182, 212, 0.3)',
    },
    categories: ['leadership', 'development'],
    roles: [
      'COO [Chief Operating Officer]',
      'Project Lead',
      'Director of Development/Technical',
      'Lead Developer',
      'Developer',
      'Bot Developer',
      'Script Developer',
      'UI/UX Designer',
      'QA-Tester (Quality Assurance)',
    ],
    bio: 'Koordiniert neue Features, Web-Projekte und unterstützt aktiv bei technischen Integrationen und Discord-Bots.',
    joined: 'März 2024',
  },
  {
    id: 5,
    name: 'Abdu Malagi',
    initials: 'AM',
    avatarBg: 'linear-gradient(135deg, #10b981, #0d9488)',
    status: 'online',
    badge: 'Management',
    badgeStyle: {
      background: 'rgba(16, 185, 129, 0.15)',
      color: '#6ee7b7',
      border: '1px solid rgba(16, 185, 129, 0.3)',
    },
    categories: ['management'],
    roles: ['Project Manager', 'Product Manager', 'Kunden'],
    bio: 'Ansprechpartner für die Community, Kundenbetreuung und Projektkoordination bei PixelCraft Solutions.',
    joined: 'Juni 2024',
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

  const query = search.trim().toLowerCase();
  const filtered = TEAM_MEMBERS.filter((m) => {
    const matchesFilter = filter === 'all' || m.categories.includes(filter);
    const matchesSearch =
      !query ||
      m.name.toLowerCase().includes(query) ||
      m.badge.toLowerCase().includes(query) ||
      m.bio.toLowerCase().includes(query) ||
      m.roles.some((r) => r.toLowerCase().includes(query));
    return matchesFilter && matchesSearch;
  });

  return (
    <section style={{ maxWidth: 1180, margin: '0 auto' }}>
      {/* Kopfzeile + Suche */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
