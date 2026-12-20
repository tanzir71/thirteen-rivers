// Keep Pages static. Bundle the small gzipped map files to avoid a thousand requests
// on first install. Online play can fetch individual tiles immediately.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
const files = readdirSync('docs', { recursive: true, withFileTypes: true })
  .filter((f) => f.isFile())
  .map((f) => (f.parentPath + '/' + f.name).replaceAll('\\', '/').replace(/^docs\//, ''))
  .filter((f) => !['world/region.rvr', '.nojekyll', 'sw.js'].includes(f) && !f.startsWith('offline/'))
const assets = [],
  packs = []
mkdirSync('docs/offline', { recursive: true })
let items = [],
  chunks = [],
  n = 0
function flush() {
  if (!n) return
  const path = 'offline/' + packs.length + '.bin'
  writeFileSync('docs/' + path, Buffer.concat(chunks))
  packs.push({ path, items })
  n = 0
  chunks = []
  items = []
}
const hash = createHash('sha256')
for (const file of files.sort()) {
  const data = readFileSync('docs/' + file)
  hash.update(file).update(data)
  if (!/\.(rvc|rvr|glb)$/.test(file)) {
    assets.push(file)
    continue
  }
  items.push([file, data.length])
  chunks.push(data)
  n += data.length
  if (n >= 1500000) flush()
}
flush()
const template = readFileSync('tools/worker.js', 'utf8')
const name = 'thirteen-rivers-' + hash.update(template).digest('hex').slice(0, 14)
writeFileSync(
  'docs/sw.js',
  'const version=' +
    JSON.stringify(name) +
    ',assets=' +
    JSON.stringify(assets) +
    ',packs=' +
    JSON.stringify(packs) +
    ';\n' +
    template,
)
