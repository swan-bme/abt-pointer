import { useState } from 'react'
import { PracticeAreaPicker } from './PracticeAreaPicker.jsx'
import { CLIENT_TYPE_LABELS, STATUS_LABELS, TYPE_LABELS } from '../lib/labels.js'

const EMPTY = {
  name: '',
  summary: '',
  status: 'IDEA',
  type: 'ALERT',
  clientType: 'INTERNAL',
  clientName: '',
  practiceAreas: [],
  builder: '',
  ownerName: '',
}

export function AddBuildForm({ onSubmit, onCancel }) {
  const [values, setValues] = useState(EMPTY)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const update = (field) => (e) => setValues({ ...values, [field]: e.target.value })

  // onSubmit writes to the database; keep the form filled in if that fails.
  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      await onSubmit({
        name: values.name.trim(),
        summary: values.summary.trim(),
        status: values.status,
        type: values.type,
        clientType: values.clientType,
        // Only external builds name a client.
        clientName: values.clientType === 'EXTERNAL' ? values.clientName.trim() : null,
        practiceAreas: values.practiceAreas,
        builder: values.builder.trim(),
        ownerName: values.ownerName.trim() || null,
      })
      setValues(EMPTY)
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="build-form" onSubmit={handleSubmit}>
      <h2 className="build-form-title">Add New Build</h2>

      <label className="field">
        Name of tool
        <input type="text" required value={values.name} onChange={update('name')} />
      </label>

      <label className="field">
        Description
        <textarea rows={3} required value={values.summary} onChange={update('summary')} />
      </label>

      <label className="field">
        Status
        <select value={values.status} onChange={update('status')}>
          {Object.entries(STATUS_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        Type
        <select value={values.type} onChange={update('type')}>
          {Object.entries(TYPE_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>

      <fieldset className="field segmented">
        <legend>Client</legend>
        {Object.entries(CLIENT_TYPE_LABELS).map(([value, label]) => (
          <label key={value} className="segmented-option">
            <input
              type="radio"
              name="clientType"
              value={value}
              checked={values.clientType === value}
              onChange={update('clientType')}
            />
            {label}
          </label>
        ))}
      </fieldset>

      {values.clientType === 'EXTERNAL' && (
        <label className="field">
          Client name
          <input type="text" required value={values.clientName} onChange={update('clientName')} />
        </label>
      )}

      <PracticeAreaPicker
        value={values.practiceAreas}
        onChange={(practiceAreas) => setValues({ ...values, practiceAreas })}
      />

      <label className="field">
        Builder
        <input type="text" required value={values.builder} onChange={update('builder')} />
      </label>

      <label className="field">
        Owner
        <input type="text" value={values.ownerName} onChange={update('ownerName')} />
      </label>

      {error && <p className="form-error">{error}</p>}

      <div className="build-form-actions">
        <button type="button" className="btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn-primary" disabled={saving}>
          {saving ? 'Saving…' : 'Add Build'}
        </button>
      </div>
    </form>
  )
}
