import { chromium } from 'playwright'
import assert from 'node:assert/strict'

const browser = await chromium.launch({
  channel: 'chrome',
  args: ['--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'],
})
try {
  const page = await browser.newPage({ serviceWorkers: 'block' })
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text())
  })
  // Observe real Web Audio starts and completion events for the 4.5 s diesel sample.
  await page.addInitScript(() => {
    window.diesel = []
    const start = AudioBufferSourceNode.prototype.start
    AudioBufferSourceNode.prototype.start = function (...args) {
      if (this.buffer && Math.abs(this.buffer.duration - 4.5) < 0.05) {
        const note = { at: this.context.currentTime, loop: this.loop }
        window.diesel.push(note)
        this.addEventListener('ended', () => {
          note.length = this.context.currentTime - note.at
        })
      }
      return start.apply(this, args)
    }
  })
  const notes = () => page.evaluate(() => window.diesel)
  await page.goto(process.env.URL || 'http://127.0.0.1:7313/')
  await page.getByRole('button', { name: 'New run' }).click()
  await page.locator('#seed').fill('ilish-4821')
  await page.getByRole('button', { name: 'Set out' }).click()
  await page.locator('#speed').waitFor()
  await page.waitForTimeout(3100)
  assert.deepEqual(await notes(), [], 'idle engine')
  await page.keyboard.down('w')
  await page.waitForFunction(() => window.diesel[0]?.length > 0, null, { timeout: 8000 })
  const [first] = await notes()
  assert.equal(first.loop, false)
  assert.ok(first.length > 2.65 && first.length < 3.1)
  await page.keyboard.up('w')
  await page.waitForTimeout(250)
  for (let i = 0; i < 3; i++) {
    await page.keyboard.down('s')
    await page.waitForTimeout(180)
    await page.keyboard.up('s')
    await page.waitForTimeout(180)
  }
  await page.keyboard.press('Shift')
  await page.waitForTimeout(12500)
  assert.equal((await notes()).length, 1, 'taps or holding cruise past the cooldown replayed the cue')
  await page.keyboard.down('Space')
  await page.waitForTimeout(450)
  await page.keyboard.up('Space')
  await page.keyboard.down('s')
  await page.waitForFunction(() => window.diesel.length === 2, null, { timeout: 3000 })
  await page.waitForTimeout(350)
  await page.keyboard.up('s')
  await page.waitForFunction(() => window.diesel[1]?.length > 0, null, { timeout: 2000 })
  const events = await notes()
  assert.ok(events[1].at - events[0].at >= 15)
  assert.ok(events[1].length < 1, 'the engine did not fade out on release')
  console.log(events)
  assert.deepEqual(errors, [])
  console.log('Idle, single start, throttle taps, sustained cruise, cooldown and release passed')
} finally {
  await browser.close()
}
