import { useEffect, useState } from 'react'
import { KIND_LABELS, PRIORITY_LABELS } from '../lib/labels.js'

const EMPTY = { kind: 'BUG', buildId: '', title: '', description: '', priority: 'MEDIUM' }

// `buildId` preselects the build when the form is opened from a dashboard row.
// Leave out `builds` for feedback about the tracker itself; the Build field is hidden.
export function ReportForm({ builds, buildId, onSubmit, onCancel }) {
  const [values, setValues] = useState(EMPTY)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    setValues({ ...EMPTY, buildId: buildId ?? '' })
    setError('')
  }, [buildId])

  const update = (field) => (e) => setValues({ ...values, [field]: e.target.value })

  // onSubmit may write to the database; keep the form filled in if that fails.
  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      await onSubmit({
        ...values,
        title: values.title.trim(),
        description: values.description.trim(),
      })
      setValues({ ...EMPTY, buildId: buildId ?? '' })
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="build-form" onSubmit={handleSubmit}>
      <h2 className="build-form-title">Report an Issue</h2>

      <fieldset className="field segmented">
        <legend>Type</legend>
        {Object.entries(KIND_LABELS).map(([value, label]) => (
          <label key={value} className="segmented-option">
            <input
              type="radio"
              name="kind"
              value={value}
              checked={values.kind === value}
              onChange={update('kind')}
            />
            {label}
          </label>
        ))}
      </fieldset>

      {builds && (
        <label className="field">
          Build
          <select required value={values.buildId} onChange={update('buildId')}>
            <option value="" disabled>
              Select a build
            </option>
            {builds.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        </label>
      )}

      <label className="field">
        {values.kind === 'BUG' ? 'What went wrong?' : 'What should it do?'}
        <input type="text" required value={values.title} onChange={update('title')} />
      </label>

      <label className="field">
        Details
        <textarea
          rows={4}
          placeholder={
            values.kind === 'BUG'
              ? 'Steps to reproduce, what you expected, what happened'
              : 'Who needs it and why'
          }
          value={values.description}
          onChange={update('description')}
        />
      </label>

      <label className="field">
        Priority
        <select value={values.priority} onChange={update('priority')}>
          {Object.entries(PRIORITY_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>

      {error && <p className="form-error">{error}</p>}

      <div className="build-form-actions">
        <button type="button" className="btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn-primary" disabled={saving}>
          {saving ? 'Submitting…' : 'Submit Report'}
        </button>
      </div>
    </form>
  )
}
