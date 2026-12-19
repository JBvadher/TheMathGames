import {jumpArt,fly,poster} from './jumpArt.js'
import {jumpLines} from './jumpLines.js'

// Height of peak, horizontal position of peak, photo height.
// The camera sees only the part of the arc at or above the street.
const roofs=[[9,1,5],[4,-1,3],[9,-2,8],[4,2,3]]
const sign=x=>String(x).replace('-','−')
const square=m=>'(x '+(m>0?'−':'+')+' '+Math.abs(m)+')²'
const pair=xs=>xs.map(sign).join(' and ')
const button=(id,label,cls='glass',props='')=>`<button data-jp="${id}" type="button" class="${cls}" ${props}>${label}</button>`
const help=button('help','Did not understand','textbtn')
function jump(i){
 const [h,m,beam]=roofs[i%roofs.length]
 const d=Math.sqrt(h-beam),edge=Math.sqrt(h)
 return {h,m,beam,d,left:m-edge,right:m+edge,spots:[m-d,m+d],rule:'y = '+h+' − '+square(m)}
}
export function mount(host,finish,seed,tone,speak){
 const first=jump(seed),last=jump(seed+1)
 const get=sel=>host.querySelector(sel)
 const key=id=>get('[data-jp="'+id+'"]')
 const on=(id,fn)=>{key(id).onclick=fn}
 const talk=i=>speak(get('.jpChat'),jumpLines[i],'jump-'+i)
 function screen(i,title,html){
  host.innerHTML=`<section class="jp"><div class="jpChat"></div><h2 tabindex="-1">${title}</h2>${html}</section>`
  talk(i)
  get('h2').focus({preventScroll:true})
  if(i)window.scrollTo(0,0)
 }
 function note(copy){
  const box=get('.jpNote')
  box.textContent=copy
  if(copy&&box.getBoundingClientRect().bottom>innerHeight)box.scrollIntoView({block:'nearest'})
 }
 function photo(roof,x=null,show=false){
  get('.jpPic').innerHTML=jumpArt({...roof,x,show})
 }
 function action(roof){
  photo(roof,null,true)
  fly(get('.jumpArt'),roof)
  tone([440,554,659])
 }
 function assist(clue,show){
  on('help',()=>{
   clue()
   key('help').textContent='Show me'
   on('help',show)
  })
 }
 function shoot(prank){
  const challenge=prank!==undefined
  const roof=challenge?last:first
  const {h,m,beam,d,left,right,spots,rule}=roof
  const height=x=>h-(x-m)**2
  let visible=!challenge,selected=[],explained=false
  const keys=Array.from({length:right-left+1},(_,i)=>i+left)
  screen(challenge?5:0,challenge?'Two shots without a preview':'Catch Duck in midair',
   `<p class="jpRule">${rule} <span>Camera at y = ${beam}</span></p>
    <div class="jpPic"></div>
    <p class="jpRead" role="status"></p>
    <p>Pick two x positions. Tap again to remove.</p>
    <div class="jpKeys">${keys.map(x=>button(x,sign(x),'glass','aria-pressed="false" aria-label="x = '+sign(x)+'"')).join('')}</div>
    <div class="jpNote" role="status"></div>
    <div class="jpActions">${help}${button('snap','Take photos','gold')}</div>`)
  function paint(x=selected.at(-1)){
   for(const v of keys)key(v).setAttribute('aria-pressed',selected.includes(v))
   if(visible)photo(roof,x??null)
   get('.jpRead').textContent=selected.length?selected.map(v=>'x = '+sign(v)+(visible?' → y = '+height(v):'')).join('   ·   '):
    visible?'Street at y = 0 · Peak at ('+sign(m)+', '+h+')':'Peak at ('+sign(m)+', '+h+') · Preview off'
   note('')
  }
  function toggle(x){
   if(selected.includes(x))selected=selected.filter(v=>v!==x)
   else selected=[...selected.slice(-1),x]
   paint()
  }
  for(const x of keys)on(x,()=>toggle(x))
  get('.jpPic').onclick=e=>{
   const rect=get('.jumpArt')?.getBoundingClientRect()
   if(!rect)return
   const x=Math.round(((e.clientX-rect.left)*320/rect.width-160)/26)
   if(x>=left&&x<=right)toggle(x)
  }
  assist(()=>{
   visible=true
   paint()
   talk(8)
   note(`Start at x = ${sign(m)}. The drop to the camera is ${h} − ${beam} = ${h-beam}. What step squared gives ${h-beam}? Take that step left and right.`)
  },()=>{
   selected=[...spots]
   paint()
   note(`${d}² = ${h-beam}. From ${sign(m)}, go ${d} left and right to x = ${pair(spots)}. Both heights are ${beam}. Now take the photos.`)
  })
  on('snap',()=>{
   if(selected.length<2){note(selected.length?'Pick a second position too.':'Pick two x positions first.');return}
   const miss=selected.find(x=>height(x)!==beam)
   if(miss===undefined){if(challenge)recap(prank);else choose();return}
   visible=true
   paint(miss)
   const y=height(miss)
   if(!y&&!explained){talk(1);explained=true}
   const why=y===0?'Street photo! That x is a zero of the jump. ':miss===0?'At x = 0 you found the y-intercept. ':''
   const move=y<beam?'closer to':'farther from'
   note(why+`At x = ${sign(miss)}, y = ${y}. For height ${beam}, replace ${sign(miss)} with a spot ${move} the peak. Tap ${sign(miss)} to remove it.`)
  })
  paint()
 }
 function choose(){
  const {spots,h,m,d,beam}=first
  screen(2,'Choose the poster',`<div class="jpPic"></div>
   <p class="jpRule">Shots at x = ${pair(spots)}</p>
   <p>Duck drops ${d}² = ${h-beam} units on either side of x = ${sign(m)}. Both shots are at y = ${h} − ${h-beam} = ${beam}.</p>
   <div class="jpActions">${button('star','Close-up · 1 shot','gold')}${button('prank','Prank · 0 shots')}</div>`)
  action(first)
  on('star',()=>direct(false))
  on('prank',()=>direct(true))
 }
 function direct(prank){
  const {h,m,rule}=first
  let beam=first.beam,done=false
  screen(prank?4:3,prank?'Keep Duck out of frame':'One perfect close-up',
   `<p class="jpRule">${rule}</p><div class="jpPic"></div>
   <div class="jpDial">${button('lower','−','glass','aria-label="Lower camera"')}<b role="status"></b>${button('raise','+','glass','aria-label="Raise camera"')}</div>
   <div class="jpNote" role="status"></div><div class="jpActions">${help}${button('roll','Film jump','gold')}</div>`)
  function change(value){
   if(done||value<0||value>h+1)return
   beam=value
   key('lower').setAttribute('aria-disabled',beam===0)
   key('raise').setAttribute('aria-disabled',beam===h+1)
   get('.jpDial b').textContent='Camera y = '+beam
   photo({...first,beam})
   note('')
  }
  on('lower',()=>change(beam-1))
  on('raise',()=>change(beam+1))
  assist(()=>note(`The highest point is (${sign(m)}, ${h}). `+(prank?'Where can the line go so Duck can’t reach it?':'Duck visits every lower height twice, once going up and once coming down.')),()=>{
   change(h+Number(prank))
   note(prank?`At height ${beam}, the line is 1 unit above Duck’s best jump.`:`At height ${h} Duck only touches the line at the peak.`)
  })
  on('roll',()=>{
   const count=beam<h?2:beam===h?1:0
   const why=['The camera is above the entire jump.','Only the peak reaches the camera.','Duck passes the camera going up and coming down.'][count]
   const result=count+' shot'+(count===1?'':'s')+'! '+why
   if(count!==Number(!prank)){
    photo({...first,beam},null,true)
    fly(get('.jumpArt'),{...first,beam})
    note(result+(beam>h?' Lower the camera.':' Raise the camera.'))
    return
   }
   done=true
   action({...first,beam})
   key('lower').disabled=key('raise').disabled=true
   get('.jpActions').insertAdjacentHTML('beforebegin',poster(prank))
   get('.jpActions').innerHTML=button('next','New rooftop','gold')
   on('next',()=>shoot(prank))
   note(result)
   key('next').focus()
  })
  change(beam)
 }
 function recap(prank){
  const {h,m,beam,d,left,right,spots,rule}=last
  screen(prank?7:6,prank?'The invisible star':'Duck’s passport photo',`
   <p class="jpRule">${rule}<span>Camera at y = ${beam}</span></p>
   <div class="jpPic"></div>
   <div class="jpMath">
   <p><b>Street · y = 0</b>The jump starts and ends at x = ${pair([left,right])}. Those are its zeroes.</p>
   <p><b>Camera · y = ${beam}</b>Set ${h} − ${square(m)} = ${beam}. The drop is ${h} − ${beam} = ${h-beam}. Since ${d}² = ${h-beam}, step ${d} left and right from x = ${sign(m)}.</p>
   <p><b>Photos · x = ${pair(spots)}</b>Both heights equal ${beam}. Subtract ${beam} from the whole rule and these two positions become zeroes of the new rule, ${h-beam} − ${square(m)}.</p></div>
   <div class="jpActions">${button('again','Replay jump')}${button('finish','Collect badge','gold')}</div>`)
  action(last)
  on('again',()=>{action(last);get('.jpPic').scrollIntoView({block:'center'})})
  on('finish',()=>finish())
 }
 shoot()
}
