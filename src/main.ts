import './ui/game.css'
import {Timer} from 'three'
import {World,nearest,places} from './world/world'
import {boat,controls,drive} from './sim/boat'
import {View} from './render/scene'
import {STEP_S,ARCADE,BOATS} from './tuning'
import {menu,hud,poll,updateHUD,el} from './ui/hud'
import {screen,title,sheet,card,row,btn} from './ui/screens'
import {Traffic} from './sim/traffic'
import {act,newRun,summary,Run,Summary} from './jobs/run'
import {makeSaves,autosave} from './jobs/save'
import {newSeed} from './jobs/rng'

const world=new World(),saves=makeSaves()
let view:View,run:Run,b=boat(0,0),traffic=new Traffic(),active=false,busy=false
let lag=0,next=0,lastSafe=0,record:Summary
const timer=new Timer();timer.connect(document)
const store=autosave(saves,()=>{
 if(!active||run.over||busy)return null
 run.pose={...b}
 return run
})
function play(){
 screen('play','');timer.reset();lag=next=0
 updateHUD(b,world,run,traffic)
}
function home(){
 active=false;title(!!saves.loadRun(),saves.persistent)
}
function pause(){
 store.now()
 sheet('Paused',`<div class="row g12"><img class="px" src="./img/boat_c_${b.key}.png"><span class="t-title">${run.score} points · ${run.boatsLeft} boats</span></div>`+
 row(btn('play','Resume','mustard','play')+btn('home','Save and quit'))+row(btn('export','Export')+btn('stop','End run')))
}
function historyList(){
 sheet('Past runs',saves.runs().map((r,i)=>btn('past-'+i,r.score+' · '+r.km+' km · '+r.seed)).join('')+
 (saves.runs().length?'':'<span>No runs finished yet.</span>')+
 '<span>Export to keep a copy. Safari may clear saves after seven inactive days.</span>'+
 row(btn('export','Export','mustard','download')+btn('import','Import','ink','upload')+btn('home','Back'))+'<span id="notice"></span>')
}
function share(r:Summary){
 record=r
 screen('share',`<div class="sheet col g12">${card(r)}${row(btn('replay','Replay seed','mustard')+btn('export','Export')+btn('home','Title'))}</div>`)
}
function end(){
 const p=nearest(b.x,b.z)
 act.end(run,run.siteId)
 const r=summary(run,p.en,Date.now())
 saves.addRun(r);saves.clearRun();active=false
 sheet('Run ended',`<span class="t-hero teal">${r.score}</span><span class="t-title">${r.km} km · ${run.stats.nearMisses} close passes</span>`+
 row(btn('new','Try again','mustard')+btn('card','Share card')+btn('home','Title'))+btn('export','Export runs'))
 record=r
}
async function move(x:number,z:number,resume=false){
 busy=true;screen('loading','<div class="p-ink t-title">Casting off…</div>')
 try{
 world.season=run.season
 await world.prepare(x,z)
 const p=world.afloat(x,z,BOATS[run.boat].draughtM)
 b=boat(p.x,p.z,run.boat)
 if(resume&&run.pose)Object.assign(b,run.unsafe&&run.safePose?run.safePose:run.pose)
 view??=new View(world)
 await view.reset(b,run.majhi)
 traffic=new Traffic();lastSafe=run.clockS
 if(!run.track.length)run.track.push([b.x,b.z])
 active=true;busy=false;play();store.now()
 }catch(e){
 busy=false;active=false
 sheet('River unavailable',btn('home','Back to title','mustard'));console.error(e)
 }
}
function begin(seed=newSeed(),old?:Run){
 run=old||newRun({seed,season:'pre_monsoon',siteId:0})
 const [x,z]=places[0].mooring
 void move(run.pose?.x??x,run.pose?.z??z,!!old)
}
function sink(){
 const p=nearest(b.x,b.z)
 if(!act.loseBoat(run,places.indexOf(p))){end();return}
 run.cans=Math.floor(run.cans/2)
 run.pose=boat(p.mooring[0],p.mooring[1],run.boat)
 run.unsafe=false;run.safePose=null;b=run.pose;store.now()
 sheet('Washed ashore',`<div class="row g12"><img src="./img/boat_c_banana_raft.png" class="px"><div>${p.en}<br>${run.boatsLeft} boats left · Tk ${run.money}</div></div>`+btn('resume','Set out','mustard'))
}
function action(a:string){
 if(busy)return
 if(a==='home')home()
 if(a==='pause')pause()
 if(a==='play')play()
 if(a==='new')begin()
 if(a==='resume'){const old=saves.loadRun();if(old)begin(old.seed,old);else if(active)begin(run.seed,run)}
 if(a==='stop')sheet('End this run?',row(btn('play','Keep sailing','mustard')+btn('end','End run')))
 if(a==='end')end()
 if(a==='history')historyList()
 if(a==='card')share(record)
 if(a.startsWith('past-'))share(saves.runs()[Number(a.slice(5))])
 if(a==='replay')begin(record.seed)
 if(a==='export'){
 store.now();const link=document.createElement('a');link.download='thirteen-rivers.txt'
 link.href=URL.createObjectURL(new Blob([saves.exportAll()],{type:'text/plain'}))
 link.click();setTimeout(()=>URL.revokeObjectURL(link.href),5000)
 }
 if(a==='import'){
 const input=document.createElement('input');input.type='file';input.accept='.txt'
 input.onchange=async()=>{
 const f=input.files?.[0];if(!f)return
 const result=saves.importAll(await f.text())
 historyList();el('notice').textContent=result.ok?result.added+' past runs added':'Cannot read this file'
 };input.click()
 }
}
document.addEventListener('click',e=>{
 const a=(e.target as HTMLElement).closest<HTMLElement>('[data-act]')?.dataset.act
 if(a)action(a)
})
addEventListener('keydown',e=>{
 if(e.repeat||busy)return
 if(e.code==='Escape'){
 if(!hud.hidden)pause()
 else if(active&&menu.querySelector('[data-act="play"]'))play()
 else if(!active)home()
 }
})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!hud.hidden)pause()})
function step(){
 run.clockS+=STEP_S
 traffic.tick(b,world,run,controls.use)
 if(traffic.fouled)controls.brake=true
 drive(b,controls,world,traffic.clear,traffic.slow?.5:1)
 act.sail(run,b.moved)
 const last=run.track.at(-1)!
 if(Math.hypot(b.x-last[0],b.z-last[1])>=ARCADE.trackM){
 run.track.push([Math.round(b.x),Math.round(b.z)])
 if(run.track.length>1200)run.track=run.track.filter((_,i)=>i%2===0)
 }
 if(run.clockS-lastSafe>4&&!run.unsafe&&b.depth>1){run.safePose={...b};lastSafe=run.clockS}
 if(run.needs.hull<=0)sink()
}
function frame(now:number){
 requestAnimationFrame(frame)
 if(hud.hidden)return
 timer.update(now)
 const delta=Math.min(timer.getDelta(),.15)
 lag+=delta;poll()
 while(lag>=STEP_S&&!hud.hidden){step();lag-=STEP_S}
 if(hud.hidden)return
 world.stream(b.x,b.z,b.yaw)
 view.draw(b,traffic,lag/STEP_S,run.clockS+lag,delta)
 if(now>=next){updateHUD(b,world,run,traffic);next=now+140}
}
document.fonts.load('700 18px "Anek Bangla"').then(home)
requestAnimationFrame(frame)
