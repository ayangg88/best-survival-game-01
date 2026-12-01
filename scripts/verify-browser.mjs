import {writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const targets=await fetch('http://localhost:9222/json').then(r=>r.json());
const socket=new WebSocket(targets.find(t=>t.type==='page').webSocketDebuggerUrl);
await new Promise(resolve=>socket.addEventListener('open',resolve,{once:true}));
let id=0;const pending=new Map(),errors=[];
socket.addEventListener('message',e=>{const m=JSON.parse(e.data);if(m.id){const p=pending.get(m.id);pending.delete(m.id);m.error?p.reject(m.error):p.resolve(m.result);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails);});
const call=(method,params={})=>new Promise((resolve,reject)=>{const n=++id;pending.set(n,{resolve,reject});socket.send(JSON.stringify({id:n,method,params}));});
const wait=ms=>new Promise(r=>setTimeout(r,ms));
await call('Page.enable');await call('Runtime.enable');await call('Emulation.setDeviceMetricsOverride',{width:1280,height:800,deviceScaleFactor:1,mobile:false});
const evaluate=async expression=>{const result=await call('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(result.exceptionDetails)throw Error(JSON.stringify(result.exceptionDetails));return result.result.value;};
for(const [name,file] of [['start','1-start'],['play','2-play'],['end','3-night']]){await call('Page.navigate',{url:`http://localhost:8080/?shot=${name}&seed=1`});await wait(1000);const ready=await evaluate("import('./src/main.js').then(m=>({shot:m.emberwildGame.shot,structures:m.emberwildGame.structures.length,health:m.emberwildGame.player.health}))");assert.equal(ready.shot,name);assert.equal(ready.structures,2);const shot=await call('Page.captureScreenshot',{format:'png',fromSurface:true});writeFileSync(`screenshots/${file}.png`,Buffer.from(shot.data,'base64'));console.log(`Captured ${name}`,ready);}
// Exercise real input and independently inspect gameplay transitions.
await call('Page.navigate',{url:'http://localhost:8080/?shot=start&seed=1'});await wait(500);
await evaluate("import('./src/main.js').then(m=>{window.state=m.emberwildGame;})");
await call('Input.dispatchKeyEvent',{type:'keyDown',key:'d',code:'KeyD'});await wait(450);await call('Input.dispatchKeyEvent',{type:'keyUp',key:'d',code:'KeyD'});
assert.ok(await evaluate('state.player.x>20'),'WASD moves the ranger');
const gathered=await evaluate("import('./src/gather.js').then(m=>{state.player.x=0;state.player.y=0;const before=state.player.wood;m.gatherOrAttack(state,{x:-100,y:-60});return state.player.wood-before;})");assert.equal(gathered,3);
const built=await evaluate("import('./src/build.js').then(m=>{state.player.wood=30;state.player.stone=15;return m.placeCampStructure(state,'shelter',-120,130)&&state.structures.length===3;})");assert.ok(built);
const ate=await evaluate("import('./src/player.js').then(m=>{state.player.hunger=20;m.eatSupply(state,2);return state.player.hunger===38;})");assert.ok(ate);
const cooked=await evaluate("import('./src/gather.js').then(m=>{state.player.x=135;state.player.y=45;const n=state.player.meat;m.interactNearby(state);return state.player.meat===n+1;})");assert.ok(cooked);
const hit=await evaluate("import('./src/gather.js').then(m=>{state.player.x=0;state.player.y=0;state.wolves[0].x=70;state.wolves[0].y=0;const n=state.wolves[0].hp;m.gatherOrAttack(state,{x:70,y:0});return state.wolves[0].hp===n-25;})");assert.ok(hit);
assert.deepEqual(errors,[],'No browser runtime errors');console.log('PASS: movement, gathering, building, eating, cooking, combat; no runtime errors.');socket.close();
