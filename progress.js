const key='moonlight-express-v1'
export const blank=()=>({pages:{},buddy:'',books:[],badges:[],jumps:0,skates:0,encores:0,discos:0,inspections:0,bestInspection:0,last:0,sound:false,slow:false,motion:'auto',intro:false})
export function load(badgeIds=[]){
 const out=blank()
 try{
  const data=JSON.parse(localStorage.getItem(key))
  if(!data) return out
  for(let i=0;i<42;i++){
   const p=data.pages?.[i]
   if(p && [p.due,p.rank,p.plays].every(n=>Number.isSafeInteger(n)&&n>=0))
    out.pages[i]={due:p.due,rank:Math.min(3,p.rank),plays:p.plays,challenges:Number.isSafeInteger(p.challenges)&&p.challenges>=0&&p.challenges<=p.plays?p.challenges:0,solo:p.solo===true}
  }
  if(Array.isArray(data.badges)) out.badges=badgeIds.filter(n=>data.badges.includes(n))
  if(Number.isSafeInteger(data.jumps)&&data.jumps>=0)out.jumps=data.jumps
  if(Number.isSafeInteger(data.skates)&&data.skates>=0)out.skates=data.skates
  if(Number.isSafeInteger(data.encores)&&data.encores>=0)out.encores=data.encores
  if(Number.isSafeInteger(data.discos)&&data.discos>=0)out.discos=data.discos
  if(Number.isSafeInteger(data.inspections)&&data.inspections>=0)out.inspections=data.inspections
  if(Number.isInteger(data.bestInspection)&&data.bestInspection>=0&&data.bestInspection<=8)out.bestInspection=data.bestInspection
  if(Array.isArray(data.books)) out.books=Array.from(new Set(data.books.filter(k=>Number.isInteger(k)&&k>=1&&k<=14)))
  if(Number.isInteger(data.last)&&data.last>=0&&data.last<42)out.last=data.last
  if(['owl','firefly'].includes(data.buddy))out.buddy=data.buddy
  out.sound=data.sound===true; out.slow=data.slow===true; out.intro=data.intro===true
  if(['auto','off'].includes(data.motion))out.motion=data.motion
 }catch{}
 return out
}
export function save(state){
 try{localStorage.setItem(key,JSON.stringify(state));return true}catch{return false}
}
export function mark(data,id,assisted,now=Date.now()){
 const old=data.pages[id]
 // Repeating immediately does not earn delayed-recall credit.
 const rank=assisted?0:Math.min(3,(old?.rank||0)+Number(!old||!old.rank||old.due<=now))
 data.pages[id]={plays:(old?.plays||0)+1,challenges:old?.challenges||0,rank,solo:!!old?.solo||!assisted,due:now+[600000,86400000,259200000,604800000][rank]}
}
export const sequence=Array.from({length:42},(_,i)=>i)
export const due=(data,now=Date.now())=>sequence.filter(i=>data.pages[i]?.due<=now).sort((a,b)=>data.pages[a].due-data.pages[b].due)
export const count=(data,ch)=>sequence.slice(ch*3-3,ch*3).filter(i=>data.pages[i]).length
export const next=(data,from=0)=>sequence.map(i=>(i+from)%42).find(i=>!data.pages[i])
