import { redirect } from 'next/navigation'
import { AdminPledgeTable } from '@/components/admin-pledge-table'
import { isAdminAuthenticated } from '@/lib/admin-auth'
import { createSupabaseServerClient } from '@/lib/supabase/server'

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  if (!(await isAdminAuthenticated())) redirect('/admin/login')

  const supabase = createSupabaseServerClient()
  const pledges = []
  for (let offset = 0; ; offset += 1000) {
    const { data, error } = await supabase
      .from('donations')
      .select('id, donor_name, phone, category, receiving_point, preference, created_at')
      .order('created_at', { ascending: false })
      .range(offset, offset + 999)
    if (error) throw new Error('Unable to load the pledge register.')
    pledges.push(...(data ?? []))
    if (!data || data.length < 1000) break
  }
  return <AdminPledgeTable pledges={pledges} />
}
