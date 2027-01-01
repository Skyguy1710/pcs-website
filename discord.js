const STAFF_ROLE_ID = '1557785552131072130';
const GUILD_ID = '1397866897810129007';
const STATS_URL = 'https://pcs-website-seven-sepia.vercel.app/api/discord-stats';

let isPushing = false;

async function pushStaffStats(client) {
  if (isPushing) return;
  isPushing = true;

  try {
    const secret = process.env.BOT_WEBHOOK_SECRET;
    if (!secret) {
      console.warn('[pcs-stats] BOT_WEBHOOK_SECRET fehlt.');
      return;
    }

    const guild =
      client.guilds.cache.get(GUILD_ID) || (await client.guilds.fetch(GUILD_ID));
    const members = await guild.members.fetch({ withPresences: true });

    const staff = members.filter(
      (m) => !m.user.bot && m.roles.cache.has(STAFF_ROLE_ID)
    );
    const staffOnline = staff.filter((m) =>
      ['online', 'idle', 'dnd'].includes(m.presence?.status)
    ).size;

    const res = await fetch(STATS_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${secret}`,
      },
      body: JSON.stringify({
        staffTotal: staff.size,
        staffOnline,
      }),
    });

    if (!res.ok) {
      const text = await res.text().catch(() => '');
      console.error(`[pcs-stats] HTTP ${res.status}: ${text}`);
    }
  } catch (err) {
    console.error('[pcs-stats] Sync fehlgeschlagen:', err);
  } finally {
    isPushing = false;
  }
}

client.once('clientReady', () => {
  pushStaffStats(client);
  setInterval(() => pushStaffStats(client), 60_000);
});
