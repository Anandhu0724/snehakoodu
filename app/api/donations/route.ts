import { NextResponse } from 'next/server'
import { createSupabaseServerClient } from '@/lib/supabase/server'
import { isAdminAuthenticated } from '@/lib/admin-auth'

export async function GET() {
  if (!(await isAdminAuthenticated())) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  try {
    const supabase = createSupabaseServerClient()
    const { data: donations, error } = await supabase
      .from('donations')
      .select('id, donor_name, phone, category, description, preference, receiving_point, created_at')
      .order('created_at', { ascending: false })
      .limit(200)
    if (error) throw error
    return NextResponse.json({ donations })
  } catch {
    return NextResponse.json({ error: 'Unable to load pledges.' }, { status: 500 })
  }
}
