import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const globalForStats = globalThis;

if (!globalForStats.__pcsStats) {
  globalForStats.__pcsStats = {
    staffTotal: 4,
    staffOnline: 4,
    openApplications: 3,
    lastSyncAt: null,
  };
}

if (!Array.isArray(globalForStats.__pcsDiscordFeed)) {
  globalForStats.__pcsDiscordFeed = [];
}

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

  globalForStats.__pcsStats = {
    staffTotal: Number.isFinite(Number(body.staffTotal))
      ? Number(body.staffTotal)
      : prev.staffTotal,
    staffOnline: Number.isFinite(Number(body.staffOnline))
      ? Number(body.staffOnline)
      : prev.staffOnline,
    openApplications: Number.isFinite(Number(body.openApplications))
      ? Number(body.openApplications)
      : prev.openApplications,
    lastSyncAt: new Date().toISOString(),
  };

  return NextResponse.json({ ok: true, stats: globalForStats.__pcsStats });
}
