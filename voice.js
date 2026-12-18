// Reuse the same media element across scenes for mobile playback. No src is
// assigned until the player opts in. Keep failed audio independent of play.
export function voicePlayer(){
 const audio=new Audio()
 audio.preload='none'
 let panel,track,serial=0,state='ready'
 function show(next,message=''){
  state=next
  if(!panel)return
  panel.dataset.state=next
  panel.querySelector('[data-voice-label]').textContent={
   ready:'Listen',loading:'Cancel',playing:'Pause',paused:'Resume',ended:'Replay',error:'Retry audio'
  }[next]
  panel.querySelector('[role=status]').textContent=message
 }
 function stop(){
  serial++
  audio.onended=audio.onerror=audio.onplaying=audio.onpause=null
  audio.pause()
  if(audio.hasAttribute('src')){audio.removeAttribute('src');audio.load()}
  show('ready')
 }
 function play(slow,resume=false){
  if(!track)return
  if(!resume)stop()
  const run=++serial
  const current=fn=>()=>{if(run===serial)fn()}
  const failed=current(()=>{
   stop()
   show('error','Audio unavailable. You can read along and keep playing.')
  })
  show('loading')
  audio.onended=current(()=>show('ended'))
  audio.onerror=failed
  audio.onplaying=current(()=>show('playing'))
  audio.onpause=current(()=>{if(!audio.ended&&state==='playing')show('paused')})
  try{
   if(!resume)audio.src='./assets/voice/'+track+'.mp3'
   audio.playbackRate=slow ? 0.82 : 1
   audio.play().catch(failed)
  }catch{failed()}
 }
 function pause(){
  if(state==='loading')stop()
  else if(state==='playing'){audio.pause();show('paused')}
 }
 function toggle(slow){
  if(state==='playing'||state==='loading')pause()
  else play(slow,state==='paused')
 }
 function bind(element,file,autoplay,slow){
  stop()
  panel=element
  track=file
  if(panel&&autoplay)play(slow)
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
 window.addEventListener('pagehide',stop)
 return {bind,stop,pause,toggle,play,rate:slow=>{audio.playbackRate=slow ? 0.82 : 1}}
}
