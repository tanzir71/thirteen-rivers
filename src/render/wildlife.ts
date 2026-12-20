import {Batches} from './models'
import {World,hash} from '../world/world'
import {Boat} from '../sim/boat'
import {Run} from '../jobs/run'
import {stage} from '../jobs/stages'
import {beat} from '../sim/race'
export function wildlife(pool:Batches,b:Boat,w:World,t:number,r:Run){
 const s=stage(r)
 if(s?.kind==='gates'){
 for(const sign of [-1,1]){
 pool.put('buoy_green',s.x+sign*8*Math.cos(b.yaw),0,s.z-sign*8*Math.sin(b.yaw),0,1.8)
 const x=b.x+sign*12*Math.cos(b.yaw)+(r.jobClockS*5.4-b.moved)*.05*Math.sin(b.yaw)
 const z=b.z-sign*12*Math.sin(b.yaw)
 if(w.shore(x,z)>3)pool.put('baich_boat',x,0,z,b.yaw)
 }
 for(let i=-7;i<=7;i++){
 pool.put('fisherman',b.x+i*Math.sin(b.yaw),.2,b.z+i*Math.cos(b.yaw),b.yaw,.73,.73,.28*beat(r))
 }
 }
 for(let i=(b.x>>6)-2;i<=(b.x>>6)+2;i++)for(let j=(b.z>>6)-2;j<=(b.z>>6)+2;j++){
 const roll=hash(i,j,23)
 if(roll>.34)continue
 const x=i*64+32+Math.sin(t*.23+i)*9,z=j*64+32+Math.sin(t*.12+j)*7
 if(w.shore(x,z)>6){
 const forest=w.reg('waterType',x,z)===5
 const key=forest&&roll<.04?'swimming_tiger':forest&&roll<.17?'crocodile':'shushuk_dolphin'
 pool.put(key,x,key==='shushuk_dolphin'?Math.sin(t*1.4+j)*.65-.34:0,z,Math.sin(t*.21)+i)
 }else if(w.cell(x,z,2)===4&&w.shore(x,z)<-2)pool.put('spotted_deer',x,1.4,z,i)
 }
}
