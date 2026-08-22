import { openDB } from 'idb'
import type { AppState, StudyTask } from './types'

const DB_NAME = 'cet600-plus'
const STORE_NAME = 'workspace'
const STATE_KEY = 'app-state-v1'

const isoToday = () => new Date().toISOString().slice(0, 10)

export const defaultTasks = (): StudyTask[] => [
  { id: 'today-vocab', title: '高频词 · 主动回忆', subtitle: '20 词 · 第 3 轮复习', module: 'vocabulary', minutes: 10, completed: false, date: isoToday(), source: 'system' },
  { id: 'today-listening', title: '长对话 · Campus research', subtitle: '先盲听，再核对定位句', module: 'listening', minutes: 14, completed: false, date: isoToday(), source: 'system' },
  { id: 'today-reading', title: '仔细阅读 · Attention residue', subtitle: '1 篇 · 5 题 · 建议 10 分钟', module: 'reading', minutes: 10, completed: false, date: isoToday(), source: 'system' },
  { id: 'today-review', title: '错题回看 · 推断题', subtitle: '复盘 2 个重复错误', module: 'reading', minutes: 8, completed: false, date: isoToday(), source: 'system' }
]

export const initialState: AppState = {
  schemaVersion: 1,
  userId: 'local-user',
  targetScore: 600,
  baselineScore: 550,
  examDate: '2026-12-12T15:00:00+08:00',
  diagnosticComplete: false,
  tasks: defaultTasks(),
  mistakes: [
    { id: 'm1', module: 'reading', title: '示例 · 把相关性误判为因果', note: '原创仿真示例：定位句只有 association，没有 causation。', tag: '示例 · 逻辑关系', createdAt: new Date().toISOString(), reviewed: false },
    { id: 'm2', module: 'listening', title: '示例 · 转折后信息漏听', note: '原创仿真示例：听到 but 后仍停留在前一句选项。', tag: '示例 · 转折定位', createdAt: new Date().toISOString(), reviewed: false }
  ],
  sessions: [],
  writings: [],
  customContent: [],
  vocabMastery: {},
  trainingProgress: {
    vocabularyIndex: 0,
    vocabularyRevealed: false,
    listeningIndex: 0,
    readingIndex: 0
  },
  reflections: {},
  settings: {
    theme: 'system',
    largeText: false,
    highContrast: false,
    reduceMotion: false,
    language: 'zh',
    dailyMinutes: 45,
    aiEnabled: false,
    aiProvider: 'deepseek',
    aiBaseUrl: 'https://api.deepseek.com',
    aiModel: 'deepseek-chat'
  }
}

async function db() {
  return openDB(DB_NAME, 1, {
    upgrade(database) {
      if (!database.objectStoreNames.contains(STORE_NAME)) database.createObjectStore(STORE_NAME)
    }
  })
}

export async function loadState(): Promise<AppState> {
  const database = await db()
  const stored = await database.get(STORE_NAME, STATE_KEY)
  return stored ? {
    ...initialState,
    ...stored,
    trainingProgress: { ...initialState.trainingProgress, ...stored.trainingProgress },
    settings: { ...initialState.settings, ...stored.settings }
  } : initialState
}

export async function saveState(state: AppState): Promise<void> {
  const database = await db()
  await database.put(STORE_NAME, state, STATE_KEY)
}

export function validateBackup(value: unknown): value is AppState {
  if (!value || typeof value !== 'object') return false
  const candidate = value as Partial<AppState>
  return candidate.schemaVersion === 1 && Array.isArray(candidate.tasks) && Array.isArray(candidate.sessions) && typeof candidate.settings === 'object'
}

export function mergeStates(current: AppState, incoming: AppState): AppState {
  const mergeById = <T extends { id: string }>(a: T[], b: T[]) => Array.from(new Map([...a, ...b].map(item => [item.id, item])).values())
  return {
    ...current,
    ...incoming,
    tasks: mergeById(current.tasks, incoming.tasks),
    mistakes: mergeById(current.mistakes, incoming.mistakes),
    sessions: mergeById(current.sessions, incoming.sessions),
    writings: mergeById(current.writings, incoming.writings),
    customContent: mergeById(current.customContent, incoming.customContent),
    vocabMastery: { ...current.vocabMastery, ...incoming.vocabMastery },
    trainingProgress: { ...current.trainingProgress, ...incoming.trainingProgress },
    reflections: { ...current.reflections, ...incoming.reflections },
    settings: { ...current.settings, ...incoming.settings }
  }
}
