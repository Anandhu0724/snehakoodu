import { NextResponse } from 'next/server'
import { pool } from '@/lib/db'
import { replyToEnquiry } from '@/lib/enquiry-replies'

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

    const reply = replyToEnquiry(question)
    await pool.query(
      `insert into enquiries (question, answer, source)
       values ($1, $2, 'website')`,
      [question, reply.answer],
    )
    return NextResponse.json({ reply }, { status: 201 })
  } catch (error) {
    console.error('Enquiry save failed:', error)
    return NextResponse.json({ error: 'Unable to save your enquiry.' }, { status: 500 })
  }
}
