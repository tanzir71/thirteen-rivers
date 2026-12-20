import {Batches} from './models'
import {Run} from '../jobs/run'
import {Boat} from '../sim/boat'
import {Sea,raft} from '../sim/sea'
import {hash,distance} from '../world/world'
import {heightAt} from '../sim/waves'
import {SEA} from '../tuning'
import {stage} from '../jobs/stages'
export function drawSea(pool:Batches,b:Boat,r:Run,sea:Sea,t:number){
 if(sea.rain)for(let i=0;i<280;i++){
 const x=b.x+hash(i,1)*160-80,z=b.z+hash(i,2)*160-80
 pool.put('friendly',x,18-((t*25+hash(i,3)*18)%18),z,1,.055,1.3,1.25)
 }
 const a=raft(r)
 if(a&&distance(a,b)<250){
 const y=heightAt(a.x,a.z,t,sea.amp)
 pool.put('banana_raft',a.x,y,a.z,0,1.65)
 for(let i=0;i<Math.min(a.p.n||0,8);i++)pool.put('fisherman',a.x+(i%2-.5)*1.2,y+.2,a.z+Math.floor(i/2)-1.4,3,.92)
 const age=r.jobClockS%SEA.flareS
 if(age<4)pool.put('orange',a.x,y+age*(4-age)*4,a.z,0,.65,2,1.57)
 if(stage(r)?.kind==='alongside'&&r.stageProgress>0){
 const d=distance(a,b)
 pool.put('friendly',(a.x+b.x)/2,y+.6,(a.z+b.z)/2,Math.atan2(a.x-b.x,a.z-b.z),.13,d)
 }
 }
 if(sea.warning>0&&sea.warning<=SEA.foamS){
 for(let i=-25;i<=25;i++){
 const x=b.x-.86*sea.warning*10+i*.95,z=b.z-.51*sea.warning*10-i*1.64
 pool.put('friendly',x,heightAt(x,z,t,sea.amp)+.3,z,-.53,.27,1.32)
 }
 }
}
