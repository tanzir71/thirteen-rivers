import { test } from 'node:test'
import assert from 'node:assert/strict'
import { boat, controls, drive } from '../src/sim/boat'
import { World } from '../src/world/world'
import { Traffic, gap, contactTime } from '../src/sim/traffic'
import { Combat } from '../src/sim/combat'
import { Sea } from '../src/sim/sea'
import { wave, heightAt } from '../src/sim/waves'
import { consume, openCan } from '../src/sim/needs'
import { act, newRun } from '../src/jobs/run'
import { makeSaves } from '../src/jobs/save'
import { makeWorld } from '../src/jobs/world'
import { jobs, stepJob } from '../src/jobs/stages'
import sites from '../public/world/mission_sites.json'
import { FIRE, STEP_S, ARCADE, LIMITS, LIFE } from '../src/tuning'
import { baked } from './bake'
const atlas = makeWorld(sites)
const start = () => newRun({ siteId: 0, season: 'pre_monsoon', seed: 'ilish-4821' })
const water = (): World => Object.assign(new World(), { reg: () => 0, shore: () => 63, depth: () => 6 })
const throttle = { ...controls, throttle: 1 }
test('fixed-step thrust and turn, braking, soft grounding and reversing', () => {
  const b = boat(0, 0),
    w = water()
  b.yaw = 0
  for (let i = 0; i < 108; i++) drive(b, throttle, w, false)
  assert.ok(Math.abs(b.speed - 6.3) < 0.001)
  for (let i = 0; i < 150; i++) drive(b, throttle, w, true)
  assert.ok(b.cruising && b.speed > 10)
  b.z = 0
  w.depth = (_x: number, z: number) => (z > 27 ? 0 : 4)
  for (let i = 0; i < 360; i++) drive(b, throttle, w, false)
  assert.ok(b.grounded && b.z <= 22 && b.z > 20)
  for (let i = 0; i < 90; i++) drive(b, { ...controls, throttle: -1 }, w, false)
  assert.ok(!b.grounded && b.z < 26)
  const angle = b.yaw
  drive(b, { ...controls, turn: 1, brake: true }, w, false)
  assert.ok(b.yaw < angle)
})
test('launch hulls on the same course cannot overlap, including at spawn and across distinct routes', async () => {
  const w = baked(),
    d = atlas.sites[0],
    b = boat(d.x, d.z),
    r = start()
  await w.prepare(b.x, b.z)
  const a = { x: 0, z: 0, yaw: 0.78, key: 'passenger_launch' }
  assert.ok(gap(a, { ...a, x: 3, z: 8 }, 1 / ARCADE.hullScale) < 0)
  let pairs = 0,
    large = 0,
    moving = 0
  // Include the confluence downstream, where multiple launch routes run abreast.
  for (const [x, z] of [
    [d.x, d.z],
    [29136, 32624],
    [29232, 32816],
  ]) {
    b.x = x
    b.z = z
    await w.prepare(x, z)
    for (const offset of [0, 10, 23, 45, 155]) {
      const traffic = new Traffic()
      r.clockS = offset
      for (let i = 0; i < 1200; i++) {
        traffic.tick(b, w, r, false, d)
        r.clockS += STEP_S
        const bodies = [...traffic.items.values()].filter((h) => h.route >= 0 || h.berth)
        for (let j = 0; j < bodies.length; j++)
          for (let k = 0; k < j; k++) {
            const u = bodies[j],
              v = bodies[k]
            if (u.key === 'passenger_launch' && v.key === 'passenger_launch') {
              large++
              if (u.velocity > 0 && v.velocity > 0) moving++
            }
            pairs++
            assert.ok(gap(u, v, 1 / ARCADE.hullScale) >= 0, u.key + ' and ' + v.key + ' at ' + r.clockS)
          }
      }
    }
  }
  console.log({ pairs, large, moving })
  assert.ok(pairs > 1000 && large > 0 && moving > 0)
})
test('hazards spawn outside the three-second path at speedboat cruise speed', () => {
  const w = water(),
    r = start(),
    b = boat(29136, 32624, 'speedboat'),
    t = new Traffic()
  b.yaw = Math.PI / 4
  b.speed = 34
  let seen = 0
  for (let tick = 0; tick < 1800; tick++) {
    t.tick(b, w, r, false, atlas.sites[0])
    for (const h of t.items.values()) {
      if (h.age !== STEP_S) continue
      assert.ok(contactTime(b, h) + STEP_S >= ARCADE.reactS, h.key)
      seen++
    }
    b.x += Math.sin(b.yaw) * b.speed * STEP_S
    b.z += Math.cos(b.yaw) * b.speed * STEP_S
    r.clockS += STEP_S
  }
  assert.ok(seen > 100)
})
test('predict crossing traffic in time to turn, skip parallel traffic and detect astern impact', () => {
  const b = boat(0, 0),
    t = new Traffic()
  b.speed = 7
  b.yaw = 0
  const crossing = {
    key: 'dingi',
    x: -32,
    z: 28,
    yaw: Math.PI / 2,
    velocity: 8,
    speed: 8,
    age: 10,
    route: -1,
  } as never
  assert.ok(contactTime(b, crossing) >= ARCADE.reactS && contactTime(b, crossing) < ARCADE.warningS)
  t.items.set('crossing', crossing)
  t.refresh = 1
  t.tick(b, water(), start(), false, atlas.sites[0])
  assert.equal(t.warning, crossing)
  const other = t.items.get('crossing')!
  other.yaw = 0
  other.velocity = 7
  assert.equal(contactTime(b, other), Infinity)
  other.x = 0
  other.z = -18
  b.speed = -3
  other.velocity = 0
  assert.ok(contactTime(b, other) > 3 && contactTime(b, other) < 4)
})
test('separate and slide even during invulnerability. A new crash can damage the hull again', () => {
  const w = water(),
    r = start(),
    b = boat(0, -6.9),
    t = new Traffic()
  b.yaw = 0
  b.speed = 7
  b.slip = 1
  t.immune = 0
  const pier = { key: 'bridge_pier', yaw: 0, x: 0, z: 0, age: 6, velocity: 0, hit: false, touch: false }
  t.items.set('pier', pier as never)
  t.resolve(b, w, r)
  assert.ok(gap(b, pier) >= 0 && b.speed < 0 && b.slip > 0)
  assert.equal(r.needs.hull, 0.75)
  b.z = -6.9
  t.resolve(b, w, r)
  assert.ok(gap(b, pier) >= 0)
  assert.equal(r.needs.hull, 0.75)
  b.z = -20
  t.resolve(b, w, r)
  b.z = -6.9
  b.speed = 7
  t.immune = 0
  t.resolve(b, w, r)
  assert.equal(r.needs.hull, 0.5)
})
test('a trawler comes alongside the raft without passing through it or causing damage', () => {
  const w = water(),
    r = start(),
    b = boat(0, 0, 'sea_trawler'),
    t = new Traffic()
  const j = jobs(atlas, r)[0]
  act.take(r, {
    ...j,
    type: 'sea_rescue',
    stages: [{ kind: 'alongside', site: 0, x: 0, z: 0, radiusM: 9, p: { n: 2 } }],
  })
  t.refresh = 30
  t.immune = 0
  t.tick(b, w, r, false, atlas.sites[0])
  t.resolve(b, w, r)
  const target = t.items.get('objective')!
  assert.ok(gap(b, target) >= 0 && Math.hypot(b.x, b.z) < 9)
  assert.equal(r.needs.hull, 1)
  act.fail(r, 0)
  t.tick(b, w, r, false, atlas.sites[0])
  assert.equal(t.items.has('objective'), false)
})
test('each soldier brings rounds exactly once across multiple pickups', () => {
  const r = start(),
    b = boat(0, 0)
  const pickup = { kind: 'board', x: 0, z: 0, site: 0, radiusM: 5, p: { who: 'soldiers', n: 2 } }
  const j = jobs(atlas, r)[0]
  act.take(r, { ...j, type: 'hostage_rescue', stages: [pickup, pickup, j.stages.at(-1)!] })
  for (let stop = 0; stop < 2; stop++) {
    for (let i = 0; i < LIFE.boardS / STEP_S + 1; i++) stepJob(r, b, { ...controls, use: true })
    assert.equal(r.aboard.soldiers, 2 * stop + 1)
    assert.ok(act.shoot(r))
    for (let tick = 0; tick <= LIFE.boardS / STEP_S; tick++)
      if (stepJob(r, b, { ...controls, use: true })) break
    act.stageDone(r)
    assert.equal(r.aboard.rounds, (stop + 1) * (2 * FIRE.roundsPerSoldier - 1))
  }
  act.fail(r, 0)
  assert.equal(act.shoot(r), false)
})
test('no majhi firing, line of fire safety, ammo and warning floor', () => {
  const w = water(),
    r = start(),
    b = boat(0, 0),
    f = new Combat(),
    t = new Traffic()
  b.yaw = 0
  f.tick(b, r, w, t, { ...controls, fire: true }, false)
  assert.equal(f.gun, 0)
  r.aboard.soldiers = 1
  r.aboard.rounds = 5
  t.items.set('civilian', { route: 1, x: 0, z: 9, key: 'dingi' } as never)
  f.tick(b, r, w, t, { ...controls, fire: true }, false)
  assert.equal(f.gun, 0)
  t.items.clear()
  f.tick(b, r, w, t, { ...controls, fire: true }, false)
  assert.equal(f.gun, 1)
  assert.equal(r.aboard.rounds, 4)
  f.reset()
  f.camps = () => {}
  for (let i = 0; i < 7; i++)
    f.enemies.push({ x: i, z: 30, yaw: 0, kind: 'lookout', pin: 0, aim: 0, cool: 0, burst: 0 } as never)
  for (let i = 0; i < Math.round(LIMITS.aimWarnS / STEP_S); i++) {
    f.tick(b, r, w, t, controls, false)
    assert.ok(f.enemies.filter((e) => e.aim > 0).length <= 4)
    assert.equal(f.bullets.filter((p) => p.left > 0).length, 0)
  }
  for (let i = 0; i < 25; i++) f.tick(b, r, w, t, controls, false)
  assert.ok(f.bullets.some((p) => p.left > 0 && !p.friendly))
})
test('turning back and searchlight-only on each side of a border', () => {
  for (const side of [1, 2, 3])
    for (const gunfire of ['on', 'searchlight'] as const) {
      const f = new Combat(),
        w = water(),
        b = boat(0, -50),
        r = start(),
        t = new Traffic()
      w.reg = (k: string, _x: number, z: number) =>
        k === 'country'
          ? z < 0
            ? side
            : (side % 3) + 1
          : k === 'borderDist'
            ? Math.round(Math.abs(z) / 8)
            : 0
      b.speed = 6
      b.yaw = 0
      r.gunfire = gunfire
      for (let i = 0; i < 900; i++) {
        if (i === 350) b.z = 23
        f.tick(b, r, w, t, controls, false)
        if (gunfire === 'searchlight') assert.ok(!f.bullets.some((p) => p.left > 0))
      }
      assert.ok(f.border)
      b.yaw = Math.PI
      for (let i = 0; i < 480; i++) {
        b.z -= 0.12
        f.tick(b, r, w, t, controls, false)
        if (i >= 170) assert.ok(!f.border)
      }
      assert.ok(!f.border)
    }
})
test('waves share inversion, fall to zero at shore, and bailing removes water', () => {
  const p = wave(5, 6, 2, 1.1)
  assert.ok(Math.abs(heightAt(5 + p[0], 6 + p[2], 2, 1.1) - p[1]) < 0.01)
  const w = water(),
    r = start(),
    b = boat(0, 0),
    sea = new Sea()
  w.reg = () => 255
  w.shore = () => 37
  sea.tick(w, r, b, controls)
  assert.equal(sea.signal, 0)
  w.shore = () => 116
  r.waterAboard = 0.4
  sea.tick(w, r, b, { ...controls, bail: true })
  assert.ok(sea.signal > 0 && r.waterAboard < 0.4)
  r.waterAboard = 1
  sea.tick(w, r, b, controls)
  assert.equal(r.needs.hull, 0)
})
test('fuel, drinking water and food deplete at their specified rates', () => {
  const b = boat(0, 0),
    r = start()
  b.moved = 12000
  consume(r, b)
  assert.equal(r.needs.fuel, 0)
  r.cans = 1
  openCan(r)
  assert.equal(r.cans, 0)
  assert.ok(r.needs.fuel > 0)
  b.moved = 0
  for (let i = 0; i < LIFE.waterS / STEP_S; i++) consume(r, b)
  assert.equal(r.needs.water, 0)
  assert.ok(r.needs.food > 0)
})
test('active job, pose, progress and score survive a save. Blocked storage keeps a playable session', () => {
  const r = start(),
    b = boat(28752, 32208)
  act.take(r, jobs(atlas, r)[0])
  stepJob(r, b, { ...controls, brake: true })
  act.sail(r, 300)
  r.pose = b
  const saves = makeSaves({
    getItem() {
      throw Error()
    },
    setItem() {
      throw Error()
    },
    removeItem() {
      throw Error()
    },
  })
  assert.equal(saves.persistent, false)
  assert.ok(saves.saveRun(r))
  assert.deepEqual(saves.loadRun(), JSON.parse(JSON.stringify(r)))
})
