import { useRef } from 'react'
import { Icon } from './Icon.jsx'
import { ReportForm } from './ReportForm.jsx'
import { KIND_LABELS, PRIORITY_LABELS, REPORT_STATUS_LABELS } from '../lib/labels.js'

// Bugs and feature requests about the AI Builds Tracker itself, not a specific build.
export function AppFeedback({ reports, timeAgo, onAdd, onStatusChange }) {
  const dialog = useRef(null)

  function addReport(values) {
    onAdd(values)
    dialog.current.close()
  }

  return (
    <section className="card detail-card">
      <div className="card-header">
        <h2 className="card-title">Tracker Feedback</h2>
        <button
          type="button"
          className="btn-secondary btn-icon"
          onClick={() => dialog.current.showModal()}
        >
          <Icon name="bug" size={16} />
          Report an Issue
        </button>
      </div>

      <div className="table-wrap">
        <table className="builds-table">
          <thead>
            <tr>
              <th>Report</th>
              <th>Priority</th>
              <th>Reported By</th>
              <th>Filed</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((r) => (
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
            {reports.length === 0 && (
              <tr>
                <td colSpan={5} className="empty">
                  No feedback yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <dialog ref={dialog} className="modal" aria-label="Report an issue with the tracker">
        <ReportForm onSubmit={addReport} onCancel={() => dialog.current.close()} />
      </dialog>
    </section>
  )
}
