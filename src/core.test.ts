import { describe, expect, it } from 'vitest'
import { scoreWriting } from './ai'
import { createBackup } from './backup'
import { initialState, mergeStates, validateBackup } from './store'

describe('CET-600+ core data flow', () => {
  it('scores an empty answer conservatively', () => {
    const result = scoreWriting('', 'writing')
    expect(result.score).toBe(30)
    expect(result.suggestions.length).toBeGreaterThan(0)
  })

  it('deduplicates records during safe merge', () => {
    const incoming = { ...initialState, tasks: [...initialState.tasks] }
    const merged = mergeStates(initialState, incoming)
    expect(merged.tasks).toHaveLength(initialState.tasks.length)
  })

  it('preserves training cursors when progress is merged', () => {
    const current = { ...initialState }
    const incoming = {
      ...initialState,
      trainingProgress: {
        ...initialState.trainingProgress,
        vocabularyIndex: 7,
        vocabularyRevealed: true,
        listeningIndex: 4,
      },
    }
    const merged = mergeStates(current, incoming)
    expect(merged.trainingProgress.vocabularyIndex).toBe(7)
    expect(merged.trainingProgress.vocabularyRevealed).toBe(true)
    expect(merged.trainingProgress.listeningIndex).toBe(4)
  })

  it('omits custom content from a quick backup', () => {
    const state = { ...initialState, customContent: [{ id: 'x', type: 'reading' as const, title: 'Imported', body: 'Body', source: 'imported' as const, status: 'active' as const, createdAt: new Date().toISOString() }] }
    const backup = createBackup(state, 'quick')
    expect(backup.state.customContent).toHaveLength(0)
    expect(validateBackup(backup.state)).toBe(true)
  })
})
