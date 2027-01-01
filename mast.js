// 9.9. Measure from the foot of the mast, with the lenses at ground level.
const sky='#90d6ff',gold='#ffd276',mint='#71efc7',rose='#ffa194',paper='#f4f8ff',ink='#101b31',dim='#304665',violet='#d4baff'
const root=Math.sqrt(3)
const text=(x,y,label,c=paper,size=30)=>`<text x="${x}" y="${y}" text-anchor="middle" style="fill:${c};font-size:${size}px">${label}</text>`
const path=(d,c,w=5,extra='')=>`<path d="${d}" stroke="${c}" stroke-linecap="round" stroke-linejoin="round" stroke-width="${w}" fill="none" ${extra}/>`
const dot=(x,y,c,r=10)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${ink}" stroke-width="3"/>`
const at=(x,y,body)=>`<g transform="translate(${x} ${y})">${body}</g>`
const show=(time,body)=>`<g class="angleFade" style="--delay:${time}s">${body}</g>`
const trace=(d,c,time,w=7)=>path(d,c,w,`class="draw" pathLength="1" style="--delay:${time}s"`)
const final=(msg,time=5.7,c=paper)=>show(time,text(320,334,msg,c,31))
const dash='stroke-dasharray="6 10"'
const camera=c=>`<path d="M-41 -13H-13V13H-41ZM-13 -6L0 -12V12L-13 6Z" fill="${ink}" stroke="${c}" stroke-width="4" stroke-linejoin="round"/>`+dot(-31,0,c,5)
const road=(y)=>path('M28 '+y+'H612',dim,20)+path('M28 '+y+'H612',paper,2,dash)

// 12 drawing units per metre. The right-hand camera is 18 / √3 metres away.
const x=360,y=253,left=x-216,right=x+216/root,top=y-216
function profile(tilt=false){
 const lens=(px,flip,c)=>at(px,y,`<g transform="scale(${flip?-1:1} 1)"><g class="${tilt?'mastLens':''}" style="--angle:${flip?-60:-45}deg">`+camera(c)+'</g></g>')
 return road(y)+path(`M${x} ${y}V${top}`,violet,8)+
  path('M342 253v-18h18',paper,3)+dot(x,top,violet,9)+
  text(309,169,'18 m',violet,28)+
  show(tilt?3.9:.3,path(`M${left} ${y}L${x} ${top}`,gold,3,dash)+path(`M${right} ${y}L${x} ${top}`,mint,3,dash))+
  lens(left,false,gold)+lens(right,true,mint)
}
function angles(time){
 return show(time,path('M184 253a40 40 0 0 0 -11.716 -28.284',gold,4)+text(227,231,'45°',gold))+
  show(time+.45,path(`M${right-35} 253a35 35 0 0 1 17.5 -30.311`,mint,4)+text(419,232,'60°',mint,28))
}
const ground=t=>trace(`M${left} ${y}H${x}`,gold,t,9)+trace(`M${x} ${y}H${right}`,mint,t+1.45,9)
const lengths=t=>show(t,text(252,294,'18 m',gold)+text(425,294,'6√3 m',mint))
function walk(){
 return profile()+ground(.65)+lengths(3.85)+
  `<circle class="mastWalk" style="--end:${right-x}px" cx="${x}" cy="${y}" r="13" fill="${paper}" stroke="${ink}" stroke-width="4"/>`+
  text(143,61,'Start on the left',gold,28)+final('Two stretches · add them')
}
function tilt(){
 return profile(true)+angles(4)+text(149,65,'Same top',paper,33)+
  text(517,91,'Tilt up',sky,30)+final('Closer means a steeper view')
}
function numberLine(){
 const zero=385,a=zero-18*16,b=zero+6*root*16
 const hop=(u,v,c,t)=>trace(`M${u} 180Q${(u+v)/2} 54 ${v} 180`,c,t,5)+show(t+1.18,path(`M${v-18} 177L${v} 180l-3 -18`,c,4))
 return text(320,44,'Put the mast at zero',paper,34)+
  path('M46 201H600l-14 -10m14 10l-14 10',sky,4)+
  [a,zero,b].map((u,i)=>dot(u,201,[gold,violet,mint][i])).join('')+
  text(a,250,'−18',gold)+text(zero,250,'0',violet)+text(b,250,'6√3',mint)+
  hop(a,zero,gold,.85)+show(1.8,text(235,95,'+18',gold))+
  hop(zero,b,mint,3.35)+show(4.3,text(465,95,'+6√3',mint))+
  final('Distance = (18 + 6√3) m')
}
function pigeon(){
 return profile()+text(145,64,'Pigeon route?',rose,31)+
  trace(`M${left} ${y}L${x} ${top}L${right} ${y}`,rose,.4,5)+
  `<g class="mastBird" style="--landing:${right-x}px"><path d="M-24 -12Q-9 -15 0 0Q9 -15 24 -12" fill="none" stroke="${paper}" stroke-width="7" stroke-linecap="round"/></g>`+
  ground(3.6)+lengths(5.5)+final('Measure along the road',6.5)
}
function overlap(){
 const base=550,far=82,near=base-468/root
 return text(320,42,'Both on the left',paper,33)+
  path('M550 76V267',violet,7)+text(551,302,'Mast',violet,27)+
  trace(`M${far} 115H550`,gold,.5,11)+dot(far,115,gold)+text(245,95,'18 m',gold)+
  trace(`M${near} 187H550`,mint,1.95,11)+dot(near,187,mint)+text(418,165,'6√3 m',mint)+
  show(3.42,path(`M${near} 108V259`,mint,3,dash)+path(`M${far} 115V259`,gold,3,dash)+
   text(418,239,'Shared',mint)+text(180,234,'Gap'))+
  trace(`M${far} 260H${near}`,paper,4.25,7)+final('18 − 6√3 ≈ 7.6 m')
}
function estimate(){
 // Magnify the last metre. Add the known 18 to both ends of the interval.
 const spot=110+420*(6*root-10)
 return text(320,43,'Zoom in on the right stretch',paper,31)+
  path('M110 129H530',mint,7)+path('M110 118v22M530 118v22',paper,4)+
  text(83,103,'10 m')+text(555,103,'11 m')+
  show(.58,dot(spot,129,mint,12)+text(spot,97,'6√3 m',mint))+
  [110,530].map((u,i)=>trace('M'+u+' 157v82',gold,1.72+i*.56,4)+
   show(2.85+i*.56,path('M'+(u-10)+' 228l10 12 10 -12',gold,4)+text(u,284,(28+i)+' m'))).join('')+
  show(1.8,text(320,206,'Add 18 m to both',gold,28))+
  show(4.1,path('M178 273H462',dim,6)+dot(178+284*(6*root-10),273,sky))+
  final('28 m < gap < 29 m')
}
export const mastViews={1:walk,2:tilt,7:numberLine,8:pigeon,9:overlap,10:estimate}

function plan(together,previous){
 // Overhead view. The second camera follows a semicircle, always facing the mast.
 const cx=370,cy=153,r=216/root,to=together?-r:r
 const past=previous?previous==='same':together
 const label=together?'Long − short':'Long + short'
 const graphic=text(320,41,'From above · same mast',paper,31)+
  road(cy)+path(`M${cx-r} ${cy}a${r} ${r} 0 0 0 ${2*r} 0`,dim,3,dash)+
  path(`M${cx-216} ${cy}H${cx}`,gold,7)+at(cx-216,cy,camera(gold))+
  text(154,113,'45°',gold)+text(154,79,'Long',gold,26)+text(cx,107,'Base',violet,27)+
  at(cx,cy,`<g class="mastOrbit" style="--prior:${past?180:0}deg;--next:${together?180:0}deg">`+
    path(`M0 0H${r}`,mint,6)+at(r,0,'<g transform="rotate(180)">'+camera(mint)+'</g>')+
    dot(r,0,mint,8)+'</g>')+dot(cx,cy,violet,11)+
  show(2.95,text(cx+to,113,'60°',mint)+text(cx+to,79,'Short',mint,26))+
  trace(`M154 182V208H${cx+to}V182`,paper,3.1,4)+
  show(4.3,text((154+cx+to)/2,247,'Gap',paper,28))+final('Gap = '+label,4.7)
 return {graphic,feedback:label+' · '+(together?'Stop before the mast.':'Cross the base.'),
  detail:'The 60° camera swings around the mast without getting any closer to it. Now both cameras are on the left. The short stretch to the mast is part of the long one. Take it away to leave just the gap.'}
}

function challenge(key){
 const a=96,b=372-276/root,m=372
 const pick={
  sum:['(12 + 4√3) m','You passed the second camera and went all the way to the mast. Stop at the second camera.'],
  gap:['(12 − 4√3) m','Yes! Walk the gap, then the short stretch. Together they make 12 m.'],
  near:['4√3 m','That’s the distance from the nearer camera to the mast. Which part of the 12 m walk comes before it?']
 }[key]
 const ok=key==='gap',c=ok?mint:rose
 const graphic=path('M372 42V318',violet,7)+path('M351 318v-21h21',paper,3)+
  path(`M${a} 318L372 42`,gold,4)+path(`M${b} 318L372 42`,mint,4)+
  path('M56 318H406',dim,7)+text(279,65,'12 m',violet,28)+
  at(a,318,'<g transform="rotate(-45)">'+camera(gold)+'</g>')+
  at(b,318,'<g transform="rotate(-60)">'+camera(mint)+'</g>')+
  text(168,301,'45°',gold,28)+text(280,301,'60°',mint,28)+
  show(.45,text(511,96,'Both left',paper,31)+text(511,145,'of the mast',paper,30))+
  (pick?text(511,223,'Your pick',c,27)+text(511,267,pick[0],c,29):show(1.3,text(513,236,'Gap?',sky,36)))+
  (key==='sum'?
   path(`M${a} 318H${m}v23H${b}`,rose,6)+path(`M${b+11} 332l-11 9 11 9`,rose,4):
   key==='near'?trace(`M${b} 318H${m}`,rose,.3,7):trace(`M${a} 318H${b}`,ok?mint:paper,.3,7))+
  dot(a,318,gold,8)+dot(b,318,mint,8)
 return {graphic,ok,feedback:pick?pick[0]+' · '+pick[1]:''}
}
export function mastScene(step,key,previous){
 if(step===1)return plan(key==='same',previous)
 if(step===3)return challenge(key)
 return {graphic:profile()+angles(.75)+(step===0?final('How far apart along the road?',2.1):
  ground(1.4)+lengths(3.3)+final('Gap = (18 + 6√3) m',4.8))}
}
