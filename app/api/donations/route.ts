import { NextResponse } from 'next/server'
import { createSupabaseServerClient } from '@/lib/supabase/server'
import { isAdminAuthenticated } from '@/lib/admin-auth'

export async function GET() {
  if (!(await isAdminAuthenticated())) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  try {
    const supabase = createSupabaseServerClient()
    const { data: donations, error, count } = await supabase
      .from('donations')
      .select('id, donor_name, phone, category, description, preference, receiving_point, created_at', { count: 'exact' })
      .order('created_at', { ascending: false })
      .limit(200)
      .abortSignal(AbortSignal.timeout(10_000))
    if (error) throw error
    return NextResponse.json({ donations, count: count ?? 0 })
  } catch (error) {
    console.error('Pledge register query failed:', error)
    return NextResponse.json({ error: 'Unable to load pledges.' }, { status: 500 })
  }
}
