import { NextResponse } from 'next/server'
import { createHelpRequest } from '@/lib/help-requests'

export async function POST(request: Request) {
  let body: { name?: unknown; need?: unknown }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Please send your name and what you need.' }, { status: 400 })
  }

  const name = String(body.name ?? '').trim()
  const need = String(body.need ?? '').trim()
  if (name.length < 2 || name.length > 80 || need.length < 5 || need.length > 1000) {
    return NextResponse.json({ error: 'Please enter your name and describe what you need.' }, { status: 400 })
  }

  try {
    await createHelpRequest({ name, need })
    return NextResponse.json({ ok: true }, { status: 201 })
  } catch (error) {
    console.error('Help request save failed:', error)
    return NextResponse.json({ error: 'Unable to send your request right now. Please try again.' }, { status: 500 })
  }
}
