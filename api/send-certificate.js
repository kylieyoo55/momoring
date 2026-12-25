// Vercel Serverless API endpoint for emailing official Momoring Certificates.
// Configure RESEND_API_KEY and optionally CERT_FROM_EMAIL in Vercel Environment Variables.
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, message: 'Method not allowed' });
  }
  const { to, cert, html } = req.body || {};
  if (!to || !cert || !html) {
    return res.status(400).json({ ok: false, message: 'Missing recipient, certificate, or html' });
  }
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ ok: false, message: 'Email provider not configured (RESEND_API_KEY)' });
  }
  const from = process.env.CERT_FROM_EMAIL || 'Momoring <onboarding@resend.dev>';
  const subject = `[Momoring] ${cert.levelTitleKo} (${cert.cefr}) 수료증 - ${cert.printName}`;
  try {
    const resp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject,
        html,
      }),
    });
    const body = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      return res.status(resp.status).json({ ok: false, message: body.message || 'Resend API error' });
    }
    return res.status(200).json({ ok: true, id: body.id });
  } catch (err) {
    return res.status(500).json({ ok: false, message: String(err?.message || err) });
  }
}
