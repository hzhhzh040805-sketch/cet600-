import { chromium } from 'file:///C:/Users/xuanpin/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs'
import { mkdir } from 'node:fs/promises'

const out = new URL('../.impeccable/review/', import.meta.url)
const targetUrl = process.env.TARGET_URL || 'http://127.0.0.1:4173'
await mkdir(out, { recursive: true })
const browser = await chromium.launch({ headless: true, executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' })

for (const target of [
  { name: 'desktop', viewport: { width: 1440, height: 1000 }, mobile: false },
  { name: 'mobile', viewport: { width: 390, height: 844 }, mobile: true }
]) {
  const context = await browser.newContext({ viewport: target.viewport, deviceScaleFactor: 1, isMobile: target.mobile, colorScheme: 'light', reducedMotion: 'reduce' })
  const page = await context.newPage()
  await page.goto(targetUrl, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.documentElement.dataset.motion = 'reduced')
  await page.screenshot({ path: new URL(`${target.name}.png`, out).pathname.slice(1), fullPage: true })
  const metrics = await page.evaluate(() => ({
    title: document.title,
    bodyWidth: document.body.scrollWidth,
    viewportWidth: window.innerWidth,
    bodyHeight: document.body.scrollHeight,
    buttons: document.querySelectorAll('button').length,
    visibleText: document.body.innerText.slice(0, 180)
  }))
  console.log(target.name, JSON.stringify(metrics))

  await page.getByRole('button', { name: '训练' }).click()
  await page.getByText('主动回忆', { exact: true }).waitFor()
  await page.screenshot({ path: new URL(`${target.name}-training.png`, out).pathname.slice(1), fullPage: true })
  const trainingMetrics = await page.evaluate(() => ({
    bodyWidth: document.body.scrollWidth,
    viewportWidth: window.innerWidth,
    word: document.querySelector('.word-main h2')?.textContent,
    soundButton: document.querySelector('.sound-button')?.textContent?.trim()
  }))
  console.log(`${target.name}-training`, JSON.stringify(trainingMetrics))
  await context.close()
}
await browser.close()
