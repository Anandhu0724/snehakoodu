import { NextResponse } from 'next/server'
import { createSupabaseServerClient } from '@/lib/supabase/server'

const answers: Record<string, string> = {
  'What can I donate?': 'We welcome clean clothes, books, toys, other useful items, and sponsorship support.',
  'Where do I drop it?': 'Choose any listed department or Reception in the pledge form. Our team will guide you after submission.',
  'Can I sponsor?': 'Yes. Choose Sponsor in the form and mention what you would like to support. The NSS team will contact you.',
}

export async function GET() {
  try {
    const supabase = createSupabaseServerClient()
    const { data: enquiries, error } = await supabase
      .from('enquiries')
      .select('id, question, answer, source, created_at')
      .order('created_at', { ascending: false })
      .limit(200)
    if (error) throw error
    return NextResponse.json({ enquiries })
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
    const supabase = createSupabaseServerClient()
    const { data: enquiry, error } = await supabase
      .from('enquiries')
      .insert({ question, answer, source: 'website' })
      .select('id, question, answer, created_at')
      .single()
    if (error) throw error
    return NextResponse.json({ enquiry }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Unable to save your enquiry.' }, { status: 500 })
  }
}
