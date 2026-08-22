import { chromium } from 'file:///C:/Users/xuanpin/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs'

const browser = await chromium.launch({ headless: true, executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' })
const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' })
const page = await context.newPage()
const targetUrl = process.env.TARGET_URL || 'http://127.0.0.1:4173'
await page.goto(targetUrl, { waitUntil: 'networkidle' })

await page.getByRole('button', { name: '训练' }).click()
await page.getByText('主动回忆', { exact: true }).waitFor()
const firstWord = await page.locator('.word-main h2').innerText()
await page.getByRole('button', { name: '显示释义' }).click()
await page.getByRole('button', { name: '已掌握' }).click()
const resumedWord = await page.locator('.word-main h2').innerText()
if (resumedWord === firstWord) throw new Error('Vocabulary cursor did not advance')
await page.getByRole('button', { name: '今日', exact: true }).click()
await page.getByRole('button', { name: '训练' }).click()
await page.locator('.word-main h2').waitFor()
const wordAfterPageSwitch = await page.locator('.word-main h2').innerText()
if (wordAfterPageSwitch !== resumedWord) throw new Error('Vocabulary cursor reset after page switch')

const audioHeaders = await page.evaluate(async () => {
  const paths = ['/audio/vocabulary/vocab-001.wav', '/audio/listening/listening-01.wav']
  return Promise.all(paths.map(async path => {
    const response = await fetch(path)
    const bytes = new Uint8Array(await response.arrayBuffer())
    return { path, status: response.status, riff: String.fromCharCode(...bytes.slice(0, 4)) }
  }))
})
if (audioHeaders.some(item => item.status !== 200 || item.riff !== 'RIFF')) {
  throw new Error(`Invalid built-in audio: ${JSON.stringify(audioHeaders)}`)
}

await page.locator('.sound-button').click()
await page.waitForFunction(() => document.querySelector('.sound-button')?.getAttribute('data-status') === 'playing')
await page.locator('.sound-button').click()

await page.getByRole('tab', { name: /听力/ }).click()
await page.locator('.audio-play-button').click()
await page.waitForFunction(() => document.querySelector('.audio-play-button')?.getAttribute('data-status') === 'playing')
await page.locator('.audio-play-button').click()
await page.getByRole('button', { name: '下一题' }).click()
const listeningPosition = await page.locator('.question-sequence p').innerText()
if (!listeningPosition.includes('02 / 36')) throw new Error('Listening cursor did not advance')

await page.getByRole('button', { name: '今日', exact: true }).click()
await page.locator('.task-check').first().click()
await page.waitForTimeout(300)
await page.reload({ waitUntil: 'networkidle' })
const persisted = await page.locator('.task-list li.done').count()

await page.getByRole('button', { name: '训练' }).click()
const wordAfterReload = await page.locator('.word-main h2').innerText()
if (wordAfterReload !== resumedWord) throw new Error('Vocabulary cursor reset after reload')
await page.getByRole('tab', { name: /听力/ }).click()
const listeningAfterReload = await page.locator('.question-sequence p').innerText()
if (!listeningAfterReload.includes('02 / 36')) throw new Error('Listening cursor reset after reload')

await page.getByRole('button', { name: '我的' }).click()
const backupButtons = await page.getByText('快速备份', { exact: true }).count()
const contentManager = await page.getByText('内容管理', { exact: true }).count()
const overflow = await page.evaluate(() => document.body.scrollWidth > innerWidth)

console.log(JSON.stringify({
  persistedTaskCount: persisted,
  vocabulary: { firstWord, resumedWord, wordAfterPageSwitch, wordAfterReload },
  listeningPosition,
  listeningAfterReload,
  audioHeaders,
  backupButtons,
  contentManager,
  horizontalOverflow: overflow
}))
if (persisted < 1 || backupButtons !== 1 || contentManager !== 1 || overflow) process.exitCode = 1
await browser.close()
