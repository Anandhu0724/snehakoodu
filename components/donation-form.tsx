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

  if (sent) return <div className="success-state"><div className="success-icon"><Check /></div><p className="eyebrow">Message received</p><h3>നന്ദി, ഞങ്ങൾ നിങ്ങളോടൊപ്പം ഉണ്ട്.</h3><p>We&apos;ll be in touch shortly. You took an important first step.</p><button className="text-button" onClick={() => setSent(false)}>Make another pledge <ArrowUpRight /></button></div>

  return <form className="donation-form" onSubmit={submit}>
    <div className="form-grid"><label>Your name<input name="donorName" required placeholder="What should we call you?" /></label><label>Phone number<input name="phone" required placeholder="+91 99944 20724" /></label></div>
    <label>What would you like support with?<select name="category" defaultValue="" required><option value="" disabled>Choose a starting point</option><option>Talk it out</option><option>Find support</option><option>Take one step</option><option>Stay connected</option><option>Something else</option></select></label>
    <label>Share only what feels comfortable<textarea name="description" required placeholder="You can start with one sentence..." rows={3} /></label>
    <fieldset><legend>How would you prefer we respond?</legend><div className="choice-row"><label><input type="radio" name="preference" value="dropoff" defaultChecked /> Call me</label><label><input type="radio" name="preference" value="pickup" /> Send me a message</label></div></fieldset>
    {error && <p className="form-error" role="alert">{error}</p>}
    <button className="primary-button form-submit" disabled={loading}>{loading ? <Loader2 className="spin" /> : 'Send a private message'} {!loading && <ArrowUpRight />}</button>
    <p className="form-note">Your message is handled with care by the NSS Unit 180 team.</p>
  </form>
}
