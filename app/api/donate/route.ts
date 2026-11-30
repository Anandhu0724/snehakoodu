import { NextResponse } from 'next/server'
import { createSupabaseServerClient } from '@/lib/supabase/server'
import { sendPledgePushNotification } from '@/lib/push-notifications'

const categories = new Set(['Clothes', 'Toys', 'Stationery', 'Other things', 'Sponsor'])
const studentDropOffs = new Set(['Computer Science Department', 'Civil Department', 'AI Department', 'EEE Department', 'ECE Department', 'MECH Department', 'S&H Department', 'Reception'])
const outsideDropOffs = new Set(['Global Reprographics, Kuttikkanam', 'MyCafe, Pallikkunnu', 'MBCCET Security Hub'])
const donorTypes = new Set(['MBCCET Student / Staff', 'Outside Contributor'])

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Please submit valid pledge details.' }, { status: 400 })
  }

  const donorName = String(body.name ?? '').trim()
  const phone = String(body.phone ?? '').replace(/\D/g, '')
  const donorType = String(body.donorType ?? '').trim()
  const category = String(body.category ?? '').trim()
  const message = String(body.message ?? '').trim()
  const dropOffPlace = String(body.dropOffPlace ?? '').trim()

  if (donorName.length < 2 || donorName.length > 120) return NextResponse.json({ error: 'Please enter a valid name.' }, { status: 400 })
  if (!/^\d{10}$/.test(phone)) return NextResponse.json({ error: 'Enter a valid 10-digit phone number.' }, { status: 400 })
  if (!donorTypes.has(donorType)) return NextResponse.json({ error: 'Please choose who you are.' }, { status: 400 })
  if (!categories.has(category)) return NextResponse.json({ error: 'Please choose a valid category.' }, { status: 400 })
  if (message.length > 1000) return NextResponse.json({ error: 'The message must be under 1,000 characters.' }, { status: 400 })
  const allowedPlaces = donorType === 'Outside Contributor' ? outsideDropOffs : studentDropOffs
  if (!allowedPlaces.has(dropOffPlace)) return NextResponse.json({ error: 'Please choose a valid drop-off place.' }, { status: 400 })

  try {
    const supabase = createSupabaseServerClient()
    const { error } = await supabase.from('donations').insert({
      donor_name: donorName,
      phone,
      category,
      description: message,
      receiving_point: dropOffPlace,
      preference: donorType,
    })
    if (error) throw error
    try {
      await sendPledgePushNotification(category)
    } catch {
      // Push delivery must not make a saved pledge appear to have failed.
    }
    return NextResponse.json({ success: true }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Unable to save your pledge right now. Please try again.' }, { status: 500 })
  }
}
