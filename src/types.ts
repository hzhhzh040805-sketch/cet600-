export type Page = 'today' | 'training' | 'mistakes' | 'progress' | 'profile'
export type ModuleKey = 'vocabulary' | 'listening' | 'reading' | 'translation' | 'writing' | 'mock'
export type ThemeMode = 'light' | 'dark' | 'system'

export interface StudyTask {
  id: string
  title: string
  subtitle: string
  module: ModuleKey
  minutes: number
  completed: boolean
  date: string
  source: 'system' | 'imported' | 'personal'
}

export interface Mistake {
  id: string
  module: ModuleKey
  title: string
  note: string
  tag: string
  createdAt: string
  reviewed: boolean
}

export interface SessionRecord {
  id: string
  module: ModuleKey
  minutes: number
  score: number
  completedAt: string
}

export interface WritingRecord {
  id: string
  kind: 'writing' | 'translation'
  prompt: string
  answer: string
  localScore: number
  aiFeedback?: string
  createdAt: string
}

export interface AppSettings {
  theme: ThemeMode
  largeText: boolean
  highContrast: boolean
  reduceMotion: boolean
  language: 'zh' | 'en'
  dailyMinutes: 30 | 45 | 60
  aiEnabled: boolean
  aiProvider: 'openai' | 'deepseek' | 'compatible'
  aiBaseUrl: string
  aiModel: string
}

export interface AppState {
  schemaVersion: 1
  userId: string
  targetScore: number
  baselineScore: number
  examDate: string
  diagnosticComplete: boolean
  tasks: StudyTask[]
  mistakes: Mistake[]
  sessions: SessionRecord[]
  writings: WritingRecord[]
  customContent: CustomContent[]
  vocabMastery: Record<string, 0 | 1 | 2>
  trainingProgress: TrainingProgress
  reflections: Record<string, { mood: number; note: string }>
  settings: AppSettings
}

export interface TrainingProgress {
  vocabularyIndex: number
  vocabularyRevealed: boolean
  listeningIndex: number
  readingIndex: number
}

export interface CustomContent {
  id: string
  type: 'vocabulary' | 'reading' | 'translation' | 'writing' | 'content-pack'
  title: string
  body: string
  source: 'imported' | 'personal'
  status: 'active' | 'archived'
  createdAt: string
}

export interface VocabularyEntry {
  id: string
  word: string
  phonetic: string
  meaning: string
  example: string
  translation: string
  level: number
  source: string
}

export interface ChoiceQuestion {
  id: string
  prompt: string
  options: string[]
  answer: number
  explanation: string
}

export interface ContentItem {
  id: string
  title: string
  label: string
  difficulty: '基础' | '进阶' | '挑战'
  minutes: number
  body: string
  question: ChoiceQuestion
  transcript?: string
  audioSrc?: string
}
