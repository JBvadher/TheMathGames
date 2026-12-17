// The star atlas. Plot whole-number points on a Cartesian grid.
// All drawing coordinates flow through the same graph-to-screen transform.
const charts = [
  {
    skill:'Compass moves',
    name:'The festival kite',
    route:[[-3,1],[0,4],[3,1],[0,-3],[-3,1]],
    reward:'“A kite! Quick, hide the string.” Biscuit sits on both paws.',
    lesson:'The first coordinate moves you across, the second up or down. Left and down subtract.'
  },
  {
    skill:'Star distances',
    name:'The paper boat',
    route:[[-4,0],[-3,-2],[2,-2],[4,0],[-4,0],[0,3],[0,0]],
    reward:'The boat sails past the carriage window. Its captain is a duck in a paper hat.',
    lesson:'Each sloping line is the hypotenuse of a right triangle. Distance² = (change in x)² + (change in y)².'
  },
  {
    skill:'Hidden endpoints',
    name:'The night guard',
    route:[[-3,3],[-1,1],[1,1],[3,3],[3,0],[1,-2],[-1,-2],[-3,0],[-3,3]],
    reward:'“That handsome constellation looks familiar.” Biscuit turns his head. So does the sky.',
    lesson:'A midpoint cuts a line into equal halves. A point dividing a line 1 to 2 leaves twice the first length still to travel.'
  }
]
const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const pixel=([x,y])=>[200+40*x,200-40*y]
const index=([x,y])=>(4-y)*9+x+4
const point=i=>[i%9-4,4-Math.floor(i/9)]
const signed=n=>String(n).replace('-','−')
const pair=([x,y])=>`(${signed(x)}, ${signed(y)})`
const add=([x,y],[a,b])=>[x+a,y+b]
const delta=([x,y],[u,v])=>[u-x,v-y]
const sq=([x,y])=>x*x+y*y
const root=n=>Number.isInteger(Math.sqrt(n))?String(Math.sqrt(n)):`√${n}`
const movement=([x,y])=>[x&&`${Math.abs(x)} ${x<0?'left':'right'}`,y&&`${Math.abs(y)} ${y<0?'down':'up'}`].filter(Boolean).join(', ')||'no movement'
const line=(a,b,attrs='')=>{
  const [x,y]=pixel(a),[u,v]=pixel(b)
  return `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" ${attrs}/>`
}
const sparkle=(x,y,size)=>`<path d="M0 -12 Q1 -1 10 0 Q1 1 0 12 Q-1 1 -10 0 Q-1 -1 0 -12" transform="translate(${x} ${y}) scale(${size})" fill="#fff9cb"/>`
const background=`
  ${series(92,i=>`<circle cx="${(i*131+17)%400}" cy="${(i*i*17+i*59+13)%394}" r="${.35+i%4*.22}" fill="#d3e8ff" opacity=".44"/>`)}
  ${series(11,i=>`<g class="sa-star" style="animation-delay:-${.64*i}s">${sparkle((i*123+61)%400,(i*41+56)%347,.26+(i%3)*.07)}</g>`)}
  <g opacity=".65">
    <circle cx="337" cy="53" r="47" fill="#fff8bc0d"/>
    <circle cx="337" cy="53" r="36" fill="#fff8bc15"/>
    <path d="M346 26a28 28 0 1 0 18 39A28 28 0 0 1 346 26" fill="#ffedb1"/>
  </g>
  <path d="M0 311L48 340 76 313 123 355 190 322 213 344 258 332 288 356 350 294 400 341V400H0Z" fill="#204e7e"/>
  <path d="M54 334L76 313 98 333 74 323 78 329 68 325ZM315 329L350 294 382 324 356 312 345 316 350 307Z" fill="#41779a"/>
  <path d="M0 339L61 374 138 352 188 377 251 346 299 381 400 323V400H0Z" fill="#102d56"/>
  ${series(25,i=>`<path d="M0 -21L-7 -8H-4L-9 0H-2V5H2V0H9L4 -8H7Z" fill="#0b2044" transform="translate(${i*17} ${388-(i*29)%21}) scale(${.64+(i*13)%6*.16})"/>`)}
  <path d="M0 380Q57 389 94 380T208 389T400 372V400H0Z" fill="#0b2044"/>`
const axes=`<g class="sa-grid">
  ${series(9,i=>{
    const n=i-4,stroke=n===0?'#a8d5ff91':'#8fc2ff2f'
    return `<path d="M${40+i*40} 20V380 M20 ${360-i*40}H380" stroke="${stroke}" stroke-width="${n===0?1.8:1}"/>
    <text text-anchor="middle" x="${40+i*40}" y="392">${signed(n)}</text>
    <text text-anchor="middle" x="12" y="${366-i*40}">${signed(n)}</text>`
  })}
  <path d="M194 26L200 18L206 26 M375 194L382 200L375 206" fill="none" stroke="#b6ddff" stroke-width="2"/>
  <text x="187" y="15">y</text><text x="385" y="205">x</text>
</g>`
const prizes=[
  `<g>
    <path d="M200 320 Q152 343 213 356T291 348" fill="none" stroke="#ffdd80" stroke-width="4"/>
    <path d="M165 321l38 19 -40 8ZM210 339l22 36 -44 -6ZM269 358l-17 17 -7 -32Z" fill="#fa8671"/>
    <path d="M80 160L200 40 320 160 200 320Z" fill="#1db2bd"/>
    <path d="M200 40L320 160H200ZM80 160H200V320Z" fill="#f76e57"/>
    <path d="M200 40V320M80 160H320" stroke="#fff4c2" stroke-width="4"/>
    <path d="M200 82L279 160 200 265 121 160Z" fill="#142d57" stroke="#ffd972" stroke-width="5"/>
    ${sparkle(200,163,4.8)}
  </g>`,
  `<g>
    <path d="M40 200H360L280 280H80Z" fill="#cb6946"/>
    <path d="M40 200L280 280H80Z" fill="#873d39"/>
    <path d="M200 80L40 200H200Z" fill="#fff0bc"/>
    <path d="M200 80L299 189H211Z" fill="#61dddc" stroke="#d3fff5" stroke-width="3"/>
    <path d="M200 80V40L267 52 200 69Z" fill="#fc785e" stroke="#ffcf6a" stroke-width="3"/>
    <path d="M57 226H329" stroke="#ffc758" stroke-width="6"/>
    ${series(5,i=>`<circle cx="${103+i*41}" cy="249" r="9" fill="#102e54" stroke="#ffdf88" stroke-width="4"/>`)}
    <g class="sa-sail" fill="none" stroke="#8ce7e5" stroke-width="4" stroke-linecap="round">
      <path d="M42 298q12 8 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0"/>
      <path d="M124 320q12 8 24 0t24 0t24 0t24 0t24 0t24 0"/>
    </g>
  </g>`,
  `<g>
    <path d="M80 80L160 160H240L320 80V200L240 280H160L80 200Z" fill="#ee9140"/>
    <path d="M95 117L140 161 95 174ZM305 117L260 161 305 174Z" fill="#bf4d49"/>
    <path d="M135 253Q141 205 200 223Q259 205 265 253L240 280H160Z" fill="#ffe5bd"/>
    <path d="M80 185l36 7 -27 14ZM320 185l-36 7 27 14ZM165 160l12 27 9 -27ZM214 160l9 27 12 -27Z" fill="#a54831"/>
    <g stroke="#512934" fill="none" stroke-width="6" stroke-linecap="round">
      <path d="M127 207q16 -20 32 0M241 207q16 -20 32 0M200 231q-10 19 -24 5M200 231q10 19 24 5"/>
    </g>
    <path d="M188 219Q200 214 212 219L200 232Z" fill="#72303b"/>
    <path d="M145 230L54 217 M149 242L66 259 M255 230L346 217 M251 242L334 259" stroke="#fff0cc" stroke-width="3" stroke-linecap="round"/>
    <path d="M142 145Q100 114 151 96Q199 77 249 96Q300 114 258 145Z" fill="#194470" stroke="#ffe194" stroke-width="4"/>
    <path d="M140 139Q200 131 260 139Q231 165 169 165Z" fill="#102643" stroke="#ffcb63" stroke-width="4"/>
    ${sparkle(200,113,1.5)}
    <path d="M153 283Q200 292 247 283L235 307Q201 319 159 306Z" fill="#e85247" stroke="#ffc658" stroke-width="3"/>
    <circle cx="200" cy="312" r="15" fill="#ffbf43" stroke="#ffe7ab" stroke-width="4"/>
  </g>`
]

// A hop has exactly one answer in the grid. The preview always measures
// the player's own candidate, even when they choose a different path.
function hop(stage,step) {
  const {route}=charts[stage]
  const A=route[step], B=route[step+1], [dx,dy]=delta(A,B)
  const from=`From <b>${pair(A)}</b>`
  const proof=`${pair(A)} + ${pair([dx,dy])} = ${pair(B)}`
  const corner=[B[0],A[1]]
  const legs=line(A,corner)+line(corner,B)
  if(stage===0) return {
    A,B,
    prompt:`${from}, go ${movement([dx,dy])}. Which star will you reach?`,
    proof,guide:legs,clue:`Move across to x = ${signed(B[0])}. Then change y by ${signed(dy)}.`,
    inspect:P=>`${pair(P)} · ${movement(delta(A,P))}`,
    error:P=>P[0]!==B[0]?`At ${pair(P)}. Count ${movement([dx,0])} from the gold star first.`:
      `Your x is right. Go ${movement([0,dy])} from the starting height.`
  }
  if(stage===1) {
    const d2=sq([dx,dy]), d=root(d2)
    const task=dx&&dy ? `move ${movement([dx,0])}, then ${dy>0?'up':'down'}. Make the straight line ${d} units long.` :
      `travel exactly ${d} units straight ${movement([dx,dy]).split(' ')[1]}.`
    const changes=`${Math.abs(dx)}² + ${Math.abs(dy)}² = ${d2}`
    return {
      A,B,prompt:`${from}, ${task}`,
      proof:`${changes}. Distance = ${d}.`,
      guide:legs,clue:dx&&dy?`Distance² = ${d2}. Subtract ${Math.abs(dx)}² for the horizontal leg. The vertical leg is √${dy**2}.`:
        `Use the same ${dx?'row':'column'} and count ${d} grid spaces.`,
      inspect:P=>`${pair(P)} · distance ${root(sq(delta(A,P)))}`,
      error:P=>{
        const [u,v]=delta(A,P)
        if(sq([u,v])===d2)return 'Right distance, different direction. Check which way to travel.'
        return `${Math.abs(u)}² + ${Math.abs(v)}² = ${sq([u,v])}. Aim for a squared distance of ${d2}.`
      }
    }
  }
  const [m,n]=step===3?[1,2]:step===7?[2,1]:[1,1]
  const M=add(A,[dx*m/(m+n),dy*m/(m+n)])
  const marker=`<em>${pair(M)}</em>`
  const middle=P=>add(A,delta(A,P).map(t=>t*m/(m+n)))
  const ratio=m===n?'midpoint':`point ${m}/${m+n} along the line`
  // Preserve exact thirds when previewing the unequal divisions.
  const estimate=P=>pair(middle(P).map(value=>
    m===n || Number.isInteger(value) ? value : `${Math.round(value*(m+n))}/${m+n}`
  ))
  return {
    A,B,M,
    prompt:m===n?`${from}, find the endpoint with midpoint ${marker}.`:
      `${from}, pass through ${marker}. The first and remaining lengths are in the ratio ${m} to ${n}. Find the end.`,
    proof:m===n?`Average ${pair(A)} and ${pair(B)} to get ${pair(M)}.`:
      `First ${m} units, then ${n} more in the same direction, reaching ${pair(B)}.`,
    guide:line(A,M)+line(M,B),
    clue:m===n?`Double the midpoint and subtract the start. Or go ${movement(delta(A,M))} again from the diamond.`:
      `The diamond is ${m} units from the start. Continue ${movement(delta(M,B))} from there.`,
    inspect:P=>`${pair(P)} · ${m===n?'midpoint':m+'/'+(m+n)+' point'} ${estimate(P)}`,
    error:P=>index(P)===index(M)?'That is the diamond. Travel through it to the star beyond.':
      `That puts the ${ratio} at ${estimate(P)}. It needs to be ${pair(M)}.`
  }
}
const arrow='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M3 12h17m-7 -7 7 7 -7 7"/></svg>'
const compass='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><path d="M17 7l-3 7 -7 3 3 -7Z" stroke-linejoin="round"/></svg>'
const keys={ArrowUp:[0,1],ArrowDown:[0,-1],ArrowRight:[1,0],ArrowLeft:[-1,0]}

export function mount(container,onComplete) {
  const root=document.createElement('div')
  root.className='starlight'
  root.innerHTML=`
    <div class="sa-game">
      <div class="sa-clue">
        <div class="sa-line"><strong></strong><span class="sa-counter"></span></div>
        <div class="sa-meter" aria-hidden="true"></div>
        <div class="sa-prompt" aria-live="polite" aria-atomic="true"></div>
      </div>
      <div class="sa-board">
        <svg viewBox="0 0 400 400" aria-hidden="true">
          ${background}${axes}
          <g class="sa-art"></g>
          <g class="sa-traces" stroke="#ffe095" stroke-width="3" stroke-linecap="round"></g>
          <g class="sa-guide" stroke="#7bffde" stroke-width="2.5" stroke-dasharray="6 5"></g>
          <g class="sa-ghost" stroke="#d8f0ff" stroke-width="2" stroke-dasharray="5 5"></g>
        </svg>
        <div class="sa-nodes" role="group" aria-label="Star chart. Arrow keys move the cursor. Enter or space selects a star.">
          ${series(81,i=>`<button class="sa-node" data-sa="${i}" type="button" tabindex="-1" aria-label="Star ${pair(point(i))}"></button>`)}
        </div>
      </div>
      <div class="sa-deck">
        <div role="status" class="sa-feedback"></div>
        <button class="sa-action" type="button"></button>
      </div>
    </div>
    <div class="sa-help">Tap a star or drag from gold to your answer. Arrow keys aim. Enter connects.</div>`
  container.replaceChildren(root)
  const find=cls=>root.querySelector('.sa-'+cls)
  const field=find('nodes'), stars=[...field.children], action=find('action')
  const feedback=find('feedback'), ghost=find('ghost'), guide=find('guide'), prompt=find('prompt')
  const stop=new AbortController()
  const listen=(node,event,fn)=>node.addEventListener(event,fn,{signal:stop.signal})
  let stage=0,step=0,current,focus,aimed,drag,missed,hint=false,won=false,finished=false
  let message='',mood=''
  function tell(copy,tone='') {
    message=copy
    mood=tone
    feedback.textContent=copy
    feedback.dataset.tone=tone
  }
  function moveFocus(i,activate=false) {
    if(focus!==undefined)stars[focus].tabIndex=-1
    focus=i
    stars[focus].tabIndex=0
    if(activate)stars[focus].focus({preventScroll:true})
  }
  function unmark() {
    if(missed!==undefined)stars[missed].classList.remove('sa-miss')
    missed=undefined
  }
  function preview(i) {
    if(won||i===aimed)return
    if(aimed!==undefined)stars[aimed].classList.remove('sa-aim')
    aimed=i
    const inspect=i!==undefined&&i!==index(current.A)
    if(inspect)stars[i].classList.add('sa-aim')
    ghost.innerHTML=inspect?line(current.A,point(i)):''
    feedback.textContent=inspect?current.inspect(point(i)):message
    feedback.dataset.tone=inspect?'':mood
  }
  function render(restoreFocus=false) {
    const chart=charts[stage]
    const total=chart.route.length-1
    won=step===total
    hint=false
    find('game').classList.toggle('sa-reveal',won)
    find('line').querySelector('strong').textContent=won?chart.name:chart.skill
    find('counter').textContent=`Sky ${stage+1} of 3 · ${step}/${total} links`
    find('meter').innerHTML=series(total,i=>`<i class="${i<step?'sa-done':i===step?'sa-now':''}"></i>`)
    find('traces').innerHTML=series(step,i=>line(chart.route[i],chart.route[i+1],'pathLength="1"'))
    ghost.innerHTML=''
    guide.innerHTML=''
    aimed=undefined
    missed=undefined
    find('help').hidden=won
    if(won) {
      const sparks=series(step,i=>{
        const [x,y]=pixel(chart.route[i])
        return `<g class="sa-beacon" style="animation-delay:-${i*.23}s">${sparkle(x,y,1.4)}</g>`
      })
      find('art').innerHTML=`<g class="sa-present">${prizes[stage]}${sparks}</g>`
      field.setAttribute('aria-hidden','true')
      prompt.textContent=chart.reward
      tell(chart.lesson,'good')
      action.innerHTML=(stage===2?'Finish atlas':'Next sky')+arrow
      if(restoreFocus)action.focus({preventScroll:true})
      return
    }
    field.removeAttribute('aria-hidden')
    find('art').innerHTML=''
    current=hop(stage,step)
    prompt.innerHTML=current.prompt
    action.innerHTML=compass+'Guide me'
    const seen=new Set(chart.route.slice(0,step+1).map(index))
    stars.forEach((star,i)=>{
      const start=i===index(current.A),marker=current.M&&i===index(current.M)
      star.className='sa-node'+(seen.has(i)?' sa-drawn':'')+(start?' sa-source':'')+(marker?' sa-marker':'')
      star.setAttribute('aria-label',`Star ${pair(point(i))}${start?', starting point':marker?', diamond marker':seen.has(i)?', linked':''}`)
    })
    moveFocus(index(current.A),restoreFocus)
    if(!step)tell([
      'Read x across and y up. Start at the gold star.',
      'The ends of a diagonal form opposite corners of a rectangle.',
      'The green diamond is partway along the link.'
    ][stage])
  }
  function choose(i,key=false) {
    if(won||i===undefined)return
    preview(undefined)
    unmark()
    moveFocus(i,key)
    if(i===index(current.B)) {
      tell(current.proof,'good')
      step++
      render(key)
    } else if(i===index(current.A)) {
      tell('The gold star is your starting point. Select the star at the other end.')
    } else {
      missed=i
      stars[i].classList.add('sa-miss')
      tell(current.error(point(i)),'warm')
    }
  }
  listen(action,'click',e=>{
    if(finished)return
    if(won) {
      if(stage===2) {
        finished=true
        action.disabled=true
        action.textContent='Atlas complete'
        onComplete()
      } else {
        stage++
        step=0
        render(e.detail===0)
      }
      return
    }
    preview(undefined)
    unmark()
    hint=!hint
    guide.innerHTML=hint?current.guide:''
    stars[index(current.B)].classList.toggle('sa-target',hint)
    action.innerHTML=compass+(hint?'Hide guide':'Guide me')
    tell(hint?current.clue+' Aim for '+pair(current.B)+'.':'Trace from the gold star.')
    if(e.detail===0)moveFocus(index(current.A),true)
  })
  listen(field,'keydown',e=>{
    if(won||e.ctrlKey||e.altKey||e.metaKey)return
    if(e.key==='Escape') {
      preview(undefined)
      moveFocus(index(current.A),true)
    }
    const offset=keys[e.key]
    if(!offset)return
    e.preventDefault()
    const next=add(point(focus),offset)
    if(next.some(v=>Math.abs(v)>4))return
    moveFocus(index(next),true)
    preview(focus)
  })
  // Pointer capture allows long strokes to cross intermediate stars freely.
  // Keyboard and assistive-technology activations arrive as native clicks.
  const hit=e=>{
    const b=field.getBoundingClientRect()
    const col=Math.floor(9*(e.clientX-b.left)/b.width)
    const row=Math.floor(9*(e.clientY-b.top)/b.height)
    return col<0||row<0||col>8||row>8?undefined:9*row+col
  }
  listen(field,'pointerdown',e=>{
    if(won||e.button!==0||!e.isPrimary)return
    const i=hit(e)
    if(i===undefined)return
    drag=e.pointerId
    field.setPointerCapture(e.pointerId)
    preview(i)
  })
  listen(field,'pointermove',e=>{
    if(e.isPrimary&&(drag===e.pointerId||e.pointerType==='mouse'))preview(hit(e))
  })
  listen(field,'pointerup',e=>{
    if(drag!==e.pointerId)return
    drag=undefined
    preview(undefined)
    choose(hit(e))
  })
  listen(field,'pointerleave',()=>{if(drag===undefined)preview(undefined)})
  listen(field,'lostpointercapture',e=>{
    if(drag===e.pointerId) {
      drag=undefined
      preview(undefined)
    }
  })
  listen(field,'click',e=>{
    const star=e.target.closest('button[data-sa]')
    if(star&&e.detail===0)choose(Number(star.dataset.sa),true)
  })
  render()
  return ()=>{
    stop.abort()
    if(drag!==undefined&&field.hasPointerCapture(drag))field.releasePointerCapture(drag)
    root.remove()
  }
}
