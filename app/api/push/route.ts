import { NextResponse } from 'next/server'
import { isAdminAuthenticated } from '@/lib/admin-auth'
import { getVapidPublicKey } from '@/lib/push-notifications'
import { pool } from '@/lib/db'

export const runtime = 'nodejs'

export async function GET() {
  if (!(await isAdminAuthenticated())) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  try {
    return NextResponse.json({ publicKey: getVapidPublicKey() })
  } catch {
    return NextResponse.json({ error: 'Push alerts are not configured.' }, { status: 503 })
  }
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid subscription.' }, { status: 400 })
  }

  if (!body || typeof body !== 'object') return NextResponse.json({ error: 'Invalid subscription.' }, { status: 400 })
  const subscription = body as { endpoint?: unknown; keys?: { p256dh?: unknown; auth?: unknown } }
  const { endpoint, keys } = subscription
  if (
    typeof endpoint !== 'string' || endpoint.length > 4096 || !endpoint.startsWith('https://') ||
    !keys || typeof keys.p256dh !== 'string' || keys.p256dh.length > 512 ||
    typeof keys.auth !== 'string' || keys.auth.length > 512
  ) return NextResponse.json({ error: 'Invalid subscription.' }, { status: 400 })

  try {
    await pool.query(
      `INSERT INTO public.push_subscriptions (endpoint, p256dh, auth)
       VALUES ($1, $2, $3)
       ON CONFLICT (endpoint) DO UPDATE SET p256dh = EXCLUDED.p256dh, auth = EXCLUDED.auth`,
      [endpoint, keys.p256dh, keys.auth],
    )
    return NextResponse.json({ success: true }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Unable to save this device for push alerts.' }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })

  let endpoint: unknown
  try {
    endpoint = (await request.json()).endpoint
  } catch {
    return NextResponse.json({ error: 'Invalid subscription.' }, { status: 400 })
  }
  if (typeof endpoint !== 'string' || endpoint.length > 4096 || !endpoint.startsWith('https://')) {
    return NextResponse.json({ error: 'Invalid subscription.' }, { status: 400 })
  }

  try {
    await pool.query('DELETE FROM public.push_subscriptions WHERE endpoint = $1', [endpoint])
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Unable to remove this device from push alerts.' }, { status: 500 })
  }
}
