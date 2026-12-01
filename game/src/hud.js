import {round} from './render.js';
export function drawSurvivalHUD(c,s){
 const p=s.player,night=s.night;
 function text(str,x,y,size=14,color='#f1ebd5',font='sans-serif'){c.font=`${size}px ${font}`;c.fillStyle=color;c.textAlign='left';c.fillText(str,x,y);}
 function panel(x,y,w,h){c.fillStyle='#102a2bee';round(c,x,y,w,h,10);c.fill();c.strokeStyle='#b4c29a30';c.lineWidth=1;c.stroke();}
 function line(x,y,w){c.strokeStyle='#a9b58b30';c.beginPath();c.moveTo(x,y);c.lineTo(x+w,y);c.stroke();}
 // Masthead and time: substantial type stays legible in a contact sheet.
 c.fillStyle='#10292bf5';c.fillRect(0,0,1280,90);line(28,89,1224);
 text('E M B E R W I L D',30,47,30,'#f0dfb6','Georgia');text('KEEP THE FIRE ALIVE',32,70,10,'#95afa1','monospace');
 c.strokeStyle='#8da98b66';c.beginPath();c.moveTo(382,22);c.lineTo(382,69);c.stroke();
 text('SURVIVE 3 DAYS',411,37,11,'#a5b8a3','monospace');text(s.won?'THE WILD KNOWS YOUR NAME':night?'The forest has teeth.':'Make this wilderness a home.',411,62,18,'#e6e6cb','Georgia');
 ellipseIcon(c,911,44,night);text(`DAY ${String(s.day).padStart(2,'0')} / 03`,940,37,15,'#f0dba7','monospace');
 const hour=Math.floor((s.time/150*24+6)%24),minute=Math.floor(s.time/150*1440%60);text(`${night?'NIGHTFALL':'DAYLIGHT'} · ${String(hour).padStart(2,'0')}:${String(minute).padStart(2,'0')}`,940,61,11,'#aec0ad','monospace');
 panel(1167,22,80,45);text('H  HELP',1180,50,12,'#d4dcbf','monospace');
 // Survival gauges.
 panel(28,114,252,188);text('RANGER / VITALS',48,140,11,'#9eb59f','monospace');
 const bars=[['HEALTH',p.health,'#e59a7b'],['HUNGER',p.hunger,'#e5bd6d'],['WARMTH',p.warmth,'#8bbfb0']];
 bars.forEach(([label,value,color],i)=>{const y=168+i*45;text(label,48,y,11,'#dbe2c7','monospace');c.textAlign='right';c.font='bold 13px monospace';c.fillStyle=color;c.fillText(Math.ceil(value)+' / 100',260,y);c.fillStyle='#2c4440';round(c,48,y+9,212,8,4);c.fill();c.fillStyle=color;round(c,48,y+9,Math.max(0,212*value/100),8,4);c.fill();});
 // Expedition journal doubles as the visible gameplay goal.
 panel(1010,115,242,237);text('THE FIRST EMBER',1030,143,11,'#e6bf79','monospace');text('A foothold in the wild',1030,170,21,'#f1e5c9','Georgia');line(1030,186,202);
 const tasks=[['01','Gather wood & stone',p.wood>0&&p.stone>0],['02','Build a field shelter',s.structures.some(b=>b.type==='shelter')],['03','Keep a campfire burning',s.structures.some(b=>b.type==='fire')],['04','Survive three dawns',s.day>=4]];tasks.forEach(([n,t,done],i)=>{const y=214+i*33;c.fillStyle=done?'#d6b46e':'#41554a';c.beginPath();c.arc(1038,y-4,8,0,7);c.fill();text(done?'✓':n,1033,y,done?11:8,'#183532','monospace');text(t,1056,y,12,done?'#d1d9bd':'#90a997');});
 // Compass rose and a restrained location label.
 c.save();c.translate(1211,416);c.strokeStyle='#d5d5ab88';c.lineWidth=1;c.beginPath();c.arc(0,0,24,0,7);c.stroke();c.fillStyle='#e8d49b';c.beginPath();c.moveTo(0,-19);c.lineTo(-5,8);c.lineTo(0,4);c.lineTo(5,8);c.closePath();c.fill();text('N',-4,-32,11,'#e1d3ad','monospace');c.restore();
 text('THE WILLOW CLEARING',31,636,12,'#e2dfbd','monospace');text('SEED '+s.world.seed+'  /  LOWLAND FOREST',31,655,10,'#bdd0b0','monospace');
 // A high-contrast event ribbon gives gathering/building immediate feedback.
 panel(321,615,637,44);c.fillStyle='#e7bc75';c.beginPath();c.arc(344,637,4,0,7);c.fill();text(s.notice,360,642,13,'#e8dfbf');
 // Supplies use hand-drawn symbols rather than dependencies or emoji fonts.
 panel(28,680,1224,96);text('YOUR PACK',48,706,10,'#a6baa5','monospace');text('GATHER · BUILD · ENDURE',48,735,11,'#e7dab6','monospace');
 const items=[['WOOD',p.wood,'log'],['STONE',p.stone,'stone'],['BERRY',p.berry,'berry'],['COOKED MEAT',p.meat,'meat'],['TORCH',p.torch,'torch']];
 items.forEach(([label,n,kind],i)=>{const x=259+i*174;c.fillStyle='#243f3c';round(c,x,693,162,69,7);c.fill();c.strokeStyle='#839d7d35';c.stroke();drawPackIcon(c,x+27,728,kind);text(label,x+53,714,label.length>9?9:10,'#a7bda7','monospace');text(String(n).padStart(2,'0'),x+53,745,24,'#f2dfad','Georgia');if(i===0)text('GATHERED',x+94,745,8,'#afc78e','monospace');});
 text('1 AXE',49,792,10,'#c0d0b5','monospace');text('2 EAT BERRIES',149,792,10,'#c0d0b5','monospace');text('3 EAT MEAT',310,792,10,'#c0d0b5','monospace');text('4 TORCH',455,792,10,'#c0d0b5','monospace');text('WASD  MOVE     CLICK / E  INTERACT     B  BUILD     SPACE  ROLL',637,792,10,'#b7c7ae','monospace');
 if(night){panel(308,116,310,38);text(`☾  NIGHT ${String(s.day).padStart(2,'0')} · WOLVES ARE HUNTING`,326,140,12,'#efbd94','monospace');}
}
function ellipseIcon(c,x,y,night){c.fillStyle=night?'#d4dfc4':'#edca83';c.beginPath();c.arc(x,y,15,0,7);c.fill();if(night){c.fillStyle='#10292b';c.beginPath();c.arc(x+7,y-5,13,0,7);c.fill();}else{c.strokeStyle='#edca8380';for(let a=0;a<7;a+=Math.PI/4){c.beginPath();c.moveTo(x+Math.cos(a)*20,y+Math.sin(a)*20);c.lineTo(x+Math.cos(a)*24,y+Math.sin(a)*24);c.stroke();}}}
function drawPackIcon(c,x,y,type){c.save();c.translate(x,y);if(type==='log'){c.rotate(-.5);c.fillStyle='#ad8350';c.fillRect(-14,-9,28,18);c.fillStyle='#dec390';c.beginPath();c.ellipse(14,0,6,9,0,0,7);c.fill();c.strokeStyle='#967247';c.beginPath();c.ellipse(14,0,3,5,0,0,7);c.stroke();}if(type==='stone'){c.fillStyle='#aebba5';c.beginPath();c.moveTo(-16,6);c.lineTo(-10,-12);c.lineTo(8,-16);c.lineTo(17,4);c.lineTo(3,13);c.closePath();c.fill();}if(type==='berry'){c.strokeStyle='#a0bb78';c.beginPath();c.moveTo(-2,7);c.lineTo(1,-15);c.lineTo(12,-19);c.stroke();c.fillStyle='#d89380';for(const [x,y] of [[-7,-4],[6,-3],[-2,7]]){c.beginPath();c.arc(x,y,7,0,7);c.fill();}}if(type==='meat'){c.fillStyle='#d79c6c';c.beginPath();c.ellipse(-2,-2,16,10,-.5,0,7);c.fill();c.strokeStyle='#f6d8ad';c.lineWidth=5;c.beginPath();c.moveTo(9,2);c.lineTo(17,10);c.stroke();}if(type==='torch'){c.fillStyle='#b19260';c.fillRect(-3,-6,6,24);c.fillStyle='#f4b85c';c.beginPath();c.moveTo(-9,-7);c.lineTo(-4,-25);c.lineTo(6,-15);c.lineTo(9,-5);c.lineTo(0,1);c.fill();}c.restore();}
