'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, MessageCircle, Send, X } from 'lucide-react'

const answers: Record<string, string> = {
  "What can I donate?": 'We welcome clean clothes, books, toys, other useful items, and sponsorship support.',
  "Where do I drop it?": 'Outside contributors can drop items at Global Reprographics, Kuttikkanam; MyCafe, Pallikkunnu; or the MBCCET Security Hub. MBCCET students and staff can choose a listed department or Reception in the pledge form.',
  "Can I sponsor?": 'Yes. Choose Sponsor in the form and mention what you would like to support. The NSS team will contact you.',
}

export function EnquiryChat() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([{ from: 'bot', text: 'Hi. Have a question about donating? I can help you find the right next step.' }])
  const [input, setInput] = useState('')
  const mountedRef = useRef(false)

  useEffect(() => {
    mountedRef.current = true
    return () => { mountedRef.current = false }
  }, [])

  async function ask(question: string) {
    const fallback = answers[question] ?? 'Thanks for your question. Please leave your details in the pledge form and our NSS team will get back to you.'
    if (!mountedRef.current) return
    setMessages((current) => [...current, { from: 'user', text: question }])
    try {
      const response = await fetch('/api/enquiries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question }) })
      const data = await response.json()
      if (!mountedRef.current) return
      setMessages((current) => [...current, { from: 'bot', text: response.ok ? data.enquiry.answer : fallback }])
    } catch {
      if (!mountedRef.current) return
      setMessages((current) => [...current, { from: 'bot', text: fallback }])
    }
  }

  function submit(event: React.FormEvent) {
    event.preventDefault()
    const question = input.trim()
    if (!question) return
    ask(question)
    setInput('')
  }

  return <div className={`enquiry-chat ${open ? 'is-open' : ''}`}>
    {open && <section className="chat-panel" aria-label="Donation enquiry chat">
      <div className="chat-header"><div><p className="eyebrow">NSS UNIT 180</p><h3>Ask us anything</h3></div><button className="chat-close" type="button" onClick={() => setOpen(false)} aria-label="Close enquiry chat"><X /></button></div>
      <div className="chat-messages">{messages.map((message, index) => <p className={`chat-bubble ${message.from}`} key={`${message.text}-${index}`}>{message.text}</p>)}</div>
      <div className="chat-suggestions">{Object.keys(answers).map((question) => <button key={question} onClick={() => ask(question)}>{question}</button>)}</div>
      <form className="chat-input" onSubmit={submit}><input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Type your question..." aria-label="Your question" /><button aria-label="Send question"><Send /></button></form>
    </section>}
    <button className="chat-launcher" type="button" onClick={() => setOpen((current) => !current)} aria-label={open ? 'Close enquiry chat' : 'Open enquiry chat'}>{open ? <X /> : <MessageCircle />}<span>{open ? 'Close' : 'Enquiries'}</span><ArrowUpRight /></button>
  </div>
}
