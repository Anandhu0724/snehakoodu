import { redirect } from 'next/navigation'
import { AdminHelpRequests } from '@/components/admin-help-requests'
import { AdminPledgeTable } from '@/components/admin-pledge-table'
import { isAdminAuthenticated } from '@/lib/admin-auth'
import { listHelpRequests, type HelpRequest } from '@/lib/help-requests'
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

  let helpRequests: HelpRequest[] = []
  let helpLoadError: string | undefined

  try {
    helpRequests = await listHelpRequests()
  } catch (error) {
    console.error('Help request query failed:', error)
    helpLoadError = 'Help requests are temporarily unavailable. Refresh the page to try again.'
  }

  return <>
    <AdminPledgeTable pledges={pledges} totalCount={totalCount} initialLoadError={initialLoadError} />
    <AdminHelpRequests requests={helpRequests} initialLoadError={helpLoadError} />
  </>
}
