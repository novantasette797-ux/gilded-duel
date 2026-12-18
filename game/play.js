const $=id=>document.getElementById(id)
const scene=$('scene')
$('room').innerHTML=atelier()
function resize(){
 document.documentElement.style.setProperty('--scale',Math.min(innerWidth/1440,innerHeight/840))
}
window.onresize=resize
resize()
const state=window.gameState={}
let timer, muted=false, audio
function sound(kind){
 if(muted||!window.AudioContext)return
 audio??=new AudioContext()
 const tones=kind==='score'?[523,659,784,1047]:kind==='flip'?[480,670]:[135]
 tones.forEach((hz,i)=>{
  const t=audio.currentTime+i*.065, o=audio.createOscillator(), g=audio.createGain()
  o.frequency.setValueAtTime(hz,t)
  o.frequency.exponentialRampToValueAtTime(kind==='score'?hz:hz/3,t+.14)
  g.gain.setValueAtTime(.08,t)
  g.gain.exponentialRampToValueAtTime(.001,t+(kind==='score'?.65:.13))
  o.connect(g).connect(audio.destination);o.start(t);o.stop(t+.7)
 })
}
function mute(){
 muted=!muted
 $('mute').innerHTML=svg('<path fill="currentColor" d="M10 43H32L60 19V101L32 77H10Z"/><path stroke="currentColor" stroke-width="9" fill="none" d="'+(muted?'M77 43L105 77M105 43L77 77':'M76 40Q96 60 76 80M89 23Q123 60 89 97')+'"/>')
}
muted=true;mute();$('mute').onclick=mute
const make=(id,power)=>({id,power,suit:Math.floor(id/4)})
const voices=window.DuelVoices
const speak=(p,event,fallback)=>voices?.pickLine(event,undefined,p)||fallback
function start(fixed=false){
 clearTimeout(timer)
 const deck=[]
 for(let i=0;i<21;i++)deck.push(make(i%3*4+Math.floor(i/3)%4,1+(i*5)%9))
 for(let i=0;i<6;i++)deck.push(make(12+i%3,[7,3,2][i%3]))
 if(!fixed)for(let i=deck.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]
 }
 Object.assign(state,{phase:'duel',turn:0,round:1,scores:[0,0],pieces:[0,0],slots:[[],[]],boost:[1,1],energy:[1,0],deck,discard:0,
 hands:[[make(1,8),make(4,9),make(9,6),make(6,5),make(14,2)],deck.splice(0,5)],
 speech:[speak(0,'opening','Let’s make it shine!'),speak(1,'opening','Impress me, then.')],floating:[],winner:null,last:null})
}
function target(p,c){
 return c.id===12?[0,1,2].find(i=>!state.slots[p][i]):c.suit
}
function resolve(p,index){
 const s=state,q=1-p,row=s.slots[p],hand=s.hands[p]
 s.energy[p]=0;s.floating=[];s.last=null
 if(index<0){
  s.speech[p]='I’ll wait.'
  if(s.deck.length){hand.shift();hand.push(s.deck.pop());s.discard++}
  return
 }
 const c=hand.splice(index,1)[0],spot=target(p,c)
 if(s.deck.length)hand.splice(index,0,s.deck.pop())
 s.last={p,c,spot}
 const event=(c.suit===3?names[c.id]:suits[c.suit]).toLowerCase()
 s.speech[p]=speak(p,event,['A steady hand.','What a beauty!','A fine detail.','Watch closely…'][c.suit])
 if(c.id===14){
  s.boost[p]*=2;s.discard++
  if(!voices)s.speech[p]='Double the sparkle!'
 }else if(c.id===13){
  const amount=Math.min(c.power*s.boost[p],s.scores[q])
  s.scores[p]+=amount;s.scores[q]-=amount;s.discard++;s.boost[p]=1
  s.floating[p]='+'+amount;s.floating[q]='−'+amount;s.speech[q]='How dare you!'
 }else{
  if(row[spot])s.discard++
  row[spot]={...c,power:c.power*s.boost[p]};s.boost[p]=1
  if(row.filter(Boolean).length===3){
   const points=row.reduce((n,x)=>n+x.power,0)
   s.scores[p]+=points;s.pieces[p]++;s.discard+=3;s.slots[p]=[]
   s.floating[p]='+'+points;s.speech[p]=speak(p,'complete',p?'Flawless.':'Pure gold!')
   s.speech[q]=p?'I can top that!':'Beginner’s luck!'
  }
 }
 sound(s.floating[p]?'score':p?'thud':'flip')
}
function ai(){
 const row=state.slots[1]
 const value=c=>c.id===14?(state.boost[1]>=2?-1:10):c.id===13?Math.min(state.scores[0],3)*3:
 (row[target(1,c)]?c.power-row[target(1,c)].power:20+c.power)
 const values=state.hands[1].map(value)
 return values.indexOf(Math.max(...values))
}
function play(index){
 if(state.phase!=='duel'||state.turn!==0)return
 step(0,index)
}
function step(p,index){
 const wasAhead=state.scores[p]>state.scores[1-p]
 state.turn=-1;resolve(p,index);render()
 timer=setTimeout(()=>{
  if(state.pieces[p]===3||!state.deck.length){
   const diff=state.scores[0]-state.scores[1]
   state.winner=state.pieces[p]===3?p:diff===0?-1:diff>0?0:1
   state.phase=['victory','defeat'][state.winner]||'draw'
   if(state.winner!==-1)state.speech=state.speech.map((line,i)=>speak(i,i===state.winner?'victory':'defeat',line))
   render();return
  }
  if(voices&&!wasAhead&&state.scores[p]>state.scores[1-p]){
   state.speech=state.speech.map((_,i)=>voices.tauntFor(state.scores[i]-state.scores[1-i],i))
  }
  state.turn=1-p;state.energy[1-p]=1;state.floating=[]
  if(p){state.round++;state.last=null;render()}
  else{render();timer=setTimeout(()=>step(1,ai()),500)}
 },state.floating[p]?1200:650)
}
function card(c,i){
 const effect=['Any missing suit','Steal 3 points','Double next play'][c.id-12]
 return `<button class="card s${c.suit}" data-i="${i}"><b>${c.power}${c.id===14?'×':''}</b><small>${suits[c.suit]}</small>${icon(c.id)}<strong>${names[c.id]}</strong><em>${effect||'✦'}</em></button>`
}
function portrait(p){
 return `<div class="portrait p${p}">${smith(p)}<aside>${state.speech[p]}</aside></div>`
}
function title(){
 clearTimeout(timer);state.phase='title'
 scene.className='title'
 $('announcement').textContent=''
 scene.innerHTML=portrait(0)+portrait(1)+`
 <header>✦ &nbsp; THE &nbsp; ✦</header><h1>Gilded<br><i>Duel</i></h1>
 <button class="action" id="play-btn">✦ &nbsp; PLAY &nbsp; ✦</button>
 <div class="guide">Play one card each turn.<br>Combine a <b>Tool</b>, <b>Gem</b> &amp; <b>Pattern</b>.<br>Craft three pieces to win!</div>
 <div class="fan" inert>${[1,4,9].map((id,i)=>card(make(id,[8,9,6][i]),i).replace('class="card','class="sample')).join('')}</div>`
 $('play-btn').onclick=()=>{sound('flip');start();render()}
}
function bench(p){
 const s=state
 return portrait(p)+`<div class="stats p${p}"><small>${p?'Master Orso':'You'} · ${s.pieces[p]}/3</small>
 <strong>${s.scores[p]} <em>pts</em></strong>
 <div class="bar">${repeat(3,i=>'<u class="'+(i<s.pieces[p]?'done':'')+'"></u>')}</div>
 </div>
 <div class="bench p${p}">${repeat(3,i=>{
 const c=s.slots[p][i]
 return `<div class="slot s${i} ${c?'filled':''}">${icon(c?c.id:[1,4,9][i])}${c?'<b>'+c.power+'</b>':''}<small>${c?names[c.id]:suits[i]}</small></div>`
 })}${s.floating[p]?`<div class="float">${s.floating[p]}</div>`:''}</div>`
}
function render(){
 const s=state,over=s.phase!=='duel'
 scene.className='duel'
 scene.innerHTML=`<h2>The Gilded <i>Duel</i></h2>
 <div class="round">✦ &nbsp; Round ${s.round} &nbsp; ✦</div>
 ${bench(1)}${bench(0)}
 <div class="turn">${s.turn===0?'Your turn':s.turn===1?'Orso’s turn':s.last?names[s.last.c.id]:'Pass'} &nbsp; ◆ &nbsp; ${s.energy[s.turn]||0}/1 spark ${s.boost[s.turn]>1?' · ×'+s.boost[s.turn]:''}</div>
 <div class="goal">First to 3 pieces<br><span>or most points at deck end</span></div>
 <div class="hand">${s.hands[0].map(card).join('')}</div>
 <div class="pile">✦<small>Draw · ${s.deck.length}</small></div><div class="pile discard">♢<small>Discard · ${s.discard}</small></div>`
 scene.querySelectorAll('.card').forEach((el,i)=>{
  el.disabled=s.turn!==0||over
  el.onclick=()=>play(i)
  const c=s.hands[0][i],slot=target(0,c)
  if(voices)el.title=voices.flavorFor(names[c.id])
  if(slot===3)return
  const dest=scene.querySelectorAll('.bench.p0 .slot')[slot]
  const old=s.slots[0][slot],power=c.power*s.boost[0]
  const total=s.slots[0].reduce((sum,x)=>sum+x.power,0)+power
  const hint=old?'Replace '+old.power+' with '+power:s.slots[0].filter(Boolean).length===2?'Craft · +'+total+' pts':suits[slot]+' · +'+power
  el.onmouseenter=el.onfocus=()=>{if(!el.disabled)dest.dataset.preview=hint}
  el.onmouseleave=el.onblur=()=>{delete dest.dataset.preview}
 })
 $('announcement').textContent=over?s.phase:scene.querySelector('.turn').textContent
 if(s.turn===-1&&s.last&&!over){
  const {p,c,spot}=s.last
  const dest=scene.querySelectorAll('.bench.p'+p+' .slot')[Math.min(spot,2)]
  dest.insertAdjacentHTML('beforeend','<div class="fly p'+p+'">'+icon(c.id)+'<b>'+c.power+'</b></div>')
 }
 if(over){
 const won=s.phase==='victory'
 const confetti=won?repeat(72,i=>`<i aria-hidden="true" style="left:${(i*37)%100}%;top:${(i*i*7+i*13)%99}%;transform:rotate(${i*77}deg)"></i>`):''
 scene.insertAdjacentHTML('beforeend',`<div class="veil ${won?'won':''}">${confetti}<article><div class="crown">${icon(12)}</div><h1>${s.phase}</h1>
 <p>You ${s.scores[0]} &nbsp; ✦ &nbsp; Orso ${s.scores[1]}</p>
 <button class="action" id="rematch-btn">Rematch</button></article></div>`)
 $('rematch-btn').onclick=()=>{start();render()}
 }
}
window.__shot=name=>{
 start(true)
 if(name==='title')return title()
 if(name==='duel'){
  Object.assign(state,{round:4,pieces:[1,1],scores:[18,15],discard:6,
   slots:[[make(2,7),make(5,8)],[make(3,6),,make(10,9)]],
   speech:['One last detail…','Make it count.']})
  state.deck.splice(0,10)
 }
 if(name==='clash'||name==='victory'){
  Object.assign(state,{round:7,pieces:[2,1],scores:[42,23],slots:[[],[make(3,7),make(5,8)]],speech:['Pure gold!','Beginner’s luck!'],floating:['+24'],discard:10})
  state.deck.splice(0,12)
  state.hands[0]=[make(0,7),make(5,9),make(10,8),make(12,7),make(13,3)]
 }
 if(name==='victory')Object.assign(state,{phase:name,winner:0,pieces:[3,1],scores:[63,23],floating:[]})
 render()
 scene.classList.add("capture")
 if(name==='duel')scene.querySelectorAll('.card')[2].classList.add('selected')
}
window.onkeydown=e=>{
 if(e.repeat)return
 if(e.key.toLowerCase()==='m')mute()
 if(/^[1-5]$/.test(e.key))play(+e.key-1)
 if(e.code==='Space'&&state.phase==='duel'){e.preventDefault();play(-1)}
}
window.__shot('title')
