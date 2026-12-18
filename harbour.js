// All geometry uses metres. The cable from (d,0) meets x²+y²=144 at x=144/d.
const radius=12
const rails=[10,12,13],posts=[11,12,15],reels=[15,-20,-15]
const x=u=>186+7*u,y=v=>124-7*v
const cream='#fff0c6',mint='#64f5db',gold='#ffcb58'
const at=(u,v)=>x(u)+' '+y(v)
const dot=(u,v,c=gold,r=5)=>`<circle cx="${x(u)}" cy="${y(v)}" r="${r}" fill="${c}" stroke="#102247" stroke-width="2"/>`
const label=(u,v,text,c=cream)=>`<text x="${x(u)}" y="${y(v)+5}" fill="${c}" font-size="17" stroke="#071934" stroke-width="4" paint-order="stroke" font-weight="950" text-anchor="middle">${text}</text>`
const line=(u,v,s,t,c,attrs='')=>`<line x1="${x(u)}" y1="${y(v)}" x2="${x(s)}" y2="${y(t)}" stroke="${c}" stroke-width="3" ${attrs}/>`
const button=(id,copy,cls='glass',attr='')=>`<button type="button" class="${cls}" data-hb="${id}" ${attr}>${copy}</button>`
const dashed='stroke-dasharray="5 5"'
const lake=`<rect width="360" height="248" rx="18" fill="#0a2243"/>
 <defs><radialGradient id="hb-water"><stop stop-color="#124570"/><stop offset="1" stop-color="#09758a"/></radialGradient></defs>
 ${Array.from({length:45},(_,i)=>{
 const u=i*91%342+9,v=i*39%229+10
 return Math.hypot(u-186,v-124)>110?`<path d="M${u} ${v}l-6 7h3l-6 8h18l-6-8h3Z" fill="#1c4c62"/>`:''
 }).join('')}
 <circle cx="186" cy="124" r="92" stroke="#3e696c" stroke-width="6" fill="#b59b6a"/>
 <circle class="hb-lake" cx="186" cy="124" r="84" stroke="#a3f6f5" stroke-width="2" fill="url(#hb-water)"/>
 ${Array.from({length:17},(_,i)=>`<path d="M${148+62*Math.sin(i*4.1)} ${128+47*Math.cos(i*2.2)}q5 3 10 0t10 0" transform="translate(27 0)" stroke="#66dada" stroke-width="2" fill="none" opacity=".35"/>`).join('')}
 <g transform="translate(147 149)"><g class="hb-duck"><ellipse rx="13" ry="7" fill="#f8af34"/><circle cx="6" cy="-9" r="8" fill="#ffe47e"/><path d="M11-10h9l-9 5" fill="#ff8644"/><circle cx="8" cy="-11" r="1.6" fill="#0b2546"/><path d="M-9-3q9-4 13 1-5 8-13-1" fill="#ffe681"/></g></g>`
const contacts=d=>{
 const a=radius*radius/d,b=Math.sqrt(radius*radius-a*a)
 return [[a,b],[a,-b]]
}
function rail(h,reveal){
 const crossing=radius*radius-h*h
 const hits=crossing<0?[]:crossing===0?[0]:[Math.sqrt(crossing),-Math.sqrt(crossing)]
 return line(0,0,0,h,mint,dashed)+label(-5,h/2,h+' m',mint)+
  line(-22,h,20,h,gold)+`<path d="M${at(-21,h+1)}l-8 7 8 7M${at(19,h+1)}l8 7-8 7" stroke="${gold}" fill="none" stroke-width="3"/>`+
  (reveal?hits.map(n=>dot(n,h,cream,6)).join('')+(h===12?`<path d="M${at(0,10)}h14v-14" fill="none" stroke="${mint}" stroke-width="2"/>`:''):'')
}
function cables(d,cut){
 const actual=Math.sqrt(d*d-radius*radius)
 return contacts(d).map(([a,b])=>{
  const k=Math.min(cut??actual,actual)/actual
  const m=d+k*(a-d),n=k*b
  // A square in the corner formed by the radius and cable.
  const ex=-a/7,ey=-b/7,fx=1.7*(d-a)/actual,fy=-1.7*b/actual
  return line(0,0,a,b,mint)+line(d,0,a,b,'#aac4df',dashed)+line(d,0,m,n,gold,'class="hb-cable"')+
   `<path d="M${at(a+ex,b+ey)}L${at(a+ex+fx,b+ey+fy)}L${at(a+fx,b+fy)}" fill="none" stroke="${cream}" stroke-width="2"/>`+
   dot(a,b,cream)+(k<1?dot(m,n,'#ff917c'):cut>actual?`<circle cx="${x(a)}" cy="${y(b)}" r="11" fill="none" stroke="${gold}" stroke-width="3"/>`:'')
 }).join('')
}
const pins={A:contacts(15)[0],B:contacts(15)[1],C:[0,12],D:[12,0]}
function plotPost(d,reveal,cut){
 const name=d>0?'P':'Q'
 let shape=line(0,0,d,0,cream,dashed)
 if(reveal){
  if(Math.abs(d)>radius)shape+=cables(d,cut)
  else if(d===radius)shape+=line(d,16,d,-16,gold)+`<path d="M${at(10,0)}v-14h14" fill="none" stroke="${mint}" stroke-width="2"/>`
 }
 return shape+dot(d,0,gold,7)+label(d+(d>0?3:-3),0,name,gold)
}
const titles=['Keep the sandwiches dry','Move the winch','Two handles for one basket','One size fits all?']
const railNotes=[
 'A secant crosses twice. The rail passes closer to the centre than the radius. Biscuit’s sandwiches are now soup.',
 'One contact makes a tangent. The radius to that contact meets the rail at 90°. Dry lunch!',
 'The line misses. Even its nearest point is farther than 12 m from the centre.'
]
const postNotes=[
 'P is inside the lake. Every line through P cuts the shore twice. No tangent can pass through P.',
 'One tangent through a point on the shore. It is perpendicular to OP. A cable of length zero could never show its direction.',
 'Two different tangents pass through an outside point. Each touches the lake just once.'
]
export function mount(container,onComplete,visit=0,sound=()=>{}){
 let chapter=0,trial=0,mode='count',pinsChosen=new Set(),middle=0
 const get=s=>container.querySelector(s)
 const active=id=>get('[data-hb="'+id+'"]')
 function focus(node){
  node.focus({preventScroll:true})
  node.scrollIntoView({block:'nearest'})
 }
 function say(message){
  const note=get('.hb-status')
  note.textContent=message
  if(note.getBoundingClientRect().bottom>innerHeight)note.scrollIntoView({block:'nearest'})
 }
 function draw(shape){
  get('.hb-layer').innerHTML=shape+dot(0,0,mint)+label(-1,-2.5,'O')
 }
 function desk(prompt,controls,note=''){
  get('.hb-task').textContent=prompt
  get('.hb-actions').innerHTML=controls
  get('.hb-status').textContent=note
 }
 function finish(copy){
  mode='next'
  desk(copy,button('next',chapter===3?'Collect badge':'Continue','gold'))
  if(chapter<2&&trial===2){
   const start=chapter?15:13
   get('.hb-actions').insertAdjacentHTML('afterbegin',`<label class="hb-explore">Slide the ${chapter?'post':'rail'} · <output></output>
    <input type="range" min="6" max="${chapter?20:15}" value="${start}" aria-label="Distance from O in metres"></label>`)
   const slider=get('.hb-explore input')
   slider.oninput=()=>{
    const n=Number(slider.value)
    draw(chapter?plotPost(n,true):rail(n,true))
    const count=1+(chapter?1:-1)*Math.sign(n-radius)
    get('.hb-task').textContent=(chapter?postNotes:railNotes)[1+Math.sign(n-radius)]
    const reading=n+' m · '+count+' '+(chapter?'tangent':'contact')+(count===1?'':'s')
    get('output').textContent=reading
    slider.setAttribute('aria-valuetext',reading)
   }
   slider.oninput()
   focus(slider);sound([523,659,784]);return
  }
  focus(active('next'));sound([523,659,784])
 }
 function start(){
  get('h2').textContent=(chapter+1)+' / 4 · '+titles[chapter]
  if(chapter<2){
   mode='count'
   const v=(chapter?posts:rails)[trial]
   const task=chapter?'Post P is '+v+' m from O. How many different tangent lines can pass through P?':'A straight rail passes '+v+' m from O at its nearest point. How many places meet the shore?'
   draw(chapter?plotPost(v,false):rail(v,false))
   desk(task,[0,1,2].map(n=>button('count'+n,n)).join(''))
  }else if(chapter===2){
   mode='mid'
   draw(plotPost(15,false))
   desk('OP is 15 m. Set a compass at the midpoint of OP. How far from O?', [6,7.5,12].map(n=>button('mid'+n,n+' m')).join(''))
  }else{
   mode='reel'
   draw(plotPost(15,true))
   measure()
  }
  if(chapter||trial)focus(get('.hb-task'))
 }
 function pinsView(){
  let shape=plotPost(15,false)+`<circle cx="${x(middle)}" cy="124" r="${7*middle}" fill="none" stroke="${mint}" stroke-width="2.5" stroke-dasharray="6 4"/>`+dot(middle,0,mint)
  for(const [id,[a,b]] of Object.entries(pins)){
   const hit=pinsChosen.has(id)
   if(hit)shape+=line(15,0,a,b,gold)
   shape+=`<g data-mark="${id}" class="hb-mark">${dot(a,b,hit?gold:cream,hit?8:6)}${label(a+(id==='C'?0:2),b+(id==='B'?-2.5:2.5),id,hit?gold:cream)}<circle cx="${x(a)}" cy="${y(b)}" r="15" fill="transparent"/></g>`
   active('pin'+id).setAttribute('aria-pressed',String(hit))
  }
  draw(shape)
 }
 function measure(note=''){
  const d=reels[trial],name=d>0?'P':'Q'
  const question=['Cut one cable from P.','The duck wants the same reel for the other side. Cut one cable from Q.','Q moves closer to the shore. Cut one last cable.'][trial]
  desk(question+' O'+name+' = '+Math.abs(d)+' m.',[9,12,16].map(n=>button('len'+n,n+' m')).join('')+button('hint','Clue','textbtn'),note)
  if(trial)get('.hb-layer').insertAdjacentHTML('beforeend',dot(d,0,'#ff9690',7)+label(d,3,'New Q','#ffbcb5'))
 }
 function handle(e){
  const marker=e.target.closest('[data-mark]')
  const id=marker?'pin'+marker.dataset.mark:e.target.closest('[data-hb]')?.dataset.hb
  if(!id)return
  if(id==='next'){
   if(chapter===3){onComplete();return}
   if(chapter>=2||++trial===3){chapter++;trial=0}
   start();return
  }
  if(id==='hint')return say('The radius meets the cable at 90°. Subtract 12² from the squared distance to O, then take the square root.')
  if(mode==='count'){
   const v=(chapter?posts:rails)[trial]
   const correct=1+(chapter?1:-1)*Math.sign(v-radius)
   if(Number(id.slice(5))!==correct){
    say(chapter?'A tangent only touches. Is the post inside, on or outside the lake? Count the possible lines through it.':'Compare '+v+' m with the radius of 12 m. A line passing through the water crosses the shore on both sides.')
    return
   }
   draw(chapter?plotPost(v,true):rail(v,true))
   finish((chapter?postNotes:railNotes)[trial]);return
  }
  if(mode==='mid'){
   middle=Number(id.slice(3))
   if(middle!==7.5){
    draw(plotPost(15,false)+dot(middle,0,mint))
    say('The two pieces of OP must match. This leaves '+middle+' m on one side and '+(15-middle)+' m on the other.');return
   }
   mode='pins'
   desk('Pin both intersections of the dashed circle and shore. Try the letters or tap the map.',
    Object.entries(pins).map(([id,[a,b]])=>button('pin'+id,id,'glass','aria-label="'+id+' on the shore, '+Number(Math.hypot(a-middle,b).toFixed(2))+' metres from compass centre"')).join('')+button('check','Attach','gold'),
    'A is above OP and B below. C is at the top of the shore and D is nearest P.')
   pinsView();focus(get('.hb-task'));return
  }
  if(mode==='pins'){
   if(id.startsWith('pin')){
    const key=id.slice(3)
    if(pinsChosen.has(key))pinsChosen.delete(key)
    else pinsChosen.add(key)
    pinsView()
    get('.hb-status').textContent='Pins · '+([...pinsChosen].join(', ')||'None');return
   }
   if(pinsChosen.size!==2||!pinsChosen.has('A')||!pinsChosen.has('B'))return say('Pick exactly two points. Each must be 12 m from O and 7.5 m from the compass centre.')
   mode='proof'
   draw(plotPost(15,true)+label(11,10,'A')+label(11,-10,'B'))
   desk('Both angles at contact are 90° because OP is a diameter of the dashed circle. Why are the two cables equal?',
    button('rhs','Right triangles share OP and have equal radii')+button('all','All tangents to a lake are equal'))
   focus(get('.hb-task'));return
  }
  if(mode==='proof'){
   if(id!=='rhs')return say('Try moving the post farther away. The lake would stay the same size. Would the cable still reach?')
   return finish('OP is the common hypotenuse. OA and OB are radii of one circle. By RHS congruence, PA = PB.')
  }
  if(mode==='reel'){
   const d=reels[trial],cut=Number(id.slice(3)),need=Math.sqrt(d*d-radius*radius)
   draw(plotPost(d,true,cut))
   if(cut!==need)return say('That reel is '+Math.abs(cut-need)+' m '+(cut<need?'short. The dashed part is missing.':'too long. The extra cable coils at the bank.'))
   if(trial===2)return finish('At 15 m from O both posts need 9 m cables. Equal tangent lengths from one post are guaranteed. For different posts, check how far each is from the centre.')
   const note='√('+Math.abs(d)+'² − 12²) = '+need+' m. Both cables from this post match.'
   trial++;measure(note);focus(get('.hb-task'))
  }
 }
 container.innerHTML=`<section class="hb"><h2 tabindex="-1"></h2><p class="hb-scale">Mirror Lake · Centre O · Radius 12 m</p>
 <div class="hb-layout"><svg viewBox="0 0 360 248" aria-hidden="true">${lake}<g class="hb-layer"></g></svg>
 <div><p class="hb-task" tabindex="-1"></p><div class="hb-actions"></div><div class="hb-status" role="status"></div></div></div></section>`
 container.addEventListener('click',handle)
 start()
 return ()=>{container.removeEventListener('click',handle);container.replaceChildren()}
}
