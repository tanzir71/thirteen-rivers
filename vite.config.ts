import { defineConfig } from 'vite'
import { readFileSync, mkdirSync, writeFileSync,existsSync } from 'node:fs'
import { gzipSync,gunzipSync } from 'node:zlib'

// Cut the coarse planes on chunk boundaries. Retain the original archive as source.
const path='public/world/region'
const {regionFile:{width,height,planes}}=JSON.parse(readFileSync('public/world/manifest.json','utf8'))
const region=gunzipSync(readFileSync('public/world/region.rvr'))
mkdirSync(path,{recursive:true})
const side=256
for(let z=0;z<height;z+=side)for(let x=0;x<width;x+=side){
 const name=path+'/'+x/side+'_'+z/side+'.rvr'
 const out=Buffer.alloc(planes.length*side*side)
 for(let p=0;p<planes.length;p++)for(let i=0;i<side&&z+i<height;i++){
 const start=(p*height+z+i)*width+x
 region.copy(out,(p*side+i)*side,start,start+Math.min(side,width-x))
 }
 const bytes=gzipSync(out)
 if(!existsSync(name)||!readFileSync(name).equals(bytes))writeFileSync(name,bytes)
}
export default defineConfig({base:'./',build:{outDir:'docs',target:'es2022',chunkSizeWarningLimit:900}})
