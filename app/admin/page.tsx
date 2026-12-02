import { redirect } from 'next/navigation'
import { AdminPledgeTable } from '@/components/admin-pledge-table'
import { isAdminAuthenticated } from '@/lib/admin-auth'
import { createSupabaseServerClient } from '@/lib/supabase/server'

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  if (!(await isAdminAuthenticated())) redirect('/admin/login')

  let pledges: { id: number; donor_name: string; phone: string; category: string; receiving_point: string; preference: string; created_at: string }[] = []
  let totalCount = 0
  let initialLoadError: string | undefined

  try {
    const supabase = createSupabaseServerClient()
    const { data, count, error } = await supabase
      .from('donations')
      .select('id, donor_name, phone, category, receiving_point, preference, created_at', { count: 'exact' })
      .order('created_at', { ascending: false })
      .limit(200)
      .abortSignal(AbortSignal.timeout(10_000))

    if (error) throw error
    pledges = data ?? []
    totalCount = count ?? 0
  } catch (error) {
    console.error('Pledge register query failed:', error)
    initialLoadError = 'The pledge register is temporarily unavailable. Check the database connection and try again.'
  }

  return <AdminPledgeTable pledges={pledges} totalCount={totalCount} initialLoadError={initialLoadError} />
}
