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

export function AdminPledgeTable({ pledges, totalCount, initialLoadError }: { pledges: Pledge[]; totalCount: number; initialLoadError?: string }) {
  const router = useRouter()
  const knownPledgeIds = useRef(new Set(pledges.map((item) => item.id)))
  const [search, setSearch] = useState('')
  const [place, setPlace] = useState('all')
  const [category, setCategory] = useState('all')
  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission | 'unsupported'>('default')
  const [pushEnabled, setPushEnabled] = useState(false)
  const [pushError, setPushError] = useState('')
  const [newSinceOpen, setNewSinceOpen] = useState(0)
  const [loadError, setLoadError] = useState(initialLoadError ?? '')
  const [lastSyncedAt, setLastSyncedAt] = useState<number | null>(null)
  useEffect(() => {
    setNotificationPermission('Notification' in window ? Notification.permission : 'unsupported')
    if ('serviceWorker' in navigator) {
      void navigator.serviceWorker.ready
        .then((registration) => registration.pushManager.getSubscription())
        .then((subscription) => setPushEnabled(Boolean(subscription)))
        .catch(() => undefined)
    }
  }, [])
  const { data } = useSWR<DonationsResponse>('/api/donations', fetchDonations, {
    fallbackData: { donations: pledges, count: totalCount },
    refreshInterval: 5_000,
    revalidateOnMount: false,
    revalidateOnFocus: true,
    revalidateOnReconnect: true,
    onSuccess: (result) => {
      setLoadError('')
      setLastSyncedAt(Date.now())
      const arriving = result.donations.filter((item) => !knownPledgeIds.current.has(item.id))
      result.donations.forEach((item) => knownPledgeIds.current.add(item.id))
      if (!arriving.length) return
      setNewSinceOpen((count) => count + arriving.length)
    },
    onError: () => setLoadError('The pledge register is temporarily unavailable. Please try again shortly.'),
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
    setPushError('')
    if (!('Notification' in window) || !('serviceWorker' in navigator) || !('PushManager' in window)) {
      setNotificationPermission('unsupported')
      return
    }

    try {
      let registration = await navigator.serviceWorker.ready
      const current = await registration.pushManager.getSubscription()
      if (current) {
        const response = await fetch('/api/push', {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ endpoint: current.endpoint }),
        })
        if (!response.ok) throw new Error('Could not disable push alerts for this device.')
        await current.unsubscribe()
        setPushEnabled(false)
        return
      }

      const permission = await Notification.requestPermission()
      setNotificationPermission(permission)
      if (permission !== 'granted') return

      const keyResponse = await fetch('/api/push', { cache: 'no-store' })
      if (!keyResponse.ok) throw new Error('Push alerts are not configured on the server.')
      const { publicKey } = await keyResponse.json() as { publicKey: string }
      const applicationServerKey = Uint8Array.from(atob(publicKey.replace(/-/g, '+').replace(/_/g, '/')), (character) => character.charCodeAt(0))
      const subscription = await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey })
      const response = await fetch('/api/push', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(subscription),
      })
      if (!response.ok) {
        await subscription.unsubscribe()
        throw new Error('Could not save this device for push alerts.')
      }
      setPushEnabled(true)
    } catch (error) {
      setPushError(error instanceof Error ? error.message : 'Could not update push alerts.')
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

  return <main className="admin-shell admin-dashboard"><header className="admin-topbar"><div><p className="eyebrow">NSS UNIT 180 · ADMIN</p><h1>Pledge <em>register</em></h1></div><button className="admin-logout" onClick={logout}>Log out</button></header><section className="admin-panel">{loadError && <p className="admin-load-error" role="alert">{loadError}</p>}<div className="admin-toolbar"><div className="admin-total"><strong>{loadError ? '—' : totalPledges}</strong><span>Total pledges</span>{newSinceOpen > 0 && <span className="admin-new-count" aria-live="polite">{newSinceOpen} new since opening</span>}<span className="admin-live-status">{lastSyncedAt ? `Updated ${new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit' }).format(lastSyncedAt)}` : 'Live refresh every 5 seconds'}</span></div><div className="admin-actions"><div className="admin-notification-control"><button className="admin-alert-button" type="button" onClick={enableNotifications} disabled={notificationPermission === 'unsupported' || notificationPermission === 'denied'}>{pushEnabled ? <BellRing aria-hidden="true" /> : <Bell aria-hidden="true" />}{pushEnabled ? 'Turn off background alerts' : notificationPermission === 'denied' ? 'Alerts blocked' : notificationPermission === 'unsupported' ? 'Alerts unavailable' : 'Enable background alerts'}</button><span>{pushError || (pushEnabled ? 'This device can receive alerts when the admin portal is closed.' : notificationPermission === 'denied' ? 'Allow notifications for this site in your browser settings.' : 'Enable browser notifications to receive new-pledge alerts in the background.')}</span></div><button className="admin-download" onClick={downloadCsv}>Download CSV</button></div></div><div className="admin-filters"><label>Search name or phone<input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search pledges" /></label><label>Drop-off place<select value={place} onChange={(event) => setPlace(event.target.value)}><option value="all">All places</option>{places.map((value) => <option key={value}>{value}</option>)}</select></label><label>Item category<select value={category} onChange={(event) => setCategory(event.target.value)}><option value="all">All categories</option>{categories.map((value) => <option key={value}>{value}</option>)}</select></label></div><div className="admin-table-wrap"><table className="admin-table" aria-label="Donation pledge register"><thead><tr><th scope="col">Name</th><th scope="col">Phone</th><th scope="col">Item category</th><th scope="col">Drop-off place</th><th scope="col">Donor type</th><th scope="col">Date submitted</th></tr></thead><tbody>{visible.map((item) => <tr key={item.id}><td data-label="Name">{item.donor_name}</td><td data-label="Phone"><a href={`tel:${item.phone}`}>{item.phone}</a></td><td data-label="Item category">{item.category}</td><td data-label="Drop-off place">{item.receiving_point}</td><td data-label="Donor type">{item.preference}</td><td data-label="Date submitted">{new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(item.created_at))}</td></tr>)}</tbody></table>{visible.length === 0 && <p className="admin-empty">{loadError ? 'Pledges will appear here when the database connection is restored.' : 'No pledges match these filters.'}</p>}</div></section></main>
}
