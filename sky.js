// Moonlight Express · summit instruments (stations 8–14).
// Every puzzle owns one local model. No game state leaks between visits.
const ink = '#fff5d9', gold = '#ffc955', mint = '#69edd1',
  blue = '#91ccff', navy = '#082040', lake = '#14788d', brass = '#b16939'
const rad = Math.PI / 180
const repeat = (n, f) => Array.from({length:n}, (_, i) => f(i)).join('')
const text = (x, y, v, color=ink, align='middle', small=false) =>
  `<text x="${x}" y="${y}" text-anchor="${align}" fill="${color}" class="${small?'sky-sub':''}">${v}</text>`
const line = (x1,y1,x2,y2,color=ink,width=2,dash='') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-dasharray="${dash||'none'}"/>`
const circle = (x,y,r,fill,stroke='none',width=1) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`
const rect = (x,y,w,h,fill,rx=0,stroke='none') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}"/>`
const path = (d,fill='none',stroke='none',width=1) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round"/>`
const star = (x,y,s=1) => `<g transform="translate(${x} ${y}) scale(${s})">${path('M0 -9 Q1 -1 7 0 Q1 1 0 9 Q-1 1 -7 0 Q-1 -1 0 -9',ink)}</g>`
const lamp = (x,y) => `<g class="sky-blink">${circle(x,y,13,'#ffcd4640')}${circle(x,y,7,'#ffcd4669')}</g>${circle(x,y,4,ink,gold,2)}`
const handle = (x,y) => circle(x,y,11,'#ffcc5545')+circle(x,y,6,gold,ink,2)
const horizon = `<g opacity=".78">
  ${repeat(32,i=>circle((23+i*129)%352+4,(9+i*51)%109+6,i%2?.65:1,'#94bfec'))}
  <g class="sky-pulse">${star(26,43,.7)}${star(299,67,.6)}${star(243,22,.5)}</g>
  ${path('M0 134L36 99L65 114L125 61L181 126L234 94L257 112L302 74L360 136V164H0Z','#164374')}
  ${path('M94 88L125 61L152 92L123 77L114 86L116 79ZM279 94L302 74L324 98L300 85L302 90Z','#285d91')}
  ${path('M0 119L48 139L85 127L123 140L218 112L262 137L309 118L360 139V178H0Z','#0d305a')}
  ${repeat(18,i=>`<g transform="translate(${10+i*20} ${147+(i*17)%26}) scale(${.5+(i*19%8)/8})">${path('M0 -26L-7 -10H-4L-9 0H-1V5H1V0H9L4 -10H7Z','#071e3e')}</g>`)}
  </g>`
const backdrop=horizon+
  `<g transform="scale(-1 1)">${horizon}</g><g transform="translate(720 0) scale(-1 1)">${horizon}</g>`
const fmt = n => +n.toFixed(2)
const gcd = (a,b) => b ? gcd(b,a%b) : a
const fraction = (a,b) => a===0?'0':a===b?'1':`${a/gcd(a,b)}/${b/gcd(a,b)}`
const animateLine = (x1,y1,x2,y2) =>
  `<g class="sky-flow">${line(x1,y1,x2,y2,ink,2,'5 15')}</g>`
function instrument({ title, task, hints, lesson, solution, label, unit='', min=1, max,
    step=1, start=min, draw, feedback, describe, drag, tokens=false }) {
  return { title, task, hints, lesson, solution, mount(container,onChange=()=>{}) {
    container.innerHTML = `<div class="sky-stage">
      <svg class="sky-view${drag?' sky-drag':''}" viewBox="0 0 360 180" role="img">${backdrop}<g data-sky-scene></g></svg>
      <div class="sky-label">${label}<output aria-live="polite"></output></div>
      <div class="sky-controls">
        <button type="button" aria-label="Decrease ${label}">−</button>
        <input type="range" aria-label="${label}" min="${min}" max="${max}" step="${step}">
        <button type="button" aria-label="Increase ${label}">+</button>
      </div></div>`
    const svg=container.querySelector('svg')
    const scene=svg.querySelector('[data-sky-scene]')
    const range=container.querySelector('input')
    const [minus,plus]=container.querySelectorAll('button')
    const value=container.querySelector('output')
    const selected = tokens ? new Set() : null
    let n
    const set = request => {
      const v = Math.min(max,Math.max(min,min+Math.round((request-min)/step)*step))
      if(n===v) return
      const changed=n!==undefined
      n=v
      range.value=String(n)
      minus.setAttribute('aria-disabled',String(n===min))
      plus.setAttribute('aria-disabled',String(n===max))
      range.style.setProperty('--sky-fill',`${100*(n-min)/(max-min)}%`)
      range.setAttribute('aria-valuetext',n+unit)
      value.textContent=n+unit
      // Keep individually stamped tickets in place when switching to the range.
      if(selected) {
        for(let i=0; selected.size<n; i++) selected.add(i)
        for(let i=max-1; selected.size>n; i--) selected.delete(i)
      }
      scene.innerHTML=draw(n,selected)
      svg.setAttribute('aria-label',describe(n))
      if(changed)onChange()
    }
    range.addEventListener('input',()=>set(Number(range.value)))
    minus.addEventListener('click',()=>set(n-step))
    plus.addEventListener('click',()=>set(n+step))
    if(selected) scene.addEventListener('click',e=>{
      const cell=e.target.closest('[data-sky-index]')
      if(!cell) return
      const i=Number(cell.dataset.skyIndex)
      if(selected.has(i)) selected.delete(i)
      else selected.add(i)
      set(selected.size)
    })
    if(drag) {
      const move=e=>{
        const ctm=svg.getScreenCTM()
        if(!ctm) return
        const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(ctm.inverse())
        set(drag(x,y))
      }
      svg.addEventListener('pointerdown',e=>{
        if(e.button!==0||!e.isPrimary)return
        svg.setPointerCapture(e.pointerId)
        move(e)
      })
      svg.addEventListener('pointermove',e=>{
        if(svg.hasPointerCapture(e.pointerId))move(e)
      })
    }
    set(start)
    return {
      check:()=> n===solution ? {ok:true,feedback:lesson} : {ok:false,feedback:feedback(n)},
      solve:()=>set(solution)
    }
  }}
}

// A fixed hypotenuse for sine and cosine, a fixed run for tangent.
function searchlight(r,s) {
  const [a,b,c] = [[12,5,13],[15,8,17],[4,3,5]][s%3]
  const k = s%3+2
  const base = r===1 ? 2*k : null
  const beam = r===0 ? 5*k : c
  const target = [3*k,3*k,b][r]
  const max = base ? target+4 : beam-1
  const scale=124/(base ? max : beam)
  const height=n=>154-n*scale
  const adj=n=>base??Math.sqrt(beam**2-n**2)
  const hyp=n=>base ? Math.hypot(base,n) : beam
  return instrument({
    title:['Catch the signal','Steepen the beam','Blind navigation'][r],
    task:[
      `Drag the lamp up until sin θ = 3/5. The beam stays ${beam} m long. θ is the angle above the ground.`,
      `The receiver is ${base} m across. Lift it until tan θ = 3/2. The beam can stretch this time.`,
      `A fog signal gives cos θ = ${a}/${c}. The beam is ${c} m long. Set the vertical rise without a sine reading.`
    ][r],
    hints:[
      ['Sine compares rise with beam length. Look for 3 metres up for every 5 metres of light.',
       `Split ${beam} into five equal lengths of ${k} m. Three lengths give ${target} m of rise.`],
      ['Tangent compares rise with horizontal run. Leave the sloping beam out of this one.',
       `Rise ÷ ${base} = 3/2, so rise = ${base} × 3 ÷ 2 = ${target} m.`],
      ['For an acute angle, sin θ is the positive square root of 1 − cos² θ.',
       `sin² θ = (${c*c} − ${a*a})/${c*c} = ${b*b}/${c*c}. Multiply sin θ = ${b}/${c} by ${c} m.`]
    ][r],
    lesson:[
      `Sine = rise ÷ beam length. The target is 3/5.\nSplit the ${beam} m beam into 5 equal parts. Each part is ${beam} ÷ 5 = ${k} m.\nThe rise is 3 parts, or 3 × ${k} = ${target} m. Check that ${target}/${beam} = 3/5.`,
      `Tangent = rise ÷ horizontal distance. The target is 3/2.\nFor every 2 m across, climb 3 m. There are ${2*k} ÷ 2 = ${k} groups.\nRise = ${k} × 3 = ${target} m. Check that ${target}/${2*k} = 3/2.`,
      `Cosine = run ÷ beam, so the run is ${a}/${c} × ${c} = ${a} m.\nThe beam is the longest side. Rise² = ${c}² − ${a}² = ${b*b}.\nRise = √${b*b} = ${b} m. Divide the squared lengths by ${c}² to get sin² θ + cos² θ = 1.`
    ][r],
    label:'Rise',unit:' m',max,solution:target,start:2,
    drag:(_x,y)=>(154-y)/scale,
    describe:n=>`Right triangle. Rise ${n} m, run about ${fmt(adj(n))} m, beam about ${fmt(hyp(n))} m.`,
    feedback:n=>r===2 ? `Your run is about ${fmt(adj(n))} m. Cosine needs a run of ${a} m. Try a ${n<target?'higher':'lower'} lamp.` :
      `${r?'tan':'sin'} θ = ${n}/${base??beam}, ${n<target?'below':'above'} ${r?'3/2':'3/5'}. Slide the lamp ${n<target?'up':'down'}.`,
    draw(n) {
      const x=111+adj(n)*scale, y=height(n)
      const angle=Math.atan2(n,adj(n))
      const rot= -angle/rad
      return path(`M111 154H${x}V${y}Z`,'#72f7ec1e')+
        line(39,155,317,155,'#567ea5',3)+line(111,154,x,154,blue,3)+line(x,y,x,154,mint,3)+
        (154-y>10?path(`M${x-9} 154v-9h9`,'none',mint,1.5):'')+
        line(111,154,x,y,'#ffda592e',14)+line(111,154,x,y,gold,4)+animateLine(111,154,x,y)+
        `<g transform="translate(111 154) rotate(${rot})">${rect(-25,-8,27,16,'#4c7a90',5,navy)}${rect(-9,-10,10,20,brass,2,gold)}${line(-20,-3,-12,-3,blue)}</g>`+
        circle(99,155,7,navy,blue,2)+rect(82,161,32,5,blue,2)+
        lamp(x,y)+
        path(`M131 154A20 20 0 0 0 ${111+20*Math.cos(angle)} ${154-20*Math.sin(angle)}`,'none',ink,1.5)+
        text(111+33*Math.cos(angle/2),Math.min(149,158-33*Math.sin(angle/2)),'θ',gold)+
        text(20,24,`Beam ${Number.isInteger(hyp(n))?'':'≈ '}${fmt(hyp(n))} m`,gold,'start')+
        (r===2?'':text(340,24,`${r?'tan':'sin'} θ = ${n}/${base??beam}`,mint,'end'))+
        text(x+13,Math.min(148,(154+y)/2+5),`${n} m`,mint,'start')+
        text((111+x)/2,174,`${Number.isInteger(adj(n))?'':'≈ '}${fmt(adj(n))} m`,blue)
    }
  })
}

// The surveyor always stands on level ground. Read angles from horizontal.
function survey(r,s) {
  const k=4+s%4
  const eye=r===1 ? 2 : 0
  const h=[3*k,3*k+eye,3*k][r]
  const near=[3*k,k*Math.sqrt(3),k*Math.sqrt(3)][r]
  const far=3*near
  const scale=103/h
  const start=3, max=h+k
  const distance=r===0?`${3*k}`:`${k}√3`
  const angle=r===0?45:60
  const measured=(n,d)=>Math.atan2(n-eye,d)/rad
  const value=(n,d)=>`${+measured(n,d).toFixed(1)}°`
  return instrument({
    title:['Survey the summit','Mind the platform','Twin lookouts'][r],
    task:[
      `Raise the signal tower. From ground level ${distance} m away, its top must appear at 45° above the horizontal.`,
      `From a 2 m platform ${distance} m from the tower, the top should appear at 60°. Set its total height from the ground.`,
      `Two ground sensors on the same side of a tower are ${2*k}√3 m apart. They see its top at 30° and 60°. Build the tower to match both.`
    ][r],
    hints:[
      ['At 45°, a right triangle has equal horizontal and vertical legs.',
       `tan 45° = 1 = height ÷ ${distance}. Set the tower to ${h} m.`],
      ['Find the rise above the platform first. Then add the platform height.',
       `tan 60° = √3. Rise = ${distance} × √3 = ${3*k} m. The tower is ${3*k} + 2 = ${h} m.`],
      ['Let the near sensor be x metres away. Its rise is x√3. The far sensor sees the same rise over a longer run.',
       `x√3 = (x + ${2*k}√3)/√3. Then 2x = ${2*k}√3, so x = ${k}√3 and height = ${h} m.`]
    ][r],
    lesson:[
      `The angle starts at the horizontal. Here the run is ${distance} m.\ntan 45° = height ÷ run = 1.\nHeight = ${distance} × 1 = ${h} m. We started at ground level, so that’s the full height.`,
      `From eye level, rise = run × tan 60°.\nThat gives ${distance} × √3 = ${k} × 3 = ${3*k} m above the platform.\nAdd the platform. Total height = ${3*k} + 2 = ${h} m.`,
      `Call the near distance x. The height is x × tan 60° = x√3.\nFar distance = height ÷ tan 30° = x√3 × √3 = 3x. The gap is 3x − x = 2x.\nSo x = ${2*k}√3 ÷ 2 = ${k}√3 m. Height = ${k}√3 × √3 = ${h} m.`
    ][r],
    label:'Tower height',unit:' m',min:start,max,solution:h,
    drag:(_x,y)=>(151-y)/scale,
    describe:n=>`Tower ${n} m. Near elevation ${value(n,near)}.${r===2?' Far elevation '+value(n,far)+'.':''}`,
    feedback:n=>r===1&&n===h-eye?'That is the rise above the platform. The bottom 2 m still count.' :
      `The closest sensor reads ${value(n,near)}. ${n<h?'Lift':'Lower'} the top until this angle is ${angle}°.`,
    draw(n) {
      const x=265, y=151-scale*n, floor=151-scale*eye
      const sight=(d,color)=>{
        const pos=x-d*scale
        return line(pos,floor,x,y,color,2)+animateLine(pos,floor,x,y)+
          rect(pos-7,floor,14,152-floor,'#3f7890',2)+
          rect(pos-9,floor-2,18,7,'#163660',2,color)+circle(pos,floor,4,color)+
          text(pos-3,floor-12,value(n,d),color,'end')
      }
      return line(31,152,328,152,blue,2)+
        (eye?line(x-near*scale,floor,x,floor,blue,1.5,'4 4')+text(x-near*scale-12,151,'2 m',blue,'end',true):'')+
        rect(x-11,y,22,151-y,'#144e68',2,mint)+
        repeat(Math.floor((151-y)/16),i=>path(`M${x-10} ${151-i*16}l20 -16h-20l20 16Z`,'none','#5eb1c5',1.5))+
        rect(x-17,y-4,34,8,'#d0634e',2,gold)+
        (r===2?sight(far,blue):'')+sight(near,gold)+lamp(x,y)+
        text(x+20,y+5,`${n} m`,mint,'start')+
        text(r===2?x-(far+near)*scale/2:x-near*scale/2,172,r===2?`${2*k}√3 m apart`:`${distance} m`,ink)
    }
  })
}

function pond(x,y,r) {
  return circle(x,y,r+5,'#1b5452')+circle(x,y,r,lake,mint,1.5)+
    `<g class="sky-float">${repeat(6,i=>{
      const a=x+(i%2?-.51:.23)*r, b=y+((i%3)-.7)*r*.49
      return path(`M${a} ${b}q4 -4 8 0t8 0`,'none','#42b9c7',2)
    })}</g>`
}
function track(x,y,angle,len,color=gold) {
  return `<g transform="translate(${x} ${y}) rotate(${angle})">
    ${repeat(Math.floor(len/10),i=>rect(i*10+1,-6,4,12,brass,1))}
    ${line(0,-3,len,-3,color,1.8)}${line(0,3,len,3,color,1.8)}
    </g>`
}
function tangents(r,s) {
  const [a,b,c]=[[3,4,5],[5,12,13],[8,15,17]][s%3]
  const k=2+s%3
  const R=a*k, D=c*k, L=b*k
  const offset=3+s%4, x0=4+s%4, long=offset+x0
  // First set the angle, then practise correcting a tilted rail by a given turn.
  const turn=r===0 && s%4!==0
  const initial=[70,110,80,105][s%4]
  const direction=initial<90?1:-1
  const railAngle=n=>turn?initial+direction*n:n
  const answer=[turn?Math.abs(90-initial):90,L,x0][r]
  const scale=Math.min(136/L,51/R)
  const vr=R*scale
  const angle=n=>(90-n)*rad
  return instrument({
    title:['Skim the shore','One dry track','The twin sidings'][r],
    task:[
      turn?`The rail starts at ${initial}° to the radius. By how many degrees must you ${direction>0?'increase':'decrease'} that angle so the rail just touches the pond at T?`:
      'Swing the rail through T until it just touches the round pond. Set the angle between radius TO and the right-hand rail.',
      `Track PT grazes the pond at T. From centre O, the station P is ${D} m away. Radius OT is ${R} m. Extend the rail from T to P.`,
      `Two tracks from P touch the same pond at A and B. PA = (2x + ${offset}) m and PB = (x + ${long}) m. Set x so both reach P exactly.`
    ][r],
    hints:[
      ['A rail cutting through the pond meets the circle twice. A tangent touches once.',
       turn?`A tangent makes a 90° angle with the radius. Find the difference between ${initial}° and 90°.`:
       'The tangent is perpendicular to the radius at T. Make a square corner of 90°.'],
      ['The radius to the point of contact is perpendicular to the track. OP is the hypotenuse.',
       `PT² = OP² − OT² = ${D}² − ${R}² = ${L*L}. The positive length is ${L} m.`],
      ['Tangent lengths from the same outside point are equal, even though their directions differ.',
       `2x + ${offset} = x + ${long}. Subtract x and then ${offset} from both sides. This gives x = ${x0}.`]
    ][r],
    lesson:[
      turn?`The angle starts at ${initial}°. We need 90° between the radius and the tangent.\nThe gap is ${Math.max(90,initial)}° − ${Math.min(90,initial)}° = ${answer}°.\nTurn the rail by ${answer}°. Check that ${initial}° ${direction>0?'+':'−'} ${answer}° = 90°.`:
      'The rail must touch the circle only at T.\nThe radius OT is perpendicular to a tangent at T.\nSet the angle at T to 90°. A tilt either way would cut through the water.',
      `At T the radius and track form a right angle. OP is the longest side.\nBy Pythagoras, PT² = OP² − OT² = ${D}² − ${R}² = ${L*L}.\nTrack length PT = √${L*L} = ${L} m. A length must be positive.`,
      `Tangents from P are equal. Set 2x + ${offset} = x + ${long}.\nSubtract x from both sides. Then x + ${offset} = ${long}, so x = ${long} − ${offset} = ${x0}.\nCheck both lengths. PA = 2 × ${x0} + ${offset} = ${2*x0+offset} m. PB = ${x0} + ${long} = ${x0+long} m.`
    ][r],
    label:[turn?'Turn by':'Rail angle','Track length','Value of x'][r],unit:['°',' m',''][r],
    min:turn?0:r===0?70:1,max:[turn?30:110,L+5,x0+4][r],step:r===0?5:1,solution:answer,
    start:turn?0:r===0?initial:1,
    drag:r===0?(x,y)=>{
      const degrees=(Math.atan2(x-180,y-44)/rad+180)%180
      return turn?(degrees-initial)*direction:degrees
    }:
      r===1?(x)=>(x-128)/scale:undefined,
    feedback:n=>[
      turn?`The angle is now ${railAngle(n)}°. Turn ${n<answer?'a bit more':'a little less'} to reach a square corner.`:
      `The rail cuts into the ${n<90?'right':'left'} bank. Rotate toward a right angle at T.`,
      `${n}² + ${R}² = ${n*n+R*R}, ${n<L?'less':'more'} than ${D}². Try a ${n<L?'longer':'shorter'} rail.`,
      `PA is ${2*n+offset} m and PB is ${n+long} m. The upper track grows twice as fast. Try ${n<x0?'increasing':'decreasing'} x.`
    ][r],
    describe:n=>[
      `Angle between radius and rail ${railAngle(n)} degrees.`,
      `Right triangle with radius ${R} m and hypotenuse ${D} m. Rail built ${n} m.`,
      `Top track PA is ${2*n+offset} m. Bottom track PB is ${n+long} m.`
    ][r],
    draw(n) {
      if(r===0) {
        n=railAngle(n)
        const dx=112*Math.cos(angle(n)), dy=112*Math.sin(angle(n))
        return pond(180,102,58)+line(180,44,180,102,mint,3)+
          circle(180,102,4,ink)+text(180,123,'O')+
          track(180-dx,44-dy,90-n,224)+
          (n===90?path('M180 59h15V44','none',mint,2):'')+
          text(179,29,'T')+lamp(180,44)+handle(180+dx*.45,44+dy*.45)+
          text(212,85,`${n}°`,gold,'start')
      }
      if(r===1) {
        const x=128,y=92-vr,px=x+L*scale
        return pond(x,92,vr)+line(x,92,x,y,mint,2)+line(x,92,px,y,blue,2)+
          line(x,y,px,y,ink,2,'4 5')+path(`M${x} ${y+11}h11v-11`,'none',mint,2)+
          track(x,y,0,n*scale)+circle(x,92,3,mint)+handle(x+n*scale,y)+lamp(px,y)+
          text(x-14,y+4,'T')+text(x-10,110,'O')+text(px,y-15,'P')+
          text(x-12,95-vr/2,`${R} m`,mint,'end')+text(x+L*scale/2+20,114-vr/2,`${D} m`,blue)+
          text(x+L*scale/2,y-13,`${n} m`,gold)
      }
      const x=99,y=90, radius=60, d=156, tx=x+radius*radius/d
      const length=Math.sqrt(d*d-radius*radius)
      const rise=Math.sqrt(radius**2-(tx-x)**2)
      const side=(top,n,color)=>{
        const ty=y+(top?-rise:rise)
        const rot=Math.atan2(y-ty,x+d-tx)/rad
        const len=length*n/(2*x0+offset)
        return line(x,y,tx,ty,mint)+line(tx,ty,x+d,y,ink,1.7,'5 5')+
          track(tx,ty,rot,len,color)+circle(tx,ty,4,color)+
          text(tx-9,ty+(top?-9:19),top?'A':'B')+
          text(200,top?34:156,`${top?'PA':'PB'} = ${n} m`,color)
      }
      return pond(x,y,radius)+line(x,y,x+d,y,blue,1.5,'3 4')+
        side(true,2*n+offset,gold)+side(false,n+long,mint)+
        circle(x,y,4,mint)+text(x-15,y+6,'O')+lamp(x+d,y)+text(x+d+12,y+4,'P',ink,'start')
    }
  })
}

// Sector, arc and segment are intentionally shown on the same dial.
function dial(r,s) {
  const radius=[14,21,7][s%3], angle=[[90,120,180],[180,120,90],[90,90,90]][r][s%3]
  const whole=22*radius*radius/7, edge=44*radius/7
  const area=whole*angle/360, arc=edge*angle/360
  const cut=area-radius**2/2
  const polar=(a,d)=>[153+Math.sin(a*rad)*d,90-Math.cos(a*rad)*d]
  const answer=r===2?radius:angle
  return instrument({
    title:['Moonlight by the slice','Trim the golden rim','Crescent of brass'][r],
    task:[
      `Turn the hand to light a sector of ${fmt(area)} cm² on a dial of radius ${radius} cm. Use π = 22/7.`,
      `The curved rim needs exactly ${fmt(arc)} cm of gold. Set the central angle for a radius of ${radius} cm. Use π = 22/7.`,
      `Resize a 90° dial until the golden segment between chord and arc covers ${cut} cm². Use π = 22/7.`
    ][r],
    hints:[
      ['A sector takes the same fraction of the whole area as its angle takes of 360°.',
       `Full area = π × ${radius}² = ${whole} cm². Turn through ${fmt(area)}/${whole} of 360°, or ${angle}°.`],
      ['Only the arc is plated. Compare the gold length with the whole circumference, 2πr.',
       `A full rim measures ${edge} cm. The angle is 360° × ${arc}/${edge} = ${angle}°.`],
      ['The straight chord cuts a right triangle out of a quarter circle. Subtract its area.',
       `πr²/4 − r²/2 = 2r²/7. Set 2r²/7 = ${cut}. Then r² = ${radius**2} and r = ${radius} cm.`]
    ][r],
    lesson:[
      `Whole area = πr² = (22/7) × ${radius}² = ${whole} cm².\nThe lit area is ${fmt(area)}/${whole} of the circle. That’s ${fraction(area,whole)} of a turn.\nThe angle is ${fraction(area,whole)} × 360° = ${angle}°.`,
      `Full rim = 2πr = 2 × (22/7) × ${radius} = ${edge} cm.\nThe gold covers ${arc}/${edge} of the rim, or ${fraction(arc,edge)} of a turn.\nThe angle is ${fraction(arc,edge)} × 360° = ${angle}°. Only the curved edge gets gold.`,
      `Quarter circle = πr²/4. The right triangle inside it has area r²/2.\nSubtract. With π = 22/7, the segment is 2r²/7 = ${cut} cm². So r² = ${cut} × 7 ÷ 2 = ${radius*radius}.\nRadius = ${radius} cm. Check the areas. ${area} − ${radius*radius/2} = ${cut} cm².`
    ][r],
    label:r===2?'Radius':'Central angle',unit:r===2?' cm':'°',solution:answer,start:r===2?12:30,
    min:r===2?5:15,step:r===2?1:15,max:r===2?24:345,
    drag:(x,y)=>r===2 ? Math.hypot(x-153,y-90)/3.2 : (Math.atan2(x-153,90-y)/rad+360)%360,
    describe:n=>[
      `${n} degree sector. Area about ${fmt(whole*n/360)} square centimetres.`,
      `${n} degree arc. Length about ${fmt(edge*n/360)} centimetres.`,
      `Gold segment in a quarter circle, radius ${n} centimetres.`
    ][r],
    feedback:n=>[
      `The glow covers about ${fmt(whole*n/360)} cm². ${n<answer?'Open the sector wider.':'Turn the hand back.'}`,
      `That curve needs about ${fmt(edge*n/360)} cm of trim. Try a ${n<answer?'larger':'smaller'} angle.`,
      `The segment covers about ${fmt(2*n*n/7)} cm². Try a ${n<answer?'larger':'smaller'} radius.`
    ][r],
    draw(n) {
      const d=r===2?3.2*n:67
      const a=r===2?90:n
      const [x,y]=polar(a,d)
      const curve=`M153 ${90-d}A${d} ${d} 0 ${a>180?1:0} 1 ${x} ${y}`
      const face=circle(153,90,d+8,brass,gold,2)+circle(153,90,d+3,navy,'#e49944',1)
      const marks=repeat(24,i=>line(...polar(i*15,d-5),...polar(i*15,d-1),i%6?blue:ink,i%6?1:3))
      const slice=path(curve+'L153 90Z',r===0?'#e59932':'#17577a',mint,1.5)
      const goldEdge=path(curve,r===2?gold:'none',gold,r===1?6:2)
      return face+slice+marks+goldEdge+
        (r===2?line(153,90-d,x,y,ink,2)+path('M153 82h8v8','none',mint,2):'')+
        line(153,90,x,y,mint,2)+circle(153,90,6,brass,gold,2)+handle(x,y)+
        text(130,116,`${a}°`)+
        text(249,49,'Radius',blue,'start',true)+text(249,74,`${r===2?n:radius} cm`,mint,'start')+
        text(249,112,['Lit area','Gold arc','Target'][r],blue,'start',true)+
        text(249,137,r===2?`${cut} cm²`:`${Number.isInteger((r?edge:whole)*a/360)?'':'≈ '}${fmt((r?edge:whole)*a/360)} cm${r?'':'²'}`,gold,'start')
    }
  })
}

function boiler(r,s) {
  const R=[3,6,9][s%3], h=[6,8,10][s%3]
  const base=R*R, cylinder=base*h, dome=2*R**3/3
  const wall=2*R*h, roof=2*R*R
  const max=r===2?12:h+5
  const target=r===2?R:h
  const total=n=>[base*n,base*n+dome,2*n*(h+n)][r]
  const unit=r===2?'m²':'m³'
  const amount=n=>`${total(n)}π ${unit}`
  const scale=Math.min(10,116/((r===2?h:max)+(r===0?0:r===1?R:12)))
  return instrument({
    title:['Refill the boiler','Room in the roof','Paint the tank'][r],
    task:[
      `Pour ${cylinder}π m³ into an upright cylindrical water tank of radius ${R} m. Set the water depth.`,
      `Build a tank of volume ${cylinder+dome}π m³. A hemisphere caps a cylinder, both of radius ${R} m. Set just the cylinder height.`,
      `Paint the cylindrical wall and hemispherical roof with ${wall+roof}π m² of paint. The wall is ${h} m high. Set the shared radius. Skip the floor.`
    ][r],
    hints:[
      ['Each metre of depth adds one circular base area. Volume equals base area times depth.',
       `π × ${R}² × depth = ${cylinder}π. Cancel π and divide by ${base} to get ${h} m.`],
      ['Subtract half a sphere from the required volume, then divide by the base area.',
       `The dome holds 2π × ${R}³/3 = ${dome}π m³. The cylinder needs ${cylinder}π m³. Divide by ${base}π m² for ${h} m.`],
      ['Use 2πrh for the curved wall and 2πr² for the dome. Their shared circle stays hidden.',
       `2πr(${h} + r) = ${wall+roof}π. Find factors of ${(wall+roof)/2} that differ by ${h}, namely ${R} and ${R+h}. Take r = ${R} m.`]
    ][r],
    lesson:[
      `Base area = πr² = π × ${R}² = ${base}π m².\nVolume = base area × depth. So ${base}π × depth = ${cylinder}π.\nDivide both sides by ${base}π. Depth = ${cylinder} ÷ ${base} = ${h} m.`,
      `Dome volume = 2πr³/3 = 2π × ${R}³ ÷ 3 = ${dome}π m³.\nCylinder volume = ${cylinder+dome}π − ${dome}π = ${cylinder}π m³.\nBase area = π × ${R}² = ${base}π m². Cylinder height = ${cylinder}π ÷ (${base}π) = ${h} m.`,
      `Wall plus dome = 2πr × ${h} + 2πr² = ${wall+roof}π.\nDivide by 2π. We need r(r + ${h}) = ${(wall+roof)/2}. The positive factors ${R} and ${R+h} differ by ${h}.\nRadius = ${R} m. Check the paint. ${wall}π + ${roof}π = ${wall+roof}π m².`
    ][r],
    solution:target,label:['Water depth','Cylinder height','Shared radius'][r],unit:' m',max,start:r===2?5:2,
    drag:(x,y)=>r===2?Math.abs(x-134)/scale:(145-y)/scale,
    describe:n=>`Radius ${r===2?n:R} m. ${r?'Wall height':'Water depth'} ${r===2?h:n} m. ${amount(n)}.`,
    feedback:n=>`Now ${amount(n)}, ${n<target?'short of':'over'} the target. ${r===1?'Keep the dome volume fixed as you change the cylinder.':r===2?'The radius changes the wall and the roof together.':'Each extra metre adds '+base+'π m³.'}`,
    draw(n) {
      const w=scale*(r===2?n:R), x=134-w, y=145-scale*(r===2?h:n)
      const top=r===0?145-scale*max:y, lip=w*.18
      const ellipse=(cy,color,stroke)=>`<ellipse cx="134" cy="${cy}" rx="${w}" ry="${lip}" fill="${color}" stroke="${stroke}" stroke-width="1.5"/>`
      const paint=r===2
      return line(45,159,222,159,blue)+
        rect(x,top,2*w,145-top,'#163861',0,blue)+ellipse(145,paint?brass:lake,mint)+
        rect(x,y,2*w,145-y,paint?'#b66a3b':'#13798e',0,paint?gold:mint)+
        (r?path(`M${x} ${top}a${w} ${w} 0 0 1 ${2*w} 0Z`,paint?'#efa33b':'#29afb3',paint?gold:mint,2):
          ellipse(top,'#7dcaff27',blue))+
        ellipse(y,paint?'#df8642':'#40cada',paint?gold:mint)+
        rect(x+w*.26,top+3,w*.26,142-top,'#ffffff25',3)+
        line(134,top,134+w,top,ink,2)+
        (r?lamp(134,top-w):`<g class="sky-float">${repeat(7,i=>circle(x+w*(.3+(i*.87)%1.4),145-(145-y)*(.12+i*.13),1+i%2,'#98fff583'))}</g>`)+
        handle(paint?134+w:x,y)+
        text(134,174,`r = ${r===2?n:R} m`,mint)+
        text(x-10,(145+y)/2+6,`${r===2?h:n} m`,gold,'end')+
        text(226,49,paint?'Paint used':'Volume',blue,'start',true)+text(226,74,amount(n),gold,'start')+
        text(226,112,'Target',blue,'start',true)+text(226,137,amount(target),mint,'start')
    }
  })
}

// Frequency groups are half-open, with no gaps between classes.
function timetable(r,s) {
  const f=[
    [[2,4,3,1],[1,3,4,2],[3,4,2,1]],
    [[2,5,2,1],[1,5,3,1],[1,2,5,2]],
    [[3,5,2,1],[1,4,5,1],[2,6,5,1]]
  ][r][s%3]
  const total=f.reduce((a,b)=>a+b)
  const weighted=f.reduce((sum,v,i)=>sum+v*(5+i*10),0)
  const mid=f.findIndex((_,i)=>f.slice(0,i+1).reduce((a,b)=>a+b)>=total/2)
  const cf=f.slice(0,mid).reduce((a,b)=>a+b)
  const peak=f.indexOf(Math.max(...f)), left=f[peak]-f[peak-1], right=f[peak]-f[peak+1]
  const answer=[weighted/total,mid*10+(total/2-cf)*10/f[mid],peak*10+left*10/(left+right)][r]
  const stat=['mean','median','mode'][r]
  const groups=f.map((count,i)=>`${i*10}–${i*10+10} min × ${count}`).join(', ')
  const rows=f.map((count,i)=>`${count} × ${5+i*10}`).join(' + ')
  return instrument({
    title:['Average delay','The halfway whistle','Rush hour'][r],
    task:`Drag the clock to the estimated ${stat} delay. Bars count trains by delay in minutes, including each lower endpoint only. ${groups}.`,
    hints:[
      ['Use each group midpoint as its representative time. Weight each midpoint by its train count.',
       `(${rows}) ÷ ${total} = ${weighted} ÷ ${total} = ${answer} min.`],
      [`Count to N/2 = ${total/2}. The class that reaches this mark starts at ${10*mid} minutes. Interpolate within it.`,
       `Before that group are ${cf} trains. Go (${total/2} − ${cf})/${f[mid]} of the way across 10 min. Add ${mid*10} for ${answer} min.`],
      ['Find the tallest bar. Compare its height differences with the bars immediately to its left and right.',
       `Left gap = ${left}, right gap = ${right}. Start at ${peak*10} and add 10 × ${left}/(${left} + ${right}) = ${answer-peak*10} min.`]
    ][r],
    lesson:[
      `Use 5, 15, 25 and 35 minutes as the middle times of the four groups.\nMultiply each time by its train count. ${rows} = ${weighted} minutes.\nEstimated mean = total minutes ÷ trains = ${weighted} ÷ ${total} = ${answer} min.`,
      `Half of ${total} trains is ${total/2}. Before the ${10*mid}–${10*mid+10} min group, we have ${cf}.\nWe need ${total/2} − ${cf} = ${total/2-cf} of the ${f[mid]} trains in that group. Move ${total/2-cf}/${f[mid]} of the way across its 10 minutes.\nEstimated median = ${10*mid} + (${total/2-cf}/${f[mid]}) × 10 = ${answer} min.`,
      `The tallest bar has ${f[peak]} trains in the ${10*peak}–${10*peak+10} min group.\nCompare it to its neighbours. Left gap = ${f[peak]} − ${f[peak-1]} = ${left}. Right gap = ${f[peak]} − ${f[peak+1]} = ${right}.\nMove the left gap’s share across the group. Estimated mode = ${10*peak} + 10 × ${left}/(${left} + ${right}) = ${answer} min.`
    ][r],
    label:['Mean delay','Median delay','Mode estimate'][r],unit:' min',min:0,max:40,start:5,solution:answer,
    drag:x=>(x-40)/7,
    describe:n=>`Trains by delay. ${groups}. Clock set to ${n} minutes.`,
    feedback:n=>[
      `A mean of ${n} implies ${total*n} minutes in total. The midpoints give ${weighted} minutes. Try a ${n<answer?'later':'sooner'} time.`,
      n<mid*10||n>=mid*10+10 ? `The halfway count falls in the ${10*mid}–${10*mid+10} group. Move the clock there.`:`The clock is in the right group. Move ${n<answer?'right':'left'} to reach the halfway count.`,
      n<peak*10||n>=peak*10+10 ? 'Look for the tallest bar. Its interval contains the mode estimate.' : `You found the modal group. The two gaps of ${left} and ${right} pull the estimate toward the taller neighbour.`
    ][r],
    draw(n) {
      const x=40+7*n
      return `<g transform="rotate(-90 22 83)">${text(22,83,'Trains',blue,'middle',true)}</g><g transform="rotate(90 338 84)">${text(338,84,'Delay (min)',blue,'middle',true)}</g>`+
        repeat(4,i=>{
          const y=142-15*f[i]
          return rect(40+70*i,y,70,142-y,(i*10<=n&&n<i*10+10)?'#236885':'#184471',3,blue)+
            repeat(f[i],j=>rect(52+70*i,130-15*j,46,8,j%2?'#58bac1':mint,3)+
              repeat(4,w=>rect(56+70*i+w*10,132-15*j,6,4,'#154467',1)))+
            text(75+70*i,y-7,f[i],ink)
        })+line(37,143,323,143,blue,2)+
        repeat(5,i=>text(40+70*i,165,i*10,blue))+
        line(x,37,x,144,gold,2,'4 3')+circle(x,28,14,navy,gold,3)+
        line(x,28,x,19,mint,2)+line(x,28,x+9*Math.sin(n*6*rad),28-9*Math.cos(n*6*rad),gold,2)+
        path(`M${x} 145l-6 -9h12Z`,gold)
    }
  })
}

function tickets(r,s) {
  const [total,count]=[
    [[15,6],[16,12],[18,6]],[[12,8],[15,9],[18,9]]
  ][r][s%3]
  const fixed=total-count
  const target=fraction(r===0?count:fixed,total)
  const pool=n=>r===0?total:n+fixed
  const chance=n=>fraction(r?fixed:n,pool(n))
  const max=r?20-fixed:total
  return instrument({
    title:['Lucky tickets','The golden exception'][r],
    task:r===0 ?
      `One of ${total} tickets is drawn uniformly at random. Tap teal tickets to turn them gold until the chance of drawing gold is ${target}.`:
      `Keep ${fixed} teal tickets. Tap empty slots to add gold ones. Each ticket has equal chance. Make the chance of drawing a non-gold ticket ${target}.`,
    hints:r===0 ?
      ['The denominator is the total number of tickets. Spread them into equal groups using the denominator of the target fraction.',
       `Gold count = total × probability = ${total} × ${target} = ${count}.`]:
      ['Every non-gold ticket is teal. Its count stays fixed, while the total grows as you add gold.',
       `${fixed} ÷ total = ${target}, so total = ${total}. Add ${total} − ${fixed} = ${count} gold tickets.`],
    lesson:r===0 ?
      `The target is ${target}. Split ${total} tickets into ${total/gcd(count,total)} equal groups of ${gcd(count,total)}.\nMake ${count/gcd(count,total)} of those groups gold. That’s ${count/gcd(count,total)} × ${gcd(count,total)} = ${count} gold tickets.\nP(gold) = gold ÷ total = ${count}/${total} = ${target}.`:
      `The ${fixed} teal tickets must be ${target} of the total.\nTotal tickets = ${fixed} ÷ (${target}) = ${total}. Add ${total} − ${fixed} = ${count} gold tickets.\nCheck the complement. P(teal) = 1 − P(gold) = 1 − ${fraction(count,total)} = ${target}.`,
    label:'Gold tickets',min:0,max,solution:count,tokens:true,
    describe:n=>`${n} gold, ${pool(n)-n} teal. Current chance of ${r?'teal':'gold'} is ${chance(n)}.`,
    feedback:n=>`P(${r?'teal':'gold'}) is ${chance(n)}. ${n<count?'Add':'Remove'} gold to ${r?(n<count?'lower':'raise'):(n<count?'raise':'lower')} it.`,
    draw(n,selected){
      return rect(21,27,190,127,'#643c27',26,gold)+rect(27,33,178,115,'#103859',21,brass)+
        rect(46,19,140,11,'#a96035',4,gold)+rect(46,152,140,11,'#a96035',4,gold)+
        repeat(r?20:total,i=>{
          const index=r?i-fixed:i
          const color=selected.has(index)?gold:mint
          const empty=r&&index>=0&&color!==gold
          return `<g ${index>=0?`data-sky-index="${index}"`:''} transform="translate(${50+(i%5)*33} ${52+Math.floor(i/5)*26})">
            ${rect(-16,-13,32,26,'transparent')}
            ${empty?rect(-13,-9,26,18,'#092344',3,'#40759b')+path('M-4 0H4 M0 -4V4','none',blue,1.5):
              `<g transform="rotate(${(i*7)%15-7})">
                ${rect(-13,-9,26,18,color,3)}
                ${circle(-13,0,2.5,'#103859')}${circle(13,0,2.5,'#103859')}
                ${color===gold?path('M0 -6L4 0L0 6L-4 0Z',brass):circle(0,0,4,lake)}
              </g>`}
            </g>`
        })+text(227,53,`Gold × ${n}`,gold,'start')+text(227,78,`Teal × ${pool(n)-n}`,mint,'start')+
        text(227,113,`P(${r?'teal':'gold'})`,blue,'start',true)+text(227,138,chance(n),ink,'start')
    }
  })
}

// Each cell represents an ordered pair, even when two sums are equal.
function dice(s) {
  const goal=[7,8,9,6][s%4]
  const pairs=Array.from({length:36},(_,i)=>[Math.floor(i/6)+1,i%6+1])
  const winners=pairs.map(([a,b],i)=>a+b===goal?i:-1).filter(i=>i>=0)
  const lesson=`Each of 6 first rolls can pair with 6 second rolls. That gives 6 × 6 = 36 equally likely pairs.\nThese ${winners.length} pairs make ${goal}. ${winners.map(i=>"("+pairs[i].join(", ")+")").join(" · ")}.\nProbability = winning pairs ÷ all pairs = ${winners.length}/36${fraction(winners.length,36)===winners.length+"/36"?"":" = "+fraction(winners.length,36)}.`
  return {
    title:'Roll for moonlight',
    task:`Two fair dice roll independently. Tap every pair that adds to ${goal}. Gold rows show die one, teal columns show die two. Each square shows their sum.`,
    hints:['Follow a diagonal. When the first die increases by one, the second must drop by one.',
      `Mark these pairs once each. ${winners.map(i=>'('+pairs[i].join(', ')+')').join(' · ')}.`],
    lesson,solution:winners.slice(),
    mount(container,onChange=()=>{}){
      container.innerHTML=`<div class="sky-stage">
        <div class="sky-board" role="group" aria-label="Die pairs">
          <strong>+</strong>${repeat(6,i=>`<strong>${i+1}</strong>`)}
          ${pairs.map(([a,b])=>`${b===1?`<strong class="sky-row">${a}</strong>`:''}<button type="button" aria-pressed="false" aria-label="${a} plus ${b} equals ${a+b}">${a+b}</button>`).join('')}
        </div>
        <div class="sky-label">Chance of marked pairs<output aria-live="polite">0/36</output></div>
        </div>`
      const output=container.querySelector('output')
      const buttons=[...container.querySelectorAll('button')]
      const marked=new Set()
      function mark(i,on) {
        if(on) marked.add(i)
        else marked.delete(i)
        buttons[i].setAttribute('aria-pressed', String(on))
        output.textContent=`${marked.size}/36`
      }
      buttons.forEach((button,i)=>button.addEventListener('click',()=>{
        mark(i,!marked.has(i))
        onChange()
      }))
      return {
        solve(){buttons.forEach((_,i)=>mark(i,winners.includes(i)))},
        check(){
          for(const i of marked) if(!winners.includes(i)){
            const [a,b]=pairs[i]
            return {ok:false,feedback:`${a} + ${b} is ${a+b}. Tap that square again to remove it.`}
          }
          const missing=winners.find(i=>!marked.has(i))
          if(missing!==undefined) return {ok:false,feedback:`Look in gold row ${pairs[missing][0]}. Which second die makes ${goal}?`}
          return {ok:true,feedback:lesson}
        }
      }
    }
  }
}

export function make(ch,round,seed=0) {
  if(ch===14) return round===2?dice(seed):tickets(round,seed)
  return [searchlight,survey,tangents,dial,boiler,timetable][ch-8](round,seed)
}
