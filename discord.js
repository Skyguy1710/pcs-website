const WATCHED_CHANNELS = new Set([
  '1397866898321838101', // News
  '1397866898321838103', // Announcements
]);

async function syncMessageToWebsite(message) {
  if (!message.guild || !WATCHED_CHANNELS.has(message.channel.id)) return;

  const payload = {
    messageId: message.id,
    channelId: message.channel.id,
    content: message.content || (message.embeds?.[0]?.description ?? ''),
    createdAt: message.createdAt.toISOString(),
    jumpUrl: message.url,
    attachments: [...message.attachments.values()].map((a) => a.url),
    author: {
      id: message.author.id,
      username: message.author.username,
      displayName: message.member?.displayName || message.author.globalName || message.author.username,
      avatarUrl: message.member?.displayAvatarURL({ size: 128 }) || message.author.displayAvatarURL({ size: 128 }),
      isBot: message.author.bot,
    },
  };

  await fetch('https://pcs-website-seven-sepia.vercel.app/api/discord-feed', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.BOT_WEBHOOK_SECRET}`,
    },
    body: JSON.stringify(payload),
  });
}

client.on('messageCreate', syncMessageToWebsite);
client.on('messageUpdate', (_oldMsg, newMsg) => syncMessageToWebsite(newMsg));
