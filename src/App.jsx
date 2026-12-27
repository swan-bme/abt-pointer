import { useRef, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { signOut } from 'firebase/auth'
import {
  addProjectUpdate,
  createProject,
  createReport,
  getProject,
  listProjects,
  listReports,
  updateReport,
} from '@dataconnect/generated'
import logo from './assets/bme-logo.png'
import { auth, dataConnect } from './lib/firebase.js'
import { fromProject, fromProjectRow, fromReport, saveBuild } from './lib/builds.js'
import { Icon } from './components/Icon.jsx'
import { AddBuildForm } from './components/form.jsx'
import { ReportForm } from './components/ReportForm.jsx'
import { ReportsPage } from './components/ReportsPage.jsx'
import { DEFAULT_SETTINGS, SettingsPage } from './components/SettingsPage.jsx'
import { SignInGate } from './components/SignIn.jsx'
import { ToolDetail } from './components/ToolDetail.jsx'
import { CLIENT_TYPE_LABELS, TEAM, STATUS_LABELS, TYPE_LABELS } from './lib/labels.js'
import './App.css'

const TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'grid' },
//  { id: 'builds', label: 'Builds', icon: 'wrench' },
  { id: 'reports', label: 'Reports', icon: 'bug' },
  { id: 'settings', label: 'Settings', icon: 'settings' },
]

const unique = (values) => [...new Set(values)].sort()

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

function timeAgo(date) {
  const minutes = Math.round((Date.now() - date.getTime()) / 60000)
  if (minutes < 60) return `${Math.max(minutes, 1)} min ago`
  const hours = Math.round(minutes / 60)
  if (hours < 24) return `${hours} hr${hours === 1 ? '' : 's'} ago`
  const days = Math.round(hours / 24)
  if (days === 1) return 'Yesterday'
  if (days < 7) return `${days} days ago`
  const weeks = Math.round(days / 7)
  if (weeks < 5) return `${weeks} week${weeks === 1 ? '' : 's'} ago`
  return date.toLocaleDateString()
}

function ClientCell({ build }) {
  return (
    <>
      <span className={`pill pill-client-${build.clientType.toLowerCase()}`}>
        {CLIENT_TYPE_LABELS[build.clientType]}
      </span>
      {build.clientName && <div className="client-name">{build.clientName}</div>}
    </>
  )
}

function StatusPill({ status }) {
  return <span className={`pill pill-${status.toLowerCase()}`}>{STATUS_LABELS[status]}</span>
}

const initials = (user) =>
  (user.displayName || user.email)
    .split(/[\s@.]+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')

// Not the generated useListProjects etc.: the SDK's default fetch policy replays the last
// result it saw, so refetching after a write would show stale data. TanStack Query caches.
const SERVER_ONLY = { fetchPolicy: 'SERVER_ONLY' }
const useServerQuery = (queryKey, run) =>
  useQuery({ queryKey, queryFn: async () => (await run()).data })

// Loads one build for the Tool Detail page and writes edits back.
function BuildDetail({ id, onBack, onReport, onChanged }) {
  const { data, error, isPending } = useServerQuery(['GetProject', id], () =>
    getProject(dataConnect, { id }, SERVER_ONLY),
  )

  if (isPending) return <p className="muted">Loading build…</p>
  if (error) return <p className="form-error">Couldn't load this build: {error.message}</p>
  if (!data.project) return <p className="muted">This build no longer exists.</p>

  const build = fromProject(data.project)
  return (
    <ToolDetail
      key={id}
      build={build}
      onSave={(values) => saveBuild(dataConnect, build, values).then(onChanged)}
      onPostNote={(body) => addProjectUpdate(dataConnect, { projectId: id, body }).then(onChanged)}
      onBack={onBack}
      onReport={onReport}
      timeAgo={timeAgo}
    />
  )
}

function App({ user }) {
  const queryClient = useQueryClient()
  const [tab, setTab] = useState('dashboard')
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('')
  const [type, setType] = useState('')
  const [clientType, setClientType] = useState('')
  const [practiceArea, setPracticeArea] = useState('')
  const [builder, setBuilder] = useState('')
  // Id of the build whose Tool Detail page is open; null shows the tab content.
  const [openBuildId, setOpenBuildId] = useState(null)
  const [reportBuildId, setReportBuildId] = useState(null)
  // Not in the schema yet, so settings only last for this session.
  const [settings, setSettings] = useState({ ...DEFAULT_SETTINGS, email: user.email })
  // Feedback about the tracker itself, shown on the Settings page. Report rows need a
  // project, so this stays in memory until the schema has somewhere to put it.
  const [appReportList, setAppReportList] = useState([])
  const addDialog = useRef(null)
  const reportDialog = useRef(null)

  const projects = useServerQuery(['ListProjects'], () => listProjects(dataConnect, SERVER_ONLY))
  const reports = useServerQuery(['ListReports'], () => listReports(dataConnect, SERVER_ONLY))
  const buildList = (projects.data?.projects ?? []).map(fromProjectRow)
  const reportList = (reports.data?.reports ?? []).map(fromReport)
  const loadError = projects.error || reports.error

  const STATUSES = Object.keys(STATUS_LABELS).filter((s) => buildList.some((b) => b.status === s))
  const TYPES = Object.keys(TYPE_LABELS).filter((t) => buildList.some((b) => b.type === t))
  const BUILDERS = unique(buildList.map((b) => b.builder).filter(Boolean))

  // Refetch every query after a write; the app is small enough not to target them.
  const refresh = () => queryClient.invalidateQueries()

  // slugs are unique, so a suffix keeps two builds with the same name apart.
  async function addBuild(values) {
    await createProject(dataConnect, { ...values, slug: `${slugify(values.name)}-${Date.now().toString(36)}` })
    addDialog.current.close()
    await refresh()
  }

  function openReport(buildId = null) {
    setReportBuildId(buildId)
    reportDialog.current.showModal()
  }

  async function addReport({ buildId, ...values }) {
    await createReport(dataConnect, { ...values, projectId: buildId })
    reportDialog.current.close()
    await refresh()
  }

  async function setReportStatus(id, status) {
    const closed = status === 'RESOLVED' || status === 'WONT_FIX'
    try {
      await updateReport(dataConnect, { id, status, resolvedAt: closed ? new Date().toISOString() : null })
    } catch (err) {
      window.alert(`Couldn't update the report: ${err.message}`)
    }
    await refresh()
  }

  // ReportForm always sends a buildId; tracker feedback isn't tied to a build, so drop it.
  function addAppReport({ buildId, ...values }) {
    const report = {
      ...values,
      id: `app-report-${Date.now()}`,
      status: 'OPEN',
      reportedBy: user.displayName || user.email,
      createdAt: new Date(),
    }
    setAppReportList((list) => [report, ...list])
  }

  function setAppReportStatus(id, status) {
    setAppReportList((list) => list.map((r) => (r.id === id ? { ...r, status } : r)))
  }

  const openReports = (buildId) =>
    reportList.filter((r) => r.buildId === buildId && r.status === 'OPEN').length

  const q = query.trim().toLowerCase()
  const visible = buildList.filter(
    (b) =>
      (!status || b.status === status) &&
      (!type || b.type === type) &&
      (!clientType || b.clientType === clientType) &&
      (!practiceArea || b.practiceAreas.includes(practiceArea)) &&
      (!builder || b.builder === builder) &&
      (!q ||
        b.name.toLowerCase().includes(q) ||
        b.summary.toLowerCase().includes(q) ||
        b.clientName.toLowerCase().includes(q)),
  )

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <img src={logo} className="brand-logo" alt="BME Strategies" />
          <span className="brand-name">AI Builds Tracker</span>
        </div>

        <nav className="nav" aria-label="Main">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              className="nav-btn"
              aria-current={tab === t.id ? 'page' : undefined}
              onClick={() => {
                setTab(t.id)
                setOpenBuildId(null)
              }}
            >
              <Icon name={t.icon} size={16} />
              {t.label}
            </button>
          ))}
        </nav>

        <div className="topbar-right">
          <label className="search">
            <Icon name="search" size={16} />
            <span className="sr-only">Search builds</span>
            <input
              type="search"
              placeholder="Search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <button type="button" className="btn-secondary btn-icon" onClick={() => openReport()}>
            <Icon name="bug" size={16} />
            New Report
          </button>
          <span className="avatar" aria-label="Your account" title={user.email}>
            {initials(user)}
          </span>
        </div>
      </header>

      <main className="page">
        {loadError && (
          <p className="form-error">Couldn't load from the database: {loadError.message}</p>
        )}

        {openBuildId ? (
          <BuildDetail
            id={openBuildId}
            onBack={() => setOpenBuildId(null)}
            onReport={openReport}
            onChanged={refresh}
          />
        ) : tab === 'dashboard' ? (
          <>
            <div className="page-header">
              <h1 className="page-title">Tools &amp; Automations</h1>
              <button
                type="button"
                className="btn-primary"
                onClick={() => addDialog.current.showModal()}
              >
                <Icon name="plus" size={16} />
                Add New Build
              </button>
            </div>

            <div className="filters">
              <label className="filter">
                Status:
                <select value={status} onChange={(e) => setStatus(e.target.value)}>
                  <option value="">All</option>
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {STATUS_LABELS[s]}
                    </option>
                  ))}
                </select>
              </label>
              <label className="filter">
                <span className="sr-only">Type</span>
                <select value={type} onChange={(e) => setType(e.target.value)}>
                  <option value="" hidden>Type</option>
                  <option value="">All</option>
                  {TYPES.map((t) => (
                    <option key={t} value={t}>
                      {TYPE_LABELS[t]}
                    </option>
                  ))}
                </select>
              </label>
              <label className="filter">
                <span className="sr-only">Client</span>
                <select value={clientType} onChange={(e) => setClientType(e.target.value)}>
                  <option value="" hidden>Client</option>
                  <option value="">All</option>
                  {Object.entries(CLIENT_TYPE_LABELS).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="filter">
                <span className="sr-only">Team</span>
                <select value={practiceArea} onChange={(e) => setPracticeArea(e.target.value)}>
                  <option value="" hidden>Team</option>
                  <option value="">All</option>
                  {TEAM.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </label>
              <label className="filter">
                <span className="sr-only">Builder</span>
                <select value={builder} onChange={(e) => setBuilder(e.target.value)}>
                  <option value="">Builder</option>
                  {BUILDERS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="card table-wrap">
              <table className="builds-table">
                <thead>
                  <tr>
                    <th>Tool</th>
                    <th>Type</th>
                    <th>Client</th>
                    <th>Description</th>
                    <th>Team</th>
                    <th>Builder</th>
                    <th>Last Updated</th>
                    <th className="col-actions">
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((b) => (
                    <tr key={b.id} onClick={() => setOpenBuildId(b.id)}>
                      <td>
                        <div className="tool">
                          <span className={`tool-icon tone-${b.tone}`}>
                            <Icon name={b.icon} />
                          </span>
                          <div>
                            <div className="tool-name">
                              {b.name}
                              {openReports(b.id) > 0 && (
                                <span className="report-count" title="Open reports">
                                  {openReports(b.id)} open
                                </span>
                              )}
                            </div>
                            <div className="tool-status">
                              Status: <StatusPill status={b.status} />
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="muted">{TYPE_LABELS[b.type] ?? '—'}</td>
                      <td>
                        <ClientCell build={b} />
                      </td>
                      <td className="muted">{b.summary}</td>
                      <td className="muted">{b.practiceAreas.join(', ')}</td>
                      <td>{b.builder}</td>
                      <td className="muted nowrap">{timeAgo(b.updatedAt)}</td>
                      <td>
                        <button
                          type="button"
                          className="icon-btn"
                          aria-label={`Report a bug or request a feature for ${b.name}`}
                          title="Report a bug or request a feature"
                          onClick={(e) => {
                            e.stopPropagation()
                            openReport(b.id)
                          }}
                        >
                          <Icon name="bug" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {visible.length === 0 && (
                    <tr>
                      <td colSpan={8} className="empty">
                        {projects.isPending
                          ? 'Loading builds…'
                          : buildList.length === 0
                            ? 'No builds yet. Add the first one.'
                            : 'No builds match these filters.'}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        ) : tab === 'reports' ? (
          <ReportsPage
            reports={reportList}
            builds={buildList}
            query={query}
            timeAgo={timeAgo}
            onStatusChange={setReportStatus}
          />
        ) : tab === 'settings' ? (
          <SettingsPage
            settings={settings}
            onSave={setSettings}
            onSignOut={() => signOut(auth)}
            feedback={appReportList}
            timeAgo={timeAgo}
            onAddFeedback={addAppReport}
            onFeedbackStatusChange={setAppReportStatus}
          />
        ) : null}

      </main>

      <dialog ref={addDialog} className="modal" aria-label="Add new build">
        <AddBuildForm onSubmit={addBuild} onCancel={() => addDialog.current.close()} />
      </dialog>

      <dialog ref={reportDialog} className="modal" aria-label="Report an issue">
        <ReportForm
          builds={buildList}
          buildId={reportBuildId}
          onSubmit={addReport}
          onCancel={() => reportDialog.current.close()}
        />
      </dialog>
    </div>
  )
}

export default function Root() {
  return <SignInGate>{(user) => <App user={user} />}</SignInGate>
}
