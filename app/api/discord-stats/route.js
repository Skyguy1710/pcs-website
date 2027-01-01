import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const globalForStats = globalThis;

if (!globalForStats.__pcsStats) {
  globalForStats.__pcsStats = {
    staffTotal: 4,
    staffOnline: 4,
    openPositions: 0,
    lastSyncAt: null,
    presences: {},
    avatars: {},
  };
}

if (!Array.isArray(globalForStats.__pcsDiscordFeed)) {
  globalForStats.__pcsDiscordFeed = [];
}

const VALID_STATUSES = new Set(['online', 'idle', 'dnd', 'offline']);

export async function GET() {
  const feed = globalForStats.__pcsDiscordFeed;
  const latestAnnouncement =
    feed.find((m) => m && m.channelId === '1397866898321838103') ||
    feed[0] ||
    null;

  return NextResponse.json({
    ok: true,
    stats: globalForStats.__pcsStats,
    latestAnnouncement,
  });
}

export async function POST(request) {
  const authHeader = request.headers.get('authorization') || '';
  const expectedSecret = process.env.BOT_WEBHOOK_SECRET;

  if (!expectedSecret || authHeader !== `Bearer ${expectedSecret}`) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  let body = {};
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON' }, { status: 400 });
  }

  const prev = globalForStats.__pcsStats;
  const nextPresences = { ...(prev.presences || {}) };
  const nextAvatars = { ...(prev.avatars || {}) };

  if (body.presences && typeof body.presences === 'object') {
    for (const [id, status] of Object.entries(body.presences)) {
      if (VALID_STATUSES.has(status)) {
        nextPresences[String(id)] = status;
      }
    }
  }

  if (body.avatars && typeof body.avatars === 'object') {
    for (const [id, url] of Object.entries(body.avatars)) {
      if (typeof url === 'string' && url.startsWith('https://cdn.discordapp.com/')) {
        nextAvatars[String(id)] = url;
      }
    }
  }

  const rawPositions = body.openPositions ?? body.openApplications;

  globalForStats.__pcsStats = {
    staffTotal: Number.isFinite(Number(body.staffTotal))
      ? Number(body.staffTotal)
      : prev.staffTotal,
    staffOnline: Number.isFinite(Number(body.staffOnline))
      ? Number(body.staffOnline)
      : prev.staffOnline,
    openPositions: Number.isFinite(Number(rawPositions))
      ? Number(rawPositions)
      : prev.openPositions,
    lastSyncAt: new Date().toISOString(),
    presences: nextPresences,
    avatars: nextAvatars,
  };

  return NextResponse.json({ ok: true, stats: globalForStats.__pcsStats });
}
