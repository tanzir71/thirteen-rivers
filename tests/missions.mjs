// node test.mjs   Plays many runs with a careless bot and checks every offer. Run this in the last milestone, not before.
import fs from 'fs'
import { makeWorld } from '../src/jobs/world.ts'
import { makeOffers, heatAt, _mods } from '../src/jobs/generator.ts'
import { newRun, offersFor, act, summary } from '../src/jobs/run.ts'
import { makeSaves } from '../src/jobs/save.ts'
import { makeRng } from '../src/jobs/rng.ts'
import { BOATS, LIMITS, PACE, SEASONS, FIRE } from '../src/tuning.ts'
import { jobTitle, jobLine, stageText, MODS } from '../src/ui/text.en.ts'
const at = new URL('../public/world/mission_sites.json', import.meta.url)
const world = makeWorld(JSON.parse(fs.readFileSync(at)))
let bad = 0
const fail = (m, x) => {
  if (bad++ < 15) console.log('FAIL', m, x ?? '')
}
const ok = (c, m, x) => {
  if (!c) fail(m, x)
}
const docks = world.sites.filter(world.isDock)
const seasons = Object.keys(SEASONS)
function check(offers, run) {
  ok(offers.length === 3, 'three offers')
  ok(offers[0].boat.ok || offers[0].boat.loan, 'slot 0 costs no hire', offers[0].id)
  for (const j of offers) {
    const b = j.boat.plan
    const B = BOATS[b]
    ok(
      j.stages.length >= 1 && j.stages.every((s) => Number.isFinite(s.x) && Number.isFinite(s.z)),
      'stages',
      j.id,
    )
    if (B) {
      ok(j.need.seats <= B.seats, 'seats', j.id)
      ok(j.need.waveM <= B.waveM, 'waves', j.id)
      ok(j.cans <= LIMITS.maxCans, 'cans')
      ok(b === run.boat || j.boat.loan === b || j.boat.hire.length, 'boat to use', j.id)
    }
    ok(
      j.expectedS <= PACE.maxRescueS + 1 ||
        j.boat.plan === 'dingi' ||
        j.type === 'passengers' ||
        j.type === 'cargo',
      'too long',
      [j.type, j.expectedS],
    )
    ok(!j.timeLimitS || j.timeLimitS >= j.expectedS * LIMITS.slackMin - 5, 'time', j.id)
    ok(j.danger.shooters <= LIMITS.shooters && j.danger.aimWarnS >= LIMITS.aimWarnS, 'danger', j.id)
    ok(
      j.mods.length <= 3 &&
        j.mods.every((m) => MODS[m] && (!_mods[m].seasons || _mods[m].seasons.includes(run.season))),
      'mods',
      j.mods,
    )
    ok(j.pay > 0 && j.score > 0, 'reward', j.id)
    for (const t of [jobTitle(j), jobLine(j), ...j.stages.map(stageText)])
      ok(t && !/undefined|NaN|null/.test(t), 'text', t)
    if (j.type === 'hostage_rescue') {
      const k = j.stages.map((s) => s.kind)
      ok(
        k.includes('board') &&
          k.includes('hold') &&
          k.indexOf('board') < k.indexOf('hold') &&
          k.at(-1) === 'deliver',
        'rescue order',
        k,
      )
      const held = j.stages.filter((s) => s.kind === 'hold').reduce((n, s) => n + s.p.n, 0)
      ok(held === j.p.hostages, 'hostages add up', [held, j.p.hostages])
      const sol = j.stages.filter((s) => s.kind === 'board').reduce((n, s) => n + s.p.n, 0)
      ok(sol === j.p.soldiers, 'soldiers add up')
      ok(world.sites[j.stages.find((s) => s.kind === 'hold').site].country === 'BD', 'camp side')
    }
    if (j.type === 'sea_rescue')
      ok(
        j.danger.shooters === 0 && world.sites[j.stages.find((s) => s.kind === 'search').site].type === 'sea',
        'sea rescue has no gunfire',
      )
  }
}
// 1. every dock, every season, several depths into a run
let n = 0
for (const d of docks)
  for (const season of seasons)
    for (const jobIndex of [0, 1, 4, 11, 40, 400]) {
      const run = { ...newRun({ seed: 'grid', season, siteId: d.id }), jobIndex }
      check(offersFor(world, run), run)
      n += 3
    }
console.log('grid', n, 'offers from', docks.length, 'docks')
// 2. long runs with a bot
const types = {},
  stretches = {},
  mods = {}
let jobs = 0,
  streakBreak = 0,
  t0 = performance.now()
let worst = 0,
  rescues = []
for (let r = 0; r < 400; r++) {
  const rng = makeRng('bot' + r)
  const run = newRun({
    seed: 'run-' + r,
    season: seasons[r % 4],
    siteId: rng.pick(docks.filter((d) => d.country === 'BD' && d.kind === 'port')).id,
  })
  let seen = []
  for (let i = 0; i < (r < 4 ? 2500 : 60); i++) {
    const a = performance.now()
    const offers = offersFor(world, run)
    worst = Math.max(worst, performance.now() - a)
    if (i % 7 === 0 || r < 60) check(offers, run)
    const j = offers[rng.int(0, 2)]
    act.take(run, j)
    types[j.type] = (types[j.type] || 0) + 1
    j.mods.forEach((m) => (mods[m] = (mods[m] || 0) + 1))
    if (j.stretch) {
      stretches[j.stretch] = (stretches[j.stretch] || 0) + 1
      if (seen.slice(0, 2).includes(j.stretch)) streakBreak++
      seen.unshift(j.stretch)
    }
    let e
    let armed = false
    do {
      e = act.stageDone(run)
      armed = armed || run.aboard.soldiers > 0
    } while (e === 'next')
    ok(armed === (j.type === 'hostage_rescue'), 'soldiers only on rescues')
    if (armed)
      ok(run.aboard.rounds === j.p.soldiers * FIRE.roundsPerSoldier && act.shoot(run, 3), 'fire back works')
    else ok(!act.shoot(run), 'no soldiers, no fire button')
    act.sail(run, j.totalM)
    for (let m = rng.int(0, 6); m--;) act.nearMiss(run, rng.next())
    const end = j.stages.findLast((s) => s.kind === 'deliver' || s.kind === 'gates').site
    if (rng.chance(0.07)) act.fail(run, end)
    else act.complete(run, end)
    ok(run.aboard.soldiers === 0, 'soldiers go ashore')
    jobs++
    ok(world.isDock(world.sites[run.siteId]), 'ends at a dock', world.sites[run.siteId].key)
  }
}
console.log(
  'bot',
  jobs,
  'jobs, ms per set of offers',
  ((performance.now() - t0) / jobs).toFixed(2),
  'worst',
  worst.toFixed(1),
)
console.log(types)
console.log(stretches)
console.log(mods)
ok(Object.keys(stretches).length === 9, 'all nine stretches used', stretches)
ok(streakBreak === 0, 'stretch repeated within two rescues', streakBreak)
// 3. same seed, same run; saving and loading changes nothing
const play = (cut) => {
  let run = newRun({ seed: 'ilish-4821', season: 'monsoon', siteId: world.byKey.sadarghat.id })
  const rng = makeRng('same')
  const log = []
  for (let i = 0; i < 80; i++) {
    if (cut && i % 9 === 0) run = JSON.parse(JSON.stringify(run))
    const o = offersFor(world, run)
    const j = o[rng.int(0, 2)]
    log.push(j.id + jobTitle(j))
    act.take(run, j)
    while (act.stageDone(run) === 'next');
    act.complete(run, j.stages.at(-1).site)
  }
  return log.join('|') + run.score
}
ok(play(false) === play(true), 'resume equals no break')
// 4. saves
class Fake {
  constructor(max = 1e9) {
    this.m = new Map()
    this.max = max
  }
  getItem(k) {
    return this.m.get(k) ?? null
  }
  setItem(k, v) {
    let s = v.length
    for (const [q, w] of this.m) if (q !== k) s += w.length
    if (s > this.max) throw new Error('quota')
    this.m.set(k, v)
  }
  removeItem(k) {
    this.m.delete(k)
  }
}
{
  const st = new Fake(),
    s = makeSaves(st)
  const run = newRun({ seed: 'a', season: 'dry', siteId: 0 })
  for (let i = 1; i <= 5; i++) {
    run.score = i
    s.saveRun(run)
  }
  ok(s.loadRun().score === 5, 'newest slot')
  const newest = [...st.m]
    .filter(([k]) => /run\.[ab]/.test(k))
    .sort((x, y) => JSON.parse(y[1]).n - JSON.parse(x[1]).n)[0][0]
  st.m.set(newest, st.m.get(newest).slice(0, 80))
  ok(s.loadRun().score === 4, 'torn write falls back to the other slot')
  for (let i = 0; i < 70; i++) s.addRun({ id: 'r' + i, score: (i * 37) % 1000, when: i, track: [] })
  ok(
    s.runs().length === 50 && s.runs().every((r, i, l) => !i || l[i - 1].score >= r.score),
    'top 50 in order',
  )
  const t = s.exportAll()
  const s2 = makeSaves(new Fake())
  ok(s2.importAll(t, true).added === 50 && s2.loadRun().score === 4, 'export and import')
  ok(!s2.importAll('TR1.junk').ok && !s2.importAll('hello').ok, 'bad import refused')
  const none = makeSaves({
    getItem() {
      throw 1
    },
    setItem() {
      throw 1
    },
    removeItem() {},
  })
  ok(!none.persistent && none.saveRun(run) && none.loadRun(), 'plays on without storage')
  const full = makeSaves(new Fake(9000))
  for (let i = 0; i < 50; i++) full.addRun({ id: 'x' + i, score: i, when: i, track: [] })
  ok(full.saveRun(run) && full.loadRun(), 'makes room when storage is full')
  run.over = { siteId: 1 }
  s.saveRun(run)
  ok(s.loadRun() === null, 'a finished run is not resumed')
  ok(summary(run).seed === 'a', 'summary')
}
console.log('heat', [0, 5, 10, 30, 100, 1000].map((i) => heatAt(i).toFixed(2)).join(' '))
console.log(bad ? `${bad} problems` : 'all good')
process.exit(bad ? 1 : 0)
