import {createServer} from 'node:http';
import {createReadStream,statSync} from 'node:fs';
import {resolve,extname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const gameDirectory=fileURLToPath(new URL('./game/',import.meta.url));
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json'};
createServer((req,res)=>{try{const path=decodeURIComponent(new URL(req.url||'/','http://localhost').pathname);const file=resolve(gameDirectory,'.'+(path==='/'?'/index.html':path));if(!file.startsWith(gameDirectory.endsWith(sep)?gameDirectory:gameDirectory+sep)||!statSync(file).isFile()){res.writeHead(404).end();return;}res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream','Cache-Control':'no-store'});createReadStream(file).pipe(res);}catch{res.writeHead(404).end('Not found');}}).listen(8080,'127.0.0.1',()=>console.log('Emberwild: http://localhost:8080'));
