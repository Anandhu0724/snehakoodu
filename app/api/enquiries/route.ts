import { NextResponse } from 'next/server'
import { pool } from '@/lib/db'

const answers: Record<string, string> = {
  'What can I donate?': 'We welcome clean clothes, books, toys, other useful items, and sponsorship support.',
  'Where do I drop it?': 'Here are our drop-off locations. Select a place in the chat for directions.',
  'Can I sponsor?': 'Yes. Choose Sponsor in the form and mention what you would like to support. The NSS team will contact you.',
}

const fallbackAnswer = 'Thanks for your question. Please leave your details in the pledge form and our NSS team will get back to you.'

export async function GET() {
  try {
    const { rows: enquiries } = await pool.query(
      `select id, question, answer, source, created_at
       from enquiries
       order by created_at desc
       limit 200`,
    )
    return NextResponse.json({ enquiries })
  } catch (error) {
    console.error('Enquiry query failed:', error)
    return NextResponse.json({ error: 'Unable to load enquiries.' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const question = String(body.question ?? '').trim()
    if (question.length < 2 || question.length > 500) {
      return NextResponse.json({ error: 'Please enter a valid question.' }, { status: 400 })
    }

    const answer = answers[question] ?? fallbackAnswer
    const { rows } = await pool.query(
      `insert into enquiries (question, answer, source)
       values ($1, $2, 'website')
       returning id, question, answer, created_at`,
      [question, answer],
    )
    return NextResponse.json({ enquiry: rows[0] }, { status: 201 })
  } catch (error) {
    console.error('Enquiry save failed:', error)
    return NextResponse.json({ error: 'Unable to save your enquiry.' }, { status: 500 })
  }
}
