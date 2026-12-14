'use strict'

// Star Dash · no requests, no accounts. Only the high score and audio setting stay on this device.
;(() => {
  const panel = $('#nightRun'), coin = $('#coin')
  let game
  coin.setAttribute('aria-label', languages[lang].coinPick)
  coin.hidden = false
  coin.addEventListener('click', () => {
    if (panel.open) return
    game ||= prepareGame(panel)
    panel.showModal()
    game.resume()
  })
  $('#exitRun').onclick = () => panel.close()
  panel.addEventListener('close', () => {
    if (panel.open) return
    game.freeze()
    coin.focus({preventScroll:true})
  })
})()

function prepareGame(panel) {
const messages = {
  en: ['Star Dash','Take pixel watson for a night run. Move with ← → or drag to catch golden stars and dodge red meteors. Three hearts, 45 seconds. How many stars can you bring home?', 'Start','Pause','Resume','Play again','Sound off','Sound on','Best','Time’s up!','Game over'],
  zh: ['追星夜跑','操控像素版的 watson 夜跑。按 ← → 或用手指左右拖动，接住金星，躲开红色陨石。三颗心，45 秒，能带多少星光回家？','开始游戏','暂停','继续','再跑一次','声音关','声音开','最高纪录','时间到！','下次再战！'],
  de: ['Sternenlauf','Lauf mit Pixel-watson durch die Nacht. Mit ← → oder durch Ziehen sammelst du goldene Sterne und weichst roten Meteoren aus. Drei Herzen, 45 Sekunden.','Start','Pause','Weiter','Noch einmal','Ton aus','Ton an','Rekord','Zeit um!','Spiel vorbei'],
  es: ['Carrera estelar','Corre de noche con watson. Usa ← → o arrastra el dedo para atrapar estrellas doradas y esquivar meteoritos rojos. Tienes tres vidas y 45 segundos.','Jugar','Pausa','Seguir','Otra vez','Sin sonido','Con sonido','Récord','¡Se acabó el tiempo!','Fin del juego'],
  fr: ['Course aux étoiles','Cours avec watson sous les étoiles. Utilise ← → ou glisse le doigt pour attraper les étoiles dorées et éviter les météores rouges. Trois cœurs et 45 secondes.','Jouer','Pause','Reprendre','Rejouer','Son coupé','Son actif','Record','Temps écoulé !','Partie terminée'],
  ja: ['星あつめナイトラン','ドット絵の watson と夜の街を走ろう。← → キーかドラッグで移動し、赤い隕石を避けて金色の星を集めよう。ハートは3つ、制限時間は45秒！','スタート','一時停止','再開','もう一度','音声オフ','音声オン','最高記録','時間切れ！','ゲームオーバー'],
  ko: ['별빛 달리기','픽셀 watson과 밤거리를 달려요. ← → 키나 드래그로 금빛 별을 모으고 빨간 운석을 피하세요. 하트 세 개, 제한 시간은 45초!','시작','일시 정지','계속','다시 하기','소리 끔','소리 켬','최고 기록','시간 종료!','게임 종료'],
  pt: ['Corrida estelar','Corra à noite com watson. Use ← → ou arraste o dedo para pegar estrelas douradas e desviar dos meteoros vermelhos. Três corações e 45 segundos.','Jogar','Pausar','Continuar','Jogar de novo','Sem som','Com som','Recorde','Tempo esgotado!','Fim de jogo'],
  ru: ['За звёздами','Беги с пиксельным watson по ночному городу. Используй ← → или веди пальцем, чтобы ловить золотые звёзды и уворачиваться от красных метеоров. Три сердца и 45 секунд.','Старт','Пауза','Дальше','Ещё раз','Без звука','Со звуком','Рекорд','Время вышло!','Игра окончена']
}
const t=messages[lang], canvas=$('#runGame'),ctx=canvas.getContext('2d')
const start=$('#start'), sound=$('#sound'), status=$('#status')
$('#nightTitle').textContent = t[0]
canvas.setAttribute('aria-label',t[0])
$('#nightRules').textContent=t[1]
let best=0, audio=false, ac
try{best=Math.max(0,Number(localStorage.getItem('watson.star.best'))||0);audio=localStorage.getItem('watson.star.sound')==='1'}catch{}
function store(k,v){try{localStorage.setItem('watson.star.'+k,String(v))}catch{}}
function unlock(){
  if(!audio)return
  try{ac ||= new AudioContext();if(ac.state==='suspended')ac.resume()}catch{}
}
function tone(freq,duration=.1,fall=false){
  if(!audio||!ac)return
  const osc=ac.createOscillator(),gain=ac.createGain(),when=ac.currentTime
  osc.type='square'
  osc.frequency.setValueAtTime(freq,when)
  osc.frequency.exponentialRampToValueAtTime(freq*(fall?.39:1.45),when+duration)
  gain.gain.setValueAtTime(.033,when)
  gain.gain.exponentialRampToValueAtTime(.0001,when+duration)
  osc.connect(gain).connect(ac.destination)
  osc.start(when);osc.stop(when+duration)
}
function soundLabel(){sound.textContent=t[audio?7:6];sound.setAttribute('aria-pressed',String(audio))}
sound.onclick=()=>{audio=!audio;store('sound',Number(audio));unlock();tone(600);soundLabel()
  if(state==='play')canvas.focus({preventScroll:true})}
soundLabel()
const clamp=x=>Math.max(15,Math.min(369,x))
const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h)}
const ink='#11112a', gold='#ffdb58', white='#fff5d3',red='#ff635b'
const sprite=(rows,palette,x,y,scale=1)=>{
  rows.forEach((row,j)=>{for(let i=0;i<row.length;i++){
    const c=palette[row[i]]
    if(c)rect(x+i*scale,y+j*scale,scale,scale,c)
  }})
}
const star=['....1....','...121...','...121...','111222111','.1223321.','..12221..','..12221..','.121.121.','.11...11.']
const meteor=['.....1..','...12.1.','..1221..','.122111.','11233311','12311131','13113111','11311131','.113311.','..1111..']
const heart=['.11.11.','1111111','1111111','.11111.','..111..','...1...']
// Hand-drawn side part, sunset lenses and the high collar from the portrait.
const hair=['....oo.oooooo...','..ooohhohhhsso..','.ohhshhhhshhhho.','ohhshhhshhhkkkho','ohshhshekkkeekho','khhhhkkeeeeeeeoo','okkkoeekkkkkkkko','okkekkkgyykoogyk','.okeekkrrgkooryk','.okeekkoookeeoko','..okkkseeeeeeeo.','..ooookseeekeko.','.obbbbooseeeeo..','.oaaabbboooo....']
const shades={o:'#130f29',h:'#494267',s:'#8e8cb0',k:'#231b35',a:'#5e6bc3',b:'#313967',e:'#ffad78',g:'#ff923f',y:'#ffe889',r:'#d5454a'}
const hero=(x,step,face)=>{
 ctx.save()
 ctx.translate(Math.round(x),192);ctx.scale(face,1)
 const p=Math.floor(step*11)%4, swing=[0,3,0,-3][p]
 rect(-14,-1,29,3,'#1b1437')
 for(const sign of [-1,1]){
   const dx=sign*(4+swing),dy=sign===1&&p===2||sign===-1&&p===0?-2:0
   rect(dx-3,-10,6,8,ink);rect(dx-2,-10,3,7,'#646994')
   rect(dx-4,-4+dy,10,5,ink);rect(dx-3,-3+dy,8,3,white);rect(dx-3,-3+dy,5,2,red)
 }
 ctx.translate(0,Math.abs(swing)?0:1)
 rect(-9,-23,18,15,ink);rect(-7,-21,13,11,'#344281');rect(-4,-19,8,9,'#5368a9')
 rect(1,-20,2,11,'#d9e1ec');rect(4,-19,4,4,'#ff8653')
 rect(-13,-21,8,9,ink);rect(-12,-20,6,6,'#45579a');rect(-12,-15,5,4,'#ffad79')
 rect(7,-21+swing,6,9,ink);rect(8,-20+swing,5,5,'#ffad79')
 sprite(hair,shades,-16,-46,2)
 ctx.restore()
}
const sky=document.createElement('canvas')
sky.width=384;sky.height=216
const bg=sky.getContext('2d')
let seed=7
const rand=()=>((seed=seed*16807%2147483647)/2147483647)
const box=(x,y,w,h,c)=>{bg.fillStyle=c;bg.fillRect(x,y,w,h)}
const gradient=bg.createLinearGradient(0,0,0,177)
;['#242754','#594885','#c26d94','#ffab75'].forEach((c,i)=>gradient.addColorStop(i/3,c))
box(0,0,384,216,gradient)
for(let i=0;i<60;i++)box(Math.floor(rand()*384),Math.floor(rand()*95),1,1,'#ffcddc')
for(let y=-36;y<36;y+=2){
 const dx=Math.round(Math.sqrt(1296-y*y))
 if(y<0||y%8!==0)box(283-dx,111+y,2*dx,2,y<-5?'#fff3ac':'#ffcf7e')
}
for(let i=0;i<18;i++)box(Math.floor(rand()*384),60+Math.floor(rand()*70),6+Math.floor(rand()*49),2,'#ffbd9b55')
for(let j=0;j<3;j++){
 let x=0
 while(x<384){
   const w=10+Math.floor(rand()*31),y=103+j*21+Math.floor(rand()*44),color=['#845279','#503c68','#262749'][j]
   box(x,y,w,195-y,color)
   if(rand()>.6){box(x+3,y-7,6,7,color);box(x+6,y-16,1,12,color)}
   for(let yy=y+4;yy<177;yy+=6)for(let xx=x+3;xx<x+w-3;xx+=6)
     if(rand()>.63)box(xx,yy,3,3,rand()>.4?'#ffb276':'#a2a0cd')
   x+=w
 }
}
box(0,170,384,3,'#171930')
for(let i=0;i<384;i+=32)box(i,171,3,15,'#16172f')
box(0,184,384,32,'#373854');box(0,185,384,2,'#97859e')
box(0,202,384,14,'#191830')
const portrait=$('.scene img')
let state='idle',x=192,dir=1,score=0,lives=3,elapsed=0,next=0,shield=0,target=null,particles=[],items=[],keys=new Set(),last=0,id=0
function drawItem(o){
 if(o.red)sprite(meteor,{1:'#a1354b',2:'#ffbb75',3:'#ff5f50'},o.x-8,o.y-12,2)
 else sprite(star,{1:'#f29537',2:'#ffda54',3:'#fff7b9'},o.x-9,o.y-9,2)
}
function render(){
 ctx.drawImage(sky,0,0)
 for(let i=-1;i<11;i++)rect(i*42-(Math.floor(elapsed*43)%42),197,24,2,'#e2c08a')
 if(state==='idle')for(const [px,py,b] of [[54,109],[106,60],[148,134],[221,72],[333,130],[79,146,1],[304,58,1]])drawItem({x:px,y:py,red:b})
 else items.forEach(drawItem)
 if(shield<=0||Math.floor(shield*10)%2===0)hero(x,elapsed,dir)
 for(const a of particles)rect(a.x,a.y,3,3,a.c)
 rect(0,0,384,29,'#12142fdb')
 if(portrait.naturalWidth)ctx.drawImage(portrait,6,3,23,23)
 ctx.font='bold 12px monospace';ctx.fillStyle=white;ctx.fillText('watson',34,19)
 for(let i=0;i<3;i++)sprite(heart,{1:i<lives?red:'#504862'},86+17*i,9,2)
 drawItem({x:173,y:14})
 ctx.fillStyle=gold;ctx.fillText(String(score).padStart(3,'0'),188,19)
 ctx.fillStyle=white;ctx.fillText('00:'+String(Math.ceil(45-elapsed)).padStart(2,'0'),334,19)
 rect(0,28,Math.ceil(384*(1-elapsed/45)),1,'#ff936c')
}
function sync(){
 start.textContent=({idle:'▶ '+t[2],play:'Ⅱ '+t[3],pause:'▶ '+t[4],end:'↻ '+t[5]})[state]
 canvas.classList.toggle('active',state==='play')
 status.textContent=state==='pause'?t[3]:state==='end'?t[lives?9:10]+'\n★ '+score:''
 $('#best').textContent=t[8]+'   ★ '+best
 render()
}
function freeze(){
 if(state!=='play')return
 state='pause';cancelAnimationFrame(id);keys.clear();target=null;sync()
}
function activate(){
 if(state==='play'){freeze();return}
 if(state!=='pause'){
  x=192;dir=1;lives=3;score=0;elapsed=0;next=.23;shield=0;items=[];particles=[]
 }
 state='play';unlock();tone(440)
 last=performance.now();sync();id=requestAnimationFrame(frame)
 canvas.focus({preventScroll:true})
}
function frame(now){
 if(!panel.open){freeze();return}
 if(state!=='play')return
 const dt=Math.max(0,Math.min(.05,(now-last)/1000))
 last=now;elapsed=Math.min(45,elapsed+dt);shield=Math.max(0,shield-dt)
 const speed=221*dt
 const dx=target!==null?Math.max(-speed,Math.min(speed,target-x)):(Number(keys.has(1))-Number(keys.has(-1)))*speed
 if(dx)dir=Math.sign(dx)
 x=clamp(x+dx)
 if(elapsed>=next){
   const danger=elapsed>2.5&&Math.random()<.24+elapsed*.003
   const pos=elapsed<1?192:18+Math.random()*348
   items.push({x:pos,y:14,red:danger,speed:71+1.74*elapsed+Math.random()*20})
   next=elapsed+(.63-elapsed*.0065)
 }
 for(const o of items){
   o.y+=dt*o.speed
   if(o.y<145||o.y>192||Math.abs(x-o.x)>(o.red?15:21))continue
   if(o.red&&shield>0)continue
   if(o.red){lives--;shield=1.25;tone(180,.3,true)}
   else{score++;tone(600+35*(score%9))}
   for(let i=0;i<10;i++)particles.push({x:o.x,y:o.y,v:(Math.random()-.5)*128,u:-25-Math.random()*79,c:o.red?red:gold,left:.35})
   o.y=230
 }
 for(const a of particles){a.x+=a.v*dt;a.y+=a.u*dt;a.u+=dt*257;a.left-=dt}
 particles=particles.filter(a=>a.left>0);items=items.filter(o=>o.y<208)
 if(!lives||elapsed>=45){
   state='end';best=Math.max(best,score);store('best',best);keys.clear();target=null
   sync();return
 }
 render();id=requestAnimationFrame(frame)
}
start.onclick=activate
canvas.onkeydown=e=>{
 const d={ArrowLeft:-1,ArrowRight:1,KeyA:-1,KeyD:1}[e.code]
 if(d){e.preventDefault();keys.add(d);target=null}
 if(['Space','Enter','KeyP'].includes(e.code)){e.preventDefault();if(!e.repeat)activate()}
 if(e.code==='Escape')freeze()
}
canvas.onblur=()=>{keys.clear();target=null}
canvas.onkeyup=e=>keys.delete(({ArrowLeft:-1,ArrowRight:1,KeyA:-1,KeyD:1})[e.code])
const move=e=>{
 const b=canvas.getBoundingClientRect()
 target=clamp((e.clientX-b.left)*384/b.width)
}
canvas.onpointerdown=e=>{
 if(!e.isPrimary)return
 if(state!=='play')activate()
 canvas.setPointerCapture(e.pointerId);move(e)
}
canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId))move(e)}
canvas.onlostpointercapture=()=>{target=null}
window.addEventListener('blur',freeze)
document.addEventListener('visibilitychange',()=>{if(document.hidden)freeze()})
portrait.addEventListener('load',render)
return {freeze, resume(){if(state!=='play')activate()}}
}
