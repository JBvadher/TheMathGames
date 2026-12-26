// One gesture starts at most one clip. Each clip owns its own media element
// so a late play promise can never restart a previous explanation.
export function lessonAudio(update){
 let active=null,rate=1,channel
 try{
  channel=new BroadcastChannel('mathgames-lesson-audio')
  channel.onmessage=()=>stop()
 }catch{}
 function release(player){
  player.pause()
  player.removeAttribute('src')
  player.load()
 }
 function stop(status='idle'){
  const player=active
  active=null
  if(player)release(player)
  update(status)
 }
 async function start(player){
  update('loading')
  try{
   await player.play()
   if(player!==active||document.hidden){
    if(active===player)stop()
    else release(player)
   }else if(!player.paused)update('playing')
  }catch{if(player===active)stop('error')}
 }
 function toggle(src){
  if(document.hidden)return
  if(active){
   if(!active.paused){
    if(!active.currentTime)stop()
    else {active.pause();update('paused')}
    return
   }
   if(active.currentTime&&!active.ended){
    channel?.postMessage('stop')
    start(active)
    return
   }
   stop()
   return
  }
  const player=active=new Audio()
  player.src=src
  player.playbackRate=rate
  player.onended=()=>{if(active===player)stop('ended')}
  player.onerror=()=>{if(active===player)stop('error')}
  channel?.postMessage('stop')
  start(player)
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
 document.addEventListener('freeze',()=>stop())
 for(const event of ['blur','pagehide','beforeunload','hashchange','popstate'])window.addEventListener(event,()=>stop())
 return {toggle,stop,speed(n){rate=n;if(active)active.playbackRate=n}}
}
