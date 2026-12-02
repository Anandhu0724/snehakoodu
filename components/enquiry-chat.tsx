'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, MessageCircle, Send, X } from 'lucide-react'
import { dropOffMapLinks, outsideDropOffs, studentDropOffs } from '@/lib/drop-off-places'
import { defaultFollowUps, welcomeMessage, type EnquiryReply } from '@/lib/enquiry-replies'

type ChatMessage = { id: number; from: 'bot' | 'user'; text: string; showDropOffs?: boolean }

const requestFailedMessage = 'Something went wrong on our side, but your question is still welcome. Please try again in a moment.'

function DropOffDetails() {
  return <div className="chat-drop-details">
    <p className="chat-drop-heading">Students drop at</p>
    <ul>{studentDropOffs.map((point) => <li key={point}>{point}</li>)}</ul>
    <p className="chat-drop-heading">Outside donors drop at</p>
    <ul>{outsideDropOffs.map((point) => <li key={point}>{point}</li>)}</ul>
    <div className="chat-location-links">{dropOffMapLinks.map((location) => <a href={location.href} key={location.name} target="_blank" rel="noopener noreferrer">{location.name}<ArrowUpRight aria-hidden="true" /></a>)}</div>
  </div>
}

export function EnquiryChat() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([{ id: 0, from: 'bot', text: welcomeMessage }])
  const [followUps, setFollowUps] = useState<string[]>(defaultFollowUps)
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const nextIdRef = useRef(1)
  const messagesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesRef.current?.scrollTo({ top: messagesRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, isTyping])

  function addMessage(message: Omit<ChatMessage, 'id'>) {
    const id = nextIdRef.current++
    setMessages((current) => [...current, { id, ...message }])
  }

  function addBotReply(reply: Pick<EnquiryReply, 'answer' | 'showDropOffs' | 'followUps'>) {
    addMessage({ from: 'bot', text: reply.answer, showDropOffs: reply.showDropOffs })
    setFollowUps(reply.followUps)
  }

  async function ask(question: string) {
    const trimmed = question.trim()
    if (!trimmed || isTyping) return

    addMessage({ from: 'user', text: trimmed })
    setInput('')
    setIsTyping(true)
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: trimmed }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error ?? 'Enquiry failed')
      addBotReply(data.reply)
    } catch {
      addBotReply({ answer: requestFailedMessage, showDropOffs: false, followUps: defaultFollowUps })
    } finally {
      setIsTyping(false)
    }
  }

  function submit(event: React.FormEvent) {
    event.preventDefault()
    ask(input)
  }

  return <div className={`enquiry-chat ${open ? 'is-open' : ''}`}>
    {open && <section className="chat-panel" aria-label="Donation enquiry chat">
      <div className="chat-header"><div><p className="eyebrow">NSS UNIT 180</p><h3>Ask us anything</h3></div><button className="chat-close" type="button" onClick={() => setOpen(false)} aria-label="Close enquiry chat"><X /></button></div>
      <div className="chat-messages" ref={messagesRef} role="log" aria-live="polite">
        {messages.map((message) => <div className="chat-message-group" key={message.id}>
          <p className={`chat-bubble ${message.from}`}>{message.text}</p>
          {message.showDropOffs && <DropOffDetails />}
        </div>)}
        {isTyping && <p className="chat-bubble bot chat-typing" role="status"><span aria-hidden="true" /><span aria-hidden="true" /><span aria-hidden="true" /><span className="sr-only">NSS assistant is typing</span></p>}
      </div>
      <div className="chat-suggestions">{followUps.map((question) => <button key={question} type="button" disabled={isTyping} onClick={() => ask(question)}>{question}</button>)}</div>
      <form className="chat-input" onSubmit={submit}>
        <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about donating, drop-offs, or help..." aria-label="Your question" maxLength={500} />
        <button type="submit" aria-label="Send question" disabled={isTyping || !input.trim()}><Send /></button>
      </form>
    </section>}
    <button className="chat-launcher" type="button" onClick={() => setOpen((current) => !current)} aria-label={open ? 'Close enquiry chat' : 'Open enquiry chat'}>{open ? <X /> : <MessageCircle />}<span>{open ? 'Close' : 'Enquiries'}</span><ArrowUpRight /></button>
  </div>
}
