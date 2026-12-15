import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {assess} from './health.mjs';
const port=Number(process.env.PORT || 3004);
createServer(async(req,res)=>{
 try {
  if (req.method!=='GET') {res.writeHead(405);return res.end();}
  const path=new URL(req.url,'http://localhost').pathname;
  const headers={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
  if (path==='/api/releases') {
   const input=JSON.parse(await readFile(process.env.RELEASES_FILE || new URL('./releases.example.json',import.meta.url),'utf8'));
   res.writeHead(200,{...headers,'Content-Type':'application/json'});
   return res.end(JSON.stringify(assess(input)));
  }
  if (path!=='/') {res.writeHead(404);return res.end('Not found');}
  res.writeHead(200,{...headers,'Content-Type':'text/html; charset=utf-8'});
  res.end(await readFile(new URL('./index.html',import.meta.url)));
 } catch {res.writeHead(500,{'Content-Type':'application/json'});res.end(JSON.stringify({error:'Could not load release data. Check RELEASES_FILE.'}));}
}).listen(port,'127.0.0.1',()=>console.log('Dashboard http://127.0.0.1:'+port));
