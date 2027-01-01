import { NextResponse } from 'next/server';

const ALLOWED_CHANNELS = {
  '1397866898321838101': 'news',
  '1397866898321838103': 'announcements',
};

// Hinweis: Auf Vercel Serverless ist Map/Memory nicht dauerhaft.
// Für Produktion durch Upstash Redis / Supabase ersetzen.
const globalForFeed = globalThis;
if (!globalForFeed.__pcsDiscordFeed) {
  globalForFeed.__pcsDiscordFeed = [];
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const channelId = searchParams.get('channelId');

  const items = channelId
    ? globalForFeed.__pcsDiscordFeed.filter((m) => m.channelId === channelId)
    : globalForFeed.__pcsDiscordFeed;

  return NextResponse.json({ ok: true, items });
}

export async function POST(request) {
  const authHeader = request.headers.get('authorization') || '';
  const expectedSecret = process.env.BOT_WEBHOOK_SECRET;

  if (!expectedSecret || authHeader !== `Bearer ${expectedSecret}`) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const channelId = String(body.channelId || '');

  if (!ALLOWED_CHANNELS[channelId]) {
    return NextResponse.json({ ok: false, error: 'Channel not allowed' }, { status: 400 });
  }

  const entry = {
    id: String(body.messageId || Date.now()),
    channelId,
    channelType: ALLOWED_CHANNELS[channelId],
    content: String(body.content || '').trim(),
    author: {
      id: String(body.author?.id || ''),
      username: String(body.author?.username || 'Unbekannt'),
      displayName: String(body.author?.displayName || body.author?.username || 'Unbekannt'),
      avatarUrl: String(body.author?.avatarUrl || ''),
      isBot: Boolean(body.author?.isBot),
    },
    attachments: Array.isArray(body.attachments) ? body.attachments : [],
    createdAt: body.createdAt || new Date().toISOString(),
    jumpUrl: body.jumpUrl || '',
  };

  // Upsert nach messageId, damit Edits sauber aktualisiert werden
  const existingIndex = globalForFeed.__pcsDiscordFeed.findIndex((m) => m.id === entry.id);
  if (existingIndex >= 0) {
    globalForFeed.__pcsDiscordFeed[existingIndex] = entry;
  } else {
    globalForFeed.__pcsDiscordFeed.unshift(entry);
  }

  globalForFeed.__pcsDiscordFeed = globalForFeed.__pcsDiscordFeed.slice(0, 100);

  return NextResponse.json({ ok: true, entry });
}
