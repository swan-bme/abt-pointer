import { useState } from 'react'
import { Icon } from './Icon.jsx'
import { KIND_LABELS, PRIORITY_LABELS, REPORT_STATUS_LABELS } from '../lib/labels.js'

export function ReportsPage({ reports, builds, query, timeAgo, onStatusChange }) {
  const [kind, setKind] = useState('')
  const [status, setStatus] = useState('')

  const buildName = (id) => builds.find((b) => b.id === id)?.name ?? 'Unknown build'

  const q = query.trim().toLowerCase()
  const visible = reports.filter(
    (r) =>
      (!kind || r.kind === kind) &&
      (!status || r.status === status) &&
      (!q || r.title.toLowerCase().includes(q) || r.description.toLowerCase().includes(q)),
  )

  const openCount = (k) => reports.filter((r) => r.kind === k && r.status === 'OPEN').length

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">Bugs &amp; Feature Requests</h1>
          <p className="page-subtitle">
            {openCount('BUG')} open bugs · {openCount('FEATURE')} open feature requests
          </p>
        </div>
      </div>

      <div className="filters">
        <label className="filter">
          <span className="sr-only">Type</span>
          <select value={kind} onChange={(e) => setKind(e.target.value)}>
            <option value="" hidden>Type</option>
            <option value="">All</option>
            {Object.entries(KIND_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label className="filter">
          Status:
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">All</option>
            {Object.entries(REPORT_STATUS_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="card table-wrap">
        <table className="builds-table">
          <thead>
            <tr>
              <th>Report</th>
              <th>Build</th>
              <th>Priority</th>
              <th>Reported By</th>
              <th>Filed</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((r) => (
              <tr key={r.id}>
                <td>
                  <div className="tool">
                    <span className={`tool-icon tone-${r.kind === 'BUG' ? 'red' : 'blue'}`}>
                      <Icon name={r.kind === 'BUG' ? 'bug' : 'plus'} />
                    </span>
                    <div>
                      <div className="tool-name">{r.title}</div>
                      <div className="tool-status">{KIND_LABELS[r.kind]}</div>
                    </div>
                  </div>
                </td>
                <td className="muted">{buildName(r.buildId)}</td>
                <td>
                  <span className={`pill pill-priority-${r.priority.toLowerCase()}`}>
                    {PRIORITY_LABELS[r.priority]}
                  </span>
                </td>
                <td>{r.reportedBy}</td>
                <td className="muted nowrap">{timeAgo(r.createdAt)}</td>
                <td>
                  <select
                    className={`status-select status-${r.status.toLowerCase()}`}
                    aria-label={`Status of ${r.title}`}
                    value={r.status}
                    onChange={(e) => onStatusChange(r.id, e.target.value)}
                  >
                    {Object.entries(REPORT_STATUS_LABELS).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
            {visible.length === 0 && (
              <tr>
                <td colSpan={6} className="empty">
                  No reports match these filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  )
}
