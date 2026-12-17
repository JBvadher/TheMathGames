// A proof is a list of claims with prerequisites. Any topological order works.
// The final round keeps its check silent until the player submits the whole chain.
const fact = (id, line, requires, why, hint) => ({id, line, requires, why, hint})
const trap = (id, line, error) => ({id, line, error})
const rounds = [
  {
    title:'An impossible fraction',
    task:'Prove √2 is irrational. Suppose √2 = a/b for positive whole numbers a and b with no shared factor above 1.',
    key:'A prime that divides a square also divides its base.',
    caption:'Contradiction. A fraction in lowest terms cannot have two even entries.',
    quip:'“There goes my plan to sell √2 of a ticket.”',
    deck:[
      fact('even','a is even, so write a = 2k.',['square'],
        'Since 2 divides a², it divides a. Here k is a whole number.',
        'Use the prime 2 on the squared numerator.'),
      trap('both','a and b must both be odd.',
        'One can be even. For example, 2/3 is already in lowest terms. The contradiction needs a shared factor.'),
      fact('square','Squaring gives a² = 2b².',[],
        'Multiply by b to get a = b√2. Squaring both sides gives a² = 2b².',
        'Clear the denominator and square the whole equation.'),
      fact('clash','b is even too. That contradicts lowest terms.',['replace'],
        'Two divides b² and hence b. Both a and b share a factor of 2. The assumed fraction cannot exist.',
        'What does the equation for b² say about the original fraction?'),
      trap('drop','Squaring gives a² = 2b.',
        'The b also gets squared. For example, (3√2)² = 9 × 2, not 3 × 2.'),
      fact('replace','Put a = 2k into a² = 2b² to get b² = 2k².',['even'],
        'Substitution gives 4k² = 2b². Divide by 2 to isolate b².',
        'Substitute for a. Then divide both sides by 2.')
    ]
  },
  {
    title:'The crossbar secret',
    task:'D and E lie inside sides AB and AC. DE is parallel to BC. Prove AD/DB = AE/EC.',
    key:'[ADE] means the area of triangle ADE. Join BE and CD.',
    caption:'This is the Basic Proportionality Theorem. The crossbar divides both sides in the same ratio.',
    quip:'“A perfectly level shelf. I’ll put my tea here.”',
    deck:[
      fact('ratio','Equal denominators give AD/DB = AE/EC.',['left','right','equal'],
        'Both fractions have numerator [ADE]. Their denominator areas are equal, so the two side ratios agree.',
        'Combine the two area ratios using the matching areas.'),
      fact('left','Same height from E gives [ADE]/[BDE] = AD/DB.',[],
        'AD and DB lie on AB. The height from E and the factor ½ cancel in the area ratio.',
        'Use AD and DB as bases on the same line.'),
      trap('segments','Parallel lines give AD = AE.',
        'The sides can have different lengths. A parallel cut preserves the fraction of each side, even on a lopsided triangle.'),
      fact('equal','Same base DE and equal heights give [BDE] = [CDE].',[],
        'B and C are on BC, which is parallel to DE. Their perpendicular distances from DE agree.',
        'Look for two triangles with base DE and vertices on the other parallel line.'),
      trap('invert','Using AC gives [ADE]/[CDE] = EC/AE.',
        'Match the numerator first. The base of ADE on AC is AE. The base of CDE is EC.'),
      fact('right','Same height from D gives [ADE]/[CDE] = AE/EC.',[],
        'AE and EC lie on AC, so the perpendicular height from D is common.',
        'Compare the triangles with bases AE and EC.')
    ]
  },
  {
    title:'Two tracks, one length',
    task:'From P outside a circle with centre O, two tangents touch at A and B. Prove PA = PB.',
    key:'Every other point of each tangent lies outside the circle.',
    caption:'The radius meets its tangent at a right angle. Congruent right triangles then give equal tangent lengths from P.',
    quip:'“Both tracks are exactly the same length. I’ll take the scenic one.”',
    deck:[
      trap('point','The right angles are at P.',
        'P is where the two tangents meet. The shortest distance from the centre to a tangent ends at its contact point.'),
      fact('radii','OA = OB because both are radii.',[],
        'The distance from the centre to every point on this circle is the same.',
        'Which two lengths belong to the same circle?'),
      fact('congruent','Triangles OAP and OBP match by right angle, hypotenuse and side.',['normal','radii'],
        'Both triangles are right-angled, have common hypotenuse OP and have equal legs OA and OB. This proves congruence by RHS.',
        'Use OP as the shared hypotenuse. Which equal legs complete the congruence test?'),
      fact('normal','Therefore OA ⟂ PA and OB ⟂ PB.',['closest'],
        'The shortest segment from a point to a straight line is perpendicular to it. The right angles are at A and B.',
        'How does a shortest segment meet a line?'),
      trap('similar','Equal radii alone prove the triangles congruent.',
        'One equal side leaves the angles and other lengths undecided. Find two right angles and a shared hypotenuse too.'),
      fact('twins','Matching sides now give PA = PB.',['congruent'],
        'Under the correspondence O to O, A to B, P to P, side PA matches PB.',
        'Read off the two matching tangent sides.'),
      fact('closest','A and B are nearest to O on their respective tangent lines.',[],
        'On each tangent, all other points are farther from O than the radius. Only the contact point attains that distance.',
        'Compare the distance to the contact point with the distance to any other point on its tangent.')
    ]
  },
  {
    title:'One last ticket',
    task:'Prove 2 + √3 is irrational. Suppose r = 2 + √3 is rational. Build the contradiction on your own.',
    key:'Choose five lines in order, then check the whole proof.',
    caption:'A rational r would make √3 rational. The common factor of 3 makes that impossible, so 2 + √3 is irrational.',
    quip:'“The ticket printer has requested a holiday.”',
    deck:[
      fact('insert','Substitute a = 3k to obtain b² = 3k².',['factor'],
        'Squaring 3k gives 9k² = 3b². Divide both sides by 3.',
        'Replace a, square the whole product and isolate b².'),
      trap('sign','Rearrange to get √3 = 2 − r.',
        'Subtract 2 from both sides of r = 2 + √3. Keep the order r minus 2.'),
      fact('square3','Square the fraction equation to get a² = 3b².',['isolate'],
        'First multiply √3 = a/b by b. Then square both sides.',
        'Square the equation involving the fraction.'),
      fact('impossible','3 also divides b. The shared factor contradicts lowest terms.',['insert'],
        'The prime 3 divides b² and therefore b. Both a and b are divisible by 3, contradicting the starting choice.',
        'Find the common prime in the numerator and denominator.'),
      fact('isolate','√3 = r − 2 is rational. Write it as a/b in lowest terms.',[],
        'Subtracting 2 from a rational number gives a rational number. Since √3 is positive we can choose positive integers a and b with no common factor above 1.',
        'Isolate the square root, then express it as a fully reduced fraction.'),
      trap('third','A factor of 3 in a² forces a = 3.',
        'For example, 6² is divisible by 3. The prime tells you a is a multiple of 3, without fixing its value.'),
      fact('factor','Since 3 is prime and divides a², write a = 3k.',['square3'],
        'A prime factor of a square already occurs in its base, so k is an integer.',
        'Look for a prime factor of a². What must divide a?')
    ]
  }
]

const gold='#ffcc5a', ink='#fff5d9', mint='#69edd1', blue='#94ceff'
const label=(x,y,s,c=ink,size=12)=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="middle" font-size="${size}" font-weight="900">${s}</text>`
const path=(d,c=blue,w=2,fill='none',extra='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`
function diagram(index, done) {
  const has=id=>done.includes(id)
  let art, desc
  if(index===1){
    // D and E are exactly halfway down the vertical extent? Here the cut
    // is 2/5 from the apex on both edges, independent of the drawing scale.
    art=path('M68 16L18 96H143Z',blue,2,'#143e62')+
      (has('left')?path('M48 48H98L18 96Z','none',0,'#61dfc33a'):'')+
      (has('right')?path('M48 48H98L143 96Z','none',0,'#ffc35440'):'')+
      path('M18 96L98 48M143 96L48 48',has('equal')?mint:blue,1.4,'none','stroke-dasharray="3 4"')+
      path('M48 48H98M18 96H143',gold,2.8)+path('M69 44L75 48L69 52M76 92L82 96L76 100',gold)+
      label(68,12,'A')+label(9,103,'B')+label(151,103,'C')+label(37,48,'D')+label(109,48,'E')
    desc='Triangle ABC with A above base BC. DE is parallel to BC. BE and CD are drawn.'
  } else if(index===2){
    // O=(49,55), P=(109,55), r=36. OP, OA and PA form a scaled 5–3–4 triangle.
    art='<circle cx="49" cy="55" r="36" stroke="#83c6ff" stroke-width="2" fill="#16456c"/>'+
      path('M49 55H109',blue,1.5,'none','stroke-dasharray="3 3"')+
      path('M70.6 26.2L109 55L70.6 83.8',gold,2.6)+
      path('M70.6 26.2L49 55L70.6 83.8',has('radii')?mint:ink)+
      (has('normal')?path('M65.8 32.6l6.4 4.8 4.8 -6.4M65.8 77.4l6.4 -4.8 4.8 6.4',mint,1.8):'')+
      (has('twins')?path('M87.4 43.8l4.8 -6.4M87.4 66.2l4.8 6.4',ink,2.2):'')+
      label(38,60,'O')+label(121,60,'P')+label(76,20,'A')+label(76,99,'B')
    desc='Circle O with tangents PA and PB. The line OP is shared by triangles OAP and OBP.'
  } else {
    const n=index===0?2:3
    const stamp=has(index===0?'clash':'impossible')
    art=path('M13 20H145V44a11 11 0 0 0 0 22V90H13V66a11 11 0 0 0 0 -22V20Z',gold,2,'#563e39')+
      path('M107 23V87',gold,1.5,'none','stroke-dasharray="3 4"')+
      label(61,40,'LOWEST TERMS',gold,10)+label(61,70,`√${n} = a/b`,ink,20)+
      (stamp?path('M114 47l17 17M114 64l17 -17','#ff977a',4):label(123,64,'?',gold,25))
    desc=`Ticket proposing that √${n} is a fraction in lowest terms.`
  }
  return `<svg viewBox="0 0 160 110" role="img" aria-label="${desc}">${art}</svg>`
}

function train(total, size, won) {
  const car=(i,x)=>`<g transform="translate(${x} 0)">
    <rect x="1" y="6" width="34" height="20" rx="4" fill="${i<size?'#19766e':'#163657'}" stroke="${i<size?mint:'#719bca'}" stroke-width="1.5"/>
    <rect x="0" y="4" width="36" height="4" rx="2" fill="${i<size?mint:'#719bca'}"/>
    ${label(18,22,i+1,i<size?ink:blue,13)}
    <circle cx="8" cy="28" r="3" fill="#809bc1"/><circle cx="28" cy="28" r="3" fill="#809bc1"/>
  </g>`
  const engine=`<g transform="translate(${total*40} 0)">
    <rect x="1" y="7" width="18" height="19" rx="3" fill="#198f84"/>
    <rect x="0" y="4" width="21" height="4" rx="2" fill="${gold}"/>
    <rect x="5" y="10" width="10" height="9" rx="2" fill="${ink}"/>
    ${path('M19 15H36V25H19ZM27 15L25 6H34L32 15Z',gold,1,'#b9693e')}
    <circle cx="11" cy="26" r="6" fill="#0b274a" stroke="${gold}" stroke-width="2"/>
    <circle cx="29" cy="27" r="5" fill="#0b274a" stroke="${gold}" stroke-width="2"/>
  </g>`
  return `<svg aria-hidden="true" viewBox="0 0 ${total*40+40} 36" class="pf-train${won?' pf-go':''}">${path('M0 33H'+(total*40+40),blue,1.5)}${Array.from({length:total},(_,i)=>car(i,i*40)).join('')}${engine}</svg>`
}

export function mount(container,onComplete){
 let index=0,chain=[],won=false,feedback='',guided=false
 function paint(focus=false){
  const r=rounds[index], blind=index===3&&!guided&&!won
  const length=r.deck.filter(f=>!f.error).length
  const used=chain.map(id=>r.deck.find(f=>f.id===id))
  const allowed=f=>!f.error&&f.requires.every(id=>chain.includes(id))
  const candidate=r.deck.find(f=>!chain.includes(f.id)&&allowed(f))
  const act=(a,v)=>`<button type="button" class="glass" data-pf="${a}">${v}</button>`
  container.innerHTML=`<div class="pf">
  <div class="caps">Proof ${index+1} of 4 · ${r.title}</div>
  <div class="pf-head">${diagram(index,blind?[]:chain)}<div><b>${r.task}</b><p>${r.key}</p></div></div>
  ${train(length,chain.length,won)}
  <div class="pf-status" tabindex="-1" role="status">${won?r.caption+' '+r.quip:feedback||'Tap a statement to attach the next carriage. Leave the false ones behind.'}</div>
  ${won?'':`<div class="pf-facts">${r.deck.filter(f=>!chain.includes(f.id)).map(f=>`<button data-fact="${f.id}" ${chain.length===length?'disabled':''}>${f.line}</button>`).join('')}</div>`}
  <div class="pf-ops">${won?act('next',index===3?'Finish journey':'Next proof'):(chain.length?act('undo','Undo'):'')+(blind?act('guide','Get help'):act('hint','Clue'))+(blind&&chain.length===length?act('check','Check proof'):'')}</div>
  ${chain.length?`<ol>${used.map(f=>`<li>${f.line}${won?'<p>'+f.why+'</p>':''}</li>`).join('')}</ol>`:''}</div>`
  const status=container.querySelector('.pf-status')
  if(focus)status.focus({preventScroll:true})
  if(status.getBoundingClientRect().top<0)status.scrollIntoView({block:'nearest'})
  for(const b of container.querySelectorAll('[data-fact]'))b.onclick=()=>{
   const f=r.deck.find(x=>x.id===b.dataset.fact)
   if(blind||allowed(f)){
    chain.push(f.id)
    feedback=blind?(chain.length===length?'Ready to check. Undo any step you want to change.':'Choose your next statement.'):f.why
    won=!blind&&chain.length===length
   }else feedback=f.error||'Something is missing. '+r.deck.find(x=>f.requires.includes(x.id)&&!chain.includes(x.id)).hint
   paint(true)
  }
  for(const b of container.querySelectorAll('[data-pf]'))b.onclick=()=>{
   feedback=''
   switch(b.dataset.pf){
    case 'hint':feedback=candidate.hint;break
    case 'undo':chain.pop();break
    case 'guide':guided=true;chain=[];feedback='Let’s rebuild it one step at a time.';break
    case 'check':{
     const bad=used.findIndex((f,i)=>f.error||!f.requires.every(req=>chain.slice(0,i).includes(req)))
     if(bad===-1)won=true
     else{feedback='Check line '+(bad+1)+'. '+(used[bad].error||'Its supporting steps must come first.');chain=chain.slice(0,bad)}
     break
    }
    case 'next':if(index===3){onComplete();return}index++;won=false;chain=[];break
   }
   paint(true)
  }
 }
 paint()
 return ()=>container.replaceChildren()
}
