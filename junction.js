// Track coordinates represent complete straight lines. The grid is just a window.
const tracks=[
 {gold:[1,0,2],teal:[0,1,1],line:'“A parcel for the moon,” says Biscuit. “Apparently the postcode is two numbers.”',
  tip:'Trace column 2 and row 1. How many places can be in that row and that column at once?',
  result:'Only (2, 1) satisfies both equations. A vertical line and a horizontal line meet exactly once.'},
 {gold:[1,1,1],teal:[2,2,4],line:'If the chai cart misses us, Biscuit has to make the tea. He’s already looking for the milk.',
  tip:'Divide the teal equation by 2 to get x + y = 2. Can a pair also add to 1?',
  result:'The teal equation simplifies to x + y = 2. The same sum cannot equal both 1 and 2. No meeting, even off the map. Biscuit finds the kettle.'},
 {gold:[1,-1,1],teal:[-2,2,-2],line:'Biscuit reports a missing track. The clerk is absolutely sure he drew two.',
  tip:'Divide the whole teal equation by −2. The same pins work on both lines. What about the bits between the pins?',
  result:'Multiply all of x − y = 1 by −2 to get the teal equation. Every point on the line works, including those between pins. Infinitely many solutions!'}
]
const tests=[
 {gold:[1,2,3],make:k=>[2,4,k],text:'2x + 4y = k',start:3,goal:'all',
  tip:k=>`Double the gold equation. The right side becomes 2 × 3. Your teal side is ${minus(k)}. Do they match?`,
  result:'All three numbers doubled. These are two tickets for the same ride.'},
 {gold:[1,0,2],make:k=>[2,0,k],text:'2x = k',start:4,goal:'none',
  tip:k=>`Teal stands at x = ${minus(k)} ÷ 2 = ${minus(k/2)}. Gold stands at x = 2. Are those columns different?`,
  result:'Both rails stand upright at different x values. No need to divide by a missing y coefficient.'},
 {gold:[1,1,2],make:k=>[k,2,6],text:'kx + 2y = 6',start:2,goal:'one',
  tip:k=>`Double gold to get 2x + 2y = 4. Subtract it from teal. ${k===2?'Both letters cancel, leaving 0 = 2. Change k so the x term survives.':equation([k-2,0,2])+' remains. How many values of x can solve that?'}`,
  result:'The coefficients of x and y are no longer proportional. There is one meeting, even if it falls outside this little map.'}
]
const labels={one:'One point',none:'No points',all:'Whole line'}
const color=['#ffcb5f','#6ff4d8']
const minus=n=>String(n).replace('-','−')
const xy=([x,y])=>'('+minus(x)+', '+minus(y)+')'
const at=([a,b],[x,y])=>a*x+b*y
const fit=(line,point)=>at(line,point)===line[2]
export function relation([a,b,c],[d,e,f]){
 if(a*e!==b*d)return 'one'
 return a*f===c*d&&b*f===c*e?'all':'none'
}
function equation([a,b,c]){
 const term=(v,l)=>Math.abs(v)===1?l:Math.abs(v)+l
 const x=a?(a<0?'−':'')+term(a,'x'):''
 const y=b?(b<0?x?' − ':'−':x?' + ':'')+term(b,'y'):''
 return x+y+' = '+minus(c)
}
function debrief(i,k){
 if(i===3)return '2(x + 2y) = 2 × 3 gives 2x + 4y = 6.'
 if(i===4)return 'Gold requires x = 2. Teal requires x = '+minus(k/2)+'.'
 if(i===5){
  const n=k-2
  // Both numerators (2 and 2n−2) have the same common factor with n.
  const factor=n%2===0?2:1
  const coord=v=>v%n===0?minus(v/n):minus(v*Math.sign(n)/factor)+'/'+Math.abs(n/factor)
  return 'Subtract twice the gold equation from teal. That leaves '+equation([n,0,2])+'. So x = '+coord(2)+' and y = 2 − x = '+coord(2*n-2)+'.'+(2-2/n>3?' The meeting is just above the map.':'')
 }
 return ''
}
const pts=Array.from({length:49},(_,i)=>[i%7-3,3-Math.floor(i/7)])
function pinClue(lines,pins){
 const i=Math.floor(pins.length/2),line=lines[i]
 const prior=pins[2*i]
 const options=pts.filter(p=>fit(line,p)&&(!prior||xy(prior)!==xy(p)))
 const [u,v]=prior||[0,0]
 const distance=([x,y])=>Math.abs(x-u)+Math.abs(y-v)
 const nearest=options.sort((p,q)=>distance(p)-distance(q))[0]
 const [x,y]=nearest
 const step=x===u?'Stay in the same column.':y===v?'Stay in the same row.':'Step one '+(x>u?'right':'left')+' and one '+(y>v?'up':'down')+'.'
 return (prior?'Keep '+xy(prior)+'. '+step+' ':'')+'Try '+xy(nearest)+' for '+(i?'teal':'gold')+'. It fits '+equation(line)+'.'
}
const screen=([x,y])=>[180+44*x,180-44*y]
function rail([a,b,c],i){
 // A point on the line plus multiples of (b,−a) gives a robust vertical case.
 const [x,y]=screen(a?[c/a,0]:[0,c/b])
 const d='M'+(x-550*b)+' '+(y-550*a)+'L'+(x+550*b)+' '+(y+550*a)
 return `<path d="${d}" stroke="${color[i]}" stroke-width="${i?5:10}" opacity="${i?1:.82}" ${i?'stroke-dasharray="11 5" class="jn-dash"':''}/>`
}
function board(lines,pins,show,radio){
 const visible=lines.map((_,i)=>show||(radio&&i===0)||pins.length>=2*i+2)
 const both=visible.every(Boolean)
 const [a,b,c]=lines[0],[d,e,f]=lines[1],det=a*e-b*d
 const point=both&&det?[(c*e-b*f)/det,(a*f-c*d)/det]:null
 const onMap=point&&point.every(v=>Math.abs(v)<=3.3)
 const [cx,cy]=onMap?screen(point):[0,0]
 return `<svg viewBox="0 0 360 360" aria-hidden="true">
  <defs><clipPath id="jn-plot"><rect x="26" y="26" width="308" height="308" rx="14"/></clipPath></defs>
  <g clip-path="url(#jn-plot)">
   <rect x="26" y="26" width="308" height="308" fill="#061a38"/>
   <path fill="#10305a" d="M26 288L90 215L123 250L198 178L263 265L310 218L334 248V334H26Z"/>
   ${pts.slice(0,7).map(([n])=>`<path d="M${180+44*n} 26v308M26 ${180+44*n}h308" stroke="${n?'#25476c':'#5e82a9'}" stroke-width="${n?1:2}"/>`).join('')}
   ${lines.map((l,i)=>visible[i]?rail(l,i):'').join('')}
   ${pts.map(p=>{
    const [x,y]=screen(p),used=pins.map(q=>xy(p)===xy(q)),gold=used[0]||used[1],teal=used[2]||used[3]
    return `<circle cx="${x}" cy="${y}" r="${gold||teal?10:3}" fill="${teal?color[1]:gold?color[0]:'#8baed8'}" stroke="${teal&&gold?color[0]:'#071735'}" stroke-width="2"/>`
   }).join('')}
   ${onMap?`<circle cx="${cx}" cy="${cy}" r="14" fill="#082649" stroke="#fff4d7" stroke-width="3"/><path transform="translate(${cx} ${cy})" d="M0-10 3-3 10-3 5 2 6 9 0 5-6 9-5 2-10-3-3-3Z" fill="#ffce58"/>`:''}
  </g>
  <g fill="#d8e9ff" font-size="15" font-weight="900" text-anchor="middle">
  ${pts.slice(0,7).map(([n])=>`<text x="${180+44*n}" y="352">${minus(n)}</text><text x="12" y="${185-44*n}">${minus(n)}</text>`).join('')}
  <text x="347" y="352">x</text><text x="12" y="18">y</text></g></svg>`
}
export function mount(container,onComplete){
 let level=0,pins=[],k=0,won=false,msg='',cursor=24
 const btn=(id,t,cls='')=>`<button type="button" class="${cls}" data-jn="${id}">${t}</button>`
 function paint(focus){
  const plot=level<tracks.length,cur=plot?tracks[level]:tests[level-tracks.length]
  const lines=[cur.gold,plot?cur.teal:cur.make(k)]
  const current=Math.floor(pins.length/2),placing=plot&&current<2
  const target=relation(...lines)
  const task=plot?(placing?'Place two different '+['gold','teal'][current]+' pins. Each must fit '+equation(lines[current])+'.':'How many points do the complete lines share?'):'Set k so the rails share '+({one:'exactly one point',none:'no points',all:'the whole line'})[cur.goal]+'.'
  const status=won?cur.result+' '+debrief(level,k):msg||(placing?'Tap a grid point. Read x along the bottom, then y up the side.':plot?'Follow both rails beyond the edge of the map.':'The teal rail is hidden until you check your choice.')
  container.innerHTML=`<section class="jn">
   <div class="caps">Dispatch ${level+1} / 6 · ${plot?'Lay the rails':'Radio repair'}</div>
   <p class="jn-story">${plot?cur.line:'“A moth ate the number on my map. Can you fill it in?”'}</p>
   <div class="jn-labels"><b>Gold · ${equation(lines[0])}</b><b>Teal · ${plot?equation(lines[1]):cur.text}</b></div>
   <div class="jn-layout">
    <div class="jn-chart">${board(lines,pins,!plot&&won,!plot)}
    ${placing?`<div class="jn-points" role="group" aria-label="Rail map. Use arrow keys and Enter or tap a point.">${pts.map((p,i)=>`<button aria-label="Plot ${xy(p)}" tabindex="${cursor===i?0:-1}" data-point="${i}"></button>`).join('')}</div>`:''}</div>
    <div class="jn-desk"><strong>${won?'Signal received!':task}</strong>
    ${!plot?`<div class="jn-dial">${won?'':btn('less','−')}<b>k = ${minus(k)}</b>${won?'':btn('more','+')}</div><div class="jn-read">${equation(lines[1])}</div>`:''}
    <div class="jn-status" role="status" tabindex="-1">${status}</div>
    <div class="jn-actions">${won?btn('next',level===5?'Collect badge':'Next dispatch','gold'):plot?(placing?'':Object.keys(labels).map(id=>btn(id,labels[id],'glass')).join('')):btn('check','Test signal','gold')}
    ${won?'':(plot&&pins.length?btn('undo','Undo','glass'):'')+btn('hint','Clue','glass')}</div>
    </div>
   </div></section>`
  const qs=q=>container.querySelector(q)
  if(!plot&&!won){
   for(const [name,limit,text] of [['less',-6,'Decrease k'],['more',6,'Increase k']]){
    const b=qs('[data-jn='+name+']')
    b.disabled=k===limit;b.setAttribute('aria-label',text)
   }
  }
  const move=()=>qs('[data-point="'+cursor+'"]').focus({preventScroll:true})
  if(focus==='grid'&&placing)move()
  if(focus==='desk'&&!placing&&plot)qs('.jn-status').scrollIntoView({block:'nearest'})
  if(focus==='desk')qs('.jn-status').focus({preventScroll:true})
  if(focus==='more'||focus==='less'){
   const b=qs('[data-jn='+focus+']')
   if(!b.disabled)b.focus({preventScroll:true})
  }
  for(const pin of container.querySelectorAll('[data-point]')){
   pin.onkeydown=e=>{
    const delta={ArrowRight:1,ArrowLeft:-1,ArrowDown:7,ArrowUp:-7}[e.key]
    if(!delta)return
    e.preventDefault()
    const old=+pin.dataset.point,n=old+delta
    if(n<0||n>48||Math.abs(old%7-n%7)>1)return
    cursor=n;pin.tabIndex=-1;qs('[data-point="'+n+'"]').tabIndex=0;move()
   }
   pin.onclick=()=>{
    cursor=+pin.dataset.point
    const p=pts[cursor],l=lines[current]
    if(!fit(l,p))msg=xy(p)+' gives '+minus(at(l,p))+' on the left. Look for '+minus(l[2])+'.'
    else if(pins.length%2&&xy(pins.at(-1))===xy(p))msg='That pin is in place. Choose a second point to fix the direction.'
    else{
     pins.push(p)
     msg=pins.length===2?'Gold rail laid. Switch to the teal equation.':pins.length===4?'Both routes are on the map. The dashed one is teal.':xy(p)+' fits. Find one more point on this rail.'
    }
    paint(pins.length===4?'desk':'grid')
   }
  }
  for(const button of container.querySelectorAll('[data-jn]'))button.onclick=()=>{
   const op=button.dataset.jn
   if(op==='next'){
    if(level===5){onComplete();return}
    level++;pins=[];cursor=24;won=false;msg='';k=tests[level-3]?.start??0
    paint(level<3?'grid':'desk')
    container.scrollIntoView({block:'nearest'})
    return
   }
   if(op==='undo'){pins.pop();msg=''}
   else if(op==='hint')msg=plot?(placing?pinClue(lines,pins):cur.tip):cur.tip(k)+(target===cur.goal?' Keep this k and test the signal.':'')
   else if(op==='less'||op==='more'){k+=op==='less'?-1:1;msg=''}
   else{
    won=plot?op===target:target===cur.goal
    if(!won)msg=plot?cur.tip:'That choice gives '+(target==='all'?'the whole line':labels[target].toLowerCase())+'. '+cur.tip(k)
   }
   paint(op==='less'||op==='more'?op:op==='undo'?'grid':'desk')
  }
 }
 paint()
 return ()=>container.replaceChildren()
}
