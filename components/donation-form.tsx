'use client'

import { FormEvent, useState } from 'react'
import { ArrowUpRight, Check, Loader2 } from 'lucide-react'

export function DonationForm() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true); setError('')
    const form = new FormData(event.currentTarget)
    const payload = Object.fromEntries(form.entries())
    const response = await fetch('/api/donate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
    const data = await response.json()
    setLoading(false)
    if (!response.ok) { setError(data.error ?? 'Please try again.'); return }
    setSent(true)
  }

  if (sent) return <div className="success-state"><div className="success-icon"><Check /></div><p className="eyebrow">Pledge received</p><h3>നന്ദി, നിങ്ങളുടെ സ്നേഹം എത്തും.</h3><p>We&apos;ll be in touch shortly to arrange the next step.</p><button className="text-button" onClick={() => setSent(false)}>Make another pledge <ArrowUpRight /></button></div>

  return <form className="donation-form" onSubmit={submit}>
    <div className="form-grid"><label>Your name<input name="donorName" required placeholder="What should we call you?" /></label><label>Phone number<input name="phone" required placeholder="+91 99944 20724" /></label></div>
    <label>What would you like to support?<select name="category" defaultValue="" required><option value="" disabled>Choose an item</option><option>Clothes</option><option>Books</option><option>Toys</option><option>Other things</option><option>Sponsor</option></select></label>
    <label>Tell us a little more<textarea name="description" required placeholder="Example: clean, gently-used clothes for children" rows={3} /></label>
    <label>Where would you like to send it?<select name="receivingPoint" defaultValue="" required><option value="" disabled>Select a receiving point</option><option>Computer Science Department</option><option>Civil Department</option><option>AI Department</option><option>EEE Department</option><option>ECE Department</option><option>MECH Department</option><option>S&amp;H Department</option><option>Reception</option></select></label>
    <fieldset><legend>How would you prefer we respond?</legend><div className="choice-row"><label><input type="radio" name="preference" value="dropoff" defaultChecked /> Call me</label><label><input type="radio" name="preference" value="pickup" /> Send me a message</label></div></fieldset>
    {error && <p className="form-error" role="alert">{error}</p>}
    <button className="primary-button form-submit" disabled={loading}>{loading ? <Loader2 className="spin" /> : 'Pledge my donation'} {!loading && <ArrowUpRight />}</button>
    <p className="form-note">Every pledge is reviewed by the NSS Unit 180 team.</p>
  </form>
}
