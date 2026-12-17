// A unit searchlight rotates about its base. The projection lengths are
// exact special-angle values. At the endpoints the triangle collapses.
const angles=[45,30,60,0,90]
const values=[
 ['√2/2','√2/2','1','1','√2','√2'],
 ['1/2','√3/2','1/√3','√3','2/√3','2'],
 ['√3/2','1/2','√3','1/√3','2','2/√3'],
 ['0','1','0','undefined','1','undefined'],
 ['1','0','undefined','0','undefined','1']
]
const pairs={sin:['rise','beam'],cos:['run','beam'],tan:['rise','run'],cot:['run','rise'],sec:['beam','run'],cosec:['beam','rise']}
const ratios=Object.keys(pairs)
const explain=[
 'Cut a unit square on its diagonal. Each leg is 1 and the diagonal is √2. Divide by √2 to make the beam 1.',
 'Split an equilateral triangle of side 2 in half. Opposite 30° sits half the base, 1. The other leg is √(4 − 1) = √3. Halve all lengths.',
 'Change ends of the same triangle. The longer leg is now opposite the angle. Rise and run swap.',
 'The beam lies flat. Rise is zero, so any fraction with rise underneath is undefined.',
 'The beam points straight up. Run is zero. Watch out for a zero denominator.'
]
const proofs=[
 ['Turn sin² θ + cos² θ into a single story. Divide rise² + run² = beam² by which squared length to get 1 on the right?','beam','Divide by beam² to get sin² θ + cos² θ = 1. The beam always has positive length.'],
 ['Build 1 + tan² θ = sec² θ. What squared length must go underneath?','run','Divide by run². This works when run ≠ 0. At 90°, tan and sec are undefined.'],
 ['Build 1 + cot² θ = cosec² θ. Which squared length is safe for angles above 0° up to 90°?','rise','Divide by rise². At 0°, the rise is zero, so cot and cosec are undefined.']
]
function lamp(i){
 const t=angles[i]*Math.PI/180,x=50+145*Math.cos(t),y=176-145*Math.sin(t)
 return `<svg viewBox="0 0 330 208" role="img" aria-label="Unit beam at ${angles[i]} degrees. Horizontal run ${values[i][1]}, vertical rise ${values[i][0]}.">
 <path fill="#103b69" d="M0 179l75-49 32 26 75-60 82 58 66-48v102H0Z"/>
 <path d="M50 31A145 145 0 0 1 195 176" fill="none" stroke="#88b6df" stroke-dasharray="3 6"/>
 <path d="M50 176H${x}V${y}Z" fill="#ffcf5219"/>
 <path d="M50 176H${x}" stroke="#8fc7ff" stroke-width="7"/>
 <path d="M${x} 176V${y}" stroke="#69edd1" stroke-width="7"/>
 <path d="M50 176L${x} ${y}" stroke="#ffcd5e" stroke-width="4"/>
 <circle cx="50" cy="176" r="10" fill="#e78144"/><circle cx="${x}" cy="${y}" r="8" fill="#fff2c6"/>
 <g font-weight="900" font-size="15"><text x="218" y="45" fill="#ffcd5e">Beam 1</text>
 <text x="218" y="72" fill="#69edd1">Rise ${values[i][0]}</text>
 <text x="218" y="99" fill="#8fc7ff">Run ${values[i][1]}</text>
 <text x="10" y="156" fill="#fff5d9">${angles[i]}°</text></g></svg>`
}
export function mount(container,onComplete){
 let i=0,j=0,top='',feedback='',pass=false
 function render(focus=false){
  const final=i===5,ratio=ratios[j],row=final?proofs[j]:null,finished=!final&&j===6
  const button=(id,label,cls='')=>`<button class="${cls}" data-sx="${id}">${label}</button>`
  const status=feedback||'Tap the top length, then the bottom one. Choose Undefined if the bottom would be zero.'
  const controls=['rise','run','beam'].map(s=>button(s,s[0].toUpperCase()+s.slice(1)+(final?'²':''),s===top?'sx-picked':'')).join('')
  container.innerHTML=`<section class="sx"><div class="caps">${final?'Signal 3 · Prove the identities':(i===0?'Signal 1 · First light':'Signal 2 · Rotate the lamp')+' · '+(i+1)+'/5'}</div>
  ${lamp(final?1:i)}
  <p>${final?'Start with rise² + run² = beam².':explain[i]}</p>
  <div class="sx-mission">${final?row[0]:finished?'All six signals are lit!':ratio+' '+angles[i]+'° = '+(top||'?')+' / ?'}</div>
  ${!final?`<div class="sx-grid">${ratios.map((r,k)=>`<div>${r}<b>${k<j?values[i][k]:'·'}</b></div>`).join('')}</div>`:''}
  <div class="sx-status" role="status" tabindex="-1">${final?feedback||'Choose a divisor. Each term must use the same one.':status}</div>
  <div class="sx-controls">${pass||finished?button('next',final&&j===2?'Finish school':finished&&i<4?'Turn to '+angles[i+1]+'°':'Continue','sx-proceed'):
    controls+(final?'':button('undefined','Undefined'))+button('hint','Clue')+(top?button('undo','Undo'):'')}</div></section>`
  if(focus)container.querySelector('.sx-status').focus({preventScroll:true})
  for(const b of container.querySelectorAll('[data-sx]'))b.onclick=()=>{
   const s=b.dataset.sx
   if(s==='next'){
    if(final&&j===2){onComplete();return}
    if(final)j++
    else{i++;j=0}
    pass=false;top='';feedback=''
   }else if(s==='undo'){top='';feedback=''}
   else if(s==='hint'){
    feedback=final?'Divide every term by '+row[1]+'².':ratio+' uses '+pairs[ratio].join(' over ')+'. Check the lower length for zero.'
   }else if(final){
    pass=s===row[1]
    feedback=pass?row[2]:'Which fraction gives the requested ratio? '+(j===0?'The right side should become 1.':j===1?'Tan is rise over run.':'Cot is run over rise.')
   }else{
    const [a,bottom]=pairs[ratio],value=values[i][j]
    if(s==='undefined'&&value!=='undefined'){feedback='The '+bottom+' is positive. You can divide by it.';top=''}
    else if(s!=='undefined'&&!top){top=s;feedback='Now choose the denominator, or Undefined if it is zero.'}
    else if(s!=='undefined'&&(top!==a||s!==bottom||value==='undefined')){
     feedback=top===a&&s===bottom?'Yes, but the '+bottom+' is zero. Tap Undefined.':ratio+' uses '+a+' over '+bottom+'. Try building that fraction.'
     top=''
    }else{
     feedback=ratio+' '+angles[i]+'° = '+a+' / '+bottom+' = '+value+(value==='undefined'?' because '+bottom+' is zero.':'.')
     top='';j++
    }
   }
   render(true)
  }
 }
 render()
 return ()=>container.replaceChildren()
}
