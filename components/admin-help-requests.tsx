import type { HelpRequest } from '@/lib/help-requests'

const dateFormatter = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Kolkata' })

export function AdminHelpRequests({ requests, initialLoadError }: { requests: HelpRequest[]; initialLoadError?: string }) {
  return <section className="admin-shell admin-help-section" aria-labelledby="help-requests-heading">
    <div className="help-requests-heading">
      <p className="eyebrow">NSS UNIT 180 · NEEDY PORTAL</p>
      <h2 id="help-requests-heading">Help <em>requests</em></h2>
    </div>
    <div className="admin-panel">
      {initialLoadError && <p className="admin-load-error" role="alert">{initialLoadError}</p>}
      {!initialLoadError && requests.length === 0 && <p className="help-request-empty">No help requests yet.</p>}
      {!initialLoadError && requests.length > 0 && <ul className="help-request-list">
        {requests.map((request) => <li className="help-request-card" key={request.id}>
          <div className="help-request-card-top">
            <h3>{request.name}</h3>
            <time dateTime={request.created_at.toISOString()}>{dateFormatter.format(request.created_at)}</time>
          </div>
          <p>{request.need}</p>
        </li>)}
      </ul>}
    </div>
  </section>
}
