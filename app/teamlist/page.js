const TEAM_MEMBERS = [
  {
    name: 'Sky',
    badge: 'Mitgründer',
    roles: ['Mitgründer'],
    note: 'Gründung & Leitung',
  },
  {
    name: 'Mr.Chill',
    badge: 'Mitgründer',
    roles: ['Mitgründer'],
    note: 'Gründung & Leitung',
  },
  {
    name: 'Anton',
    badge: 'Leitung / Tech',
    roles: [
      'CTO [Chief Technology Officer]',
      'Project Lead',
      'Director of Development/Technical',
      'Lead Developer',
      'Developer',
      'Bot Developer',
      'Script Developer',
      'UI/UX Designer',
      'QA-Tester (Quality Assurance)',
    ],
    note: 'Rollen gemäß Discord-Profil',
  },
  {
    name: 'Abdu Malagi',
    badge: 'Management',
    roles: ['Project Manager', 'Product Manager', 'Kunden'],
    note: 'marv390_45136 · Rollen gemäß Discord-Profil',
  },
];

export default function TeamlistPage() {
  return (
    <section style={{ maxWidth: 960, margin: '0 auto' }}>
      <h1 style={{ marginBottom: 8 }}>Teamlist</h1>
      <p style={{ color: '#9ca3af', marginTop: 0, marginBottom: 24 }}>
        Aktuelle Mitglieder und Rollen von Pixelcraft Solutions.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 16,
        }}
      >
        {TEAM_MEMBERS.map((member) => (
          <article
            key={member.name}
            style={{
              background: '#111622',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 12,
              padding: 18,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'center' }}>
              <h2 style={{ margin: 0, fontSize: 20 }}>{member.name}</h2>
              <span
                style={{
                  fontSize: 12,
                  padding: '3px 10px',
                  borderRadius: 999,
                  background: 'rgba(88,101,242,0.2)',
                  border: '1px solid rgba(88,101,242,0.5)',
                }}
              >
                {member.badge}
              </span>
            </div>

            <p style={{ color: '#9ca3af', fontSize: 13, margin: '6px 0 14px' }}>{member.note}</p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {member.roles.map((role) => (
                <span
                  key={role}
                  style={{
                    fontSize: 12,
                    padding: '4px 8px',
                    borderRadius: 6,
                    background: '#1a2234',
                    color: '#e5e7eb',
                  }}
                >
                  {role}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
