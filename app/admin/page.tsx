import { redirect } from 'next/navigation'
import { AdminPledgeTable } from '@/components/admin-pledge-table'
import { isAdminAuthenticated } from '@/lib/admin-auth'
import { listPledges, type Pledge } from '@/lib/pledges'

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  if (!(await isAdminAuthenticated())) redirect('/admin/login')

  let pledges: Pledge[] = []
  let totalCount = 0
  let initialLoadError: string | undefined

  try {
    const result = await listPledges()
    pledges = result.pledges
    totalCount = result.totalCount
  } catch (error) {
    console.error('Pledge register query failed:', error)
    initialLoadError = 'The pledge register is temporarily unavailable. Check the database connection and try again.'
  }

  return <AdminPledgeTable pledges={pledges} totalCount={totalCount} initialLoadError={initialLoadError} />
}
