import 'server-only'
import { createHmac, timingSafeEqual } from 'node:crypto'
import { cookies } from 'next/headers'

export const ADMIN_EMAIL = 'nssunitno.180@gmail.com'
export const ADMIN_COOKIE = 'snehakoodu_admin_session'
const SESSION_SECONDS = 60 * 60 * 8

type SessionPayload = { email: string; exp: number }

function getAdminPassword() {
  const password = process.env.ADMIN_PASSWORD
  if (!password || password.length < 12) throw new Error('ADMIN_PASSWORD must contain at least 12 characters.')
  return password
}

function sign(payload: string) {
  return createHmac('sha256', getAdminPassword()).update(payload).digest('base64url')
}

export function verifyAdminCredentials(email: string, password: string) {
  const submittedEmail = email.trim().toLowerCase()
  const expectedEmail = ADMIN_EMAIL.toLowerCase()
  const emailMatches = submittedEmail === expectedEmail
  const passwordHash = createHmac('sha256', getAdminPassword()).update(password).digest()
  const expectedHash = createHmac('sha256', getAdminPassword()).update(getAdminPassword()).digest()
  return emailMatches && timingSafeEqual(passwordHash, expectedHash)
}

export function createAdminToken() {
  const payload: SessionPayload = { email: ADMIN_EMAIL, exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS }
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url')
  return `${encoded}.${sign(encoded)}`
}

export function verifyAdminToken(token?: string) {
  if (!token) return false
  const [encoded, signature, ...extra] = token.split('.')
  if (!encoded || !signature || extra.length) return false
  const expected = Buffer.from(sign(encoded))
  const actual = Buffer.from(signature)
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) return false
  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString()) as SessionPayload
    return payload.email === ADMIN_EMAIL && Number.isInteger(payload.exp) && payload.exp > Math.floor(Date.now() / 1000)
  } catch {
    return false
  }
}

export async function isAdminAuthenticated() {
  const cookieStore = await cookies()
  return verifyAdminToken(cookieStore.get(ADMIN_COOKIE)?.value)
}

export const adminSessionSeconds = SESSION_SECONDS
