import { redirect } from 'next/navigation'
import { AdminPledgeTable } from '@/components/admin-pledge-table'
import { isAdminAuthenticated } from '@/lib/admin-auth'
import { createSupabaseServerClient } from '@/lib/supabase/server'

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  if (!(await isAdminAuthenticated())) redirect('/admin/login')

  const supabase = createSupabaseServerClient()
  const { data: pledges, count, error } = await supabase
    .from('donations')
    .select('id, donor_name, phone, category, receiving_point, preference, created_at', { count: 'exact' })
    .order('created_at', { ascending: false })
    .limit(200)
    .abortSignal(AbortSignal.timeout(4_000))
  return <AdminPledgeTable pledges={pledges ?? []} totalCount={count ?? 0} initialLoadError={error ? 'The pledge register is temporarily unavailable. Please try again shortly.' : undefined} />
}
