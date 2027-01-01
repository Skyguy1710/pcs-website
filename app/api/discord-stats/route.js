import { NextResponse } from 'next/server';

const globalForStats = globalThis;
if (!globalForStats.__pcsStats) {
  globalForStats.__pcsStats = {
    staffTotal: 4,
    staffOnline: 4,
    openApplications: 3,
    lastSyncAt: null,
  };
}

export async function GET() {
  const feed = globalForStats.__pcsDiscordFeed || [];
  const latestAnnouncement =
    feed.find((m) => m.channelId === '1397866898321838103') || feed[0] || null;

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

  const body = await request.json();
  globalForStats.__pcsStats = {
    staffTotal: Number(body.staffTotal ?? globalForStats.__pcsStats.staffTotal),
    staffOnline: Number(body.staffOnline ?? globalForStats.__pcsStats.staffOnline),
    openApplications: Number(
      body.openApplications ?? globalForStats.__pcsStats.openApplications
    ),
    lastSyncAt: new Date().toISOString(),
  };

  return NextResponse.json({ ok: true, stats: globalForStats.__pcsStats });
}
v
