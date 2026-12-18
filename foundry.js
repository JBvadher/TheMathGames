// A side-on centre slice and a plan. Each view uses the same unit on both axes.
const jobs=[
 {title:'A bowl for the moon',story:'The duck wants a hemispherical hollow in a cube. “For soup.” He’s brought a telescope and a spoon.',w:8,b:8,h:8,r:3,depth:3,sign:-1},
 {title:'The upside-down order',story:'A fresh cube, this time with a solid hemisphere on top. “For soup?” asks Biscuit. “For the lid.”',w:8,b:8,h:8,r:3,depth:3,sign:1},
 {title:'The emergency funnel',story:'Carve a cone-shaped hollow into a solid cuboid. The duck calls it a funnel. He forgot the exit.',w:12,b:10,h:7,r:4,depth:3,sign:-1,cone:true}
]
const text=(x,y,label,colour='#d9eaff')=>`<text x="${x}" y="${y}" fill="${colour}" font-size="16" font-weight="900" text-anchor="middle">${label}</text>`
const button=(key,label,cls='glass',attrs='')=>`<button type="button" class="${cls}" data-fd="${key}" ${attrs}>${label}</button>`
const op=sign=>sign<0?'−':'+'
function diagram(job,sign,paint,disc,curve){
 const {w,b,h,r,depth,cone}=job
 const scale=14,x=102,y=74,rad=r*scale,left=x-w*scale/2,right=x+w*scale/2,base=y+h*scale
 const edge=sign?(cone?`L${x} ${y-sign*depth*scale}L${x+rad} ${y}`:`A${rad} ${rad} 0 0 ${sign>0?1:0} ${x+rad} ${y}`):'h'+2*rad
 const outline=`M${left} ${y}H${x-rad}${edge}H${right}V${base}H${left}Z`
 const topScale=120/w,plan=284,cy=109,opening=r*topScale
 const gold='#ffce67',mint='#63efd7',pink='#ff94b2'
 const rim=paint?(curve>0?mint:pink):gold
 return `<svg viewBox="0 0 360 212" aria-hidden="true">
 <defs>
 <linearGradient id="fd-copper" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#f3a651"/><stop offset="1" stop-color="#ae482b"/></linearGradient>
 <radialGradient id="fd-shade" cx=".35" cy=".25" r=".8"><stop stop-color="#ffe0a0"/><stop offset="1" stop-color="#bb592b"/></radialGradient>
 <pattern id="fd-grain" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 10 10 0" stroke="#ffe9b5" opacity=".23" stroke-width="2"/></pattern>
 </defs>
 <rect width="360" height="212" rx="18" fill="#051a37"/>
 ${text(x,22,'Centre slice')}${text(plan,22,'Top view')}
 <path d="M204 12V200" stroke="#426089" stroke-dasharray="3 5"/>
 <path data-piece="slice" d="${outline}" fill="url(#fd-copper)" stroke="${paint?mint:'#ffe0a3'}" stroke-width="3"/>
 <path d="${outline}" fill="url(#fd-grain)"/>
 ${sign&&!paint?`<path class="fd-plug${sign>0?' fd-drop':''}" d="M${x-rad} ${y}${edge}Z" fill="url(#fd-copper)" stroke="#fff1a6" stroke-width="2"/>`:''}
 ${sign?`<path data-piece="curve" d="M${x-rad} ${y}${edge}" fill="none" stroke="${rim}" stroke-width="5" ${paint&&curve<0?'stroke-dasharray="5 5"':''}/>
 <path d="M${x} ${y}v${-sign*depth*scale}" stroke="#fff7cb" stroke-width="2" stroke-dasharray="4 3"/>`:''}
 <path d="M${x-rad} ${y}H${x+rad}" stroke="${paint&&disc>0?pink:'#fdf4ca'}" stroke-dasharray="${paint&&disc>0?'none':'5 4'}" stroke-width="${paint&&disc>0?5:2}"/>
 <rect x="${x-45}" y="${base-32}" width="90" height="25" rx="8" fill="#4c2118" opacity=".85"/>
 ${text(x,base-14,w+' × '+h+' cm','#fff8d9')}
 <rect x="224" y="${cy-b*topScale/2}" width="120" height="${b*topScale}" rx="1" fill="url(#fd-copper)" stroke="${paint?mint:'#ffe0a3'}" stroke-width="3"/>
 <circle data-piece="opening" cx="${plan}" cy="${cy}" r="${opening}" fill="${!sign?'none':sign===1?'url(#fd-shade)':'#062443'}" stroke="${sign?rim:'#fff0cc'}" stroke-width="3" ${!sign?'stroke-dasharray="4 3"':''}/>
 ${paint&&disc>0?`<circle cx="${plan}" cy="${cy}" r="${opening}" fill="${pink}" opacity=".75"/>`:''}
 <path d="M${plan} ${cy}h${opening}" stroke="#fff" stroke-width="3"/>
 <circle cx="${plan}" cy="${cy}" r="4" fill="#fff"/>
 ${text(plan,197,w+' × '+b+' cm')}
 <rect x="5" y="3" width="197" height="205" fill="transparent" data-fd-tap="${paint?'curve':sign===-1?'stack':'cut'}"/>
 <rect x="207" y="3" width="148" height="205" fill="transparent" data-fd-tap="${paint?'disc':sign===-1?'stack':'cut'}"/>
 </svg>`
}
export function mount(container,onComplete,visit=0,sound=()=>{}){
 let round=0,stage,sign,disc,curve,hinted
 const get=s=>container.querySelector(s)
 const action=id=>get('[data-fd="'+id+'"]')
 const field=id=>get('[name="'+id+'"]')
 const number=id=>field(id).value===''?NaN:field(id).valueAsNumber
 function say(copy){
  const box=get('.fd-note')
  box.textContent=copy
  if(box.getBoundingClientRect().bottom>innerHeight)box.scrollIntoView({block:'nearest'})
 }
 function focus(node){
  node.focus({preventScroll:true})
  node.scrollIntoView({block:'nearest'})
 }
 function draw(){
  const j=jobs[round],paint=stage!=='volume'
  get('.fd-model').innerHTML=diagram(j,sign,paint,disc,curve)
  if(stage==='done')get('.fd-model').querySelectorAll('[data-fd-tap]').forEach(hit=>hit.remove())
  const shape=j.cone?'Cone':'Hemisphere'
  const standing=sign===1?'Raised':sign===-1?'Recessed':'Uncut'
  get('.fd-label').textContent=standing+' · '+shape+' radius '+j.r+' cm'+(j.cone?', depth '+j.depth+' cm':'')
  if(!paint){
   for(const id of ['cut','stack'])action(id).setAttribute('aria-pressed',String(sign===(id==='cut'?-1:1)))
  }else if(stage==='paint'){
   for(const [id,s] of [['disc',disc],['curve',curve]]){
    action(id).textContent=op(s)
    action(id).setAttribute('aria-label',(s>0?'Add ':'Subtract ')+id+' area. Press to change sign.')
   }
  }
  if(stage!=='done')updateResult()
 }
 function updateResult(){
  const paint=stage==='paint'
  const val=id=>field(id).value||'?'
  const result=paint?val('block')+' '+op(disc)+' '+val('disc')+'π '+op(curve)+' '+val('curve')+'π cm²':
   val('block')+' '+(sign?op(sign):'±')+' '+val('piece')+'π cm³'
  get('.fd-result').textContent=result
 }
 function row(id,title,unit,adjust=false){
  return `<div class="fd-row"><label for="fd-${id}">${title}</label>${adjust?button(id,''):'<span></span>'}
  <input type="number" inputmode="numeric" min="0" step="1" autocomplete="off" id="fd-${id}" name="${id}" aria-label="${title}, ${unit.startsWith('π')?'coefficient of pi, ':''}${stage==='volume'?'cubic':'square'} centimetres"><span>${unit}</span></div>`
 }
 function show(){
  const j=jobs[round],volume=stage==='volume'
  hinted=false
  const task=volume?'Tap the model or choose a tool. Enter both volumes, leaving π outside the box.':'Paint every exposed surface, even underneath. Tap the signs or the views to adjust the area.'
  get('.fd-work').innerHTML=`
   <h3 tabindex="-1" aria-describedby="fd-task">${volume?'Material left':'Paint needed'}</h3><p id="fd-task">${task}</p>
   ${volume?`<div class="fd-tools">${button('cut','Scoop out')}${button('stack','Build up')}</div>`:''}
   ${volume?row('block','Block','cm³')+row('piece',j.cone?'Cone':'Hemisphere','π cm³'):
    row('block','Block','cm²')+row('disc','Top disc','π cm²',true)+row('curve','Curved wall','π cm²',true)}
   <div class="fd-result"></div>
   <div class="fd-tools">${button('hint','Clue','textbtn')}${button('check',volume?'Cast it':'Paint it','gold')}</div>`
  draw()
 }
 function begin(){
  stage='volume';sign=0;disc=1;curve=-1
  const j=jobs[round]
  container.innerHTML=`<section class="fd"><h2 tabindex="-1" aria-describedby="fd-story">${round+1} / 3 · ${j.title}</h2>
   <p id="fd-story">${j.story}</p>
   <div class="fd-grid"><div><div class="fd-model"></div>
   <div class="fd-size">Block · ${j.w} × ${j.b} × ${j.h} cm</div><div class="fd-label"></div></div>
   <div><div class="fd-work"></div><div class="fd-note" role="status"></div></div></div></section>`
  show()
  if(round)focus(get('h2'))
 }
 function check(){
  const {w,b,h,r,depth,cone,sign:goal}=jobs[round]
  const piece=cone?r*r*depth/3:2*r**3/3
  const area=2*(w*b+w*h+b*h)
  const wall=cone?r*Math.hypot(r,depth):2*r*r
  const volume=w*b*h
  const pieceTip=cone?'Cone volume = πr²h ÷ 3. Use the 3 cm vertical depth.':'Half a sphere has volume 2πr³ ÷ 3. Enter just the number multiplying π.'
  if(stage==='volume'){
   if(!sign)return say('Try a tool. The centre slice shows what happens to the block.')
   if(sign!==goal)return say(goal<0?'A hollow takes material away. Scoop it out.':'The lid rises above the block. Build up this time.')
   if(number('block')!==volume)return say('Start with the whole block. Multiply '+w+' × '+b+' × '+h+' for its volume.')
   if(number('piece')!==piece)return say(pieceTip)
   stage='paint';show();focus(get('h3'))
   sound([392,523])
   return say('Cast! '+volume+' '+op(sign)+' '+piece+'π cm³ of solid. Now trace where the brush can reach.')
  }
  if(number('block')!==area)return say('Start with all six faces. The three pairs give 2 × ('+w+' × '+b+' + '+w+' × '+h+' + '+b+' × '+h+').')
  if(disc>0)return say('The pink disc was part of the original top. It is '+(goal<0?'gone from the opening.':'hidden under the dome.')+' Subtract it once.')
  if(number('disc')!==r*r)return say('Only the circular patch disappears. Its area is πr² with r = '+r+' cm. Keep the rest of the top.')
  if(curve<0)return say('The brush can reach the '+(goal<0?'inside of the hollow':'outside of the dome')+'. Add that curved area.')
  if(number('curve')!==wall)return say(cone?'The sloping wall uses πrℓ. Its slant height ℓ = √(4² + 3²) = 5 cm.':'The curved area of half a sphere is 2πr². Its flat base needs no paint.')
  stage='done';draw()
  const lesson=['The spoon fits. Removing solid exposed a new wall, so the paint area grew.','Same paint as the bowl! The dome adds material. Both shapes lose one flat disc and expose the same curved area.','A cone uses its vertical depth for volume and its slant height for paint. The soup is still here.'][round]
  get('.fd-work').innerHTML=`<h3>Ready for soup!</h3><p>Solid · ${volume} ${op(sign)} ${piece}π cm³</p><p>Paint · ${area} + ${wall-r*r}π cm²</p>${button('next',round===2?'Collect badge':'Next order','gold')}`
  focus(action('next'));sound([523,659,784]);say(lesson)
 }
 function handle(e){
  const id=e.target.closest('[data-fd]')?.dataset.fd||e.target.dataset.fdTap
  if(!id)return
  if(id==='next'){
   if(++round===jobs.length)return onComplete()
   return begin()
  }
  if(id==='check')return check()
  if(id==='hint'){
   const cone=jobs[round].cone
   if(hinted){
    if(stage==='volume')return say(cone?'Scoop out. The block is 120 × 7 = 840 cm³. The cone is 16 × 3 × π ÷ 3 = 16π cm³.':
     (round===0?'Scoop out.':'Build up.')+' The cube is 64 × 8 = 512 cm³. Half a sphere gives 2 × 27 × π ÷ 3 = 18π cm³.')
    return say(cone?'Start with 2 × 274 = 548 cm². Subtract 16π for the opening and add 20π for the sloping wall.':
     'Start with 6 × 64 = 384 cm². Subtract 9π for the disc and add 18π for the curved wall.')
   }
   hinted=true
   action('hint').textContent='Show steps'
   if(stage==='volume')return say('Block = length × width × height. '+(cone?'Cone = π × 4² × 3 ÷ 3.':'Hemisphere = 2 × π × 3³ ÷ 3.')+' The tool sets the sign.')
   return say((cone?'Block = 2 × (120 + 84 + 70). Disc = 16π. Cone wall = π × 4 × 5.':'Cube = 6 × 8². Disc = 9π. Hemisphere wall = 2 × 9π.')+' Subtract the disc and add the wall.')
  }
  if(id==='cut'||id==='stack')sign=id==='cut'?-1:1
  if(id==='disc')disc*=-1
  if(id==='curve')curve*=-1
  get('.fd-note').textContent=''
  draw()
  sound([id==='cut'?330:440])
 }
 function submit(e){
  if(e.key==='Enter'&&e.target.matches('input')){
   e.preventDefault()
   if(!e.repeat)check()
  }
 }
 container.addEventListener('click',handle)
 container.addEventListener('input',updateResult)
 container.addEventListener('keydown',submit)
 begin()
 return ()=>{
  container.removeEventListener('click',handle)
  container.removeEventListener('input',updateResult)
  container.removeEventListener('keydown',submit)
  container.replaceChildren()
 }
}
