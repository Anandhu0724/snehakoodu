'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'

type Pledge = {
  id: number
  donor_name: string
  phone: string
  category: string
  receiving_point: string
  preference: string
  created_at: string
}

function csvCell(value: string) {
  const safe = /^[=+@\-\t\r]/.test(value) ? `'${value}` : value
  return `"${safe.replaceAll('"', '""')}"`
}

export function AdminPledgeTable({ pledges }: { pledges: Pledge[] }) {
  const router = useRouter()
  const [search, setSearch] = useState('')
  const [place, setPlace] = useState('all')
  const [category, setCategory] = useState('all')
  const places = useMemo(() => [...new Set(pledges.map((item) => item.receiving_point))].sort(), [pledges])
  const categories = useMemo(() => [...new Set(pledges.map((item) => item.category))].sort(), [pledges])
  const visible = useMemo(() => {
    const query = search.trim().toLowerCase()
    return pledges.filter((item) => (!query || item.donor_name.toLowerCase().includes(query) || item.phone.includes(query)) && (place === 'all' || item.receiving_point === place) && (category === 'all' || item.category === category))
  }, [pledges, search, place, category])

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

  return <main className="admin-shell admin-dashboard"><header className="admin-topbar"><div><p className="eyebrow">NSS UNIT 180 · ADMIN</p><h1>Pledge <em>register</em></h1></div><button className="admin-logout" onClick={logout}>Log out</button></header><section className="admin-panel"><div className="admin-toolbar"><div className="admin-total"><strong>{pledges.length}</strong><span>Total pledges</span></div><button className="admin-download" onClick={downloadCsv}>Download CSV</button></div><div className="admin-filters"><label>Search name or phone<input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search pledges" /></label><label>Drop-off place<select value={place} onChange={(event) => setPlace(event.target.value)}><option value="all">All places</option>{places.map((value) => <option key={value}>{value}</option>)}</select></label><label>Item category<select value={category} onChange={(event) => setCategory(event.target.value)}><option value="all">All categories</option>{categories.map((value) => <option key={value}>{value}</option>)}</select></label></div><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Name</th><th>Phone</th><th>Item category</th><th>Drop-off place</th><th>Donor type</th><th>Date submitted</th></tr></thead><tbody>{visible.map((item) => <tr key={item.id}><td>{item.donor_name}</td><td><a href={`tel:${item.phone}`}>{item.phone}</a></td><td>{item.category}</td><td>{item.receiving_point}</td><td>{item.preference}</td><td>{new Date(item.created_at).toLocaleString()}</td></tr>)}</tbody></table>{visible.length === 0 && <p className="admin-empty">No pledges match these filters.</p>}</div></section></main>
}
