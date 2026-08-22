import { chromium } from 'file:///C:/Users/xuanpin/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs'

const browser = await chromium.launch({ headless: true, executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' })
const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' })
const page = await context.newPage()
const targetUrl = process.env.TARGET_URL || 'http://127.0.0.1:4173'
await page.goto(targetUrl, { waitUntil: 'networkidle' })

await page.getByRole('button', { name: '训练' }).click()
await page.getByText('主动回忆', { exact: true }).waitFor()
await page.getByRole('button', { name: '显示释义' }).click()
await page.getByRole('button', { name: '已掌握' }).click()
await page.getByRole('button', { name: '今日', exact: true }).click()
await page.locator('.task-check').first().click()
await page.waitForTimeout(300)
await page.reload({ waitUntil: 'networkidle' })
const persisted = await page.locator('.task-list li.done').count()

await page.getByRole('button', { name: '我的' }).click()
const backupButtons = await page.getByText('快速备份', { exact: true }).count()
const contentManager = await page.getByText('内容管理', { exact: true }).count()
const overflow = await page.evaluate(() => document.body.scrollWidth > innerWidth)

console.log(JSON.stringify({ persistedTaskCount: persisted, backupButtons, contentManager, horizontalOverflow: overflow }))
if (persisted < 1 || backupButtons !== 1 || contentManager !== 1 || overflow) process.exitCode = 1
await browser.close()
