// Exact labels are paired with real distances. The track and mast use one scale.
const r=Math.sqrt(3),q=Math.sqrt(2)
const measures={
 '4√3':4*r,'12/√3':12/r,'12√3':12*r,'6√3':6*r,'18/√3':18/r,
 '7√3':7*r,'8√3':8*r,'10√2':10*q,'10√3':10*r,
 '10√3 − 10':10*r-10,'10(√3 − 1)':10*(r-1),'10√3 + 10':10*r+10
}
const length=s=>measures[s]??Number(s)
const step=(key,prompt,options,answer,hint)=>({key,prompt,options,answer,hint})
const orders=[
 {title:'A very tall hat',
  task:'The duck’s hat light is 2 m above the track. A camera 14 m up sees it at 60° depression to the right.',
  map:[52,10],
  jobs:[
   step('drop','How far down from the camera to the light?',['10','12','14','8'],12,'Subtract the 2 m hat height from the camera’s 14 m.'),
   step('run','Place the duck. How far along the track from the mast?',['12√3','4√3','12','12/√3'],4*r,'The drop is 12 m. Divide it by tan 60° = √3 to get the horizontal run.')
  ],
  end:'The drop is 14 − 2 = 12 m. The duck stands 12/√3 = 4√3 m away. He would like the height of his hat kept confidential.'},
 {title:'Runaway lunchboxes',
  task:'A lookout 7√3 m up sees two lunchboxes on the track to the left. A is at 30° depression and B is at 60°.',
  map:[260,10],
  jobs:[
   step('far','Place A. How far left of the mast is it?',['7','14','7√3','21'],21,'A shallower beam reaches farther. Divide 7√3 by tan 30° = 1/√3.'),
   step('near','Place B. How far left of the mast is it?',['7','14','7√3','16'],7,'Same height, steeper angle. Use tan 60° = √3.'),
   step('tape','Pull the tape from A to B. What is the gap?',['7','28','14','21'],14,'Both are on the left. Measure only the part between the two lunchboxes.')
  ],
  end:'The runs are 21 m and 7 m on the same side. The gap is 21 − 7 = 14 m. Biscuit has already covered half of it at a sprint.'},
 {title:'Duelling whistles',
  task:'Two whistles are 24 m apart. A mast stands between them. Its top is at 30° elevation from the left whistle and 60° from the right.',
  map:[36,12],
  jobs:[
   step('left','Slide the mast. How far from the left whistle?',['6','12','18','16'],18,'For right run x the height is x√3. The left run is x√3 ÷ (1/√3) = 3x. So 3x + x = 24.'),
   step('height','Raise the camera. How tall is the mast?',['6','8√3','6√3','18/√3'],6*r,'The right run is 6 m. Multiply it by tan 60° or use 18 × tan 30° from the left.')
  ],
  end:'The two runs add to 24 m. They are 18 m and 6 m. Both give the same height, 18/√3 = 6√3 m. Both whistles insist on a solo.'},
 {title:'Ribbon for the finish',
  task:'A red flag A is 10√2 m from the camera along a 45° downward sight line. Blue flag B is at 30° depression. Both stand on the track to the right.',
  map:[32,8],
  jobs:[
   step('red','Set A. How far along the track from the mast?',['10√2','10','5','10√3'],10,'The 45° triangle has equal legs. Divide the sloping length by √2.'),
   step('blue','Set B. How far along the track from the mast?',['10√3','5','10√2','7'],10*r,'The camera is 10 m high. For B divide that height by tan 30° = 1/√3.'),
   step('ribbon','Unroll the ribbon from A to B. What length fits?',['10√3 + 10','10(√3 − 1)','10√3 − 10','10√2'],10*r-10,'Measure the difference between the runs. Both markers lie on the same side.')
  ],
  end:'The sloping 10√2 m gives a height and a run of 10 m each. The blue run is 10√3 m. The ribbon spans 10√3 − 10 = 10(√3 − 1) m.'}
]
const close=(a,b)=>Math.abs(a-b)<1e-8
const mint='#71f2d4',gold='#ffcf65',cream='#ffefc6'
const dot=(x,y,c,r=5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#042443" stroke-width="2"/>`
const label=(x,y,t,c=cream)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="17" font-weight="950" fill="${c}" stroke="#0c2344" stroke-width="4" paint-order="stroke">${t}</text>`
const line=(a,b,c,d,ink,attrs='')=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${ink}" stroke-width="2.6" ${attrs}/>`
const track=180
const scenery=`<defs><linearGradient id="survey-sky" x2="0" y2="1"><stop stop-color="#071732"/><stop offset="1" stop-color="#34598a"/></linearGradient></defs>
 <rect width="360" height="236" rx="18" fill="url(#survey-sky)"/>
 ${Array.from({length:45},(_,i)=>`<circle cx="${12+(i*43)%337}" cy="${9+(i*i*17)%143}" r="${i%3===1?1.3:.8}" fill="#bbdcff" opacity=".58"/>`).join('')}
 <path d="M0 114 55 87 119 143 197 72 298 150 360 86V190H0Z" fill="#163964"/>
 <path d="M161 105 197 72 232 99 203 89 197 94 187 91Z" fill="#6287a1"/>
 <path d="M0 163 37 132 97 167 167 126 242 152 287 118 360 152V190H0Z" fill="#0b2549"/>
 <path d="M0 180h360v56H0" fill="#071934"/>
 <path d="M0 180h360" stroke="#b0ccde" stroke-width="3"/><path d="M0 186h360" stroke="#7a6357" stroke-width="6" stroke-dasharray="4 9"/>`
function marker(i,n,x,y){
 const ink=n?'#83c6ff':'#ff8b71'
 if(i===0)return `<g transform="translate(${x} ${y})"><ellipse cy="16" rx="13" ry="6" fill="#ffca51"/><circle cy="9" r="8" fill="#ffe081"/><path d="m-5 9-10 3 10 1" fill="#ff8838"/><circle cx="-3" cy="7" r="1.8"/><path d="M-9 4H9L4-2h-8Z" fill="#c55047"/></g>`
 if(i===1)return `<g transform="translate(${x} ${y})"><rect x="-10" y="-14" width="20" height="14" rx="3" fill="${ink}"/><path d="M-4-13v-5h8v5M-10-8h20" stroke="#fff4c8" stroke-width="2" fill="none"/></g>`
 if(i===2)return `<g transform="translate(${x} ${y})"><circle cy="-6" r="9" fill="${ink}"/><path d="M-6-11h-13v6h13" fill="${ink}"/></g>`
 return `<path d="M${x} ${y}v-25l16 6-16 6" fill="${ink}" stroke="${ink}" stroke-width="2.3"/>`
}
// Coordinates in metres. Angle readouts always describe the current preview.
function model(i,v,vertical){
 switch(i){
  case 0:return {top:[0,14],points:[[vertical?12*r:v.run,2]],tape:[0,vertical?12*r:v.run]}
  case 1:return {top:[0,7*r],points:[[-v.far,0],[-v.near,0]],tape:[-v.far,-v.far+v.tape]}
  case 2:return {top:[v.left,v.height],points:[[0,0],[24,0]],tape:[0,24]}
  case 3:return {top:[0,10],points:[[v.red,0],[v.blue,0]],tape:[v.red,v.red+v.ribbon]}
 }
}
function pointFor(i,key,z,v){
 const [offset,scale]=orders[i].map
 const x=u=>offset+u*scale
 switch(key){
  case 'drop':return [x(0),track-(14-z)*scale]
  case 'run':case 'red':case 'blue':case 'left':return [x(z),track]
  case 'near':case 'far':return [x(-z),track]
  case 'height':return [x(v.left),track-z*scale]
  case 'tape':return [x(-v.far+z),219]
  case 'ribbon':return [x(v.red+z),219]
 }
}
function plot(i,key,v,vertical,finished){
 const {top,points,tape}=model(i,key==='left'?{...v,height:v.left/r}:v,vertical)
 const [offset,scale]=orders[i].map
 const X=u=>offset+scale*u,Y=u=>track-scale*u
 const [mx,my]=[X(top[0]),Y(top[1])]
 const active=['near','blue'].includes(key)?1:0
 let html=`<path d="M${mx-9} 180L${mx-3} ${my}h6L${mx+9} 180Z" fill="#f8a750" stroke="#ffcd76" stroke-width="2"/>`
 for(let h=my+15;h<track-4;h+=15)html+=line(mx-5,h,mx+5,h-6,'#93514c')
 if(i!==2)html+=line(mx,my,i===1?14:345,my,'#d5eaff','stroke-dasharray="6 5"')
 if(i===0){
  const level=Y(14-v.drop)
  html+=line(mx,level,X(points[0][0]),level,mint,'stroke-dasharray="4 4"')
  if(key==='drop')html+=line(mx-20,my,mx-20,level,mint)+line(mx-26,my,mx-14,my,mint)+line(mx-26,level,mx-14,level,mint)
 }
 const angleText=[]
 points.forEach(([u,w],j)=>{
  const px=X(u),py=Y(w),ink=j?'#87caff':gold
  const [ax,ay,bx,by]=i===2?[px,py,mx,my]:[mx,my,px,py]
  const sign=Math.sign(bx-ax),theta=Math.atan2(by-ay,Math.abs(bx-ax)),rad=j===0?38:27
  angleText.push((points.length===1?'':(j?'B ':'A '))+Number((Math.abs(theta)*180/Math.PI).toFixed(1))+'°')
  html+=line(ax,ay,bx,by,ink,`class="survey-ray" ${j===1?'stroke-dasharray="7 3"':''}`)
  if(active===j||finished||i===2){
   const arcStart=vertical?Math.PI/2:0
   const sx=ax+sign*rad*Math.cos(arcStart),sy=ay+rad*Math.sin(arcStart)
   const ex=ax+sign*rad*Math.cos(theta),ey=ay+rad*Math.sin(theta)
   html+=`<path d="M${sx} ${sy}A${rad} ${rad} 0 0 ${sign*(theta-arcStart)>0?1:0} ${ex} ${ey}" stroke="${ink}" fill="none" stroke-width="3"/>`
  }
  html+=marker(i,j,px,py)+dot(px,py,ink)
  if(points.length>1)html+=label(px,track+23,j?'B':'A',ink)
 })
 html+=`<rect x="${mx-13}" y="${my-10}" width="26" height="20" rx="5" fill="#0d4662" stroke="${mint}" stroke-width="2"/>`+dot(mx,my,mint,6)
 if(vertical)html+=line(mx,my+12,mx,my+64,'#ff957a','stroke-dasharray="4 3"')
 const measuring=['tape','ribbon','run','left','height'].includes(key)||finished
 if(measuring){
  const a=X(tape[0]),b=X(tape[1])
  html+=line(a,219,b,219,mint,finished?'class="survey-tape"':'')+line(a,212,a,226,mint)+line(b,212,b,226,mint)
  if(i===2)html+=label((a+b)/2,209,'24 m',mint)
 }
 if(key){
  const [hx,hy]=pointFor(i,key,v[key],v)
  html+=`<circle cx="${hx}" cy="${hy}" r="12" fill="#66fddd22" stroke="${mint}" stroke-width="3" class="survey-ring"/>`
 }
 return {html,angles:angleText.join(' · ')}
}

const button=(action,copy,cls='glass',extra='')=>`<button type="button" class="${cls}" data-survey="${action}" ${extra}>${copy}</button>`
export function mount(container,onComplete,visit=0,sound=()=>{}){
 let i=0,index=-1,vertical=false,choice=-1,v,drag=null
 const get=s=>container.querySelector(s)
 const current=()=>orders[i].jobs[index]
 const done=()=>index===orders[i].jobs.length
 const focus=el=>{el.focus({preventScroll:true});el.scrollIntoView({block:'nearest'})}
 function tell(copy){
  const node=get('.survey-status')
  node.textContent=copy
  if(copy&&node.getBoundingClientRect().bottom>innerHeight)node.scrollIntoView({block:'nearest'})
 }
 function draw(){
  const graph=plot(i,current()?.key,v,vertical,done())
  get('.survey-art').innerHTML=graph.html
  get('.survey-readout').textContent=(done()?'Aligned':index<0?'Below horizontal':'Preview')+' · '+graph.angles
 }
 function show(){
  const job=current()
  const question=get('.survey-question')
  const controls=get('.survey-controls')
  const brief=orders[i]
  choice=-1;drag=null;vertical=false
  tell('')
  if(index<0){
   question.textContent='Where do you start measuring the angle of depression?'
   controls.innerHTML=`<div class="survey-options">${button('vertical','↓ Vertical')}${button('horizontal','→ Horizontal')}</div>`
  }else if(done()){
   question.textContent=brief.end
   controls.innerHTML=button('next',i===3?'Collect badge':'Next order','gold')
  }else{
   question.textContent=job.prompt
   controls.innerHTML=`<div class="survey-unit">Drag ${['drop','height'].includes(job.key)?'↕':'↔'} or choose metres below.</div>
   <div class="survey-options">${job.options.map((option,k)=>button('set'+k,option,'glass','aria-pressed="false"')).join('')}</div>
   <div class="survey-row">${button('hint','Clue','textbtn')}${button('check','Check','gold')}</div>`
  }
  const svg=get('svg')
  svg.classList.toggle('survey-edit',!!job)
  svg.classList.toggle('survey-up',['drop','height'].includes(job?.key))
  draw()
 }
 function start(){
  const order=orders[i]
  index=i?0:-1
  v=[{drop:12,run:4*r},{far:16,near:5,tape:8},{left:12,height:9},{red:8,blue:19,ribbon:4}][i]
  container.innerHTML=`<section class="survey"><h2 tabindex="-1" aria-describedby="survey-task">${i+1} / 4 · ${order.title}</h2>
   <p id="survey-task">${order.task}</p>
   <div class="survey-layout"><div>
    <svg viewBox="0 0 360 236" aria-hidden="true">${scenery}<g class="survey-art"></g></svg>
    <div class="survey-readout"></div><div class="survey-saved"></div>
   </div><div><p class="survey-question" tabindex="-1"></p>
    <div class="survey-controls"></div><div class="survey-status" role="status"></div>
   </div></div></section>`
  show()
  const svg=get('svg')
  const move=e=>{
   if(drag!==e.pointerId||!current())return
   const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse())
   const job=current()
   const axis=svg.classList.contains('survey-up')?1:0
   const distance=job.options.map(option=>Math.abs(pointFor(i,job.key,length(option),v)[axis]-(axis?p.y:p.x)))
   choose(distance.indexOf(Math.min(...distance)))
  }
  svg.onpointerdown=e=>{
   if(!current()||!e.isPrimary||e.button!==0)return
   drag=e.pointerId
   svg.setPointerCapture(drag)
   move(e)
  }
  svg.onpointermove=move
  svg.onlostpointercapture=()=>{drag=null}
  if(i)focus(get('h2'))
 }
 function choose(k){
  choice=k
  const job=current()
  v[job.key]=length(job.options[k])
  container.querySelectorAll('.survey-options button').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===k)))
  draw()
  get('.survey-status').textContent=job.options[k]+' m · '+get('.survey-readout').textContent
 }
 function handle(e){
  const op=e.target.closest('[data-survey]')?.dataset.survey
  if(!op)return
  const job=current()
  if(op==='vertical'){
   vertical=true;draw()
   tell('Starting from vertical sends the beam just 30° below level. Start at the horizon for a 60° depression.')
  }else if(op==='horizontal'){
   index=0;v.drop=10
   get('.survey-saved').textContent='Reference · Horizontal'
   show();focus(get('.survey-question'))
  }else if(op==='next'){
   if(++i===orders.length){onComplete();return}
   start()
  }else if(op==='hint')tell(job.hint)
  else if(op.startsWith('set'))choose(Number(op.slice(3)))
  else if(op==='check'){
   if(choice<0)return tell('Move the ring or select a distance first.')
   const guess=v[job.key]
   if(!close(guess,job.answer)){
    if(job.key==='red'&&close(guess,10*q))return tell('10√2 m is along the sloping sight line. The distance on the ground must be shorter.')
    if(job.key==='tape'&&guess===28)return tell('The tape has crossed the mast. Both boxes are on the left. Stop the tape at B.')
    if(job.key==='left'&&guess===6)return tell('The shallower angle needs the longer run. Try swapping the two sides.')
    if(job.key==='run'&&close(guess,12*r))return tell('That gives 30° below the horizontal. Make the beam steeper by bringing the hat closer.')
    return tell(job.hint)
   }
   const saved=get('.survey-saved')
   if(!index)saved.textContent=''
   const names={drop:'Drop',run:'Run',far:'A',near:'B',tape:'Gap',left:'Left run',height:'Height',red:'A',blue:'B',ribbon:'Ribbon'}
   saved.textContent+=(index?' · ':'')+names[job.key]+' '+job.options[choice]+' m'
   index++
   if(job.key==='left')v.height=v.left/r
   show()
   sound(done()?[440,554,659]:[523,659])
   focus(get('.survey-question'))
  }
 }
 container.addEventListener('click',handle)
 start()
 return ()=>{container.removeEventListener('click',handle);container.replaceChildren()}
}
