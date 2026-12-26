// Each chapter gets a small illustration drawn from the topic itself.
const pics=[
 '<path d="M32 16V27M17 39V27H47V39"/><g fill="currentColor"><circle cx="32" cy="13" r="6"/><circle cx="17" cy="45" r="6"/><circle cx="47" cy="45" r="6"/></g>',
 '<path d="M7 33H57M32 8V56" opacity=".4"/><path d="M9 11Q32 88 55 11"/><circle cx="17" cy="33" r="3" fill="currentColor"/><circle cx="47" cy="33" r="3" fill="currentColor"/>',
 '<path d="M11 51 52 11M11 20 54 43"/><circle cx="31" cy="31" r="6" fill="white"/>',
 '<path d="M9 50Q32-28 55 50M13 34H51" /><path d="M32 12V54" stroke-dasharray="3 5" opacity=".55"/>',
 '<path d="M8 50H56M11 50V40H22V30H33V20H44V10H55V50" fill="currentColor" fill-opacity=".16"/><path d="m9 28 20-19m-9 0h9v9"/>',
 '<path d="M7 51 31 10 57 51ZM17 34H46M31 10V51"/><path d="M31 34H46L31 10Z" fill="currentColor" fill-opacity=".32"/>',
 '<path d="M16 9V55M7 45H55M16 45 45 16"/><path d="M45 16V45H16" stroke-dasharray="4 5"/><circle cx="45" cy="16" r="5" fill="currentColor"/>',
 '<path d="M8 49H53V13ZM42 49V38H53M26 49A18 18 0 0 0 22 38" fill="currentColor" fill-opacity=".12"/>',
 '<path d="M7 48H56M43 48V11H51V48M43 11 7 48M20 48A13 13 0 0 0 16 39M43 20H50M43 31H50"/>',
 '<circle cx="33" cy="29" r="19"/><path d="M7 48H57M33 29V48M33 41H40V48"/><circle cx="33" cy="29" r="2"/>',
 '<circle cx="30" cy="34" r="20"/><path d="M35 29V8A21 21 0 0 1 56 29Z" fill="currentColor" fill-opacity=".35"/><path d="M30 14V34H50"/>',
 '<path d="m32 7 21 12v25L32 57 11 44V19Z" fill="currentColor" fill-opacity=".12"/><path d="m11 19 21 13 21-13M32 32V57M11 44l21-12"/>',
 '<path d="M8 51H56M13 51V35H23V51M27 51V13H37V51M41 51V24H51V51" fill="currentColor" fill-opacity=".22"/>',
 '<g transform="rotate(14 32 32)"><rect x="12" y="12" width="40" height="40" rx="8"/><path d="M23 23h.2M41 23h.2M32 32h.2M23 41h.2M41 41h.2" stroke-width="6"/></g>'
]
export const chapterPic=i=>`<span class="pic tone${i%5}"><svg viewBox="0 0 64 64" aria-hidden="true" stroke="currentColor" fill="none" stroke-linejoin="round" stroke-linecap="round" stroke-width="3.2">${pics[i]}</svg></span>`
const paths={
 right:'M5 12H19M13 6L19 12L13 18',left:'M19 12H5M11 6L5 12L11 18',
 down:'M6 9L12 15L18 9',chev:'M9 6L15 12L9 18',close:'M6 6L18 18M18 6L6 18',
 grid:'M4 4H10V10H4ZM14 4H20V10H14ZM4 14H10V20H4ZM14 14H20V20H14Z',
 search:'M17 10.5A6.5 6.5 0 1 1 4 10.5A6.5 6.5 0 1 1 17 10.5M16 16L21 21',
 done:'M4 13L9 18L20 6',refresh:'M4 4V10H10M4 10A8.5 8.5 0 1 1 6 18',
 settings:'M3 7H7M11 7H21M3 17H13M17 17H21M11 7A2 2 0 1 1 7 7A2 2 0 1 1 11 7M17 17A2 2 0 1 1 13 17A2 2 0 1 1 17 17',
 audio:'M3 9H7L12 5V19L7 15H3ZM16 9Q19 12 16 15M19 6Q24 12 19 18',
 play:'M6 4L19 12L6 20Z',pause:'M7 5H10V19H7ZM14 5H17V19H14Z',
 expand:'M4 10V4H10M14 4H20V10M4 14V20H10M14 20H20V14',
 list:'M4 6H5M4 12H5M4 18H5M10 6H20M10 12H20M10 18H20',
 progress:'M4 19V14M10 19V8M16 19V4M22 19H2'
}
export const icon=name=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`

// A torus knot with a circular cross section. Transport a frame along
// its centreline and depth-sort the lit surface patches before drawing.
export function knot(canvas){
 const ctx=canvas.getContext('2d')
 if(!ctx)return
 const {cos,sin,PI}=Math
 const norm=v=>{const r=Math.hypot(...v);return v.map(x=>x/r)}
 const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x]
 function curve(t){
  const r=1.73+.68*cos(3*t)
  return [r*sin(2*t),-r*cos(2*t),.91*sin(3*t)]
 }
 const points=[],faces=[]
 const N=150,M=24
 for(let i=0;i<N;i++){
  const t=i*PI*2/N,p=curve(t),q=curve(t+.001)
  const d=norm(q.map((v,k)=>v-p[k]))
  const a=norm(cross(d,[0,0,1])),b=cross(d,a)
  for(let j=0;j<M;j++){
   const angle=j*PI*2/M
   const n=a.map((v,k)=>v*cos(angle)+b[k]*sin(angle))
   const [x,y,z]=p.map((v,k)=>v+.51*n[k])
   const shade=Math.min(1,Math.max(0,.51+.32*n[2]-.24*n[1]-.12*n[0]+z*.065))
   const mix=(x+2.9)/5.8
   const rgb=[69+99*mix,235-102*mix,189+66*mix]
   points.push([x,y,z,'rgb('+rgb.map(c=>Math.round(c*(.21+.8*shade))).join(',')+')'])
  }
 }
 for(let i=0;i<N;i++)for(let j=0;j<M;j++){
  const at=(a,b)=>points[(a%N)*M+(b%M)]
  const pts=[at(i,j),at(i+1,j),at(i+1,j+1),at(i,j+1)]
  faces.push([pts.reduce((s,p)=>s+p[2],0),pts])
 }
 ctx.scale(2,2);ctx.translate(220,177);ctx.rotate(-.27);ctx.scale(63,56)
 for(const [,pts] of faces.sort((a,b)=>a[0]-b[0])){
  ctx.beginPath()
  for(const p of pts)ctx.lineTo(p[0],p[1])
  ctx.closePath()
  ctx.fillStyle=pts[0][3]
  ctx.fill();ctx.strokeStyle='rgba(22,32,69,.65)';ctx.lineWidth=.012;ctx.stroke()
 }
}
