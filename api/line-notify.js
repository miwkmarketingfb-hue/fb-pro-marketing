export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const LINE_USER_ID = 'U2b65a653e0742062372ca34b4634efcd';
  const LINE_TOKEN = 'rlDwVh6eNVyLmlZQ0aP9j/wnZykhxs7pjUSBWOmgGl2C9qSTxw5U1AVuO2qdBz26nDUMTQTXWZ1QrmAzx8VrS/XD9aNAtN+68ZMbeDxIe9uLzFsEtW9mmD/3VooznyF3W7cyiqDVExX1YMKuffa9UgdB04t89/1O/w1cDnyilFU=';

  const { contact_name, phone, line_id, fanpage_url, industry, ad_spend, pain_points, notes } = req.body || {};

  const problemsText = Array.isArray(pain_points) && pain_points.length > 0
    ? pain_points.join(', ')
    : '-';

  const messageText = [
    '🔔 มีลูกค้าใหม่ติดต่อจากหน้าเว็บ!',
    `👤 ชื่อ: ${contact_name || '-'}`,
    `📞 เบอร์โทร: ${phone || '-'}`,
    `💬 LINE ID: ${line_id || '-'}`,
    `🌐 เพจ/เว็บ: ${fanpage_url || '-'}`,
    `🏢 ธุรกิจ: ${industry || '-'}`,
    `💰 งบโฆษณา: ${ad_spend || '-'}`,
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
