import { readFile } from 'node:fs/promises'
import { World } from '../src/world/world'
export function baked() {
  globalThis.fetch = async (input) =>
    new Response(await readFile(new URL('../docs/' + String(input).replace(/^\.\//, ''), import.meta.url)))
  return new World()
}
