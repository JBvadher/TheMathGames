import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {extname, resolve, sep} from 'node:path'
import {fileURLToPath} from 'node:url'
const base=fileURLToPath(new URL('../',import.meta.url))
const types={'.html':'text/html','.js':'text/javascript','.svg':'image/svg+xml','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2','.webm':'video/webm','.mp4':'video/mp4','.ico':'image/x-icon'}
export function serve(port=0){
 const s=createServer(async (req,res)=>{
   try{
     const name=decodeURIComponent(new URL(req.url,'http://localhost').pathname).replace(/^\/(TheMathGames\/)?/,'')||'index.html'
     const file=resolve(base,name)
     if(!file.startsWith(base)||!types[extname(file)]||name.split(sep).some(p=>p.startsWith('.'))) throw Error()
     const data=await readFile(file)
     res.writeHead(200,{'Content-Type':types[extname(file)],'Cache-Control':'no-store'})
     res.end(data)
   }catch{res.writeHead(404);res.end('Missing file')}
 })
 return new Promise(done=>s.listen(port,'127.0.0.1',()=>done(s)))
}
if(process.argv[1]===fileURLToPath(import.meta.url)) {
 const server=await serve(Number(process.env.PORT)||4173)
 console.log('Play at http://127.0.0.1:'+server.address().port+'/TheMathGames/')
}
