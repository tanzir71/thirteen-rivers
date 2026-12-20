import * as T from 'three'
import {World,nearest,clamp,hash} from '../world/world'
import {CAMERA} from '../tuning'
import {Combat} from '../sim/combat'
import {drawCombat} from './combat'
import {wildlife} from './wildlife'
import {Sea} from '../sim/sea'
import {heightAt} from '../sim/waves'
import {drawSea} from './sea'
import {Run} from '../jobs/run'
import {Site} from '../jobs/world'
import {stage} from '../jobs/stages'
import {Traffic} from '../sim/traffic'
import {drawScale} from '../tuning'
import {Boat} from '../sim/boat'
import {Batches,playerBoat,wakeMat} from './models'
import {terrain,tileM,makeWater} from './terrain'
import {U,MOOD,C} from './look'

export class View{
 renderer=new T.WebGLRenderer({antialias:true})
 scene=new T.Scene()
 cam=new T.OrthographicCamera(-1,1,1,-1,1,1000)
 sun=new T.DirectionalLight()
 sky=new T.HemisphereLight()
 batch=new Batches(this.scene)
 water=makeWater()
 tiles=new Map<number,ReturnType<typeof terrain>>()
 player=new T.Group()
 wake=new T.Mesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),wakeMat)
 view=CAMERA.viewM;cx=0;cz=0;tile=-1;tileRange=0;aspect=1
 mood:keyof typeof MOOD='day'
 constructor(readonly w:World){
 const {renderer,sun,scene}=this
 document.body.prepend(renderer.domElement)
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap
 const size=innerWidth<900?CAMERA.phoneShadowPx:CAMERA.shadowPx
 sun.castShadow=true;sun.shadow.mapSize.set(size,size);sun.shadow.bias=-.0006;sun.shadow.normalBias=.25
 Object.assign(sun.shadow.camera,{left:-88,right:88,top:88,bottom:-88,near:10,far:420})
 this.wake.renderOrder=3
 scene.add(this.sky,sun,sun.target,this.water.mesh,this.player,this.wake)
 this.setMood('day')
 this.resize();addEventListener('resize',()=>this.resize())
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute([-1,.3,-.2,0,0,.2,0,.06,-.3,0,.06,-.3,0,0,.2,1,.3,-.2],3))
 g.setAttribute('color',new T.Float32BufferAttribute(new Array(18).fill(.83),3));g.computeVertexNormals()
 this.batch.add('bird',g)
 }
 resize(){
 this.renderer.setSize(innerWidth,innerHeight)
 this.aspect=innerWidth/innerHeight
 }
 setMood(m:keyof typeof MOOD){
 this.mood=m
 const M=MOOD[m]
 this.sky.color.set(M.sky);this.sky.groundColor.set(M.ground);this.sky.intensity=M.hemiI
 this.sun.color.set(M.sun);this.sun.intensity=M.sunI
 const u=this.water.mesh.material.uniforms
 u.uSun.value.fromArray(M.dir).normalize();u.uSunC.value.set(M.sun).multiplyScalar(M.sunI/2.7);u.uHemi.value.set(M.sky).multiplyScalar(M.hemiI/1.75)
 U.uTint.value.fromArray(M.tint);U.uFogC.value.set(M.fog)
 this.scene.background=C(M.fog)
 }
 async reset(b:Boat,person='majhi'){
 const hull=await playerBoat(b.key,person)
 this.player.clear();this.player.add(hull)
 this.cx=b.x;this.cz=b.z;this.tile=-1;this.view=CAMERA.viewM
 for(const t of this.tiles.values()){this.scene.remove(t.terr);t.terr.geometry.dispose()}
 this.tiles.clear()
 }
 ground(x:number,z:number){
 const tx=Math.floor(x/tileM),tz=Math.floor(z/tileM),key=tx+tz*1024
 const range=Math.ceil((this.view*Math.hypot(Math.min(this.aspect,2.7),1.74)*.5+26)/tileM)
 if(key===this.tile&&range===this.tileRange)return
 this.tile=key;this.tileRange=range
 const X=tx*tileM,Z=tz*tileM
 this.water.center(this.w,X+32,Z+32)
 for(const [k,t] of this.tiles)if(Math.abs((k&1023)-tx)>range||Math.abs((k>>10)-tz)>range){
 this.scene.remove(t.terr);t.terr.geometry.dispose();this.tiles.delete(k)
 }
 for(let i=tx-range;i<=tx+range;i++)for(let j=tz-range;j<=tz+range;j++){
 const k=i+j*1024
 if(i<0||j<0||this.tiles.has(k))continue
 const t=terrain(this.w,i*tileM,j*tileM)
 this.tiles.set(k,t);this.scene.add(t.terr)
 }
 }
 camera(x:number,z:number,b:Boat,dt:number){
 let ax=0,az=0,total=0,wide=true
 for(let i=0;i<12;i++){
 const u=Math.sin(i*Math.PI/6),v=Math.cos(i*Math.PI/6)
 const s=clamp(this.w.shore(x+u*45,z+v*45)/40)
 ax+=u*s;az+=v*s;total+=s
 if(this.w.shore(x+u*115,z+v*115)<30)wide=false
 }
 const k=1-Math.exp(-dt*CAMERA.followPerS),d=Math.min(CAMERA.leanM,Math.max(10,total*3))/Math.max(3,Math.hypot(ax,az))
 this.view+=((b.cruising?(wide?CAMERA.wideM:CAMERA.cruiseM):CAMERA.viewM)-this.view)*k
 const advance=Math.min(this.view*.18,b.speed*.85)
 this.cx+=(x+ax*d+advance*Math.sin(b.yaw)-this.cx)*k
 this.cz+=(z+az*d+advance*Math.cos(b.yaw)-this.cz)*k
 const {cam,cx,cz,view,aspect}=this
 cam.left=-(cam.right=view*aspect/2);cam.bottom=-(cam.top=view/2);cam.updateProjectionMatrix()
 cam.position.set(cx+200,200,cz+200);cam.lookAt(cx,0,cz);cam.updateMatrixWorld()
 const tex=176/this.sun.shadow.mapSize.x,fx=Math.round(cx/tex)*tex,fz=Math.round(cz/tex)*tex,M=MOOD[this.mood]
 this.sun.target.position.set(fx,0,fz);this.sun.position.set(fx+M.dir[0]*160,M.dir[1]*160,fz+M.dir[2]*160)
 U.uFocus.value.set(x,0,z)
 if(this.mood==='fogm')U.uFog.value.set(38,102)
 else U.uFog.value.set(view*1.45,view*2.9)
 }
 visible(x:number,z:number,pad=10){
 const a=x-this.cx,b=z-this.cz
 return Math.abs(a-b)*.707<this.view*this.aspect/2+pad&&Math.abs(a+b)*.408<this.view/2+pad
 }
 draw(b:Boat,traffic:Traffic,fight:Combat,sea:Sea,run:Run,dock:Site,alpha:number,t:number,dt:number){
 const x=b.px+(b.x-b.px)*alpha,z=b.pz+(b.z-b.pz)*alpha,yaw=b.prevYaw+(b.yaw-b.prevYaw)*alpha
 U.uTime.value=t
 this.camera(x,z,b,dt);this.ground(x,z)
 const batch=this.batch
 batch.begin()
 for(const tile of this.tiles.values())for(const p of tile.props){
 if(this.visible(p.x,p.z))batch.put(p.name,p.x,p.y,p.z,p.ry,p.s)
 }
 const p=nearest(x,z),mx=dock.x,mz=dock.z
 if(this.visible(mx,mz,80)){
 const ry=Math.atan2(mx-p.x,mz-p.z)
 if(dock.fuel===true)batch.put('fuel_barge',mx+20*Math.cos(ry),0,mz-20*Math.sin(ry),ry)
 if(dock.food)batch.put('tea_boat',mx-17*Math.cos(ry),0,mz+17*Math.sin(ry),ry)
 if(dock.water)batch.put('tube_well',mx-17*Math.sin(ry),1,mz-17*Math.cos(ry),ry)
 if(dock.kind==='market')for(let i=0;i<8;i++)batch.put('guava_boat',mx+Math.sin(i)*22,0,mz+Math.cos(i)*22,i)
 batch.put('ghat_steps',mx-15*Math.sin(ry),.1,mz-15*Math.cos(ry),ry)
 batch.put('terminal_pontoon',mx-10*Math.sin(ry),0,mz-10*Math.cos(ry),ry)
 }
 for(let i=0;i<9;i++){
 const a=i*2.4+t*.085,r=16+hash(i,0)*18
 batch.put('bird',x+r*Math.sin(a),6+Math.sin(t+i),z+r*Math.cos(a),a+Math.PI/2,.68,.68,0,Math.sin(t*3+i)*.17)
 }
 for(const h of traffic.items.values()){
 if(!this.visible(h.x,h.z,32))continue
 batch.put(h.key,h.x,0,h.z,h.yaw,drawScale[h.key]||1)
 if(h.span)batch.put(h.span,h.x+Math.sin(h.yaw)*h.len/2,12.9,h.z+Math.cos(h.yaw)*h.len/2,h.yaw,1,h.len/32)
 }
 const s=stage(run)
 if(run.job?.type==='tow'&&s){
 if(s.kind==='deliver')batch.put('dingi',x-12*Math.sin(yaw),0,z-12*Math.cos(yaw),yaw)
 else if(this.visible(s.x,s.z))batch.put('dingi',s.x,0,s.z)
 }
 if(run.job&&run.stage>0&&['cargo','fish_run','relief'].includes(run.job.type))batch.put('cargo_crate',x,.38,z,yaw)
 U.uSL.value.set(x+Math.sin(yaw)*9,z+Math.cos(yaw)*9,0,run.lamp?1:0)
 this.water.mesh.material.uniforms.uAmp.value=sea.amp
 const y=sea.signal?heightAt(x,z,t,sea.amp):Math.sin(t*2)*.04
 this.player.position.set(x,y,z)
 this.player.rotation.set(sea.pitch,yaw,sea.heel-b.slip*.018,'YXZ')
 const speed=Math.abs(b.speed),len=speed*3.6
 this.wake.visible=speed>.3
 this.wake.scale.set(3+speed*.65,1,len)
 this.wake.rotation.y=yaw+Math.atan2(b.slip,speed)*.35
 this.wake.position.set(x-Math.sin(yaw)*(len/2+3),.12,z-Math.cos(yaw)*(len/2+3))
 drawCombat(batch,b,fight,run,t);drawSea(batch,b,run,sea,t);wildlife(batch,b,this.w,t,run);batch.end();this.renderer.render(this.scene,this.cam)
 }
}
