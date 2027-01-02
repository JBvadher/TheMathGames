// 12.5 • The cube and the moving cross sections explain the factor 1/3.
const mint='#71efc7',gold='#ffd276',sky='#90d6ff',white='#f4f8ff',ink='#101b31'
const text=(x,y,s,c=white,size=30)=>`<text x="${x}" y="${y}" text-anchor="middle" style="font-size:${size}px;fill:${c}">${s}</text>`
const path=(d,c,f='none',w=3,extra='')=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`
const at=(x,y,g)=>`<g transform="translate(${x} ${y})">${g}</g>`
const show=(t,g)=>`<g class="angleFade" style="--delay:${t}s">${g}</g>`

// View the unit cube from (1,-1,-1). Its three axes project to
// (66,38), (66,-38), (0,76). The common tip is the origin.
// Each piece takes the face opposite the tip along one axis as its base.
function cube(){
 const pieces=[
  [78,0,path('M0 0H132L66 38Z',mint,'#378b82')+
   path('M0 0L66 38V114Z',mint,'#23635f')+path('M66 38L132 0V76L66 114Z',mint,'#164847')],
  [-78,-20,path('M0 0L66 -38L132 0Z',sky,'#487cb3')+
   path('M0 0H132V76Z',sky,'#2a4a72')],
  [-78,20,path('M0 0V76L66 114Z',gold,'#b46e40')+
   path('M0 0L66 114L132 76Z',gold,'#865030')]
 ]
 const tip='<circle r="6.5" fill="'+white+'" stroke="'+ink+'" stroke-width="3"/>'
 const trio=assemble=>[1,2,0].map(i=>{
  const [x,y,shape]=pieces[i]
  const face=shape+tip
  if(!assemble)return at(x,y,face)
  return `<g class="scoopJoin" style="--dx:${x}px;--dy:${y}px">${face}</g>`
 }).join('')
 return text(320,38,'Bring the three tips together',white,32)+
  at(94,119,trio(false))+at(414,119,trio(true))+
  text(160,292,'3 matching pyramids',sky,27)+show(4.4,text(480,292,'1 cube',mint))+
  show(5.6,text(320,338,'Each holds ⅓ of the cube',gold,32))
}

// Keep the corner tip of the pyramid from the cube. A square with
// diagonals 2a has area 2a². The disk radius a√(2/π) gives the same
// area. Both use the same viewing angle and shrink about their tips.
function slices(){
 const a=112,b=33,h=150,k=Math.sqrt(2/Math.PI),r=a*k,ry=b*k
 const x=r*Math.sqrt(1-(ry/h)**2),y=h-ry**2/h
 const square=(c,f)=>path(`M0 ${h}l${a} ${-b}l${a} ${b}l${-a} ${b}Z`,c,f,4)
 const circle=(c,f)=>`<ellipse cy="${h}" rx="${r}" ry="${ry}" fill="${f}" stroke="${c}" stroke-width="4"/>`
 const level=shape=>`<g class="scoopLevel">${shape(gold,'#ffc25b')}</g>`
 const pyramid=square(sky,'#1e3f66')+
  path(`M0 0V${h}l${a} ${b}Z`,sky,'#315781')+
  path(`M0 0L${a} ${h+b}l${a} ${-b}Z`,sky,'#244d77')+
  path(`M0 0L${a} ${h-b}`,sky,'none',2,'stroke-dasharray="6 8"')+level(square)
 const cone=circle(mint,'#173f43')+
  path(`M0 0L${x} ${y}A${r} ${ry} 0 1 1 ${-x} ${y}Z`,mint,'#1c5659')+
  path(`M0 0V${h}`,mint,'none',2,'stroke-dasharray="6 8"')+level(circle)
 return text(320,39,'Same height and equal base areas')+
  at(34,66,pyramid)+at(508,66,cone)+
  show(4.35,path('M151 141H458',gold,'none',3,'stroke-dasharray="7 10"')+
   text(305,119,'Halfway up',gold)+text(312,176,'¼ of base area',gold,28))+
  show(5.5,text(320,292,'Equal slice areas at every level',white,29))+
  show(6.55,text(320,337,'Cone holds ⅓ of its cylinder',gold,31))
}
export function scoopProof(i){
 return i===3?cube():i===4?slices():''
}
