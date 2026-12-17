// The shunting yard. Each choice changes a physical rail, then a train runs the route.
// Bay numbers are cargo values. In the last two jobs a cargo value is a prime factor.
const jobs=[
  {
    title:'The laddu delivery',
    cargo:[2,5,4,8,3],
    task:'Pick up every crate that divides 12 laddus into equal groups with no leftovers.',
    tip:'Try the top track for 2. Tap a rail or flip the switch, then drive. Take your time!',
    lesson:'You loaded 2, 4 and 3. Each is a factor of 12. Biscuit has applied for the job of dividing the laddus.'
  },
  {
    title:'The biggest shared load',
    cargo:[2,2,3,5,3],
    mode:'hcf',pair:[24,36],
    target:12,
    task:'Multiply prime crates to build the highest common factor (HCF) of 24 and 36.',
    tip:'Take a prime only if both rows still have a copy. One collected crate covers a copy in each row.',
    lesson:'24 = 2 × 2 × 2 × 3 and 36 = 2 × 2 × 3 × 3. Take the fewest copies of each prime shared by both. Their HCF is 2 × 2 × 3 = 12.'
  },
  {
    title:'The first shared whistle',
    cargo:[3,2,5,2,2,3],
    mode:'lcm',pair:[12,18],
    target:36,
    task:'Two whistles sound every 12 and 18 minutes. Multiply prime crates to make their least common multiple (LCM).',
    tip:'Cover every prime in either row. A single crate can cover a matching prime in both rows.',
    lesson:'The LCM needs enough copies of each prime for both numbers. Two 2s and two 3s make 36. Both whistles sound together after 36 minutes. The owls want earplugs.'
  }
]
const product = values=>values.reduce((a,b)=>a*b,1)
const factors = value=>{
  const primes=[]
  for(let i=2;i<=value;i++) while(value%i===0){primes.push(i);value/=i}
  return primes
}
const remaining=(n,bag)=>{
  const list=factors(n)
  for(const prime of bag){
    const i=list.indexOf(prime)
    if(i!==-1) list.splice(i,1)
  }
  return list
}

// Reject only choices that make an exact solution impossible. Spare copies can be
// passed now and taken later, so the engine never insists on a single fixed path.
function judge(job,index,bag,take){
  const {cargo,pair,target}=job
  const n=cargo[index]
  if(!pair){
    const r=12%n, even=r===0
    const why=even?`12 ÷ ${n} = ${12/n}. No leftovers!`:`12 ÷ ${n} leaves ${r} over.`
    return {ok:even===take,why:why+(even===take?'':even?' Take this crate.':' Leave this crate here.')}
  }
  const loaded=product(bag), next=loaded*n
  const need=target/loaded
  const room=need%n===0
  const stillPossible=product(cargo.slice(index+1))%need===0
  if(!take){
    if(!stillPossible) return {ok:false,why:`You still need a ${n}, and this is the last one. Load it to multiply ${loaded} by ${n}.`}
    if(room) return {ok:true,why:`There’s another ${n} ahead. Remember to pick it up!`}
    return {ok:true,why:job.mode==='hcf'?`${next} would not divide both loads. Good call.`:
      `Neither row needs a ${n} now. Skip it to keep the wait short.`}
  }
  if(room){
    const count=pair.filter(num=>remaining(num,bag).includes(n)).length
    return {ok:true,why:`${loaded} × ${n} = ${next}. ${count===2?'That crate covers both rows!':'One more prime covered.'}`}
  }
  if(job.mode==='hcf'){
    const misses=pair.find(x=>x%next!==0)
    return {ok:false,why:`${loaded} × ${n} = ${next}. That leaves ${misses%next} over when dividing ${misses}. Bypass this crate.`}
  }
  return {ok:false,why:`Neither row needs another ${n}. We want the first shared whistle, so leave that crate.`}
}

const navy='#091d3c',cream='#fff3d5', yellow='#ffcc54',mint='#73ffcf', copper='#d4763c'
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const rect=(x,y,w,h,col,r=0,stroke='none',sw=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${col}" rx="${r}" stroke="${stroke}" stroke-width="${sw}"/>`
const circ=(x,y,r,fill,stroke='none',w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`
const path=(d,fill,stroke='none',w=2,attrs='')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${attrs}/>`
const stroke=(d,col,w=3,attrs)=>path(d,'none',col,w,attrs)
const at=(x,y,art,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${art}</g>`
const fixed=(cls,art)=>`<g class="sy-${cls}">${art}</g>`
const sparkle=path('M0 -12Q1 -1 9 0Q1 1 0 12Q-1 1 -9 0Q-1 -1 0 -12',cream)
const tree=color=>path('M0 -63L-12 -41H-6L-18 -24H-10L-22 -5H-3V3H3V-5H22L10 -24H18L6 -41H12Z',color)
const house=(x,y,s)=>at(x,y,rect(-25,-28,50,28,'#703d46')+rect(-25,-28,32,28,'#c96e44')+
  path('M-33 -26L-2 -48L33 -26L29 -22H-29Z','#3b4061','#252745',3)+
  rect(-17,-20,8,10,yellow,1)+rect(-5,-20,8,10,cream,1)+rect(11,-15,7,15,yellow),s)

function background(){
  const stars=repeat(75,i=>circ((i*217+31)%601,(i*53)%96,.55+i%3*.35,cream))+
    fixed('twinkle',repeat(8,i=>at(17+i*73,11+i*29%49,sparkle,.32+.2*(i%2))))
  const mountains=path('M0 112L61 69L92 85L120 57L145 76L193 36L213 63L228 54L262 85L338 33L369 61L410 50L470 89L505 64L541 83L600 51V217H0Z','#5573ae')+
    path('M143 77L193 36L213 63L228 54L251 76L227 64L213 70L192 50L180 64L183 54Z M276 76L338 33L369 61L410 50L437 68L410 59L360 69L338 46L315 65L320 55Z','#c5e3f7')+
    path('M0 88L81 110L129 89L188 111L297 77L313 94L390 75L457 107L518 81L600 99V184H0Z','#355780')
  const village=repeat(18,i=>house(37*i,132-i*i%21,.43+.13*(i%3)))+
    path('M0 122Q99 109 186 143Q308 164 428 119Q506 103 600 125V318H0Z','#1e4360')+
    repeat(64,i=>at(i*10,175+(i*13)%21,tree(i%3?'#173657':'#12304e'),.5+(i*i%19)/19))+
    repeat(40,i=>at(i*16,240+(i*11)%19,tree('#0d2945'),.8+(i*7%13)/14))
  const ravine=path('M0 200Q180 218 282 272Q400 226 600 224V320H0Z','#164766')+
    repeat(32,i=>rect(i*83%600,239+i*47%78,4+(i*19%32),2,i%2?'#91d3c585':'#3f7e99',1))
  const gate=rect(14,117,10,178,'#69444a',2,navy)+rect(10,113,18,8,copper,2,navy)+
    rect(8,84,22,28,cream,5,copper,3)+rect(6,83,26,6,navy,1)+path('M2 82L19 70L36 82Z','#a3383b',navy)+
    circ(19,98,26,'#ffd26722')+circ(19,98,18,'#ffe49b36')
  return stars+mountains+village+ravine+gate+at(557,6,gate)+
    fixed('fireflies',repeat(17,i=>at(12+i*53%600,105+(i*i*3)%182,circ(0,0,5,'#fcaa3222')+circ(0,0,1.9,yellow))))
}

const railY=226,origin=103,period=520,loadX=356
const laneY=side=>railY+side*44
const track=side=>`M${origin} ${railY}H146 C209 ${railY} 216 ${laneY(side)} 282 ${laneY(side)} H430 C494 ${laneY(side)} 514 ${railY} 568 ${railY} H${origin+period}`
function rails(d){
  return stroke(d,navy,23)+stroke(d,'#845441',20,'stroke-dasharray="4 10"')+
    stroke(d,'#bd8561',14)+stroke(d,navy,10)+stroke(d,'#7998ae',6)+stroke(d,'#4b6074',3)
}
function bridge(straight=false){
  return repeat(6,i=>at(115+i*88,218,
    (straight?'':stroke(`M0 1v-${[1,8,36,36,27,1][i]} M32 1v-${[1,24,36,36,14,1][i]}`,navy,9))+
    path('M0 0V108M32 0V108M0 90L32 31M0 31L32 90','none',navy,12)+
    stroke('M0 0V108M32 0V108M0 90L32 31M0 31L32 90','#455176',6)))
}
function box(n){
  return rect(-32,-55,64,53,'#b86431',8,navy,4)+rect(-29,-52,58,44,'#ffda74',5)+
    path('M-26 -49L26 -10M26 -49L-26 -10','none',copper,7)+
    rect(-23,-48,46,40,'#fff3bb',7,'#9c4b27',3)+
    `<text x="0" y="-17" text-anchor="middle" fill="${navy}" font-size="34" font-family="var(--display, sans-serif)">${n}</text>`
}
function fork(side,n,chosen){
  const trackParts=rails(track(-1))+rails(track(1))
  if(n===undefined){
    return bridge(true)+rails(`M${origin} ${railY}H650`)+at(323,217,house(0,0,2.8))+
      at(442,214,stroke('M0 0V-117',cream,5)+path('M0 -117Q21 -104 42 -116V-84Q20 -72 0 -85Z',mint,navy))
  }
  const route=chosen?stroke(track(chosen),chosen===side?yellow:mint,5)+
    stroke(track(chosen),cream,2,'stroke-dasharray="9 12" class="sy-flow"'):''
  const lever=chosen?at(164,railY,stroke(`M0 0L25 ${chosen*19}`,navy,12)+
    stroke(`M0 0L25 ${chosen*19}`,cream,6)+circ(0,0,8,yellow,navy,3)+circ(25,chosen*19,10,'#ff805b',navy,3)):''
  const stars=fixed('pickup',repeat(6,i=>at(46*Math.cos(i*Math.PI/3),38*Math.sin(i*Math.PI/3),sparkle,.8)))
  return bridge()+trackParts+route+lever+
    at(loadX,laneY(side)-10, fixed('crate',box(n))+at(0,-26,stars))+
    at(loadX,laneY(-side)-38,path('M-19 -6H2V-16L19 0L2 16V6H-19Z',mint,navy,3))
}

function wheel(x){
  return at(x,-10,circ(0,0,14,navy)+circ(0,0,11,'#cf3735',yellow,2)+
    fixed('wheel',stroke('M0 -10V10M-10 0H10M-7 -7L7 7M7 -7L-7 7','#ff9971',2)+circ(0,0,4,navy)))
}
function wagon(bag){
  const crates=bag.map((n,i)=>at(i%2?11:-11,-21-Math.floor(i/2)*19,box(n),.34)).join('')
  return stroke('M17 -12H36',navy,5)+rect(-23,-25,46,14,'#13727a',4,navy,3)+
    crates+rect(-24,-19,48,5,yellow,2,navy,1.5)+at(0,0,wheel(-16)+wheel(16),.68)
}
function engine(){
  const light=path('M43 -37L154 -63L154 -6Z','#ffe48625')+path('M42 -37L136 -50L136 -16Z','#fff0a324')
  const cat=path('M-28 -48L-36 -69L-24 -63L-13 -64L-4 -69L-7 -50Z','#ffad47',navy,2)+
    circ(-20,-51,13,'#ffad47')+circ(-26,-54,2.3,navy)+circ(-13,-54,2.3,navy)+
    path('M-23 -50Q-19 -56 -16 -50Q-9 -51 -10 -44H-29Q-30 -50 -23 -50Z',cream)+
    path('M-22 -51L-19 -48L-16 -51Z',navy)+stroke('M-25 -48L-39 -51M-14 -48L-2 -51',navy,1.4)+
    path('M-37 -43L-67 -50L-58 -42L-69 -37L-33 -37Z','#fc4e39',navy,2)
  const body=rect(-49,-73,46,59,'#0c6d75',4,navy,4)+rect(-42,-67,33,30,navy,4,yellow)+cat+
    rect(-55,-78,57,10,'#de513c',5,navy,3)+rect(-50,-40,53,21,'#117e82',2,navy,3)+
    at(-25,-30,sparkle,.64)+rect(16,-71,17,32,navy,3)+rect(9,-74,30,11,copper,3,navy,3)+
    rect(0,-52,45,33,'#11737b',9,navy,4)+rect(5,-51,5,30,yellow)+rect(30,-51,5,30,yellow)+
    circ(44,-37,11,yellow,navy,3)+circ(46,-39,6,cream)+circ(43,-37,23,'#ffdc5729')+
    rect(-54,-23,106,9,'#df473c',4,navy,3)+path('M45 -20L60 -1H42Z','#cc3e33',navy)+
    wheel(-33)+wheel(0)+wheel(33)+fixed('rod',rect(-36,-12,72,5,cream,2,navy,1.5))
  const steam=repeat(4,i=>`<g style="animation-delay:-${i*.41}s" class="sy-smoke">${circ(24,-84,7,'#dceeff')}</g>`)
  return light+steam+body
}


// The first five cargo bays alternate sides irregularly, so loading a crate and
// switching up aren't synonyms. The next bay is already visible while rolling.
const sideAt=index=>[-1,1,1,-1,1,-1][index]
const icon=(d)=>`<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
const points=icon('<path d="M5 20v-2q0-5 7-8t7-7M5 18V4m-3 3 3-3 3 3m7-4h4v4"/>')
const arrow=icon('<path d="M3 12h17m-6-6 6 6-6 6"/>')
function manifest(job,bag){
  if(!job.pair) return `<div class="sy-products">Loaded${bag.length?'':' · no crates yet'} ${bag.map(n=>`<b>${n}</b>`).join('')}</div>`
  const rows=job.pair.map(n=>{
    const all=factors(n),waiting=remaining(n,bag)
    return `<div class="sy-factors">${n} = ${all.map((v,i)=>{
      const left=waiting.indexOf(v)
      if(left!==-1) waiting.splice(left,1)
      return `${i?' × ':''}<b class="${left===-1?'sy-covered':''}" aria-label="${v} ${left===-1?'covered':'open'}">${v}</b>`
    }).join('')}</div>`
  }).join('')
  const value=bag.length?bag.join(' × '):'1'
  return `<div class="sy-pairs">${rows}</div>
    <div class="sy-products">Load · ${value}${bag.length>1?' = ':''}${bag.length>1?'<b>'+product(bag)+'</b>':''}</div>`
}
function guidance(job,bag,index){
  const n=job.cargo[index]
  if(!job.pair){
    const rest=12%n
    return `12 = ${Math.floor(12/n)} × ${n}${rest?' + '+rest:''}. ${rest?'The leftover group would be short. Take the bypass.':'Every group is complete. Load this crate.'}`
  }
  const count=job.pair.filter(x=>remaining(x,bag).includes(n)).length
  const hcf=job.mode==='hcf'
  const want=hcf?count===2:count>0
  return `${count===2?'Both rows need':count===1?'Only one row needs':'Neither row needs'} another ${n}. ${hcf?'An HCF takes only pairs.':'An LCM covers both rows completely.'} ${want?'Load':'Skip'} this crate.`
}

export function mount(container,onComplete){
  let index=0,level=0,bag=[],log=[],direction=1,busy=false,exited=false,done=false,raf=0
  const reduced=()=>document.documentElement.classList.contains('still')||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const root=document.createElement('div')
  root.className='sy-yard'
  root.innerHTML=`<div class="sy-heading"></div><p class="sy-task"></p>
    <div class="sy-ticket"></div>
    <div class="sy-land">
      <svg class="sy-world" aria-hidden="true" viewBox="0 0 600 316" preserveAspectRatio="xMidYMid slice">
        ${background()}<g class="sy-track"></g><g class="sy-wagon"></g><g class="sy-loco">${engine()}</g>
      </svg>
      <button class="sy-rail" data-way="-1" type="button"></button>
      <button class="sy-rail" data-way="1" type="button"></button>
    </div>
    <div class="sy-tray"></div>
    <div class="sy-controls">
      <button type="button" data-act="switch">${points} Switch</button>
      <button type="button" data-act="go"></button>
    </div>
    <p role="status" aria-live="polite" aria-atomic="true" class="sy-note"></p>
    <div class="sy-foot"><button data-act="clue" type="button">Clue</button>
      <span>↑ ↓ switch · Enter drives</span>
      <button data-act="restart" type="button">Restart job</button></div>`
  container.replaceChildren(root)
  const get=sel=>root.querySelector(sel)
  const trackGroup=get('.sy-track'), loco=get('.sy-loco'), world=get('.sy-world')
  const cart=get('.sy-wagon')
  let cartWheels=[]
  const wheels=[...loco.querySelectorAll('.sy-wheel')], rod=get('.sy-rod')
  const note=get('.sy-note'), go=get('[data-act=go]'), lever=get('[data-act=switch]')
  const buttons=[...root.querySelectorAll('button')]
  const railsBtns=[...root.querySelectorAll('[data-way]')]
  const ticket=get('.sy-ticket'),tray=get('.sy-tray')
  function say(copy,state=''){
    note.dataset.tone=state
    note.textContent=copy
  }
  function wheelsAt(d){
    const theta=d/13
    wheels.forEach(w=>w.setAttribute('transform',`rotate(${theta*180/Math.PI})`))
    cartWheels.forEach(w=>w.setAttribute('transform',`rotate(${theta*180/(Math.PI*.68)})`))
    rod.setAttribute('transform',`translate(${5*Math.sin(theta)} ${5*Math.cos(theta)})`)
  }
  function loadCart(crates) {
    cart.innerHTML=wagon(crates)
    cartWheels=[...cart.querySelectorAll('.sy-wheel')]
  }
  function paint(){
    const job=jobs[level]
    const n=job.cargo[index],side=sideAt(index)
    const take=side===direction
    done=n===undefined
    root.classList.toggle('sy-done',done)
    get('.sy-heading').innerHTML=`<span>Job ${level+1} / 3</span><strong>${job.title}</strong>`
    get('.sy-task').textContent=job.task
    ticket.innerHTML=job.cargo.map((value,i)=>{
      const status=i<index?(log[i]?'loaded':'passed'):i===index?'current':'ahead'
      return `<span class="sy-${status}" aria-label="Crate ${value} · ${status}">${value}</span>`
    }).join('')
    tray.innerHTML=manifest(job,bag)
    const left=rails(`M-10 ${railY}H${origin+1}`)
    trackGroup.innerHTML=left+fixed('currentBay',fork(side,n,direction))+
      (done?'':at(period,0,fork(sideAt(index+1),job.cargo[index+1],null)))
    trackGroup.removeAttribute('transform')
    loadCart(bag)
    cart.setAttribute('transform',`translate(${origin-80} ${railY-8})`)
    loco.setAttribute('transform',`translate(${origin} ${railY-8})`)
    wheelsAt(0)
    world.classList.remove('sy-picked')
    lever.hidden=done
    get('.sy-foot').hidden=done
    railsBtns.forEach(btn=>{
      btn.hidden=done
      if(done) return
      const way=+btn.dataset.way
      const action=way===side?'Load':'Bypass'
      btn.setAttribute('aria-label',`Select ${way===-1?'upper':'lower'} track to ${action.toLowerCase()} ${n}`)
      btn.setAttribute('aria-pressed',way===direction)
      btn.innerHTML=`<span>${way===-1?'↗':'↘'} ${action}</span>`
    })
    go.innerHTML=(done?(level===jobs.length-1?'Finish the shift':'Next job'):`${take?'Load':'Bypass'} ${n}`)+arrow
    if(done) say(job.lesson,'good')
  }
  function reset(){
    bag=[];index=0;direction=1;log=[]
    paint()
    say(jobs[level].tip)
  }
  function turn(side){
    if(done||busy) return
    direction=side
    paint()
    const n=jobs[level].cargo[index]
    say(`${side<0?'Upper':'Lower'} track selected. Drive to ${side===sideAt(index)?'load':'bypass'} ${n}.`)
    go.focus({preventScroll:true})
  }
  function run(){
    if(busy||exited) return
    if(done){
      if(level===jobs.length-1){
        exited=true
        onComplete()
      } else {
        level++
        reset()
      }
      return
    }
    const job=jobs[level]
    const take=direction===sideAt(index)
    const result=judge(job,index,bag,take)
    busy=true
    root.classList.add('sy-busy')
    buttons.forEach(btn=>btn.setAttribute('aria-disabled','true'))
    const finish=()=>{
      busy=false
      buttons.forEach(btn=>btn.removeAttribute('aria-disabled'))
      root.classList.remove('sy-busy')
      if(result.ok){
        if(take) bag.push(job.cargo[index])
        log.push(take)
        index++
      }
      paint()
      if(!done) say(result.why,result.ok?'good':'retry')
    }
    if(reduced()){finish();return}
    const route=document.createElementNS('http://www.w3.org/2000/svg','path')
    route.setAttribute('d',track(direction))
    const length=route.getTotalLength()
    const start=performance.now()
    const frame=now=>{
      if(exited||!root.isConnected) return
      const t=Math.max(0,Math.min(1,(now-start)/(result.ok?1150:985)))
      if(t===1||reduced()){finish();return}
      // Use arc length for wheel rotation. A wrong switch brakes before the crate
      // and coasts backwards, without discarding the player's earlier choices.
      const fraction=result.ok ? .5-.5*Math.cos(t*Math.PI) : .185*(1-Math.cos(t*2*Math.PI))
      const d=length*fraction
      const point=route.getPointAtLength(d)
      const rear=route.getPointAtLength(Math.max(0,d-31))
      const front=route.getPointAtLength(Math.min(d+31,length))
      const angle=Math.atan2(front.y-rear.y,front.x-rear.x)*180/Math.PI
      const trainX=origin+93*Math.sin(fraction*Math.PI)
      trackGroup.setAttribute('transform',`translate(${trainX-point.x} 0)`)
      loco.setAttribute('transform',`translate(${trainX} ${point.y-8}) rotate(${angle})`)
      const tail=s=>s<0?{x:origin+s,y:railY}:route.getPointAtLength(s)
      const car=tail(d-80),a=tail(d-92),b=tail(d-68)
      const pitch=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI
      cart.setAttribute('transform',`translate(${trainX-point.x+car.x} ${car.y-8}) rotate(${pitch})`)
      wheelsAt(d)
      if(result.ok&&take&&point.x>=loadX-45&&!world.classList.contains('sy-picked')){
        world.classList.add('sy-picked')
        loadCart([...bag,job.cargo[index]])
      }
      if(!result.ok&&t>=.47&&note.dataset.tone!=='retry') say(result.why,'retry')
      raf=requestAnimationFrame(frame)
    }
    raf=requestAnimationFrame(frame)
  }
  function click(event){
    const btn=event.target.closest('button')
    if(!btn||busy||exited) return
    if(btn.dataset.way) turn(+btn.dataset.way)
    switch(btn.dataset.act){
      case 'switch':turn(-direction);break
      case 'go':run();break
      case 'clue':say(guidance(jobs[level],bag,index));break
      case 'restart':reset();go.focus({preventScroll:true});break
    }
  }
  function keys(event){
    if(exited||event.altKey||event.ctrlKey||event.metaKey||event.defaultPrevented) return
    if(!root.contains(event.target)&&event.target!==container&&event.target!==container.closest('main')&&event.target!==document.body)return
    const key=event.key
    if(key==='ArrowUp'||key==='ArrowDown'){
      event.preventDefault()
      if(!event.repeat) turn(key==='ArrowUp'?-1:1)
    } else if(key==='Enter'&&(event.target===go||!root.contains(event.target))){
      event.preventDefault()
      if(!event.repeat) run()
    }
  }
  root.addEventListener('click',click)
  document.addEventListener('keydown',keys)
  reset()
  return ()=>{
    exited=true
    cancelAnimationFrame(raf)
    document.removeEventListener('keydown',keys)
    root.removeEventListener('click',click)
  }
}
