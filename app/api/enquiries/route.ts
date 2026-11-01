import { NextResponse } from 'next/server'
import { sql } from 'drizzle-orm'
import { db } from '@/lib/db'

const answers: Record<string, string> = {
  'What can I donate?': 'We welcome clean clothes, books, toys, other useful items, and sponsorship support.',
  'Where do I drop it?': 'Choose any listed department or Reception in the pledge form. Our team will guide you after submission.',
  'Can I sponsor?': 'Yes. Choose Sponsor in the form and mention what you would like to support. The NSS team will contact you.',
}

export async function GET() {
  try {
    const result = await db.execute(sql`
      SELECT id, question, answer, source, created_at
      FROM enquiries
      ORDER BY created_at DESC
      LIMIT 200
    `)
    return NextResponse.json({ enquiries: result.rows })
  } catch {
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

    const answer = answers[question] ?? 'Thanks for your question. Please leave your details in the pledge form and our NSS team will get back to you.'
    const result = await db.execute(sql`
      INSERT INTO enquiries (question, answer, source)
      VALUES (${question}, ${answer}, 'website')
      RETURNING id, question, answer, created_at
    `)
    return NextResponse.json({ enquiry: result.rows[0] }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Unable to save your enquiry.' }, { status: 500 })
  }
}
