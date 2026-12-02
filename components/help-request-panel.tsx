'use client'

import { useState } from 'react'

type SubmitStatus = 'idle' | 'submitting' | 'sent' | 'error'

export function HelpRequestPanel() {
  const [isOpen, setIsOpen] = useState(false)
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [message, setMessage] = useState('')

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    setStatus('submitting')
    setMessage('')

    try {
      const response = await fetch('/api/help-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: formData.get('name'), need: formData.get('need') }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error ?? 'Could not send your request.')
      form.reset()
      setStatus('sent')
      setMessage('Thank you. Your request has reached the NSS team.')
    } catch (error) {
      setStatus('error')
      setMessage(error instanceof Error ? error.message : 'Could not send your request.')
    }
  }

  return <div className="help-request-panel">
    <button className="help-request-toggle" type="button" aria-expanded={isOpen} aria-controls="help-request-form" onClick={() => setIsOpen((current) => !current)}>
      {isOpen ? 'Hide help form' : 'Ask for help'}
    </button>
    {isOpen && <form id="help-request-form" className="help-request-form" onSubmit={submit}>
      <label>Your name<input name="name" required minLength={2} maxLength={80} autoComplete="name" /></label>
      <label>What do you need help with?<textarea name="need" required minLength={5} maxLength={1000} rows={4} /></label>
      <button className="help-request-submit" type="submit" disabled={status === 'submitting'}>{status === 'submitting' ? 'Sending...' : 'Send request'}</button>
      {message && <p className={`help-request-status ${status === 'error' ? 'is-error' : ''}`} role="status">{message}</p>}
    </form>}
  </div>
}
