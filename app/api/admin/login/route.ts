import { NextResponse } from 'next/server'
import { ADMIN_COOKIE, ADMIN_EMAIL, adminSessionSeconds, createAdminToken, verifyAdminCredentials } from '@/lib/admin-auth'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  try {
    const { password } = await request.json()
    if (typeof password !== 'string' || password.length > 512) {
      return NextResponse.json({ error: 'Enter the admin password.' }, { status: 400 })
    }
    if (!verifyAdminCredentials(ADMIN_EMAIL, password)) {
      return NextResponse.json({ error: 'Incorrect email or password.' }, { status: 401 })
    }
    const response = NextResponse.json({ ok: true })
    response.cookies.set(ADMIN_COOKIE, createAdminToken(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: adminSessionSeconds,
    })
    return response
  } catch {
    return NextResponse.json({ error: 'Admin sign-in is unavailable. Check server configuration.' }, { status: 503 })
  }
}
