import { NextResponse } from 'next/server'
import { isAdminAuthenticated } from '@/lib/admin-auth'
import { listPledges } from '@/lib/pledges'

export async function GET() {
  if (!(await isAdminAuthenticated())) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  try {
    const { pledges, totalCount } = await listPledges()
    return NextResponse.json({ donations: pledges, count: totalCount })
  } catch (error) {
    console.error('Pledge register query failed:', error)
    return NextResponse.json({ error: 'Unable to load pledges.' }, { status: 500 })
  }
}
