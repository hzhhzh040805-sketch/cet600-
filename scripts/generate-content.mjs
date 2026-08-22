import { mkdir, writeFile } from 'node:fs/promises'

const SOURCE = 'https://raw.githubusercontent.com/grhliu/wordtyper-vocabularies/main/vocabularies/cet6_high_freq.json'
const response = await fetch(SOURCE)
if (!response.ok) throw new Error(`Vocabulary download failed: ${response.status}`)
const source = await response.json()
const words = source.words.slice(0, 600).map((item, index) => ({
  id: `vocab-${String(index + 1).padStart(3, '0')}`,
  word: item.word,
  phonetic: item.phonetic || '',
  meaning: item.translations?.slice(0, 2).join('；') || '释义待补充',
  example: `The word “${item.word}” appears in this week's CET-6 active vocabulary set.`,
  translation: `本周六级主动词汇包含“${item.word}”。`,
  level: index < 200 ? 1 : index < 420 ? 2 : 3,
  source: 'ECDICT-derived CET-6 high-frequency list'
}))

await mkdir(new URL('../public/data/', import.meta.url), { recursive: true })
await writeFile(
  new URL('../public/data/vocabulary.json', import.meta.url),
  JSON.stringify({ version: 1, generatedAt: new Date().toISOString(), count: words.length, words }, null, 2),
  'utf8'
)
console.log(`Generated ${words.length} vocabulary entries.`)
