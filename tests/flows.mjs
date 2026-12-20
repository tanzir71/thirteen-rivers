import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { readFileSync, mkdirSync } from 'node:fs'
const url = process.env.URL || 'http://127.0.0.1:7313/'
mkdirSync('test-results', { recursive: true })
const browser = await chromium.launch({
  channel: 'chrome',
  args: ['--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'],
})
const errors = []
const context = await browser.newContext({
  serviceWorkers: 'block',
  viewport: { width: 844, height: 390 },
  hasTouch: true,
})
let page
async function open(blocked = false) {
  page = await context.newPage()
  page.setDefaultTimeout(7000)
  if (blocked)
    await page.addInitScript(() =>
      Object.defineProperty(window, 'localStorage', {
        get() {
          throw new DOMException('Denied', 'SecurityError')
        },
      }),
    )
  page.on('pageerror', (err) => errors.push(err.message))
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text())
  })
  await page.goto(url)
  await page.locator('#front').waitFor()
  assert.equal(await page.title(), 'Thirteen Rivers | Open-World Riverboat Game in Bangladesh')
}
async function mark() {
  assert.ok(
    await page.locator('#game>.mark').evaluate((m) => {
      const r = m.getBoundingClientRect()
      return (
        document.elementFromPoint(r.x + 5, r.y + 4) === m && r.bottom <= innerHeight && r.right <= innerWidth
      )
    }),
  )
}
async function shot(name) {
  await page.screenshot({ path: 'test-results/flow-' + name + '.png' })
}
async function click(action) {
  await page.locator('[data-act="' + action + '"]:visible').tap()
  await mark()
}
async function start() {
  await click('new')
  await page.locator('#seed').fill('ilish-4821')
  await click('launch')
  await page.locator('#hud').waitFor()
  await page.locator('#action').getByText(/Moor/).waitFor()
}
async function saved() {
  return page.evaluate(() => {
    const slots = ['a', 'b']
      .map((s) => JSON.parse(localStorage.getItem('thirteen-rivers.run.' + s)))
      .filter(Boolean)
      .sort((a, b) => b.n - a.n)
    return JSON.parse(slots[0].body)
  })
}
try {
  await open()
  await click('settings')
  await click('credits')
  await shot('credits')
  await click('settings')
  await click('remap')
  await shot('controls')
  await click('settings')
  await click('back')
  await start()
  await page.locator('#action').tap()
  await click('shop')
  await shot('shop')
  await click('dock')
  await click('yard')
  await shot('yard')
  await click('dock')
  await click('ferries')
  await click('dock')
  await click('chart')
  await click('borders')
  await click('zoom')
  await shot('chart')
  await click('play')
  await page.locator('#action').tap()
  await click('jobs')
  await shot('jobs')
  await click('take-0')
  await page.locator('#job').waitFor()
  await page.keyboard.down('e')
  await page.waitForTimeout(5200)
  await page.keyboard.up('e')
  await shot('job')
  const first = await saved()
  assert.ok(first.job && first.stage === 1)
  await page.keyboard.down('w')
  await page.waitForTimeout(3700)
  await page.keyboard.up('w')
  await page.keyboard.down('Space')
  await page.waitForTimeout(1000)
  await page.keyboard.up('Space')
  await page.close()
  await open()
  const before = await saved()
  assert.ok(before.stats.metres > 10 && before.job)
  await click('resume')
  await page.locator('#hud').waitFor()
  const after = await saved()
  assert.deepEqual(after.job, before.job)
  assert.equal(after.stage, before.stage)
  assert.equal(after.score, before.score)
  assert.deepEqual(after.pose, before.pose)
  console.log(
    'Restored',
    after.job.type,
    'stage',
    after.stage + 1,
    'at',
    after.pose.x,
    after.pose.z,
    'score',
    after.score,
  )
  await click('pause')
  await click('stop')
  await click('end')
  await click('card')
  await shot('share')
  assert.equal(await page.locator('#card .mark').textContent(), 'tanziro.com')
  const downloaded = page.waitForEvent('download')
  await click('png')
  const png = await downloaded
  await png.saveAs('test-results/card.png')
  const data = readFileSync('test-results/card.png')
  assert.equal(data.subarray(1, 4).toString(), 'PNG')
  assert.deepEqual([data.readUInt32BE(16), data.readUInt32BE(20)], [960, 640])
  const exported = page.waitForEvent('download')
  await click('export')
  const file = await exported
  assert.ok(readFileSync(await file.path(), 'utf8').startsWith('TR1.'))
  await click('home')
  await click('history')
  await click('past-0')
  await click('replay')
  assert.equal(await page.locator('#seed').inputValue(), 'ilish-4821')
  await page.close()
  await open(true)
  await page.getByText(/Cannot save/).waitFor()
  await start()
  await page.keyboard.down('w')
  await page.waitForTimeout(1200)
  assert.ok(Number(await page.locator('#speed').textContent()) > 0)
  assert.deepEqual(errors, [])
  console.log('Port services, job, save, share card, export, replay, blocked storage and mark passed')
} catch (e) {
  console.error(errors)
  await shot('failure')
  throw e
} finally {
  await browser.close()
}
