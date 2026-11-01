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
    <div className="form-grid"><label>Donor name<input name="donorName" required placeholder="Your name" /></label><label>Phone number<input name="phone" required placeholder="+91 99944 20724" /></label></div>
    <label>What are you sharing?<select name="category" defaultValue="" required><option value="" disabled>Select a category</option><option>Clothes</option><option>Books</option><option>Stationery</option><option>Toys</option><option>Mixed</option></select></label>
    <label>Tell us a little more<textarea name="description" required placeholder="Example: 12 gently used children&apos;s books" rows={3} /></label>
    <fieldset><legend>How should we receive it?</legend><div className="choice-row"><label><input type="radio" name="preference" value="dropoff" defaultChecked /> I&apos;ll drop it off</label><label><input type="radio" name="preference" value="pickup" /> Please arrange pickup</label></div></fieldset>
    {error && <p className="form-error" role="alert">{error}</p>}
    <button className="primary-button form-submit" disabled={loading}>{loading ? <Loader2 className="spin" /> : 'Pledge my donation'} {!loading && <ArrowUpRight />}</button>
    <p className="form-note">Every pledge is reviewed by the NSS Unit 180 team.</p>
  </form>
}
