// Maps SQL Connect rows to the shapes the components use, and saves edits back.
import {
  addIteration,
  deleteIteration,
  deleteSystemPrompt,
  updateProject,
  upsertSystemPrompt,
} from '@dataconnect/generated'

// Icon and colour aren't stored; derive them from the build type.
const LOOK = {
  ALERT: { icon: 'alert', tone: 'red' },
  SYSTEM: { icon: 'wrench', tone: 'blue' },
}

// Dashboard row (ListProjects).
export const fromProjectRow = (p) => ({
  ...p,
  ...(LOOK[p.type] ?? { icon: 'wrench', tone: 'green' }),
  summary: p.summary ?? '',
  builder: p.builder ?? '',
  ownerName: p.ownerName ?? '',
  clientType: p.clientType ?? 'INTERNAL',
  clientName: p.clientName ?? '',
  practiceAreas: p.practiceAreas ?? [],
  updatedAt: new Date(p.updatedAt),
})

// Tool Detail page (GetProject). Nulls become empty values so the edit form can .trim() them.
export const fromProject = (p) => ({
  id: p.id,
  name: p.name,
  summary: p.summary ?? '',
  status: p.status,
  type: p.type ?? '',
  practiceAreas: p.practiceAreas ?? [],
  builder: p.builder ?? '',
  ownerName: p.ownerName ?? '',
  directUrl: p.demoUrl ?? '',
  businessNeed: p.description ?? '',
  impactMetrics: p.impactMetrics ?? [],
  techStack: {
    model: p.model ?? '',
    vectorDb: p.vectorDb ?? '',
    integrations: p.integrations ?? [],
  },
  documentation: p.documentation ?? '',
  systemPrompts: p.systemPrompts,
  iterations: p.iterations.map((it) => ({ ...it, notes: it.notes ?? '', date: it.releasedOn ?? '' })),
  notes: p.updates.map((u) => ({
    id: u.id,
    author: u.author?.displayName ?? 'Unknown',
    body: u.body,
    createdAt: new Date(u.createdAt),
  })),
})

// ListReports row.
export const fromReport = (r) => ({
  ...r,
  buildId: r.project?.id,
  description: r.description ?? '',
  reportedBy: r.reportedBy?.displayName ?? 'Unknown',
  createdAt: new Date(r.createdAt),
})

// Write a Tool Detail edit back: the project row, then any prompts and iterations that
// changed. dc is the DataConnect instance from firebase.js.
export async function saveBuild(dc, saved, next) {
  await updateProject(dc, {
    id: saved.id,
    name: next.name,
    summary: next.summary || null,
    description: next.businessNeed || null,
    status: next.status,
    type: next.type || null,
    practiceAreas: next.practiceAreas,
    builder: next.builder || null,
    ownerName: next.ownerName || null,
    demoUrl: next.directUrl || null,
    impactMetrics: next.impactMetrics,
    model: next.techStack.model || null,
    vectorDb: next.techStack.vectorDb || null,
    integrations: next.techStack.integrations,
    documentation: next.documentation || null,
  })

  const savedPrompts = new Map(saved.systemPrompts.map((p, i) => [p.id, { ...p, position: i }]))
  const nextPromptIds = new Set(next.systemPrompts.map((p) => p.id))
  const savedIterations = new Map(saved.iterations.map((it) => [it.id, it]))
  const nextIterationIds = new Set(next.iterations.map((it) => it.id))
  const writes = []

  next.systemPrompts.forEach((p, position) => {
    const old = savedPrompts.get(p.id)
    if (old && old.title === p.title && old.body === p.body && old.position === position) return
    // No id for prompts added in this edit, so the upsert inserts a new row.
    writes.push(
      upsertSystemPrompt(dc, { id: old ? p.id : undefined, projectId: saved.id, title: p.title, body: p.body, position }),
    )
  })
  for (const p of saved.systemPrompts) {
    if (!nextPromptIds.has(p.id)) writes.push(deleteSystemPrompt(dc, { id: p.id }))
  }

  // There's no UpdateIteration mutation, so an edited iteration is deleted and re-added.
  for (const it of next.iterations) {
    const old = savedIterations.get(it.id)
    if (old && old.version === it.version && old.title === it.title && old.date === it.date) continue
    if (old) writes.push(deleteIteration(dc, { id: it.id }))
    writes.push(
      addIteration(dc, {
        projectId: saved.id,
        version: it.version.trim(),
        title: it.title.trim(),
        notes: it.notes || null,
        releasedOn: it.date || null,
      }),
    )
  }
  for (const it of saved.iterations) {
    if (!nextIterationIds.has(it.id)) writes.push(deleteIteration(dc, { id: it.id }))
  }

  await Promise.all(writes)
}
