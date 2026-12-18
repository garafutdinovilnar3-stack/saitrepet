// Serverless-обработчик для Vercel (POST /api/lead)
// Переменные окружения в панели Vercel:
//   BOT_TOKEN — токен от @BotFather
//   CHAT_ID   — ваш числовой chat_id

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const token = process.env.BOT_TOKEN;
  const chatId = process.env.CHAT_ID;
  if (!token || !chatId) {
    return res.status(500).json({ error: 'BOT_TOKEN or CHAT_ID is not configured' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const text = String(body.text || '').trim();
    if (!text) {
      return res.status(400).json({ error: 'Empty message text' });
    }

    const tgRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text
      })
    });

    if (!tgRes.ok) {
      const errText = await tgRes.text();
      return res.status(502).json({ error: 'Telegram API error', details: errText });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({ error: 'Internal server error' });
  }
}
