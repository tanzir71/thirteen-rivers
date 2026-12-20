import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { mkdirSync } from 'node:fs'
import { newRun, act, Run, Job } from '../src/jobs/run'
import { makeSaves } from '../src/jobs/save'
import { makeWorld } from '../src/jobs/world'
import { jobs, stage } from '../src/jobs/stages'
import { boat } from '../src/sim/boat'
import sites from '../public/world/mission_sites.json'
import { secondRaft } from '../src/sim/sea'

const url = process.env.URL || 'http://127.0.0.1:7313/'
const atlas = makeWorld(sites)
const browser = await chromium.launch({
  channel: 'chrome',
  args: ['--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'],
})
const page = await browser.newPage({
  viewport: { width: 844, height: 390 },
  hasTouch: true,
  serviceWorkers: 'block',
})
page.setDefaultTimeout(8000)
const errors: string[] = []
page.on('pageerror', (err) => errors.push(err.message))
page.on('console', (e) => {
  if (e.type() === 'error') errors.push(e.text())
})
mkdirSync('test-results', { recursive: true })
const shot = async (name: string) => page.screenshot({ path: 'test-results/scenario-' + name + '.png' })
function sample(type: string, kind: string, mod = '') {
  const run = newRun({ seed: 'ilish-4821', season: type === 'sea_rescue' ? 'cyclone' : 'monsoon', siteId: 0 })
  run.jobIndex = 32
  let offer: Job | undefined
  for (; run.reroll < 1000 && !offer; run.reroll++)
    offer = jobs(atlas, run).find((j) => j.type === type && (!mod || j.mods.includes(mod)))
  assert.ok(offer, type)
  secondRaft(offer)
  act.take(run, offer)
  while (stage(run)?.kind !== kind) assert.equal(act.stageDone(run), 'next')
  const { x, z } = stage(run)!
  run.pose = boat(x, z, run.boat)
  run.track.push([x, z])
  return run
}
const quit = page.getByText('Save and quit')
async function load(run: Run, expectHud = true) {
  if (await quit.isVisible()) await quit.tap()
  const values: Record<string, string> = {}
  const saves = makeSaves({
    setItem: (key, v) => {
      values[key] = v
    },
    removeItem: (k) => {
      delete values[k]
    },
    getItem: (k) => values[k] ?? null,
  })
  saves.saveRun(run)
  await page.evaluate((data) => {
    localStorage.clear()
    for (const [key, value] of Object.entries(data)) localStorage.setItem(key, value)
  }, values)
  await page.reload()
  await page.locator('[data-act="resume"]').tap()
  if (!expectHud) return
  await page.locator('#hud').waitFor()
  await page.waitForTimeout(1200)
  assert.ok(
    await page.locator('#game>.mark').evaluate((el) => {
      const r = el.getBoundingClientRect()
      return document.elementFromPoint(r.x + 3, r.y + 3) === el
    }),
  )
}
try {
  await page.goto(url)
  await page.locator('#front').waitFor()
  const crew = sample('hostage_rescue', 'board')
  await load(crew)
  assert.ok(await page.locator('#fire').isHidden())
  await page.keyboard.down('e')
  await page.locator('#fire').waitFor()
  await page.keyboard.up('e')
  await shot('boarding')
  await page.keyboard.press('Escape')
  const hold = sample('hostage_rescue', 'hold')
  await load(hold)
  await page.locator('#fire').waitFor()
  await page.keyboard.down('e')
  await page.waitForTimeout(1600)
  await shot('camp')
  await page.keyboard.up('e')
  await page.keyboard.press('Escape')
  const raft = sample('sea_rescue', 'alongside', 'second_raft')
  raft.waterAboard = 0.4
  await load(raft)
  assert.ok(await page.locator('#fire').isHidden())
  await page.locator('#bail').waitFor()
  await page.keyboard.down('e')
  await page.keyboard.down('b')
  await page.waitForTimeout(1200)
  await shot('rescue')
  const sign = await page.locator('#sign').boundingBox()
  const job = await page.locator('#job').boundingBox()
  assert.ok(sign && job && sign.x + sign.width < job.x)
  await page.keyboard.up('b')
  await page.keyboard.up('e')
  await page.keyboard.press('Escape')
  const race = sample('race', 'gates')
  await load(race)
  await page.keyboard.down('w')
  for (let i = 0; i < 4; i++) {
    await page.locator('#action').tap()
    await page.waitForTimeout(400)
  }
  await page.keyboard.up('w')
  await shot('race')
  assert.ok(Number(await page.locator('#speed').textContent()) > 0)
  await page.keyboard.press('Escape')
  const wreck = newRun({ seed: 'ilish-4821', siteId: 0, season: 'pre_monsoon' })
  wreck.pose = boat(atlas.sites[0].x, atlas.sites[0].z)
  wreck.needs.hull = 0
  wreck.track = [[wreck.pose.x, wreck.pose.z]]
  for (const lives of [2, 1]) {
    wreck.boatsLeft = lives
    await load(wreck, false)
    await page.getByText(lives === 2 ? 'Washed ashore' : 'Run ended', { exact: true }).waitFor()
    await shot('wreck-' + lives)
    if (lives === 2) {
      await page.locator('[data-act="resume"]').tap()
      await page.locator('#hud').waitFor()
      await page.keyboard.press('Escape')
      await quit.tap()
    }
  }
  assert.deepEqual(errors, [])
  console.log('Boarding, camp, second raft, race, boat loss and end screen passed')
} catch (e) {
  console.error(errors)
  await shot('failure')
  throw e
} finally {
  await browser.close()
}
