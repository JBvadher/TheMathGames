// Moonlight Express, stations 1–7. Every scene is also operable with its labelled sliders.
const gold = '#ffc955', mint = '#69edd1', cream = '#fff5d9', ice = '#91ccff', coral = '#ff8976'
const deep = '#071c3b', teal = '#147e83', gridInk = '#31557d'
const times = (n, fn) => Array.from({length:n}, (_, i) => fn(i)).join('')
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.round(v)))
const path = (d, color, w=3, fill='none', attrs='') =>
  `<path d="${d}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" fill="${fill}" ${attrs}/>`
const line = (x,y,X,Y,color,w=3,attrs) => path(`M${x} ${y}L${X} ${Y}`,color,w,'none',attrs)
const rect = (x,y,w,h,r,c,s='none',sw=2) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}" stroke-width="${sw}"/>`
const dot = (x,y,r,c,s='none',sw=2) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${s}" stroke-width="${sw}"/>`
const text = (x,y,t,c=cream,size=19,anchor='middle') =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="900" text-anchor="${anchor}" fill="${c}" stroke="${deep}" stroke-width="3" paint-order="stroke">${t}</text>`
const group = (content, cls='') => `<g class="${cls}">${content}</g>`
const at = (x,y,art,scale=1) => `<g transform="translate(${x} ${y}) scale(${scale})">${art}</g>`
const dashed = 'stroke-dasharray="5 5"'
const glow = (x,y,c=gold,r=9) => group(dot(x,y,r*2.4,c+'23')+dot(x,y,r*1.7,c+'42'),'mx-pulse')+
  dot(x,y,r,c,deep,2)+dot(x-2,y-2,r*.36,cream)
const spark = (x,y,c=gold,r=8) => at(x,y,path('M0 -10 Q1 -1 8 0Q1 1 0 10Q-1 1 -8 0Q-1 -1 0 -10Z',c,1,c),r/10)
const starfield = group(times(35,i=>dot((i*113+34)%514,(i*i*29+19)%169,1+i%3*.45,ice+'66'))+
  spark(40,27,cream,5)+spark(487,43,ice,7)+spark(211,17,cream,4),'mx-pulse')
const hills = path('M0 137L38 115L64 126L113 85L149 123L179 110L235 151L318 116L356 130L437 80L462 107L520 89V174H0Z','none',0,'#1c4772')+
  path('M0 111Q93 167 200 158T433 153L520 116V174H0Z','none',0,'#0c3056')+
  times(15,i=>at((i*97)%520,158+(i*19)%16,path('M0 -37L-8 -21H-4L-12 -11H-6L-15 0H15L6 -11H12L4 -21H8Z','none',0,deep),.5+i%5*.17))
const status = (copy, color=cream) => `<span style="color:${color}">${copy}</span>`
const match = (copy, ok) => status(copy, ok ? mint : cream)
const control = (label, min, max, start, answer) => ({label, min, max, start, answer})

// The art and the accessible status strip are derived from the same state as check().
function game({title, task, hints, lesson, controls, draw, move, diagnose}) {
  const solution = controls.map(c=>c.answer)
  function mount(container,onChange=()=>{}) {
    const values = controls.map(c=>c.start)
    container.innerHTML = `<div class="mx-stage">
      <svg class="mx-view${move?' mx-touch':''}" viewBox="0 0 520 174" aria-hidden="true">${starfield}<g class="mx-art"></g></svg>
      <div class="mx-info" aria-live="polite" aria-atomic="true"></div>
      <div class="mx-console">${controls.map(({label,min,max,start})=>`
        <div class="mx-control">
          <span class="mx-name">${label} <span class="mx-number"></span></span>
          <button type="button" class="mx-adjust" aria-label="Decrease ${label}">−</button>
          <input type="range" aria-label="${label}" class="mx-range" min="${min}" max="${max}" value="${start}">
          <button type="button" class="mx-adjust" aria-label="Increase ${label}">+</button>
        </div>`).join('')}</div>
    </div>`
    const svg = container.querySelector('.mx-view'), art = svg.querySelector('.mx-art')
    const info = container.querySelector('.mx-info')
    const knobs = [...container.querySelectorAll('.mx-control')].map((node,i)=>{
      const [less,more] = node.querySelectorAll('button')
      const slider = node.querySelector('input')
      const number = node.querySelector('.mx-number')
      less.addEventListener('click',()=>set(i,values[i]-1))
      more.addEventListener('click',()=>set(i,values[i]+1))
      slider.addEventListener('input',()=>set(i,Number(slider.value)))
      return v=>{
        const {min,max} = controls[i]
        slider.value = v
        slider.style.setProperty('--mx-fill',100*(v-min)/(max-min)+'%')
        number.textContent = v
        less.setAttribute('aria-disabled',v===min)
        more.setAttribute('aria-disabled',v===max)
      }
    })
    function paint() {
      knobs.forEach((sync,i)=>sync(values[i]))
      const [picture,...details] = draw(...values)
      art.innerHTML = picture
      info.innerHTML = details.join('')
    }
    function set(i,v) {
      const {min,max} = controls[i]
      const next = clamp(v,min,max)
      if (next===values[i]) return
      values[i] = next
      paint()
      onChange()
    }
    if (move) {
      function point(event) {
        const inverse = svg.getScreenCTM()?.inverse()
        if (!inverse) return
        const {x,y} = new DOMPoint(event.clientX,event.clientY).matrixTransform(inverse)
        move(x,y,values,set)
      }
      svg.addEventListener('pointerdown',event=>{
        if (event.button!==0 || !event.isPrimary) return
        svg.setPointerCapture(event.pointerId)
        point(event)
      })
      svg.addEventListener('pointermove',event=>{
        if (svg.hasPointerCapture(event.pointerId)) point(event)
      })
    }
    paint()
    return {
      check(){
        const ok = values.every((v,i)=>v===solution[i])
        return {ok,feedback:ok ? 'All clear!' : diagnose(...values)}
      },
      solve(){solution.forEach((v,i)=>{values[i]=v}); paint()}
    }
  }
  return {title, task, hints, lesson, solution, mount}
}

const laddu = dot(0,0,8,'#ee873a','#7f3e25',1)+dot(0,-1.5,6.5,gold)+dot(-2,-4,2,cream)+dot(3,2,1.2,'#d87e32')
const bottle = path('M-3 -8H3V-5L6 -2V8H-6V-2L-3 -5Z',deep,1,cream)+rect(-6,-1,12,6,1,'#51b8e7')+rect(-4,-10,8,3,1,coral)
const wheel = dot(0,0,12,deep,'#6893ac',2)+dot(0,0,8,'#305577',deep)+dot(0,0,4,gold)
function carriage(x,w,food,milk) {
  const row = (n,art,y)=>{
    const pitch = Math.min(21,(w-13)/Math.max(n,1))
    return n===0 ? text(w/2,y+6,'–',ice) :
      n>5 ? at(w/2-18,y,art)+text(w/2+11,y+7,'×'+n) :
      times(n,i=>at(w/2+pitch*(i-(n-1)/2),y,art,Math.min(1.1,pitch/17)))
  }
  return at(x,54,rect(0,0,w,78,9,teal,deep,3)+rect(-3,-5,w+6,10,5,'#408eac',deep)+
    rect(5,8,w-10,55,6,'#072440','#45a5ac')+rect(0,67,w,4,2,gold)+
    at(16,82,wheel)+at(w-16,82,wheel)+row(food,laddu,23)+row(milk,bottle,47))
}
function splitCargo(k) {
  const n = [4,3,5,6][k], a=2*n, b=3*n
  return game({
    title:'The snack express',
    task:`Split ${a} laddus and ${b} milk bottles across as many carriages as possible. Give each carriage the same load with nothing left over.`,
    hints:['Move the slider. A spare laddu or bottle means the carriage count does not divide both totals.',
      `${a} = 2 × ${n} and ${b} = 3 × ${n}. Try ${n} carriages. Can 2 and 3 be divided into any smaller identical loads?`],
    lesson:`Split the sweets. ${a} ÷ ${n} = 2 laddus each.\nSplit the milk. ${b} ÷ ${n} = 3 bottles each.\n2 and 3 share only 1 as a factor. So ${n} is the most carriages we can fill. HCF(${a}, ${b}) = ${n}.`,
    controls:[control('Carriages',1,8,n===3?2:3,n)],
    move(x,y,v,set){set(0,1+7*(x-30)/460)},
    draw(c){
      const width=Math.min(147,494/c), left=(520-width*c)/2
      const spare=a%c+b%c
      const count=(n,item)=>n+' '+item+(n===1?'':'s')
      return [hills+line(0,150,520,150,'#7f9db1',5)+times(22,i=>rect(i*25,153,16,6,2,'#8b6243'))+
        line(left+10,122,510-left,122,deep,9)+
        group(times(c,i=>carriage(left+width*i+3,width-6,Math.floor(a/c),Math.floor(b/c))),'mx-arrive')+
        at(128,25,laddu,1.35)+text(148,32,`${a} laddus`,gold,21,'start')+
        at(282,25,bottle,1.25)+text(302,32,`${b} bottles`,ice,21,'start'),
        status(`Each · ${count(Math.floor(a/c),'laddu')} + ${count(Math.floor(b/c),'bottle')}`),
        status(spare?`Left over · ${count(a%c,'laddu')}, ${count(b%c,'bottle')}`:'Nothing left over',spare?coral:mint)]
    },
    diagnose(c){
      if (!(a%c+b%c)) return 'A fair split! Can you use even more carriages and still leave nothing behind?'
      const item=a%c?'laddus':'bottles', amount=a%c?a:b
      return `${amount} ${item} ÷ ${c} leaves ${amount%c} over. Try a carriage count that divides both totals exactly.`
    }
  })
}
function signalSync(k) {
  const [a,b,n]=[[4,6,12],[6,9,18],[3,5,15],[4,5,20]][k]
  const X=t=>62+t*18
  return game({
    title:'Blink and miss it',
    task:`Two signals flash together now. Gold flashes every ${a} minutes and green every ${b}. Set the clock to their first shared flash after now.`,
    hints:[`Tap along the timeline. Look for two lights directly above one another after minute 0.`,
      `Multiples of ${a} begin ${Array.from({length:n/a},(_,i)=>(i+1)*a).join(', ')}. Which is the first multiple of ${b} too?`],
    lesson:`Gold flashes every ${a} min. Its times are ${Array.from({length:n/a},(_,i)=>(i+1)*a).join(", ")}.\nGreen flashes every ${b} min. Its times are ${Array.from({length:n/b},(_,i)=>(i+1)*b).join(", ")}.\nFirst match after zero? Minute ${n}. So LCM(${a}, ${b}) = ${n}.`,
    controls:[control('Minutes',1,24,a,n)],
    move(x,y,v,set){set(0,(x-62)/18)},
    draw(t){
      const track=(gap,y,color)=>rect(9,y-25,38,50,11,deep,ice)+
        (t%gap?dot(28,y,12,gridInk,color):glow(28,y,color,12))+
        line(X(0),y,X(24),y,gridInk,5)+times(25,i=>i%gap?dot(X(i),y,2,ice):glow(X(i),y,color,6))
      return [rect(X(t)-9,18,18,114,9,'#ffffff2e',cream)+track(a,44,gold)+track(b,104,mint)+
        times(13,i=>text(X(i*2),157,i*2,i*2===t?gold:cream,17)),
        status('Gold · '+(t%a?'off':'flash!'),t%a?ice:gold),status('Green · '+(t%b?'off':'flash!'),t%b?ice:mint)]
    },
    diagnose(t){
      if (!(t%a+t%b)) return 'Both are lit, but they met earlier too. Slide back to their first overlap.'
      return `At minute ${t} the ${t%a?'gold':'green'} signal is dark. Look along its row for multiples of ${t%a?a:b}.`
    }
  })
}
const powers='⁰¹²³⁴⁵'
function primeLock(k) {
  const [x,y]=[[2,1],[1,2],[3,1],[2,2]][k]
  const target=2**x*3**y, a=2*target,b=3*target
  const product=(i,j)=>`2${powers[i]} × 3${powers[j]}`
  function gear(n,c,r){
    return group(times(12,i=>`<g transform="rotate(${i*30})">${rect(-7,-r-9,14,19,3,c)}</g>`)+
      dot(0,0,r,c)+dot(0,0,r-6,deep)+text(0,10,n,c,30))
  }
  return game({
    title:'Prime gear lock',
    task:`The lock needs the largest gear size dividing both ${a} and ${b}. Turn the dials to choose the powers of 2 and 3 in that size.`,
    hints:['Each dial counts copies of a prime. Fit as many of each as both numbers contain.',
      `${a} = ${product(x+1,y)} and ${b} = ${product(x,y+1)}. Take the smaller exponent in each pair.`],
    lesson:`Break both sizes into primes. ${a} = ${product(x+1,y)} and ${b} = ${product(x,y+1)}.\nKeep the smaller power of each prime. The power of 2 is ${x}, and the power of 3 is ${y}.\nHCF = ${product(x,y)} = ${target}. That gear fits ${a/target} times in ${a} and ${b/target} times in ${b}.`,
    controls:[control('Power of 2',0,4,1,x),control('Power of 3',0,3,0,y)],
    draw(i,j){
      const g=2**i*3**j
      return [at(206,86,gear('2'+powers[i],gold,48))+at(314,86,gear('3'+powers[j],mint,48))+
        text(260,94,'×',cream,25)+text(72,63,a)+text(72,98,'= '+product(x+1,y),gold,20)+
        text(447,63,b)+text(447,98,'= '+product(x,y+1),mint,20),
        status(`${product(i,j)} = ${g}`),match(`Remainders · ${a%g}, ${b%g}`,!(a%g+b%g))]
    },
    diagnose(i,j){
      if (i>x||j>y) return `Too many copies of ${i>x?2:3}. Both numbers must contain every prime you select.`
      return `This gear divides both. They still share another factor of ${i<x?2:3}.`
    }
  })
}

export function make(ch,round,seed=0) {
  const k=seed%4
  switch(ch) {
    case 1: return [splitCargo,signalSync,primeLock][round](k)
    case 2: return fireflies(round,k)
    case 3: return [crossing,freight,reroute][round](k)
    case 4: return [garden,catchSnack,tangent][round](k)
    case 5: return lamps(round,k)
    case 6: return rigging(round,k)
    case 7: return beacon(round,k)
    default: throw new RangeError('Expected a station between 1 and 7')
  }
}

const signed=n=>n<0?'− '+(-n):'+ '+n
const poly=(a,b,c)=>`${a===1?'':a}x²${b?' '+signed(b).replace(/1$/,(m)=>Math.abs(b)===1?'':m)+'x':''}${c?' '+signed(c):''}`
const fact=n=>`(x ${signed(-n)})`
const positionControls=(lo,hi,a,b,unit)=>[
  control(unit[0],lo,hi,lo,a),control(unit[1],lo,hi,hi,b)
]
function movePair(inverse) {
  return (x,y,[a,b],set)=>{
    const p=inverse(x)
    const i=p===(a+b)/2 ? (a<=b?0:1) : +(Math.abs(p-b)<Math.abs(p-a))
    set(i,p)
  }
}
function pairDiagnosis(a,b,x,y) {
  if(a===y&&b===x) return 'Both positions work! Swap them so the first marker comes before the second.'
  if(a===b) return 'Both markers are together. We need two different positions.'
  if(a===x||b===y) return 'One is in place. Leave the matching marker there and move the other one.'
  return 'Neither marker is in its slot yet. Look for the two places where the curve meets the line.'
}
function axis(lo,hi,X,y){
  return line(12,y,508,y,ice)+times(hi-lo+1,i=>{
    const x=X(i+lo)
    return line(x,y-5,x,y+5,ice,2)+text(x,162,i+lo,cream,19)
  })
}
function bug(x,y,c){
  return at(x,y,group(path('M0 -8Q-23 -24 -13 -7L0 0L13 -7Q23 -24 0 -8',ice,1,'#bdedffbb')+
    dot(0,-8,6,deep)+glow(0,0,c,8),'mx-float'))
}
// Screen-space quadratic via exact Bézier control point for a linearly spaced domain.
function curve(lo,hi,X,Y,c=ice){
  const ctrl=2*Y((lo+hi)/2)-(Y(lo)+Y(hi))/2
  return path(`M${X(lo)} ${Y(lo)}Q${X((lo+hi)/2)} ${ctrl} ${X(hi)} ${Y(hi)}`,c,4)
}
function fireflies(r,k){
  const [p,q]=[
    [[1,5],[2,6],[1,4],[3,6]],
    [[-3,2],[-2,4],[-4,1],[-1,3]],
    [[-2,3],[-3,1],[-1,4],[-4,2]]
  ][r][k]
  const a=r===2?2:1, b=-a*(p+q), c=a*p*q, f=poly(a,b,c)
  const lo=r?-5:0, hi=r?5:7, X=x=>28+464*(x-lo)/(hi-lo)
  const invert=x=>(x-28)*(hi-lo)/464+lo
  if (r===2) {
    return game({
      title:'Forge a firefly arch',
      task:`Build the arch 2x² + bx + c. Its two zeroes must be ${p} and ${q}. Adjust b and c until both fireflies land on it.`,
      hints:[`Zeroes add to −b/2 and multiply to c/2. The leading 2 matters.`,
        `b = −2 × (${p} + ${q}) = ${b}. Then c = 2 × (${p}) × ${q} = ${c}.`],
      lesson:`Make a bracket for each zero. ${fact(p)} becomes 0 at ${p}, and ${fact(q)} at ${q}.\nThe leading number is 2, so multiply both brackets together and double. 2${fact(p)}${fact(q)} = ${f}.\nMatch the terms. b = ${b} and c = ${c}.`,
      controls:[control('Coefficient b',-8,8,0,b),control('Constant c',-20,4,0,c)],
      draw(i,j){
        const value=x=>2*x*x+i*x+j, Y=x=>88-2.1*value(x)
        return [axis(lo,hi,X,88)+curve(lo,hi,X,Y)+bug(X(p),88,gold)+bug(X(q),88,mint),
          status(poly(2,i,j)),match(`f(${p}) = ${value(p)}`,!value(p)),match(`f(${q}) = ${value(q)}`,!value(q))]
      },
      diagnose(i,j){
        const d=i*i-8*j
        const contact=d<0?'Your curve stays above the floor. It has no real zeroes. ':
          d===0?`Your curve only touches the floor at x = ${-i/4}. That’s a repeated zero. `:''
        return contact+(i!==b ? `For these fireflies, −b/2 must equal ${p} + ${q} = ${p+q}. Right now −b/2 = ${-i/2}. Adjust b.` :
          `Keep b. The product needs to be ${p*q}, but c/2 is ${j/2}. Adjust c.`)
      }
    })
  }
  const val=x=>(x-p)*(x-q), Y=x=>80-6*val(x)
  return game({
    title:r?'The missing pair':'Firefly crossing',
    task:r?`The arch ${f} has two zeroes. Find them from their sum and product. Set the smaller zero on the left. The curve appears when both match.`:
      `Move both fireflies to where ${f} crosses the horizontal line. Put gold on the left and green on the right.`,
    hints:r?['For x² + bx + c, the two zeroes add to −b and multiply to c.',
        `The sum must be ${p+q} and the product ${p*q}. Try ${p} as the smaller zero and add the other to get ${p+q}.`]:
      ['A zero is an x-value that makes the polynomial equal to 0. Tap the line near a crossing to move a firefly.',
        `${f} = ${fact(p)}${fact(q)}. Each bracket can be zero. Try x = ${p} and x = ${q}.`],
    lesson:r?`Expand (x − p)(x − q) to get x² − (p + q)x + pq. That minus sign flips the x coefficient. Here it’s ${b}, so the zeroes add to ${p+q}.\nThe constant ${c} is their product. We need opposite signs. Try factors ${-p} and ${q}. Give the bigger one the ${p+q<0?'minus':'plus'} sign to get a ${p+q<0?'negative':'positive'} sum.\n${p} + ${q} = ${p+q} and ${p} × ${q} = ${p*q}. Both fit! So ${f} = ${fact(p)}${fact(q)}.`:
      `At ground level, ${f} = 0.\nFactor it as ${fact(p)}${fact(q)} = 0. Either bracket can be zero, so x = ${p} or x = ${q}.\nCheck the sum ${p} + ${q} = ${p+q} and product ${p} × ${q} = ${p*q}. These match −b/a and c/a for ax² + bx + c.`,
    controls:positionControls(lo,hi,p,q,['Left firefly','Right firefly']),
    move:movePair(invert),
    draw(i,j){
      const show=!r || i===p&&j===q
      return [axis(lo,hi,X,80)+(show?curve(lo,hi,X,Y):
        text(260,36,`Target sum ${p+q}   ·   Product ${p*q}`,cream,21))+
        bug(X(i),80,gold)+bug(X(j),80,mint),
        ...(r?[match(`Sum · ${i+j}`,i+j===p+q),match(`Product · ${i*j}`,i*j===p*q)]:
          [status(`f(${i}) = ${val(i)}`,gold),status(`f(${j}) = ${val(j)}`,mint)])]
    },
    diagnose(i,j){
      if(r && i+j!==p+q) return `${i} + ${j<0?'('+j+')':j} = ${i+j}. The sum needs to be ${p+q}, the opposite of the x coefficient ${b}.`
      if(r && i*j!==p*q) return `The sum is right! Your product is ${i*j}. Try a negative and a positive number that multiply to ${p*q} and still add to ${p+q}.`
      if(!r){
       if(i===q&&j===q)return `Both found the larger zero at ${q}. Leave green there and move gold left.`
       if(i===p&&j===p)return `Both found the smaller zero at ${p}. Leave gold there and move green right.`
       if(i===q&&j!==p)return `Gold found the right-hand zero at ${q}. Put green there, then move gold to the smaller zero.`
       if(j===p&&i!==q)return `Green found the left-hand zero at ${p}. Put gold there, then move green to the larger zero.`
       if(i===0||j===0)return `At x = 0 the height is ${val(0)}. That’s the y-intercept. Look for the two places where the height is 0.`
      }
      return pairDiagnosis(i,j,p,q)
    }
  })
}

const X=x=>68+48*x, Y=y=>148-16*y
function grid(){
  return times(9,i=>line(X(0),Y(i),X(8),Y(i),i?gridInk:ice,i?1.5:2)+
    line(X(i),Y(0),X(i),Y(8),i?gridInk:ice,i?1.5:2)+
    text(X(i),169,i,cream,17)+(i%2?'':text(49,Y(i)+6,i,cream,17)))+
    text(475,154,'x',ice)+text(25,26,'y',ice,17)
}
function moveGrid(x,y,v,set){set(0,(x-68)/48); set(1,(148-y)/16)}
function cursor(i,j) {
  return line(X(i),Y(0),X(i),Y(j),gold,2,dashed)+line(X(0),Y(j),X(i),Y(j),mint,2,dashed)+glow(X(i),Y(j),cream,7)
}
function crossing(k) {
  const p=[3,2,2,3][k], d=[1,2,3,2][k],q=p+d,n=p+q
  return game({
    title:'Meet at the junction',
    task:`The gold rail follows y = x + ${d}. The green one follows x + y = ${n}. Tap their meeting point or move the beacon with the sliders.`,
    hints:[`At the junction, both rails use the same x and y. Replace y by x + ${d} in the green rule.`,
      `x + x + ${d} = ${n}, so 2x = ${2*p}. Use x = ${p} in y = x + ${d}.`],
    lesson:`Replace y in the green rule with the gold rule. x + (x + ${d}) = ${n}.\nSubtract ${d} to get 2x = ${2*p}. Halve it to get x = ${p}.\nThen y = ${p} + ${d} = ${q}. Both trains meet at (${p}, ${q}).`,
    controls:[control('Beacon x',0,8,1,p),control('Beacon y',0,8,1,q)],
    move:moveGrid,
    draw(i,j){
      return [grid()+line(X(0),Y(d),X(8-d),Y(8),gold,4)+line(X(0),Y(n),X(n),Y(0),mint,4)+cursor(i,j),
        status(`Gold needs y = ${i+d}`,gold),status(`Green needs y = ${n-i}`,mint)]
    },
    diagnose(i,j){
      return i===p?`The rails agree at x = ${i}. Set y to ${i+d} too.`:
        `At x = ${i}, the rails need different heights (${i+d} and ${n-i}). Move x ${i<p?'right':'left'} to close the gap.`
    }
  })
}
function freight(k){
  const p=[3,4,2,5][k], q=[4,2,5,3][k], n=p+q, weight=2*p+3*q
  function crate(x,y,c,label) {
    return at(x,y,rect(-18,-18,36,36,5,c,deep)+rect(-18,-11,36,5,0,deep+'55')+
      rect(-4,-18,8,36,1,cream+'99')+dot(0,2,11,deep)+text(0,7,label,cream,14))
  }
  return game({
    title:'Freight by weight',
    task:`Pack ${n} parcels weighing ${weight} kg altogether. Gold parcels weigh 2 kg each and green ones weigh 3 kg each.`,
    hints:[`Imagine all ${n} parcels weigh 2 kg. Each switch from gold to green adds 1 kg.`,
      `${n} gold parcels weigh ${2*n} kg. You need ${weight-2*n} extra kg. Switch that many to green.`],
    lesson:`If all ${n} parcels were gold, they’d weigh ${n} × 2 = ${2*n} kg.\nWe need ${weight} − ${2*n} = ${q} more kg. Each green swap adds 3 − 2 = 1 kg, so ${q} parcels are green.\nThat leaves ${n} − ${q} = ${p} gold. Check the weight. 2 × ${p} + 3 × ${q} = ${weight} kg.`,
    controls:[control('Gold parcels',0,n,1,p),control('Green parcels',0,n,1,q)],
    move(x,y,v,set){
      const slot=clamp((x-86)/48+1,0,n)
      set(y<80?0:1,slot)
    },
    draw(i,j){
      const row=(count,y,c,label)=>line(58,y+21,462,y+21,ice,4)+
        times(n,t=>t<count?crate(86+t*48,y,c,label):rect(68+t*48,y-18,36,36,4,'none',gridInk))
      return [hills+row(i,48,gold,2)+row(j,112,mint,3),
        match(`${i+j} / ${n} parcels`,i+j===n), match(`${2*i+3*j} / ${weight} kg`,2*i+3*j===weight)]
    },
    diagnose(i,j){
      if(i+j!==n)return `You have ${i+j} parcels. First match the count of ${n}, then swap colours to fix the weight.`
      return `The count is right. Swap a ${i>p?'gold parcel for green to gain':'green parcel for gold to lose'} 1 kg.`
    }
  })
}
function reroute(k) {
  const d=[2,1,3,4][k],a=[2,3,2,2][k], c=a*d
  return game({
    title:'The double booking',
    task:`Make two route maps agree at every point. Gold shows y = x + ${d}. Green shows ${a}y = mx + b. Set m and b.`,
    hints:[`One meeting point will not do. Multiply every term of the gold rule by ${a} to get the same line.`,
      `${a} × (x + ${d}) = ${a}x + ${c}. Match the coefficient and constant.`],
    lesson:`Start with the gold route, y = x + ${d}.\nMultiply both sides by ${a}. Then ${a}y = ${a}x + ${c}.\nCompare with ${a}y = mx + b. Set m = ${a} and b = ${c}. The lines match at every point.`,
    controls:[control('Multiplier m',1,5,1,a),control('Offset b',0,10,0,c)],
    draw(i,j){
      const y=j/a, end=Math.min(8,(8*a-j)/i)
      return [grid()+line(X(0),Y(d),X(8-d),Y(8),gold,7)+
        line(X(0),Y(y),X(end),Y((i*end+j)/a),mint,4,'stroke-dasharray="10 10" class="mx-sweep"'),
        status(`y = x + ${d}`,gold),status(`${a}y = ${i}x + ${j}`,mint)]
    },
    diagnose(i,j){
      if(i!==a) return `The green slope is ${i}/${a}. Match the gold slope of 1 first.`
      return `The lines are parallel. Green starts at y = ${j}/${a}. Make it start at ${d} instead.`
    }
  })
}


function garden(k){
  const p=[4,5,3,6][k], d=[2,1,3,2][k], n=p*(p+d)
  return game({
    title:'The rooftop garden',
    task:`Stretch the garden to cover ${n} square metres. Its length must stay ${d} m longer than its width. Each tile covers 1 m².`,
    hints:[`Call the width x. Then length = x + ${d} and area = x(x + ${d}).`,
      `Find two factors of ${n} that differ by ${d}. Try ${p} × ${p+d}. The shorter side is the width.`],
    lesson:`Call the width x. Length is x + ${d}, so x(x + ${d}) = ${n}.\nMove ${n} to the left. ${poly(1,d,-n)} = (x − ${p})(x + ${p+d}) = 0.\nThe roots are ${p} and −${p+d}. Only ${p} m is a possible width. Check the area. ${p} × ${p+d} = ${n} m².`,
    controls:[control('Width in metres',1,8,2,p)],
    move(x,y,v,set){set(0,Math.abs(x-210)/9-d)},
    draw(i){
      const start=210-9*(i+d), h=87-9*i
      const tiles=times(i,t=>times(i+d,u=>at(start+u*18,h+t*18,
        rect(0,0,17,17,3,(t+u)%2?'#25846e':'#197960')+
        ((t+u)%3?spark(8,8,mint,5):dot(8,8,4,gold)))))
      return [hills+rect(start-4,h-4,18*(i+d)+7,i*18+7,6,deep,cream)+tiles+
        text(66,94,`${i} m`,gold,22)+text(406,94,`${i+d} m long`,mint,22),
        match(`${i} × ${i+d} = ${i*(i+d)} m²`,i===p),status(`Target · ${n} m²`)]
    },
    diagnose(i){
      return `The area is ${i*(i+d)} m². ${i<p?'Widen':'Narrow'} the garden until the two sides multiply to ${n}.`
    }
  })
}
function catchSnack(k){
  const p=[2,1,2,3][k],q=[6,5,7,7][k], sum=p+q, prod=p*q
  const X=t=>28+t*58, h=t=>(t-p)*(q-t), Y=t=>111-12*h(t)
  return game({
    title:'A flying laddu',
    task:`The laddu’s height relative to the hatch is −(${poly(1,-sum,prod)}). Mark both times x in seconds when the height is zero.`,
    hints:[`Multiplying both sides by −1 leaves zero unchanged. Which two factors of ${prod} add up to ${sum}?`,
      `${poly(1,-sum,prod)} = ${fact(p)}${fact(q)}. The laddu crosses the hatch when either bracket equals zero.`],
    lesson:`At the hatch the height is zero. Dropping the outside minus still gives ${poly(1,-sum,prod)} = 0.\nWe need two numbers that add to ${sum} and multiply to ${prod}. They’re ${p} and ${q}, so ${fact(p)}${fact(q)} = 0.\nEach bracket gives a time. The laddu went up past the hatch at ${p} s and back down at ${q} s.`,
    controls:positionControls(0,8,p,q,['Earlier second','Later second']),
    move:movePair(x=>(x-28)/58),
    draw(i,j){
      return [axis(0,8,X,111)+curve(0,8,X,Y,cream)+
        at(X((p+q)/2),Y((p+q)/2),group(laddu,'mx-float'),1.8)+
        glow(X(i),111,gold,10)+glow(X(j),111,mint,10),
        status(`Height at ${i}s · ${h(i)}`,gold),status(`Height at ${j}s · ${h(j)}`,mint)]
    },
    diagnose(i,j){return pairDiagnosis(i,j,p,q)}
  })
}
function tangent(k){
  const p=[3,2,4,5][k], b=-2*p, c=p*p, X=x=>30+x*46
  return game({
    title:'The perfect touch',
    task:`Lift the cable y = x² − ${-b}x + c until it just touches the rail y = 0 once. Set the constant c.`,
    hints:['A quadratic just touches the axis when its discriminant b² − 4ac is zero.',
      `Here (−${-b})² − 4c = 0, so c = ${b*b} ÷ 4.`],
    lesson:`One touch means the quadratic must have a repeated root. Set its discriminant b² − 4ac to zero.\n(−${-b})² − 4 × 1 × c = 0, so c = ${b*b} ÷ 4 = ${c}.\nThe height is now ${fact(p)}². It reaches zero only at x = ${p}.`,
    controls:[control('Cable lift c',0,28,1,c)],
    move(x,y,v,set){set(0,c+(82-y)/2.7)},
    draw(j){
      const Y=x=>82-2.7*(x*x+b*x+j)
      return [hills+axis(0,10,X,82)+curve(0,10,X,Y,gold)+glow(X(p),Y(p),mint),
        status(`D = ${b*b} − ${4*j} = ${b*b-4*j}`),match(j===c?'One touch':j<c?'Two crossings':'No crossings',j===c)]
    },
    diagnose(i){
      return i<c?'Two crossings mean the discriminant is positive. Lift the lowest point to the rail.':
        'The cable misses the rail. Reduce c until the lowest point lands right on it.'
    }
  })
}


function lamps(r,k) {
  const a=[3,4,5,2][k], d=[2,3,2,4][k], n=[7,6,8,5][k]
  const term=i=>a+(i-1)*d, last=term(n), sum=n*(a+last)/2
  const givens=`${a}, ${term(2)}, ${term(3)}, …`
  const options=[
    {title:'Light the incline',
      task:`The first lamp is ${a} m tall. Lamp ${n} must reach ${last} m. Set the same rise between neighbouring lamps to reach the gold line.`,
      hints:[`Count the gaps, not the lamps. There are ${n-1} equal rises between the first and last lamps.`,
        `The total rise is ${last} − ${a} = ${last-a} m. Divide that by ${n-1} gaps.`],
      lesson:`The climb is ${last} − ${a} = ${last-a} m.\nThere are ${n} lamps and ${n} − 1 = ${n-1} gaps. The common difference is ${last-a} ÷ ${n-1} = ${d} m.\nCheck with the AP rule a + (n − 1)d. That gives ${a} + ${n-1} × ${d} = ${last} m.`,
      controls:[control('Rise in metres',0,6,1,d)]},
    {title:'Follow the lights',
      task:`Strings of lights carry ${givens} bulbs, adding the same number each time. Stop at the string with exactly ${last} bulbs.`,
      hints:[`Every new string gets ${term(2)} − ${a} = ${d} more bulbs. Work out how many steps it takes to reach ${last}.`,
        `(${last} − ${a}) ÷ ${d} gives ${n-1} steps. Count the first string too.`],
      lesson:`Each jump adds ${term(2)} − ${a} = ${d} bulbs.\nTo go from ${a} to ${last}, take (${last} − ${a}) ÷ ${d} = ${n-1} jumps.\nStart on string 1. The target is string 1 + ${n-1} = ${n}.`,
      controls:[control('String number',1,10,3,n)]},
    {title:'The festival budget',
      task:`Spend all ${sum} bulbs. The first arch uses ${a} and every next arch uses ${d} more than the last. How many complete arches can you light?`,
      hints:['The total matters now. The first and last arches together have the same number of bulbs as the second and second-last together.',
        `Try ${n} arches. The last needs ${last} bulbs. Multiply the average, (${a} + ${last}) ÷ 2, by ${n}.`],
      lesson:`With ${n} arches, the last one uses ${a} + ${n-1} × ${d} = ${last} bulbs.\nAverage the ends. (${a} + ${last}) ÷ 2 = ${(a+last)/2} bulbs per arch.\nAP sum = number × average. ${n} × ${(a+last)/2} = ${sum} bulbs. Nothing left for another arch.`,
      controls:[control('Number of arches',1,10,2,n)]}
  ]
  return game({
    ...options[r],
    move:r===0?((x,y,v,set)=>set(0,((148-y)*(a+6*(n-1))/108-a)/(n-1))):((x,y,v,set)=>set(0,1+(x-44)/48)),
    draw(i){
      const m=r===0?n:i, step=r===0?i:d, val=a+(m-1)*step
      const value=r===2?m*(a+val)/2:val, goal=r===2?sum:last
      const sx=r===0?432/(n-1):48, scale=108/(r===0?a+6*(n-1):term(10))
      const X=t=>44+sx*t, Y=t=>148-scale*(a+t*step)
      const lamps=times(m,t=>{
        const x=X(t),y=Y(t),color=t===m-1?gold:mint
        if(r===2){
          return path(`M${x-19} 148V${y+14}q19 -27 38 0V148`,color,4)+spark(x,y,color,8)+text(x,y-12,a+t*step)
        }
        if(r===1) {
          const count=a+t*step
          return line(x,147,x,y,ice,2)+times(count,j=>dot(x,148-(j+1)*scale,Math.min(4,scale*.44),color))+
            text(x,y-10,count,color)
        }
        return line(x,146,x,y,deep,7)+rect(x-11,142,22,8,3,deep)+glow(x,y,color,9)+text(x,169,t+1)
      })
      return [hills+(r===0?line(17,148-last*scale,503,148-last*scale,gold,2,dashed):'')+
        (r===0?line(X(0),Y(0),X(m-1),Y(m-1),mint,2):'')+lamps,
        match([`Lamp ${n} · ${val} m`,`String ${m} · ${val} bulbs`,`Total · ${value} bulbs`][r],value===goal),
        status(`Target · ${goal}`,gold)]
    },
    diagnose(i){
      if(!r)return `The last lamp reaches ${a+(n-1)*i} m. Each change of 1 m per gap shifts it by ${n-1} m.`
      if(r===1)return `String ${i} has ${term(i)} bulbs. Move ${i<n?'forward':'back'} by one string to change that by ${d}.`
      const used=i*(a+term(i))/2
      return i<n?`You still have ${sum-used} bulbs. The next arch needs ${term(i+1)}.`:
        `You used ${used-sum} extra bulbs. Take away the last arch with ${term(i)} bulbs.`
    }
  })
}


function scaleModel(k){
  const scale=[3,2,4,5][k], height=3*scale, width=4*scale
  function truss(x,y,w,h,c){
    return path(`M${x} ${y}v${-h}l${w} ${h}Z`,c,4,c+'22')+
      path(`M${x} ${y-11}h11v11`,c,2)+
      times(4,t=>line(x+t*w/4,y,x+t*w/4,y-h*(1-t/4),c,2))
  }
  return game({
    title:'The scale model',
    task:`Enlarge the triangular support without turning it. It starts 3 m high and 4 m wide. Set the new width for a height of ${height} m.`,
    hints:[`The height changed from 3 to ${height}. Find the scale factor by division.`,
      `${height} ÷ 3 = ${scale}. Scale the width by that same factor, so it becomes 4 × ${scale}.`],
    lesson:`The height scale is ${height} ÷ 3 = ${scale}.\nUse the same scale for the width. 4 × ${scale} = ${width} m.\nBoth pairs of sides have ratio ${scale} to 1. The angle between them stays 90°. That’s SAS similarity.`,
    controls:[control('Base in metres',3,24,5,width)],
    move(x,y,v,set){set(0,(x-249)/9)},
    draw(i){
      return [hills+truss(76,145,36,27,mint)+text(54,137,'3',mint,21)+text(94,167,'4',mint,21)+
        truss(249,145,9*i,height*9,gold)+text(225,149-4.5*height,height,gold,21)+text(249+4.5*i,167,i,gold,21)+
        line(249,145-height*9,249+9*width,145,mint,2,dashed),
        status(`Height scale · ${height}/3`,mint),match(`Width scale · ${i}/4`,i===width)]
    },
    diagnose(i){
      return `The real height is ${scale} times the model’s. The width ratio ${i}/4 must equal ${scale} too.`
    }
  })
}
function rigging(r,k){
  if(r===0) return scaleModel(k)
  const a=[2,3,3,4][k], b=[3,2,4,3][k], full=2*(a+b)
  const p=2*a,q=2*b
  const left=r===1?a:b, lower=r===1?b:a
  const expected=q
  const label=r===1?'Lower right':'Upper right'
  // Blueprint is an oblique view of the truss. Heights encode fractions of each side.
  return game({
    title:r===1?'A level support':'Brace for tea',
    task:r===1?
      `A support runs parallel to the bridge deck. It splits the left cable into ${a} m above and ${b} m below. The upper right part is ${p} m. Set the lower right length.`:
      `The right cable is ${full} m long. The left is split into ${b} m above and ${a} m below. Set the upper right length so the brace is parallel to the deck.`,
    hints:r===1?[
      'A line parallel to a side of a triangle divides the other two sides in the same ratio. Match upper to lower on each cable.',
      `The upper part doubled from ${a} to ${p}. The lower part must double too. Try 2 × ${b}.`]:
      [`Use the fraction of the whole cable above the brace. The left fraction is ${b}/${a+b}.`,
       `Multiply ${full} by ${b}/${a+b}. That puts the right end at the same fraction of its cable.`],
    lesson:r===1?
      `The upper cable grows by a factor of ${p} ÷ ${a} = 2.\nThe brace is parallel, so the lower length grows by the same factor. ${b} × 2 = ${q} m.\nCompare upper to lower. ${a}/${b} = ${p}/${q}. That’s the basic proportionality theorem.`:
      `On the left, ${b} of ${b+a} metres sit above the brace.\nTake the same share of the right side. ${full} × ${b}/${b+a} = ${q} m.\nThat leaves ${full} − ${q} = ${p} m below. Since ${b}/${a} = ${q}/${p}, the converse of the basic proportionality theorem gives parallel lines.`,
    controls:[control(label+' (m)',1,r===1?12:full-1,2,expected)],
    move(x,y,v,set){
      const f=Math.max(.08,Math.min(.92,(y-14)/137))
      set(0,r===1?p*(1/f-1):full*f)
    },
    draw(i){
      const top=r===1?p:i,bottom=r===1?i:full-i
      const L=left/(left+lower), R=top/(top+bottom)
      const lx=195-105*L,rx=195+227*R,ly=14+137*L,ry=14+137*R
      return [hills+path('M90 151L195 14L422 151',ice,5)+rect(45,150,430,12,5,teal,ice)+
        line(lx,ly,rx,ry,gold,6)+glow(lx,ly,mint,7)+glow(rx,ry,gold,7)+
        text(lx-14,ly-14,left,mint,21)+text(70,135,lower,mint,21)+
        text(267,29,top,gold,21)+text(454,136,bottom,gold,21),
        status(`Left · ${left}/${lower}`,mint),match(`Right · ${top}/${bottom}`,i===expected)]
    },
    diagnose(i){
      const top=r===1?p:i,bottom=r===1?i:full-i
      return `Top to bottom, the left ratio is ${left}/${lower} and the right is ${top}/${bottom}. ${top*lower<bottom*left?'Lower':'Raise'} the right end.`
    }
  })
}

function distance(k){
  const [x,y,dx,dy]=[[1,2,4,3],[2,1,3,4],[1,1,6,0],[6,6,-4,-3]][k]
  const u=x+dx,v=y+dy,d=Math.hypot(dx,dy)
  const sx=t=>260+(t-4)*17,sy=t=>88-(t-4)*17
  return game({
    title:'Radio range',
    task:`Set the shortest beacon range that reaches B(${u}, ${v}) from A(${x}, ${y}). Each grid step is 1 km.`,
    hints:[`Subtract coordinates to find the horizontal and vertical changes. Square them, add and take the square root.`,
      `The changes are ${dx} and ${dy}. The distance is √(${dx*dx} + ${dy*dy}) = √${d*d}.`],
    lesson:`Horizontal change = ${u} − ${x} = ${dx} km. Vertical change = ${v} − ${y} = ${dy} km.\nSquare and add. AB² = (${dx})² + (${dy})² = ${dx*dx} + ${dy*dy} = ${d*d}.\nTake the positive square root. AB = √${d*d} = ${d} km. Any smaller range misses B.`,
    controls:[control('Range in km',1,8,2,d)],
    move(i,j,values,set){set(0,Math.hypot(i-sx(x),j-sy(y))/17)},
    draw(i){
      return [times(9,t=>line(sx(0),sy(t),sx(8),sy(t),gridInk,1)+line(sx(t),sy(0),sx(t),sy(8),gridInk,1))+
        dot(sx(x),sy(y),i*17,gold+'1a',gold)+line(sx(x),sy(y),sx(u),sy(y),ice,2,dashed)+
        line(sx(u),sy(y),sx(u),sy(v),ice,2,dashed)+line(sx(x),sy(y),sx(u),sy(v),mint,3)+
        glow(sx(x),sy(y),gold,6)+glow(sx(u),sy(v),mint,6)+
        text(86,90,`A (${x}, ${y})`,gold,22)+text(434,90,`B (${u}, ${v})`,mint,22),
        status(`Across · ${Math.abs(dx)} km`),status(`Vertical · ${Math.abs(dy)} km`),
        match(i<d?'Out of reach':i>d?'Past B':'Just reaches B',i===d)]
    },
    diagnose(i){
      return i<d?`Your range squared is ${i*i}. You need ${dx*dx} + ${dy*dy}.`:'That reaches B with power to spare. Shrink the circle until its rim touches B.'
    }
  })
}
function beacon(r,k){
  if(r===0) return distance(k)
  const [x,y,u,v]=r===1?[[1,2,7,6],[1,7,5,1],[2,1,6,7],[7,5,1,1]][k]:
    [[1,1,7,4],[2,7,5,1],[1,7,7,1],[7,1,1,4]][k]
  const m=r===1?1:[2,1,1,2][k], n=r===1?1:3-m
  const p=(n*x+m*u)/(m+n), q=(n*y+m*v)/(m+n)
  const from=`A(${x}, ${y})`, to=`B(${u}, ${v})`
  return game({
    title:r===1?'Halfway home':'Move the relay',
    task:r===1?`Tap the midpoint of the straight line between ${from} and ${to}. Place the relay exactly halfway along the line.`:
      `Place relay P on the segment from ${from} to ${to}. Make AP to PB equal ${m} to ${n}.`,
    hints:r===1?['Average the two x-coordinates. Do the same with the two y-coordinates.',
      `x = (${x} + ${u}) ÷ 2 = ${p}. Now halve the sum ${y} + ${v} for y.`]:
      [`Divide the route into ${m+n} equal steps. Start at A and take ${m} of them towards B.`,
      `One step changes x by ${(u-x)/3} and y by ${(v-y)/3}. Take ${m} step${m===1?'':'s'} from (${x}, ${y}).`],
    lesson:r===1?`Average the horizontal coordinates. (${x} + ${u}) ÷ 2 = ${p}.\nAverage the vertical coordinates. (${y} + ${v}) ÷ 2 = ${q}.\nThe midpoint is (${p}, ${q}). The two parts of the route have the same length.`:
      `The ratio ${m} to ${n} gives ${m+n} equal steps. Take ${m} from A towards B.\nx = ${x} + ${m}/${m+n} × (${u} − ${x}) = ${p}.\ny = ${y} + ${m}/${m+n} × (${v} − ${y}) = ${q}. The section formula puts the relay at (${p}, ${q}).`,
    controls:[control('Relay x',0,8,0,p),control('Relay y',0,8,0,q)],
    move:moveGrid,
    draw(i,j){
      return [grid()+line(X(x),Y(y),X(u),Y(v),ice,3,dashed)+
        glow(X(x),Y(y),gold,7)+glow(X(u),Y(v),mint,7)+
        text(X(x)-19,Y(y)+6,'A',gold)+text(X(u)+19,Y(v)+6,'B',mint)+cursor(i,j),
        status(from,gold),status(`P(${i}, ${j})`),status(to,mint)]
    },
    diagnose(i,j){
      if((i-x)*(v-y)!==(j-y)*(u-x))return 'The relay is off the route. Put its white light directly on the dashed line.'
      return r===1?'The relay is on the line. Average the coordinates to centre it between the peaks.':
        `Start at A, then move ${m} of ${m+n} equal steps towards B.`
    }
  })
}
