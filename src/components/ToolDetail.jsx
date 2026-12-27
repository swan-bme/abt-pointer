import { useState } from 'react'
import { Icon } from './Icon.jsx'
import { PracticeAreaPicker } from './PracticeAreaPicker.jsx'
import { RichTextEditor, sanitize } from './RichTextEditor.jsx'
import { STATUS_LABELS, TYPE_LABELS } from '../lib/labels.js'

const EMPTY_BUILD = {
  name: '',
  summary: '',
  status: 'IDEA',
  type: 'ALERT',
  practiceAreas: [],
  builder: '',
  ownerName: '',
  directUrl: '',
  businessNeed: '',
  impactMetrics: [],
  techStack: { model: '', vectorDb: '', integrations: [] },
  systemPrompts: [],
  documentation: '',
  iterations: [],
  notes: [],
}

// Older builds don't have the detail fields yet.
const withDefaults = (build) => ({
  ...EMPTY_BUILD,
  ...build,
  techStack: { ...EMPTY_BUILD.techStack, ...build.techStack },
})

const splitList = (text, separator) =>
  text
    .split(separator)
    .map((s) => s.trim())
    .filter(Boolean)

// List fields are edited as plain text so commas and new lines can be typed freely.
const toDraft = (build) => ({
  ...build,
  metricsText: build.impactMetrics.join('\n'),
  integrationsText: build.techStack.integrations.join(', '),
})

function fromDraft({ metricsText, integrationsText, ...build }) {
  return {
    ...build,
    name: build.name.trim(),
    summary: build.summary.trim(),
    builder: build.builder.trim(),
    ownerName: build.ownerName.trim(),
    directUrl: build.directUrl.trim(),
    impactMetrics: splitList(metricsText, '\n'),
    techStack: { ...build.techStack, integrations: splitList(integrationsText, ',') },
    documentation: sanitize(build.documentation),
    systemPrompts: build.systemPrompts.filter((p) => p.body.trim()),
    iterations: build.iterations.filter((i) => i.version.trim() || i.title.trim()),
  }
}

const newId = (prefix) => `${prefix}-${Date.now()}`

const monthYear = (date) =>
  date
    ? new Date(`${date}T00:00`).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    : 'Unreleased'

function CardHeader({ title, onEdit, children }) {
  return (
    <div className="card-header">
      <h2 className="card-title">{title}</h2>
      {children}
      {onEdit && (
        <button type="button" className="icon-btn" aria-label={`Edit ${title}`} onClick={onEdit}>
          <Icon name="edit" size={16} />
        </button>
      )}
    </div>
  )
}

// onSave and onPostNote write to the database and return promises.
export function ToolDetail({ build, onSave, onPostNote, onBack, onReport, timeAgo }) {
  const saved = withDefaults(build)
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(() => toDraft(saved))
  const [openPrompt, setOpenPrompt] = useState(saved.systemPrompts[0]?.id ?? null)
  const [copiedId, setCopiedId] = useState(null)
  const [noteText, setNoteText] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const b = editing ? draft : saved
  // Pencils only show while viewing; in edit mode every card is already editable.
  const startEdit = editing
    ? undefined
    : () => {
        setDraft(toDraft(saved))
        setEditing(true)
      }

  const set = (field) => (e) => setDraft((d) => ({ ...d, [field]: e.target.value }))
  const setTech = (field) => (e) =>
    setDraft((d) => ({ ...d, techStack: { ...d.techStack, [field]: e.target.value } }))
  const setItem = (list, id, field) => (e) =>
    setDraft((d) => ({
      ...d,
      [list]: d[list].map((item) => (item.id === id ? { ...item, [field]: e.target.value } : item)),
    }))
  const removeItem = (list, id) =>
    setDraft((d) => ({ ...d, [list]: d[list].filter((item) => item.id !== id) }))

  function addPrompt() {
    const prompt = { id: newId('prompt'), title: '', body: '' }
    setDraft((d) => ({ ...d, systemPrompts: [...d.systemPrompts, prompt] }))
    setOpenPrompt(prompt.id)
  }

  function addIteration() {
    const iteration = { id: newId('it'), version: '', title: '', date: '' }
    setDraft((d) => ({ ...d, iterations: [iteration, ...d.iterations] }))
  }

  // Stay in edit mode if the save fails so nothing typed is lost.
  async function handleSave(e) {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      await onSave(fromDraft(draft))
      setEditing(false)
    } catch (err) {
      setError(`Couldn't save: ${err.message}`)
    } finally {
      setSaving(false)
    }
  }

  // Notes post straight away, even when the rest of the page is being edited.
  async function postNote() {
    const body = noteText.trim()
    if (!body) return
    setError('')
    try {
      await onPostNote(body)
      setNoteText('')
    } catch (err) {
      setError(`Couldn't post the update: ${err.message}`)
    }
  }

  async function copyPrompt(prompt) {
    await navigator.clipboard.writeText(prompt.body)
    setCopiedId(prompt.id)
    setTimeout(() => setCopiedId(null), 1500)
  }

  return (
    <form className="detail" onSubmit={handleSave}>
      <div className="page-header">
        <h1 className="page-title detail-title">
          Tool Detail: {b.name || 'Untitled'}
        </h1>
        <button type="button" className="btn-secondary btn-icon" onClick={onBack}>
          <Icon name="back" size={16} />
          Back to dashboard
        </button>
      </div>

      <div className="card detail-bar">
        {editing ? (
          <div className="detail-bar-fields">
            <label className="field">
              Name of tool
              <input type="text" required value={draft.name} onChange={set('name')} />
            </label>
            <label className="field">
              Status
              <select value={draft.status} onChange={set('status')}>
                {Object.entries(STATUS_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              Type
              <select value={draft.type} onChange={set('type')}>
                {Object.entries(TYPE_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              Builder
              <input type="text" required value={draft.builder} onChange={set('builder')} />
            </label>
            <label className="field">
              Owner
              <input type="text" value={draft.ownerName} onChange={set('ownerName')} />
            </label>
            <label className="field">
              Direct link
              <input
                type="url"
                placeholder="https://"
                value={draft.directUrl}
                onChange={set('directUrl')}
              />
            </label>
            <PracticeAreaPicker
              value={draft.practiceAreas}
              onChange={(practiceAreas) => setDraft((d) => ({ ...d, practiceAreas }))}
            />
          </div>
        ) : (
          <div className="detail-bar-meta">
            <span>
              <strong>Status:</strong>{' '}
              <span className={`pill pill-${b.status.toLowerCase()}`}>{STATUS_LABELS[b.status]}</span>
            </span>
            <span>
              <strong>Type:</strong> {TYPE_LABELS[b.type] ?? '—'}
            </span>
            <span>
              <strong>Builder:</strong> {b.builder || '—'}
            </span>
            <span>
              <strong>Owner:</strong> {b.ownerName || '—'}
            </span>
            {b.practiceAreas.length > 0 && (
              <span>
                <strong>Teams:</strong> {b.practiceAreas.join(', ')}
              </span>
            )}
          </div>
        )}

        <div className="detail-bar-actions">
          {editing ? (
            <>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setEditing(false)}
              >
                Cancel
              </button>
              <button type="submit" className="btn-primary" disabled={saving}>
                {saving ? 'Saving…' : 'Save Changes'}
              </button>
            </>
          ) : (
            <>
              {b.directUrl && (
                <a className="btn-secondary btn-icon" href={b.directUrl} target="_blank" rel="noreferrer">
                  <Icon name="link" size={16} />
                  Direct Link
                </a>
              )}
              <button type="button" className="btn-secondary btn-icon" onClick={() => onReport(build.id)}>
                <Icon name="bug" size={16} />
                Report Issue
              </button>
              <button type="button" className="btn-primary" onClick={startEdit}>
                <Icon name="edit" size={16} />
                Edit Documentation
              </button>
            </>
          )}
        </div>
      </div>

      {error && <p className="form-error">{error}</p>}

      <div className="detail-grid">
        <div className="detail-col">
          <section className="card detail-card">
            <CardHeader title="Context & Problem Statement" onEdit={startEdit} />
            {editing ? (
              <>
                <label className="field">
                  One-line summary (shown on the dashboard)
                  <textarea rows={2} required value={draft.summary} onChange={set('summary')} />
                </label>
                <label className="field">
                  Business need
                  <textarea rows={3} value={draft.businessNeed} onChange={set('businessNeed')} />
                </label>
                <label className="field">
                  Key impact metrics (one per line)
                  <textarea rows={3} value={draft.metricsText} onChange={set('metricsText')} />
                </label>
              </>
            ) : (
              <div className="detail-text">
                {b.summary && <p className="muted">{b.summary}</p>}
                <p>
                  <strong>Business need:</strong> {b.businessNeed || 'Not written yet.'}
                </p>
                {b.impactMetrics.length > 0 && (
                  <>
                    <p>
                      <strong>Key Impact Metrics:</strong>
                    </p>
                    <ul>
                      {b.impactMetrics.map((m) => (
                        <li key={m}>{m}</li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            )}
          </section>

          <section className="card detail-card">
            <CardHeader title="Tech Stack" onEdit={startEdit} />
            {editing ? (
              <>
                <label className="field">
                  Model
                  <input type="text" value={draft.techStack.model} onChange={setTech('model')} />
                </label>
                <label className="field">
                  Vector DB
                  <input type="text" value={draft.techStack.vectorDb} onChange={setTech('vectorDb')} />
                </label>
                <label className="field">
                  Integrations (comma-separated)
                  <input type="text" value={draft.integrationsText} onChange={set('integrationsText')} />
                </label>
              </>
            ) : (
              <dl className="detail-list">
                {b.techStack.model && (
                  <>
                    <dt>Model:</dt>
                    <dd>{b.techStack.model}</dd>
                  </>
                )}
                {b.techStack.vectorDb && (
                  <>
                    <dt>Vector DB:</dt>
                    <dd>{b.techStack.vectorDb}</dd>
                  </>
                )}
                {b.techStack.integrations.length > 0 && (
                  <>
                    <dt>Integrations:</dt>
                    <dd>{b.techStack.integrations.join(', ')}</dd>
                  </>
                )}
              </dl>
            )}
          </section>

          <section className="card detail-card">
            <CardHeader title="System Prompts" onEdit={startEdit} />
            {b.systemPrompts.length === 0 && !editing && <p className="muted">No prompts yet.</p>}
            {b.systemPrompts.map((p) =>
              editing ? (
                <div key={p.id} className="prompt-edit">
                  <div className="prompt-edit-row">
                    <input
                      type="text"
                      aria-label="Prompt title"
                      placeholder="Prompt title"
                      required
                      value={p.title}
                      onChange={setItem('systemPrompts', p.id, 'title')}
                    />
                    <button
                      type="button"
                      className="icon-btn"
                      aria-label="Remove prompt"
                      onClick={() => removeItem('systemPrompts', p.id)}
                    >
                      <Icon name="trash" size={16} />
                    </button>
                  </div>
                  <textarea
                    className="code"
                    rows={6}
                    aria-label="Prompt text"
                    placeholder="Prompt text"
                    value={p.body}
                    onChange={setItem('systemPrompts', p.id, 'body')}
                  />
                </div>
              ) : (
                <div key={p.id} className="prompt">
                  <button
                    type="button"
                    className="prompt-toggle"
                    aria-expanded={openPrompt === p.id}
                    onClick={() => setOpenPrompt(openPrompt === p.id ? null : p.id)}
                  >
                    {p.title || 'Untitled prompt'}
                    <Icon name="chevron" size={16} />
                  </button>
                  {openPrompt === p.id && (
                    <div className="code-block">
                      <button
                        type="button"
                        className="code-copy"
                        aria-label="Copy prompt"
                        onClick={() => copyPrompt(p)}
                      >
                        {copiedId === p.id ? 'Copied' : <Icon name="copy" size={14} />}
                      </button>
                      <pre>{p.body}</pre>
                    </div>
                  )}
                </div>
              ),
            )}
            {editing && (
              <button type="button" className="btn-secondary btn-icon" onClick={addPrompt}>
                <Icon name="plus" size={16} />
                Add prompt
              </button>
            )}
          </section>
        </div>

        <div className="detail-main">
          <section className="card detail-card">
            <CardHeader title="User Guide & Documentation" onEdit={startEdit} />
            <RichTextEditor
              value={b.documentation}
              editing={editing}
              onChange={(html) => setDraft((d) => ({ ...d, documentation: html }))}
            />
          </section>

          <div className="detail-split">
            <section className="card detail-card">
              <CardHeader title="Iterations & Changelog" onEdit={startEdit} />
              {editing && (
                <button type="button" className="btn-secondary btn-icon" onClick={addIteration}>
                  <Icon name="plus" size={16} />
                  Add iteration
                </button>
              )}
              {b.iterations.length === 0 && !editing && <p className="muted">No releases yet.</p>}
              <ol className="timeline">
                {b.iterations.map((it, i) => (
                  <li key={it.id} className={i === 0 ? 'timeline-current' : undefined}>
                    {editing ? (
                      <div className="iteration-edit">
                        <input
                          type="text"
                          aria-label="Version"
                          placeholder="v1.0"
                          value={it.version}
                          onChange={setItem('iterations', it.id, 'version')}
                        />
                        <input
                          type="text"
                          aria-label="What changed"
                          placeholder="What changed"
                          value={it.title}
                          onChange={setItem('iterations', it.id, 'title')}
                        />
                        <input
                          type="date"
                          aria-label="Release date"
                          value={it.date}
                          onChange={setItem('iterations', it.id, 'date')}
                        />
                        <button
                          type="button"
                          className="icon-btn"
                          aria-label="Remove iteration"
                          onClick={() => removeItem('iterations', it.id)}
                        >
                          <Icon name="trash" size={16} />
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="timeline-title">
                          {it.version} – {it.title}
                        </div>
                        <div className="muted">({monthYear(it.date)})</div>
                      </>
                    )}
                  </li>
                ))}
              </ol>
            </section>

            <section className="card detail-card">
              <CardHeader title="Notes & Updates" />
              <textarea
                className="note-input"
                rows={2}
                aria-label="New update or meeting note"
                placeholder="Add new update or meeting note…"
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
              />
              <button
                type="button"
                className="btn-primary note-post"
                disabled={!noteText.trim()}
                onClick={postNote}
              >
                Post Update
              </button>
              <ul className="notes">
                {b.notes.map((n) => (
                  <li key={n.id}>
                    <div className="note-head">
                      <strong>{n.author}</strong>
                      <span className="muted">{timeAgo(n.createdAt)}</span>
                    </div>
                    <p>{n.body}</p>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </form>
  )
}
