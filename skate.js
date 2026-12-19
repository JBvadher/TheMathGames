import {skateArt,moveDuck,liftTrack} from './skateArt.js'
import {skateLines} from './skateLines.js'

// Each row supplies m, k and h in k(x−m)²+h, then two new x targets.
// Keeping k fixed makes the inverse problem determinate.
const parks=[[2,1,-4,-2,0],[-1,2,-2,-1,3],[0,1,-4,-3,-1],[-2,2,-8,1,3]]
const signed=n=>String(n).replace('-','−')
const bin=n=>n<0?' − '+(-n):n>0?' + '+n:''
const square=m=>m?'(x'+bin(-m)+')²':'x²'
const button=(id,label,cls='glass',name='')=>`<button type="button" data-sk="${id}" class="${cls}" ${name?'aria-label="'+name+'"':''}>${label}</button>`
const stepper=(id,name)=>`<div class="skStep">${button(id+'Less','−','glass','Decrease '+name)}<b data-val="${id}"></b>${button(id+'More','+','glass','Increase '+name)}</div>`
export function mount(host,finish,seed,tone,speak){
 const [m,k,h,a,b]=parks[seed%parks.length]
 const distance=Math.sqrt(-h/k),roots=[m-distance,m+distance]
 const middle=(a+b)/2,drop=-k*(a-middle)**2
 const get=s=>host.querySelector(s)
 const key=id=>get('[data-sk="'+id+'"]')
 const on=(id,fn)=>{key(id).onclick=fn}
 const equation=(center,height)=>'y = '+(k===1?'':k)+square(center)+bin(height)
 const formula=(x,center,height)=>k*(x-center)**2+height
 const graph=(center,height,x,targets)=>skateArt({m:center,k,h:height,x,targets})
 const talk=i=>speak(get('.skTalk'),skateLines[i],'skate-'+i)
 function screen(i,title,body){
  host.innerHTML=`<section class="skPark"><div class="skTalk"></div>
    <h2 tabindex="-1">${title}</h2>${body}</section>`
  talk(i)
  get('h2').focus({preventScroll:true})
  if(i)window.scrollTo(0,0)
 }
 function note(text){
  const box=get('.skNote')
  box.textContent=text
  if(text&&box.getBoundingClientRect().bottom>innerHeight)box.scrollIntoView({block:'nearest'})
 }
 function next(label,fn){
  get('.skCommands').innerHTML=button('next',label,'gold')
  on('next',fn)
  key('next').focus({preventScroll:true})
  key('next').scrollIntoView({block:'nearest'})
 }
 function hints(clue,demo){
  on('hint',()=>{
   note(clue())
   key('hint').textContent='Show me'
   on('hint',demo)
  })
 }
 function setLimits(id,value,min,max){
  key(id+'Less').setAttribute('aria-disabled',value===min)
  key(id+'More').setAttribute('aria-disabled',value===max)
 }
 function hunt(){
  let x=m,done=false
  const tagged=new Set()
  screen(0,'Tag the laser crossings',`<p class="skRule">${equation(m,h)}</p>
   <div class="skPicture"></div>
   ${stepper('x','Duck’s x position')}
   <input class="skSlider" type="range" aria-label="Duck’s x position" min="-5" max="5" step="1" value="${m}">
   <div class="skTags" role="status"></div><div class="skNote" role="status"></div>
   <div class="skCommands">${button('hint','Did not understand','textbtn')}${button('tag','Tag spot','gold')}</div>`)
  const slider=get('.skSlider')
  function read(){
   get('[data-val=x]').textContent=`x = ${signed(x)} · y = ${signed(formula(x,m,h))}`
   get('.skTags').textContent='Tagged · '+(tagged.size?Array.from(tagged).map(v=>'('+signed(v)+', 0)').join(' and '):'0 of 2')
  }
  function roll(to,animate=true){
   if(done||to< -5||to>5)return
   const old=x
   x=to
   slider.value=x
   get('.skPicture').innerHTML=graph(m,h,x)
   setLimits('x',x,-5,5)
   read()
   note('')
   if(animate&&old!==x)moveDuck(get('.skArt'),old,x,{m,k,h})
  }
  on('xLess',()=>roll(x-1))
  on('xMore',()=>roll(x+1))
  slider.oninput=()=>roll(+slider.value,false)
  get('.skPicture').onclick=e=>{
   const r=get('.skArt').getBoundingClientRect()
   roll(Math.max(-5,Math.min(5,Math.round(((e.clientX-r.left)*300/r.width-150)/24))))
  }
  hints(()=>`Tap along the track or move Duck. Look for y = 0. A zero is the x position there. Find one on each side of x = ${signed(m)}.`,()=>{
   const goal=roots.find(v=>!tagged.has(v))
   roll(goal)
   note(`At x = ${signed(x)} the height is zero. Tag this spot. Look across the U if you still need another.`)
  })
  on('tag',()=>{
   const y=formula(x,m,h)
   if(y!==0){
    note((x===0?`At x = 0 the y-intercept is ${signed(y)}. `:'')+
     `Duck is ${Math.abs(y)} ${Math.abs(y)===1?'unit':'units'} ${y>0?'above':'below'} the laser. `+
     (y>0?'Move toward the bottom of the U.':'Move farther from the bottom of the U.'))
    return
   }
   if(tagged.has(x)){note('Already tagged! Look across the lowest point for the other spot.');return}
   tagged.add(x)
   read()
   tone([494,659])
   if(tagged.size<2){
    note((x===0?'Yes! Here (0, 0) lies on both axes. ':'Height zero! ')+`Now move ${x<m?'right':'left'} for the other crossing.`)
    return
   }
   done=true
   slider.disabled=key('xLess').disabled=key('xMore').disabled=true
   note(`The zeroes are ${signed(roots[0])} and ${signed(roots[1])}. Both give height zero.`)
   next('Lift the track',()=>predict(1))
  })
  roll(x)
 }
 function predict(i){
  const before=i===1?h:0,after=i===1?0:2,answer=i===1?1:0
  screen(i,i===1?'One lift, how many spots?':'Higher still…',`<p class="skRule">${equation(m,before)}</p>
   <div class="skPicture">${graph(m,before,m)}</div>
   <p class="skAsk">The lowest height will change from ${signed(before)} to ${after}. How many different spots will meet the laser?</p>
   <div class="skNote" role="status"></div>
   <div class="skCommands">${[0,1,2].map(n=>button('pick'+n,n+(n===1?' spot':' spots'))).join('')}</div>`)
  for(const n of [0,1,2])on('pick'+n,()=>{
   get('.skRule').textContent=equation(m,after)
   get('.skPicture').innerHTML=graph(m,after,m)
   liftTrack(get('.skArt'),before,after,{m,k,x:m})
   get('.skAsk').textContent=`Your prediction · ${n}. Actual · ${answer}.`
   if(n!==answer)talk(i===1?5:6)
   const why=i===1?`Only x = ${signed(m)} makes the square zero. The track touches at (${signed(m)}, 0). Its one zero, ${signed(m)}, counts twice because the factor is squared.`:
    'The square can only be zero or positive. Add 2 and the height is at least 2. No real zeroes!'
   note(why)
   if(n===answer)tone([523,659,784])
   next(i===1?'Lift it again':'Build Duck’s new track',i===1?()=>predict(2):build)
  })
 }
 function build(){
  let center=m,height=2
  screen(3,'Build a new track',`<p class="skGoal">Hit both gold diamonds · x = ${signed(a)} and ${signed(b)}</p>
   <div class="skPicture"></div><p class="skRule"></p>
   <div class="skAdjust">${stepper('m','middle x')}${stepper('h','lowest height')}</div>
   <div class="skRead" role="status"></div><div class="skNote" role="status"></div>
   <div class="skCommands">${button('hint','Did not understand','textbtn')}${button('check','Test track','gold')}</div>`)
  function paint(){
   get('.skPicture').innerHTML=graph(center,height,center,[a,b])
   get('.skRule').textContent=equation(center,height)
   get('[data-val=m]').textContent='Middle x · '+signed(center)
   get('[data-val=h]').textContent='Lowest y · '+signed(height)
   setLimits('m',center,-2,2)
   setLimits('h',height,-8,3)
   get('.skRead').textContent=[a,b].map(v=>`y(${signed(v)}) = ${signed(formula(v,center,height))}`).join('   ·   ')
   note('')
  }
  for(const [name,delta] of [['Less',-1],['More',1]]){
   on('m'+name,()=>{if(Math.abs(center+delta)<=2){center+=delta;paint()}})
   on('h'+name,()=>{if(height+delta>=-8&&height+delta<=3){height+=delta;paint()}})
  }
  hints(()=>`The track is symmetric. Average ${signed(a)} and ${signed(b)} for the middle x. Then lower the track until both target heights are zero.`,()=>{
   center=middle
   height=drop
   paint()
   note(`Middle x = ${signed(middle)}. Each target is ${middle-a} away, so the track rises ${k} × ${middle-a}² = ${-drop}. Set the bottom at ${signed(drop)} to cancel that rise.`)
  })
  on('check',()=>{
   if(center!==middle){
    note(`The targets are ${Math.abs(center-a)} and ${Math.abs(center-b)} units from the middle. Make them equally far away. Move the middle ${center<middle?'right':'left'}.`)
    return
   }
   if(height!==drop){
    const gap=height-drop
    note(`The middle is right! Both target heights are ${signed(gap)}. Move the track ${gap>0?'down':'up'} by ${Math.abs(gap)}.`)
    return
   }
   tone([392,494,587,784])
   recap()
  })
  paint()
 }
 function recap(){
  const factor=r=>r===0?'x':'(x'+bin(-r)+')'
  screen(4,'A perfect landing',`<div class="skPicture">${graph(middle,drop,a,[a,b])}</div>
   <div class="skRecap">
   <p><b>Two, one, none</b>Raise the bottom of a U-shaped track from below the laser to exactly zero, then above it. Two crossings become a single touch, then disappear.</p>
   <p><b>Work backwards</b>The middle is (${signed(a)} + ${b<0?`(${signed(b)})`:b}) ÷ 2 = ${signed(middle)}. At either target the track rises ${k} × ${middle-a}² = ${-drop}. Its bottom must be at ${signed(drop)}.</p>
   <p><b>${equation(middle,drop)} = ${k===1?'':k}${factor(a)}${factor(b)}</b>At x = ${signed(a)} or x = ${signed(b)}, a factor becomes zero. That puts Duck on the laser.</p></div>
   ${button('finish','Collect badge','gold')}`)
  on('finish',()=>finish())
 }
 hunt()
}
