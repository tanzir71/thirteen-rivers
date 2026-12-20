import models from '../../public/models/manifest.json'
import routes from '../../public/world/routes.json'
import bridges from '../../public/world/bridges.json'
import {World,Point,distance,hash,clamp} from '../world/world'
import {ARCADE as A,BOATS,drawScale,STEP_S as dt,DRIVE} from '../tuning'
import {act,Run} from '../jobs/run'
import {Boat} from './boat'

export const sizes=Object.fromEntries(models.map(m=>[m.name,{w:m.size.width_x*(drawScale[m.name]||1)*A.hullScale/2,l:m.size.length_z*(drawScale[m.name]||1)*A.hullScale/2}]))
export type Body=Point&{yaw:number,key:string}
export function gap(a:Body,b:Body){
 // Separating axes of two waterline rectangles.
 const p=sizes[a.key],q=sizes[b.key],dx=a.x-b.x,dz=a.z-b.z
 const c=Math.abs(Math.cos(a.yaw-b.yaw)),s=Math.abs(Math.sin(a.yaw-b.yaw))
 return Math.max(Math.abs(dx*Math.sin(a.yaw)+dz*Math.cos(a.yaw))-p.l-c*q.l-s*q.w,
 Math.abs(dx*Math.cos(a.yaw)-dz*Math.sin(a.yaw))-p.w-c*q.w-s*q.l,
 Math.abs(dx*Math.sin(b.yaw)+dz*Math.cos(b.yaw))-q.l-c*p.l-s*p.w,
 Math.abs(dx*Math.cos(b.yaw)-dz*Math.sin(b.yaw))-q.w-c*p.w-s*p.l)
}
const paths=routes.map(r=>{
 let length=0
 const segments=r.points.slice(1).map(([x,z],i)=>{
 const [u,v]=r.points[i],d=Math.hypot(x-u,z-v),start=length
 length+=d
 return {x:u,z:v,dx:(x-u)/d,dz:(z-v)/d,d,start}
 }).filter(s=>s.d>0)
 return {segments,length,type:r.traffic}
})
const piers=bridges.flatMap(b=>{
 const [x,z]=b.a,dx=b.b[0]-x,dz=b.b[1]-z,n=Math.max(2,Math.round(b.lengthM/32))
 return Array.from({length:n+1},(_,i)=>({x:x+dx*i/n,z:z+dz*i/n,key:'bridge_pier',yaw:Math.atan2(dx,dz),span:i===n?'':b.style.includes('truss')?'bridge_span_truss':'bridge_span_girder',len:b.lengthM/n}))
})
function hazard(body:Body){
 return {...body,age:0,speed:0,route:-1,along:0,side:1,lane:0,min:Infinity,passed:false,hit:false,span:'',len:0}
}
export type Hazard=ReturnType<typeof hazard>
function position(h:Hazard,w:World){
 const r=paths[h.route],s=r.segments.find(s=>s.start+s.d>=h.along)
 if(!s)return false
 const u=s.x+s.dx*(h.along-s.start),v=s.z+s.dz*(h.along-s.start)
 const lane=h.lane*h.side
 h.x=u-s.dz*lane;h.z=v+s.dx*lane
 h.yaw=Math.atan2(s.dx*h.side,s.dz*h.side)
 if(w.shore(h.x,h.z)<sizes[h.key].w+1){h.x=u;h.z=v}
 return w.shore(h.x,h.z)>0
}
const fleet:Record<string,string>={launch:'passenger_launch',steamer:'paddle_steamer',ferry:'k_type_ferry',trawler:'sea_trawler',barge:'bulkhead',bulkhead:'bulkhead',lighter:'bulkhead',seatruck:'sea_trawler'}
const kinds=['hyacinth_mat','hyacinth_mat','buoy_green','drift_log','net_floats','bamboo_stakes','buoy_red','katha_brush_pile','bamboo_timber_raft']
export class Traffic{
 items=new Map<string,Hazard>()
 refresh=0;immune=A.reactS;clear=true;fouled=0;warning:Hazard|null=null;slow=false
 message='';until=0
 notify(t:string,clock:number){this.message=t;this.until=clock+A.tagS}
 spawn(b:Boat,w:World,run:Run){
 const x=b.x,z=b.z
 for(const [id,h] of this.items)if(distance(h,b)>A.dropM)this.items.delete(id)
 for(const [i,p] of piers.entries())if(distance(p,b)<A.spawnM&&!this.items.has('p'+i))this.items.set('p'+i,{...hazard(p),span:p.span,len:p.len})
 const grid=A.stemsM
 for(let i=Math.floor((x-A.spawnM)/grid);i<=(x+A.spawnM)/grid;i++)for(let j=Math.floor((z-A.spawnM)/grid);j<=(z+A.spawnM)/grid;j++){
 const id=i+'_'+j
 if(this.items.has(id))continue
 const X=(i+hash(i,j))*grid,Z=(j+hash(i,j,4))*grid,s=w.shore(X,Z)
 if(s<4||Math.hypot(X-x,Z-z)>A.spawnM)continue
 const dice=hash(i,j,8),mods=run.job?.mods
 let key=kinds[Math.floor(hash(i,j,7)*kinds.length)]
 if(dice<.32&&mods?.includes('net_season'))key='net_floats'
 if(dice<.5&&mods?.includes('hyacinth'))key='hyacinth_mat'
 if(w.reg('waterType',X,Z)===9&&s<25)key='coral_rocks'
 if(w.reg('exposure',X,Z)>100&&dice>.22)continue
 if(Math.hypot(X-x,Z-z)<18||Math.abs((X-x)*Math.cos(b.yaw)-(Z-z)*Math.sin(b.yaw))<6&&Math.hypot(X-x,Z-z)<60)continue
 this.items.set(id,hazard({key,x:X,z:Z,yaw:dice*6.28}))
 }
 for(let i=0;i<paths.length;i++){
 const r=paths[i]
 let best=A.spawnM,near=0
 for(const s of r.segments){
 const t=clamp((x-s.x)*s.dx+(z-s.z)*s.dz,0,s.d)
 const d=Math.hypot(s.x+s.dx*t-x,s.z+s.dz*t-z)
 if(d<best){best=d;near=s.start+t}
 }
 if(best>=A.spawnM)continue
 const spacing=A.trafficIntervalM*(run.job?.mods.includes('heavy_traffic')?.65:1)
 for(const side of [-1,1]){
 const speed=side>0?A.launchMps:A.smallMps,offset=run.clockS*side*speed+hash(i,side)*spacing
 for(let n=Math.ceil((near-A.spawnM-offset)/spacing);n<=(near+A.spawnM-offset)/spacing;n++){
 const id='v'+i+'_'+side+'_'+n
 if(this.items.has(id))continue
 const along=n*spacing+offset
 if(along<0||along>r.length)continue
 const key=side>0&&hash(i,n)>.45?fleet[r.type]||'sampan':hash(n,i,2)>.52?'engine_nouka':'dingi'
 const h=hazard({x,z,key,yaw:0})
 Object.assign(h,{speed,route:i,along,side,lane:10+hash(n,i,4)*28})
 if(position(h,w)&&distance(h,b)>sizes[key].l+16&&distance(h,b)<A.spawnM)this.items.set(id,h)
 }
 }
 }
 }
 tick(b:Boat,w:World,run:Run,cut:boolean){
 if((this.refresh-=dt)<=0){this.spawn(b,w,run);this.refresh=1}
 this.immune-=dt;this.slow=false;this.warning=null;this.clear=true
 if(cut&&this.fouled>0)this.fouled=Math.max(0,this.fouled-dt)
 const fx=Math.sin(b.yaw),fz=Math.cos(b.yaw)
 let soon=A.warningS
 for(const [id,h] of this.items){
 h.age+=dt
 if(h.route>=0){
 h.along+=h.speed*dt*h.side
 if(!position(h,w)){this.items.delete(id);continue}
 }
 const dx=h.x-b.x,dz=h.z-b.z,d=Math.hypot(dx,dz),along=dx*fx+dz*fz,across=dx*fz-dz*fx
 const big=h.route>=0||h.key==='bridge_pier'
 if(d<DRIVE.clearM&&along>0&&(big||Math.abs(across)<9))this.clear=false
 if(d>160)continue
 const eta=(along-sizes[h.key].l)/Math.max(1,b.speed+h.speed)
 if(along>0&&eta<soon&&Math.abs(across)<sizes[h.key].l+9&&b.speed>3&&h.key!=='hyacinth_mat'){this.warning=h;soon=eta}
 if(d>sizes[h.key].l+sizes[h.key].w+sizes[b.key].l+8)continue
 const sep=gap(b,h)
 if(sep>0){
 if(big&&sep<A.closeM&&Math.abs(b.speed)>A.minPassMps)h.min=Math.min(h.min,sep)
 if(!h.hit&&!h.passed&&sep>h.min+.5){
 h.passed=true;this.notify('+'+act.nearMiss(run,1-h.min/A.closeM)+' Close pass',run.clockS)
 }
 continue
 }
 if(h.key==='hyacinth_mat'){this.slow=true;continue}
 if(h.age<A.reactS||this.immune>0||h.hit)continue
 h.hit=true
 if(h.key==='net_floats'){this.fouled=A.cutS;continue}
 const crash=Math.abs(b.speed)>BOATS[b.key].top*.6&&Math.abs(along)>Math.abs(across)*.58
 const loss=(crash?A.crashLoss:A.scrapeLoss)*(b.key==='bulkhead'?.45:1)
 run.needs.hull=Math.max(0,run.needs.hull-loss);run.streak=1
 b.speed*=crash?-.18:.75;this.immune=A.invulnerableS
 this.notify((crash?'Crash':'Scrape')+' −'+Math.round(loss*100)+' hull',run.clockS)
 }
 }
}
