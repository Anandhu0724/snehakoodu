'use client'

import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function AdminLoginPage() {
  const router = useRouter()
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setPending(true)
    const form = new FormData(event.currentTarget)
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: form.get('email'), password: form.get('password') }),
      })
      const result = await response.json()
      if (!response.ok) {
        setError(result.error ?? 'Unable to sign in.')
        setPending(false)
        return
      }
      router.replace('/admin')
      router.refresh()
    } catch {
      setError('Unable to sign in. Please try again.')
      setPending(false)
    }
  }

  return <main className="admin-shell"><a href="/" className="admin-back">← Back to Snehakoodu</a><section className="admin-login-card"><p className="eyebrow">NSS UNIT 180 · SECURE ACCESS</p><h1>Admin<br /><em>Portal</em></h1><p className="admin-intro">Sign in to review donation pledges.</p><form className="admin-login-form" onSubmit={signIn}><label>Email<input name="email" type="email" autoComplete="email" autoCapitalize="none" inputMode="email" spellCheck={false} required /></label><label>Password<input name="password" type="password" autoComplete="current-password" required /></label>{error && <p className="form-error" role="alert">{error}</p>}<button className="primary-button form-submit" disabled={pending}>{pending ? 'Signing in…' : 'Sign in'}</button></form></section></main>
}
