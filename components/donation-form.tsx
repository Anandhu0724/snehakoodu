'use client'

import { FormEvent, useState } from 'react'
import { ArrowUpRight, Check, Loader2 } from 'lucide-react'

const studentDropOffs = ['Computer Science Department', 'Civil Department', 'AI Department', 'EEE Department', 'ECE Department', 'MECH Department', 'S&H Department', 'Reception']
const outsideDropOffs = ['Global Reprographics, Kuttikkanam', 'MyCafe, Pallikkunnu', 'MBCCET Security Hub']
const categories = ['Clothes', 'Toys', 'Stationery', 'Other things', 'Sponsor']

export function DonationForm() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [donorType, setDonorType] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    setError('')
    const form = new FormData(event.currentTarget)
    const payload = Object.fromEntries(form.entries())
    try {
      const response = await fetch('/api/donate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      const data = await response.json()
      if (!response.ok) {
        setError(data.error ?? 'Please try again.')
        return
      }
      setSent(true)
    } catch {
      setError('We could not submit your pledge. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (sent) return <div className="success-state"><div className="success-icon"><Check /></div><p className="eyebrow">Contribution received</p><h3>Thank you for your kindness.</h3><p>Our volunteers will reach you soon to coordinate your contribution.</p><p className="form-note">Your details are used only by the NSS Unit 180 team to coordinate this drive.</p><button className="text-button" onClick={() => { setSent(false); setDonorType('') }}>Make another pledge <ArrowUpRight /></button></div>

  const dropOffs = donorType === 'Outside Contributor' ? outsideDropOffs : donorType === 'MBCCET Student / Staff' ? studentDropOffs : []

  return <form className="donation-form" onSubmit={submit}>
    <label>Who are you?<select name="donorType" value={donorType} onChange={(event) => setDonorType(event.target.value)} required><option value="" disabled>Select your donor type</option><option>MBCCET Student / Staff</option><option>Outside Contributor</option></select></label>
    <div className="form-grid"><label>Name<input name="name" required minLength={2} maxLength={120} placeholder="Your full name" autoComplete="name" /></label><label>Phone number<input name="phone" required type="tel" inputMode="numeric" pattern="[0-9]{10}" minLength={10} maxLength={10} placeholder="10-digit mobile number" autoComplete="tel-national" /></label></div>
    <label>What would you like to support?<select name="category" defaultValue="" required><option value="" disabled>Choose an item</option>{categories.map((category) => <option key={category}>{category}</option>)}</select></label>
    <label>Tell us a little more <span className="optional-label">(optional)</span><textarea name="message" maxLength={1000} placeholder="Any details that can help our volunteers" rows={3} /></label>
    <label>Drop-off place<select name="dropOffPlace" defaultValue="" required disabled={!donorType}><option value="" disabled>{donorType ? 'Choose a drop-off place' : 'Select who you are first'}</option>{dropOffs.map((place) => <option key={place}>{place}</option>)}</select></label>
    {error && <p className="form-error" role="alert">{error}</p>}
    <button className="primary-button form-submit" disabled={loading}>{loading ? <Loader2 className="spin" /> : 'Thank you for your kindness.'} {!loading && <ArrowUpRight />}</button>
    <p className="form-note">Your details are used only by the NSS Unit 180 team to coordinate this drive.</p>
  </form>
}
