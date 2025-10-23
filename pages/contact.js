import { useState } from 'react'

export default function Contact() {
  const [status, setStatus] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('Submitting...')
    const form = new FormData(e.currentTarget)
    const payload = Object.fromEntries(form.entries())
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Submission failed')
      setStatus('Thanks! We received your message.')
      e.currentTarget.reset()
    } catch (err) {
      setStatus(err.message)
    }
  }

  return (
    <main style={{fontFamily: 'sans-serif', padding: 24, maxWidth: 640}}>
      <h1>Contact Us</h1>
      <form onSubmit={handleSubmit} style={{display: 'grid', gap: 12}}>
        <label>
          Name
          <input name="name" type="text" required placeholder="Your name" style={inputStyle} />
        </label>
        <label>
          Email
          <input name="email" type="email" required placeholder="you@example.com" style={inputStyle} />
        </label>
        <label>
          Subject
          <input name="subject" type="text" required placeholder="Subject" style={inputStyle} />
        </label>
        <label>
          Message
          <textarea name="message" required rows={5} placeholder="How can we help?" style={inputStyle} />
        </label>
        <button type="submit" style={buttonStyle}>Send Message</button>
      </form>
      {status && <p style={{marginTop: 12}}>{status}</p>}
    </main>
  )
}

const inputStyle = {
  display: 'block',
  width: '100%',
  padding: '8px 10px',
  border: '1px solid #ccc',
  borderRadius: 6,
  marginTop: 4,
}

const buttonStyle = {
  padding: '10px 14px',
  background: '#0366d6',
  color: 'white',
  border: 'none',
  borderRadius: 6,
  cursor: 'pointer',
}

