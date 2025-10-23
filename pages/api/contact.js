export default function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST'])
    return res.status(405).json({ error: 'Method Not Allowed' })
  }

  try {
    const { name, email, subject, message } = req.body || {}

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: 'All fields are required' })
    }

    // In a real app, send email or persist to DB here
    // For now, just echo back a success with a minimal log
    console.log('New contact submission:', { name, email, subject })

    return res.status(200).json({ ok: true })
  } catch (err) {
    return res.status(500).json({ error: 'Server error' })
  }
}

