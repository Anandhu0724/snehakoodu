'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Bell, BellRing } from 'lucide-react'
import useSWR from 'swr'

type Pledge = {
  id: number
  donor_name: string
  phone: string
  category: string
  receiving_point: string
  preference: string
  created_at: string
}

type DonationsResponse = { donations: Pledge[]; count: number }

async function fetchDonations(url: string): Promise<DonationsResponse> {
  const response = await fetch(url, { cache: 'no-store' })
  if (!response.ok) throw new Error('Unable to refresh the pledge register.')
  return response.json()
}

function csvCell(value: string) {
  const safe = /^[=+@\-\t\r]/.test(value) ? `'${value}` : value
  return `"${safe.replaceAll('"', '""')}"`
}

export function AdminPledgeTable({ pledges }: { pledges: Pledge[] }) {
  const router = useRouter()
  const knownPledgeIds = useRef(new Set(pledges.map((item) => item.id)))
  const [search, setSearch] = useState('')
  const [place, setPlace] = useState('all')
  const [category, setCategory] = useState('all')
  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission | 'unsupported'>('default')
  const [newSinceOpen, setNewSinceOpen] = useState(0)
  useEffect(() => {
    setNotificationPermission('Notification' in window ? Notification.permission : 'unsupported')
  }, [])
  const { data } = useSWR<DonationsResponse>('/api/donations', fetchDonations, {
    fallbackData: { donations: pledges, count: pledges.length },
    refreshInterval: 20_000,
    revalidateOnFocus: true,
    revalidateOnReconnect: true,
    onSuccess: (result) => {
      const arriving = result.donations.filter((item) => !knownPledgeIds.current.has(item.id))
      result.donations.forEach((item) => knownPledgeIds.current.add(item.id))
      if (!arriving.length) return
      setNewSinceOpen((count) => count + arriving.length)
      if (typeof window === 'undefined' || !('Notification' in window) || Notification.permission !== 'granted') return
      const newest = arriving.sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))[0]
      const options: NotificationOptions = {
        body: `New contribution in ${newest.category}. Open the admin portal to review it.`,
        icon: '/pwa-icon-192.png',
        tag: `snehakoodu-pledge-${newest.id}`,
        data: { url: '/admin' },
      }
      if ('serviceWorker' in navigator) {
        void navigator.serviceWorker.ready.then((registration) => registration.showNotification('New contribution received', options)).catch(() => new Notification('New contribution received', options))
      } else {
        new Notification('New contribution received', options)
      }
    },
  })
  const refreshedPledges = data?.donations ?? pledges
  const refreshedIds = useMemo(() => new Set(refreshedPledges.map((item) => item.id)), [refreshedPledges])
  const currentPledges = useMemo(() => [...refreshedPledges, ...pledges.filter((item) => !refreshedIds.has(item.id))].sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at)), [refreshedPledges, pledges, refreshedIds])
  const totalPledges = data?.count ?? pledges.length
  const places = useMemo(() => [...new Set(currentPledges.map((item) => item.receiving_point))].sort(), [currentPledges])
  const categories = useMemo(() => [...new Set(currentPledges.map((item) => item.category))].sort(), [currentPledges])
  const visible = useMemo(() => {
    const query = search.trim().toLowerCase()
    return currentPledges.filter((item) => (!query || item.donor_name.toLowerCase().includes(query) || item.phone.includes(query)) && (place === 'all' || item.receiving_point === place) && (category === 'all' || item.category === category))
  }, [currentPledges, search, place, category])

  async function enableNotifications() {
    if (!('Notification' in window)) {
      setNotificationPermission('unsupported')
      return
    }
    try {
      setNotificationPermission(await Notification.requestPermission())
    } catch {
      setNotificationPermission('unsupported')
    }
  }

  function downloadCsv() {
    const headings = ['Name', 'Phone', 'Item category', 'Drop-off place', 'Donor type', 'Date submitted']
    const rows = visible.map((item) => [item.donor_name, item.phone, item.category, item.receiving_point, item.preference, new Date(item.created_at).toISOString()])
    const content = [headings, ...rows].map((row) => row.map(csvCell).join(',')).join('\r\n')
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([content], { type: 'text/csv;charset=utf-8' }))
    link.download = 'snehakoodu-pledges.csv'
    link.click()
    URL.revokeObjectURL(link.href)
  }

  async function logout() {
    await fetch('/api/admin/logout', { method: 'POST' })
    router.replace('/admin/login')
    router.refresh()
  }

  return <main className="admin-shell admin-dashboard"><header className="admin-topbar"><div><p className="eyebrow">NSS UNIT 180 · ADMIN</p><h1>Pledge <em>register</em></h1></div><button className="admin-logout" onClick={logout}>Log out</button></header><section className="admin-panel"><div className="admin-toolbar"><div className="admin-total"><strong>{totalPledges}</strong><span>Total pledges</span>{newSinceOpen > 0 && <span className="admin-new-count" aria-live="polite">{newSinceOpen} new since opening</span>}</div><div className="admin-actions"><div className="admin-notification-control"><button className="admin-alert-button" type="button" onClick={enableNotifications} disabled={notificationPermission === 'granted' || notificationPermission === 'unsupported' || notificationPermission === 'denied'}>{notificationPermission === 'granted' ? <BellRing aria-hidden="true" /> : <Bell aria-hidden="true" />}{notificationPermission === 'granted' ? 'Alerts on' : notificationPermission === 'denied' ? 'Alerts blocked' : notificationPermission === 'unsupported' ? 'Alerts unavailable' : 'Enable device alerts'}</button><span>{notificationPermission === 'granted' ? 'Checks for new pledges every 20 seconds while this portal is open.' : notificationPermission === 'denied' ? 'Allow notifications for this site in your browser settings.' : 'Turn on device notifications for live pledge updates.'}</span></div><button className="admin-download" onClick={downloadCsv}>Download CSV</button></div></div><div className="admin-filters"><label>Search name or phone<input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search pledges" /></label><label>Drop-off place<select value={place} onChange={(event) => setPlace(event.target.value)}><option value="all">All places</option>{places.map((value) => <option key={value}>{value}</option>)}</select></label><label>Item category<select value={category} onChange={(event) => setCategory(event.target.value)}><option value="all">All categories</option>{categories.map((value) => <option key={value}>{value}</option>)}</select></label></div><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Name</th><th>Phone</th><th>Item category</th><th>Drop-off place</th><th>Donor type</th><th>Date submitted</th></tr></thead><tbody>{visible.map((item) => <tr key={item.id}><td>{item.donor_name}</td><td><a href={`tel:${item.phone}`}>{item.phone}</a></td><td>{item.category}</td><td>{item.receiving_point}</td><td>{item.preference}</td><td>{new Date(item.created_at).toLocaleString()}</td></tr>)}</tbody></table>{visible.length === 0 && <p className="admin-empty">No pledges match these filters.</p>}</div></section></main>
}
