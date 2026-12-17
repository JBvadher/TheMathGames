// The sign fitter uses a single coordinate model for the drawing and the fit check.
// For SSS use AB, AC, BC. For SAS use AB, AC, angle A. For AA use A, B, AB.
export const jobs=[
 {name:'The bent corner',kind:'SSS',base:[3,4,5],piece:[6,8,9],slot:2,range:[5,12],angle:0,
  line:'“It’s twice as big,” says Biscuit. “I checked two whole sides.” Repair the third side.',
  hint:'6 ÷ 3 and 8 ÷ 4 both give 2. Double the last length as well.',
  lesson:'All three side ratios must agree. The original 9 cm side made the sign a little too narrow.'},
 {name:'Mirror platform',kind:'AA',base:[40,65,6],piece:[40,50,8],slot:1,range:[35,95],step:5,angle:-12,mirror:true,
  line:'The station put its sign up backwards. Match a second angle while keeping the first one fixed.',
  hint:'P and A already match at 40°. Turn Q until it equals B. Reflection keeps angles unchanged.',
  lesson:'Two matching angles force the third to match because the angles add to 180°. One match alone was too little.'},
 {name:'The loose hinge',kind:'SAS',base:[5,4,60],piece:[10,8,85],slot:2,range:[30,100],step:5,angle:20,
  line:'Two arms are twice as long. Turn the hinge between them until the warning sign has the right shape.',
  hint:'The arms meet at P. Match the included angle there to the 60° angle at A.',
  lesson:'Two proportional side pairs enclose the same angle. The angle has to be between the sides you compared.'},
 {name:'The parcel mix-up',kind:'SSS',base:[5,7,8],piece:[5,6,8],slot:1,range:[4,11],angle:125,mirror:true,
  line:'This sign came in a box marked “exact copy”. It must fit the original frame without resizing.',
  hint:'Two ratios are 5 ÷ 5 and 8 ÷ 8. The third ratio should also be 1.',
  lesson:'At scale 1 the triangles are congruent as well as similar. Turning or reflecting a sign does not stretch it.'},
 {name:'Last train to Shimla',kind:'SAS',base:[6,4,45],piece:[9,8,45],slot:1,range:[3,10],angle:-42,mirror:true,
  line:'The station needs a larger sign for the last train. Biscuit has lost the scale factor. Recover it from the fixed arms.',
  hint:'PQ ÷ AB = 9 ÷ 6 = 1.5. Apply this scale to AC. The included angles already match.',
  lesson:'9 ÷ 6 and 6 ÷ 4 both give a scale of 1.5. The 45° angle between the arms stays the same.'}
]
const rad=Math.PI/180
export function corners(kind,[first,second,third]){
 let base=first,arm=second,alpha=third*rad
 if(kind==='SSS')alpha=Math.acos((first**2+second**2-third**2)/(2*first*second))
 if(kind==='AA'){
  alpha=first*rad
  base=third
  arm=base*Math.sin(second*rad)/Math.sin((180-first-second)*rad)
 }
 return [[0,0],[base,0],[arm*Math.cos(alpha),-arm*Math.sin(alpha)]]
}
const distances=p=>[0,1,2].map(i=>Math.hypot(p[i][0]-p[(i+1)%3][0],p[i][1]-p[(i+1)%3][1]))
export function fit(job,value){
 const part=[...job.piece];part[job.slot]=value
 const a=distances(corners(job.kind,job.base)),b=distances(corners(job.kind,part))
 const scale=b[0]/a[0]
 return b.every((n,i)=>Math.abs(n-scale*a[i])<1e-7)
}
function measurements(kind,v,reference){
 const [a,b,c]=reference?'ABC':'PQR'
 if(kind==='AA')return [a+' '+v[0]+'°',b+' '+v[1]+'°']
 const sides=[a+b+' '+v[0],a+c+' '+v[1]]
 return [...sides,kind==='SSS'?b+c+' '+v[2]:a+' '+v[2]+'°']
}
const [gold,mint]=['#ffcc60','#66edd0']
function place(points,scale,offset,turn,flip){
 const cx=points.reduce((s,v)=>s+v[0],0)/3,cy=points.reduce((s,v)=>s+v[1],0)/3,t=turn*rad
 return points.map(([x,y])=>{
  const dx=(x-cx)*scale*(flip?-1:1),dy=(y-cy)*scale
  return [offset+dx*Math.cos(t)-dy*Math.sin(t),100+dx*Math.sin(t)+dy*Math.cos(t)]
 })
}
function plate(points,labels,color){
 const badge=points.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="12" stroke="${color}" stroke-width="2" fill="#081a35"/>
  <text x="${x}" y="${y+5}" fill="${color}" font-size="15" text-anchor="middle" font-weight="900">${labels[i]}</text>`).join('')
 return `<polygon points="${points.join(' ')}" stroke="${color}" stroke-width="5" stroke-linejoin="round" fill="${color}" fill-opacity=".15"/>
 <g>${badge}</g>`
}
function art(job,part,aligned){
 // Use one physical scale for both signs. The frame stays fixed while the arm moves.
 const A=corners(job.kind,job.base)
 const variants=[]
 for(let n=job.range[0];n<=job.range[1];n+=job.step||1){
  const cfg=[...job.piece];cfg[job.slot]=n
  variants.push(corners(job.kind,cfg))
 }
 const radius=Math.max(...[A,...variants].flatMap(p=>place(p,1,0,0,false).map(([x,y])=>Math.hypot(x,y-100))))
 const unit=77/radius
 const B=corners(job.kind,part)
 const left=place(A,unit,99,0,false),right=place(B,unit,299,aligned?0:job.angle,aligned?false:job.mirror)
 return `<svg aria-hidden="true" viewBox="0 0 398 198">
  <defs><pattern id="sign-holes" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="1.35" fill="#244568"/></pattern></defs>
  <rect width="398" height="198" fill="url(#sign-holes)"/>
  <path d="M199 10V188" stroke="#406283" stroke-dasharray="4 5"/>
  ${plate(left,'ABC',gold)}${plate(right,'PQR',mint)}
  </svg>`
}
const reason={
 AA:'AA needs two pairs of equal angles.',
 SSS:'SSS needs the same scale for all three pairs of sides.',
 SAS:'SAS needs two proportional side pairs and equal angles between them.'
}
export function mount(container,onComplete){
 let index=0,value=jobs[0].piece[jobs[0].slot],aligned=false,won=false,msg=''
 const button=(op,label,cls='glass')=>`<button class="${cls}" data-sign="${op}">${label}</button>`
 function paint(focus){
  const j=jobs[index],piece=j.piece.slice()
  piece[j.slot]=value
  const legend=container.querySelector('details')?.open&&!won
  const angle=j.kind==='AA'||(j.kind==='SAS'&&j.slot===2)
  const unit=angle?'°':' cm'
  const A=measurements(j.kind,j.base,true),B=measurements(j.kind,piece,false)
  const field=B[j.slot].split(' ')[0]
  const turn=j.mirror||j.angle
  const read=(list,edit)=>list.map((v,i)=>edit&&i===j.slot?'<mark>'+v+'</mark>':'<span>'+v+'</span>').join('')
  container.innerHTML=`<section class="sg">
   <div class="caps">Sign ${index+1} / ${jobs.length} · ${j.name}</div>
   <p>${j.line}</p>
   <div class="sg-board">${won?'<span class="sg-stamp">'+j.kind+' ✓</span>':''}
    <div class="sg-head"><b>Original</b><b>Your sign</b></div>
    ${art(j,piece,aligned)}
    <div class="sg-tags"><div>${read(A,false)}</div><div>${read(B,true)}</div></div>
   </div>
   <small>Lengths in cm · A ↔ P, B ↔ Q, C ↔ R</small>
   ${won?'':`<div class="sg-control">
     ${button('minus','−')}<strong>${angle?'∠':''}${field} = ${value}${unit}</strong>${button('plus','+')}
     ${turn?button('turn',aligned?'Turn back':'Align signs','sg-align'):''}
   </div>`}
   <div class="sg-note" role="status" tabindex="-1">${won?reason[j.kind]+' '+j.lesson:msg||'Fix the highlighted value. Pick the stamp that matches the measurements shown.'}</div>
   <div class="sg-row">${won?button('next',index===jobs.length-1?'Collect badge':'Next sign','gold'):['AA','SSS','SAS'].map(rule=>button(rule,rule)).join('')+button('hint','Clue','sg-align')}</div>
   ${won?'':'<details '+(legend?'open':'')+'><summary>What do the stamps mean?</summary>'+Object.values(reason).map(r=>'<p>'+r+'</p>').join('')+'</details>'}
  </section>`
  const find=op=>container.querySelector('[data-sign="'+op+'"]')
  if(!won){
   for(const [op,n,label] of [['minus',0,'Decrease'],['plus',1,'Increase']]){
    const btn=find(op)
    btn.disabled=value===j.range[n]
    btn.setAttribute('aria-label',label+' '+field)
   }
  }
  if(focus){
   const target=find(focus)
   if(target&&!target.disabled)target.focus({preventScroll:true})
   else container.querySelector('.sg-note').focus({preventScroll:true})
  }
  for(const b of container.querySelectorAll('[data-sign]'))b.onclick=()=>{
   const op=b.dataset.sign
   msg=''
   if(op==='next'){
    if(index===jobs.length-1){onComplete();return}
    index++;value=jobs[index].piece[jobs[index].slot];aligned=false;won=false
    paint();container.scrollIntoView({block:'nearest'});return
   }
   if(op==='turn')aligned=!aligned
   else if(op==='plus'||op==='minus'){
    value+=(op==='plus'?1:-1)*(j.step||1)
    msg=field+' is now '+value+unit+'. Which measurements can you compare?'
   }else if(op==='hint')msg=j.hint
   else if(!fit(j,value))msg='The shapes still differ. '+j.hint
   else if(op!==j.kind)msg='The sign fits. '+reason[op]+' Use only the measurements printed here.'
   else {won=true;aligned=true}
   paint(won?'next':op)
  }
 }
 paint()
 return ()=>container.replaceChildren()
}
