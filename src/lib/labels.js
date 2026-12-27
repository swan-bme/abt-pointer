// Display labels keyed by the enum values in dataconnect/schema/schema.gql.
// CSS classes use the lowercase value, e.g. pill-in_progress.

export const STATUS_LABELS = {
  IDEA: 'Idea',
  PLANNING: 'Planning',
  IN_PROGRESS: 'In Development',
  TESTING: 'Testing',
  DEPLOYED: 'Live',
  PAUSED: 'Paused',
  ARCHIVED: 'Archived',
}

export const TEAM = ['BD', 'CCA', 'CMB', 'PM', 'SP', 'MEQI', 'Ops', 'SUA', 'WF']

export const TYPE_LABELS = {
  ALERT: 'Alert',
  SYSTEM: 'System',
}

export const CLIENT_TYPE_LABELS = {
  INTERNAL: 'Internal',
  EXTERNAL: 'External',
}

export const KIND_LABELS = {
  BUG: 'Bug',
  FEATURE: 'Feature Request',
}

export const REPORT_STATUS_LABELS = {
  OPEN: 'Open',
  IN_PROGRESS: 'In Progress',
  RESOLVED: 'Resolved',
  WONT_FIX: "Won't Fix",
}

export const PRIORITY_LABELS = {
  LOW: 'Low',
  MEDIUM: 'Medium',
  HIGH: 'High',
  CRITICAL: 'Critical',
}
