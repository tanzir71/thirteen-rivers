import { baked } from './bake'
import { follow } from '../src/world/framing'
import { boat } from '../src/sim/boat'
import { BOATS, CAMERA, KEEL_CLEARANCE_M, STEP_S } from '../src/tuning'
import { places } from '../src/world/world'
import routes from '../public/world/routes.json'
import bridges from '../public/world/bridges.json'
import assert from 'node:assert/strict'

const world = baked()
const minDepth = BOATS.engine_nouka.draughtM + KEEL_CLEARANCE_M
const aspects = [16 / 9, 844 / 390]
const seconds = 300
const nx = 36,
  ny = 20
// Inverse orthographic projection to the water plane, ignoring HUD and scenery.
function water(frame: { view: number; cx: number; cz: number }, aspect: number) {
  let clear = 0
  for (let i = 0; i < nx; i++)
    for (let j = 0; j < ny; j++) {
      const u = (((i + 0.5) / nx - 0.5) * frame.view * aspect) / Math.SQRT2
      const v = ((j + 0.5) / ny - 0.5) * frame.view * Math.sqrt(1.5)
      if (world.depth(frame.cx + u + v, frame.cz - u + v) >= minDepth) clear++
    }
  return clear / (nx * ny)
}
async function check(route: (typeof routes)[number]) {
  const points = route.points
  const b = boat(points[0][0], points[0][1])
  const frame = { cx: b.x, cz: b.z, view: CAMERA.viewM }
  const totals = aspects.map(() => 0)
  let tile = -1,
    i = 1,
    direction = 1
  b.speed = BOATS.engine_nouka.top
  for (let tick = 1; tick <= seconds / STEP_S; tick++) {
    const key = (b.x >> 11) + 32 * (b.z >> 11)
    if (key !== tile) {
      await world.prepare(b.x, b.z)
      tile = key
    }
    const dx = points[i][0] - b.x,
      dz = points[i][1] - b.z,
      dist = Math.hypot(dx, dz)
    if (dist < b.speed * STEP_S) {
      if (i === points.length - 1 || i === 0) direction *= -1
      i += direction
    } else {
      b.yaw = Math.atan2(dx, dz)
      b.x += (dx * b.speed * STEP_S) / dist
      b.z += (dz * b.speed * STEP_S) / dist
    }
    follow(frame, world, b.x, b.z, b, STEP_S)
    if (tick % 60 === 0) aspects.forEach((a, j) => (totals[j] += water(frame, a)))
  }
  return totals.map((t) => Math.round((1000 * t) / seconds) / 10)
}
let pass = 0
for (const route of routes) {
  const values = await check(route)
  console.log(route.key, values.join(' / '))
  if (Math.min(...values) >= 70) pass++
}
console.log(pass, 'of', routes.length, 'routes above 70% on both viewports')
assert.equal(pass, routes.length)
for (const key of ['sadarghat', 'barishal']) {
  const [x, z] = places.find((p) => p.key === key)!.mooring
  await world.prepare(x, z)
  let width = Infinity
  for (let i = 0; i < 180; i++) {
    const a = (i * Math.PI) / 180
    let chord = 0
    for (const sign of [-1, 1]) {
      let d = 0
      while (d < 500 && world.shore(x + sign * d * Math.sin(a), z + sign * d * Math.cos(a)) > 0) d += 0.5
      chord += d
    }
    width = Math.min(width, chord)
  }
  console.log(key, 'shortest shore-to-shore chord through mooring', width, 'm')
}
const { a, b } = bridges.find((b) => b.key === 'padma_bridge')!
const crossing = Math.hypot(a[0] - b[0], a[1] - b[1])
assert.ok(Math.abs(crossing - 680) < 1)
console.log('Padma Bridge', crossing.toFixed(1), 'm')
