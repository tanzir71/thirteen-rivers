import { defineConfig } from 'vite'
import { readFileSync, mkdirSync, writeFileSync, existsSync } from 'node:fs'
import { gzipSync, gunzipSync } from 'node:zlib'

// Cut the coarse planes on chunk boundaries. Retain the original archive as source.
const path = 'public/world/region'
const {
  regionFile: { width, height, planes },
} = JSON.parse(readFileSync('public/world/manifest.json', 'utf8'))
const region = gunzipSync(readFileSync('public/world/region.rvr'))
mkdirSync(path, { recursive: true })
const side = 256
for (let z = 0; z < height; z += side)
  for (let x = 0; x < width; x += side) {
    const name = path + '/' + x / side + '_' + z / side + '.rvr'
    const out = Buffer.alloc(planes.length * side * side)
    for (let p = 0; p < planes.length; p++)
      for (let i = 0; i < side && z + i < height; i++) {
        const start = (p * height + z + i) * width + x
        region.copy(out, (p * side + i) * side, start, start + Math.min(side, width - x))
      }
    const bytes = gzipSync(out)
    if (!existsSync(name) || !readFileSync(name).equals(bytes)) writeFileSync(name, bytes)
  }
// Derive a compact route guide. Sailing and rendering always use the original 8 m data.
if (!existsSync(path + '/guide.rvr')) {
  const guide = Buffer.alloc(width * height)
  const { chunkMap } = JSON.parse(readFileSync('public/world/manifest.json', 'utf8'))
  for (let z = 0; z < chunkMap.length; z++)
    for (let x = 0; x < chunkMap[z].length; x++) {
      const b =
        chunkMap[z][x] === 's'
          ? null
          : gunzipSync(readFileSync('public/world/chunks/' + x + '_' + z + '.rvc'))
      for (let i = 0; i < 256; i++)
        for (let j = 0; j < 256; j++) {
          const k = (z * 64 + (i >> 2)) * width + x * 64 + (j >> 2),
            q = (i + 1) * 258 + j + 1
          if (!b) guide[k] = 250
          else if (b[q] > 128) guide[k] = Math.max(guide[k], b[q + 258 * 258])
        }
    }
  writeFileSync(path + '/guide.rvr', gzipSync(guide))
}
export default defineConfig({
  base: './',
  build: { outDir: 'docs', target: 'es2022', chunkSizeWarningLimit: 900 },
})
