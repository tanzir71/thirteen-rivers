import './ui/game.css'
import {Timer} from 'three'
import {World,places} from './world/world'
import {boat,controls,drive} from './sim/boat'
import {View} from './render/scene'
import {STEP_S} from './tuning'
import {menu,hud,poll,updateHUD} from './ui/hud'

async function start(){
 const world=new World()
 const [x,z]=places[0].mooring
 await Promise.all([world.prepare(x,z),document.fonts.load('700 18px "Anek Bangla"')])
 const start=world.afloat(x,z,.5)
 const b=boat(start.x,start.z)
 const view=new View(world)
 await view.reset(b)
 const timer=new Timer();timer.connect(document)
 let lag=0,time=0,next=0
 menu.hidden=true;hud.hidden=false
 function frame(now:number){
 timer.update(now)
 const delta=Math.min(timer.getDelta(),.15)
 lag+=delta;poll()
 while(lag>=STEP_S){
 drive(b,controls,world,true)
 time+=STEP_S;lag-=STEP_S
 }
 world.stream(b.x,b.z,b.yaw)
 view.draw(b,lag/STEP_S,time+lag,delta)
 if(now>=next){updateHUD(b,world);next=now+140}
 requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}
start().catch(e=>{menu.hidden=false;menu.textContent='Cannot load the river. '+e.message;console.error(e)})
