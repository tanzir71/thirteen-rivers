import { chromium, firefox, webkit } from 'playwright'
import assert from 'node:assert/strict'
import { mkdirSync } from 'node:fs'
const base = process.env.URL || 'http://127.0.0.1:7313/'
const duration = Number(process.env.SECONDS || 60) * 1000
mkdirSync('test-results', { recursive: true })
const browserType = process.env.BROWSER || 'chrome'
const engine = { firefox, webkit }[browserType] || chromium
const browser = await engine.launch(
  engine === chromium
    ? {
        channel: browserType === 'chromium' ? undefined : browserType,
        args: ['--enable-webgl', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
      }
    : {},
)
async function play(phone) {
  const key = browserType + (phone ? '-phone' : '-desktop')
  const context = await browser.newContext({
    viewport: phone ? { width: 844, height: 390 } : { width: 1440, height: 810 },
    hasTouch: phone,
    ...(phone && engine !== firefox ? { isMobile: true } : {}),
    serviceWorkers: process.env.OFFLINE ? 'allow' : 'block',
  })
  const page = await context.newPage(),
    errors = []
  page.setDefaultTimeout(15000)
  page.on('requestfailed', (r) => console.log(key, 'request failed', r.url(), r.failure()?.errorText))
  page.on('response', (r) => {
    if (r.status() >= 400) console.log(r.status(), r.url())
  })
  page.on('pageerror', (e) => {
    console.log(key, e.message.slice(0, 260))
    errors.push(e.message)
  })
  page.on('console', (m) => {
    if (m.type() === 'error') {
      errors.push(m.text())
      console.log(key, m.text().slice(0, 200))
    }
  })
  await page.addInitScript(() => {
    const gl = WebGL2RenderingContext.prototype
    let calls = 0,
      tris = 0
    for (const name of ['drawArrays', 'drawElements', 'drawArraysInstanced', 'drawElementsInstanced']) {
      const original = gl[name]
      gl[name] = function (...args) {
        calls++
        if (args[0] === 4)
          tris +=
            ((name.includes('Arrays') ? args[2] : args[1]) * (name.endsWith('Instanced') ? args.at(-1) : 1)) /
            3
        return original.apply(this, args)
      }
    }
    const stats = (window.stats = [])
    function record(now) {
      if (calls) stats.push({ time: now, calls, tris })
      calls = tris = 0
      requestAnimationFrame(record)
    }
    requestAnimationFrame(record)
  })
  const shot = async (name) =>
    page.screenshot({ path: 'test-results/' + key + '-' + name + '.png', timeout: 15000 })
  const click = async (name) => page.getByRole('button', { name, exact: true }).click()
  const mark = async () =>
    assert.ok(
      await page.locator('#game>.mark').evaluate((m) => {
        const r = m.getBoundingClientRect()
        return (
          r.right <= innerWidth &&
          r.bottom <= innerHeight &&
          document.elementFromPoint(r.x + 3, r.y + 4) === m
        )
      }),
    )
  await page.goto(base)
  await page.getByText('New run', { exact: true }).waitFor()
  await mark()
  await shot('title')
  await click('New run')
  await mark()
  await page.locator('#seed').fill('ilish-4821')
  await shot('setup')
  await click('Set out')
  await page.locator('#speed').getByText('0').waitFor()
  await page.waitForTimeout(1250)
  await shot('start')
  await mark()
  const started = Date.now()
  const size = await page.evaluate(() =>
    performance.getEntriesByType('resource').reduce((sum, r) => sum + r.transferSize, 0),
  )
  console.log(key, 'initial bytes', size)
  if (!process.env.OFFLINE && engine === chromium && !process.env.URL)
    assert.ok(size < 5e6, 'First playable download exceeded 5 MB')
  if (phone && engine !== chromium) {
    await page.locator('#throttle').tap()
    await page.locator('#throttle').tap()
    await page.waitForTimeout(2900)
  } else if (phone) {
    const pad = await page.locator('#throttle').boundingBox()
    const touch = await context.newCDPSession(page)
    await touch.send('Input.dispatchTouchEvent', {
      type: 'touchStart',
      touchPoints: [{ x: Math.round(pad.x + 35), y: Math.round(pad.y + 30) }],
    })
    await page.waitForTimeout(2900)
    await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  } else {
    await page.keyboard.down('w')
    await page.waitForTimeout(2900)
    await page.keyboard.up('w')
  }
  const speed = Number(await page.locator('#speed').textContent())
  console.log(key, 'speed', speed)
  await shot('sailing')
  assert.ok(speed > 0)
  if (!phone || engine === chromium) await page.keyboard.press('Shift')
  for (let i = 1; i <= 5 && Date.now() - started < duration; i++) {
    await page.waitForTimeout(Math.max(0, started + (duration * i) / 5 - Date.now()))
    await page.keyboard.down(i % 2 ? 'a' : 'd')
    await page.waitForTimeout(180)
    await page.keyboard.up(i % 2 ? 'a' : 'd')
  }
  await page.keyboard.press('Space')
  await shot('end')
  await mark()
  const report = await page.evaluate(() => {
    const frames = window.stats.slice(5)
    return {
      frames: frames.length,
      fps: Math.round((1000 * (frames.length - 1)) / (frames.at(-1).time - frames[0].time)),
      calls: Math.max(...frames.map((f) => f.calls)),
      tris: Math.max(...frames.map((f) => f.tris)),
    }
  })
  console.log(key, Date.now() - started, 'ms', report)
  const before = await page.locator('#points').textContent()
  await page.reload()
  await click('Resume')
  await page.locator('#hud').waitFor()
  await mark()
  const after = await page.locator('#points').textContent()
  assert.ok(Number(after) >= Number(before), before + ' -> ' + after)
  await click('Pause')
  await mark()
  await shot('pause')
  await click('Settings')
  await mark()
  await shot('settings')
  if (process.env.OFFLINE) {
    await page.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 60000 })
    console.log(
      await page.evaluate(async () => {
        const c = await caches.open((await caches.keys())[0])
        return [
          (await c.keys()).length,
          !!(await c.match(new URL('index.html', location.href))),
          navigator.serviceWorker.controller.scriptURL,
        ]
      }),
    )
    await context.setOffline(true)
    await page.reload()
    await click('Resume')
    await page.locator('#hud').waitFor()
    await page.waitForTimeout(800)
    await shot('offline')
    console.log(key, 'offline resumed')
  }
  assert.deepEqual(errors, [])
  console.log(key, 'passed')
  await context.close()
}
try {
  if (process.env.PHONE) await play(true)
  else if (process.env.SINGLE || engine !== chromium) await play(false)
  else await Promise.all([play(false), play(true)])
} finally {
  await browser.close()
}
