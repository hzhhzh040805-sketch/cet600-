import type { AppState } from './types'

export interface BackupEnvelope {
  app: 'CET-600+'
  format: 'quick' | 'full'
  schemaVersion: 1
  exportedAt: string
  state: AppState
  customContent?: unknown[]
}

export function createBackup(state: AppState, format: 'quick' | 'full'): BackupEnvelope {
  const exportedState = format === 'quick' ? { ...state, customContent: [] } : state
  return { app: 'CET-600+', format, schemaVersion: 1, exportedAt: new Date().toISOString(), state: exportedState, ...(format === 'full' ? { customContent: state.customContent } : {}) }
}

export function downloadBackup(state: AppState, format: 'quick' | 'full') {
  const envelope = createBackup(state, format)
  const blob = new Blob([JSON.stringify(envelope, null, 2)], { type: 'application/json' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = `cet600-plus-${format}-${new Date().toISOString().slice(0, 10)}.json`
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}

export function backupDiff(current: AppState, incoming: AppState) {
  const incomingTaskIds = new Set(incoming.tasks.map(item => item.id))
  const incomingSessionIds = new Set(incoming.sessions.map(item => item.id))
  return {
    newTasks: incoming.tasks.filter(item => !current.tasks.some(currentItem => currentItem.id === item.id)).length,
    overlappingTasks: current.tasks.filter(item => incomingTaskIds.has(item.id)).length,
    newSessions: incoming.sessions.filter(item => !current.sessions.some(currentItem => currentItem.id === item.id)).length,
    overlappingSessions: current.sessions.filter(item => incomingSessionIds.has(item.id)).length,
    mistakes: incoming.mistakes.length,
    writings: incoming.writings.length
  }
}
