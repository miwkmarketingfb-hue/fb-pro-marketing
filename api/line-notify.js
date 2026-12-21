export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const LINE_USER_ID = process.env.LINE_USER_ID;
  const LINE_TOKEN = process.env.LINE_CHANNEL_ACCESS_TOKEN;

  if (!LINE_USER_ID || !LINE_TOKEN) {
    return res.status(500).json({ error: 'Missing LINE_USER_ID or LINE_CHANNEL_ACCESS_TOKEN in Vercel Environment Variables' });
  }

  const { contact_name, phone, line_id, fanpage_url, industry, ad_spend, pain_points, notes, preferred_date, preferred_time, booking_platform, booking_summary } = req.body || {};

  const problemsText = Array.isArray(pain_points) && pain_points.length > 0
    ? pain_points.join(', ')
    : '-';

  const bookingText = booking_summary
    || [preferred_date, preferred_time, booking_platform].filter(Boolean).join(' ')
    || '-';

  const messageText = [
    '🔔 มีลูกค้าใหม่ติดต่อจากหน้าเว็บ!',
    `👤 ชื่อ: ${contact_name || '-'}`,
    `📞 เบอร์โทร: ${phone || '-'}`,
    `💬 LINE ID: ${line_id || '-'}`,
    `🌐 เพจ/เว็บ: ${fanpage_url || '-'}`,
    `🏢 ธุรกิจ: ${industry || '-'}`,
    `💰 งบโฆษณา: ${ad_spend || '-'}`,
    `📅 นัดตรวจสด: ${bookingText}`,
    `⚠️ ปัญหาหลัก: ${problemsText}`,
    `🎯 เป้าหมาย/เพิ่มเติม: ${notes || '-'}`
  ].join('\n');

  try {
    const response = await fetch('https://api.line.me/v2/bot/message/push', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${LINE_TOKEN}`
      },
      body: JSON.stringify({
        to: LINE_USER_ID,
        messages: [{ type: 'text', text: messageText }]
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      return res.status(response.status).json({ error: errText });
    }

    return res.status(200).json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
