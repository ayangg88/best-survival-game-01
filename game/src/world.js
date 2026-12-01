import {seededIslandRandom} from './random.js';
export function createProceduralIsland(seed) {
 const rng=seededIslandRandom(seed), resources=[], flecks=[];
 for(let i=0;i<220;i++){const x=(rng()-.5)*2000,y=(rng()-.5)*1500;if(Math.hypot(x/1.15,y)<820&&Math.hypot(x,y)>240)resources.push({x,y,type:rng()<.67?'tree':rng()<.6?'rock':'berry',hp:3,id:i});}
 resources.push({x:-100,y:-60,type:'tree',hp:3,id:400},{x:-175,y:95,type:'rock',hp:3,id:401},{x:85,y:145,type:'berry',hp:3,id:402});
 for(let i=0;i<1900;i++)flecks.push({x:(rng()-.5)*2400,y:(rng()-.5)*1900,r:rng()*3,a:rng()});
 return {resources,flecks,seed};
}
export function isIslandGround(x,y){return Math.hypot(x/1.15,y)<865;}
