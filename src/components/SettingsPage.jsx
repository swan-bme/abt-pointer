import { useState } from 'react'
import { AppFeedback } from './AppFeedback.jsx'
import { PracticeAreaPicker } from './PracticeAreaPicker.jsx'


// possible todos:
        {/* TODO: Preferences card (default dashboard filters, theme). */}


export const DEFAULT_SETTINGS = {
  email: '',
  practiceAreas: [],
  notifyOnReport: true,
}

export function SettingsPage({
  settings,
  onSave,
  onSignOut,
  feedback,
  timeAgo,
  onAddFeedback,
  onFeedbackStatusChange,
}) {
  const [draft, setDraft] = useState(settings)

  //save changes preference
  const dirty = JSON.stringify(draft) !== JSON.stringify(settings)

  function handleSubmit(e) {
    e.preventDefault()
    onSave(draft)
  }

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">Manage your profile and settings</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <section className="card detail-card">
          <div className="card-header">
            <h2 className="card-title">Profile</h2>
            <button type="button" className="btn-secondary" onClick={onSignOut}>
              Sign out
            </button>
          </div>

          <label className="field">
            Email
            <input type="email" value={draft.email} readOnly />
          </label>

          <PracticeAreaPicker
            value={draft.practiceAreas}
            onChange={(practiceAreas) => setDraft({ ...draft, practiceAreas })}
          />
        </section>

        <section className="card detail-card">
          <div className="card-header">
            <h2 className="card-title">Notifications</h2>
          </div>

          <label>
            <input
              type="checkbox"
              checked={draft.notifyOnReport}
              onChange={(e) => setDraft({ ...draft, notifyOnReport: e.target.checked })}
            />{' '}
            Email me when a report is filed on one of my builds
          </label>
        </section>


        <div className="build-form-actions">
          <button
            type="button"
            className="btn-secondary"
            disabled={!dirty}
            onClick={() => setDraft(settings)}
          >
            Cancel
          </button>
          <button type="submit" className="btn-primary" disabled={!dirty}>
            Save
          </button>
        </div>
      </form>

      {/* Outside the settings <form>: AppFeedback has its own form, and forms can't nest. */}
      <AppFeedback
        reports={feedback}
        timeAgo={timeAgo}
        onAdd={onAddFeedback}
        onStatusChange={onFeedbackStatusChange}
      />
    </>
  )
}
