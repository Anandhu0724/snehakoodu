import { NextResponse } from 'next/server'
import { createSupabaseServerClient } from '@/lib/supabase/server'
import { sendDonorSms } from '@/lib/twilio'

const categories = new Set(['Clothes', 'Toys', 'Stationery', 'Other things', 'Sponsor'])
const receivingPoints = new Set(['Computer Science Department', 'Civil Department', 'AI Department', 'EEE Department', 'ECE Department', 'MECH Department', 'S&H Department', 'Reception'])
const preferences = new Set(['dropoff', 'pickup'])

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const donorName = String(body.donorName ?? '').trim()
    const phone = String(body.phone ?? '').trim()
    const category = String(body.category ?? '').trim()
    const description = String(body.description ?? '').trim()
    const receivingPoint = String(body.receivingPoint ?? '').trim()
    const preference = String(body.preference ?? 'dropoff').trim()

    if (donorName.length < 2 || donorName.length > 120) throw new Error('Please enter a valid name.')
    if (!/^[+\d\s()-]{7,30}$/.test(phone)) throw new Error('Please enter a valid phone number.')
    if (!categories.has(category)) throw new Error('Please choose a valid category.')
    if (description.length < 2 || description.length > 1000) throw new Error('Please describe your donation.')
    if (!receivingPoints.has(receivingPoint)) throw new Error('Please choose a receiving point.')
    if (!preferences.has(preference)) throw new Error('Please choose a collection preference.')

    const supabase = createSupabaseServerClient()
    const { data: pledge, error } = await supabase
      .from('donations')
      .insert({ donor_name: donorName, phone, category, description, preference, receiving_point: receivingPoint })
      .select('id, donor_name, category, receiving_point, created_at')
      .single()
    if (error) throw new Error('Unable to save your pledge.')

    let smsSent = false
    try {
      smsSent = await sendDonorSms(phone)
    } catch {
      smsSent = false
    }

    return NextResponse.json({ pledge, smsSent }, { status: 201 })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to save your pledge.'
    return NextResponse.json({ error: message }, { status: 400 })
  }
}
