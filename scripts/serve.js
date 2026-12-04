import http from "node:http";
import fs from "node:fs";
import path from "node:path";
const root=process.cwd(),port=Number(process.env.PORT||4173);
const types={".html":"text/html",".js":"text/javascript",".css":"text/css",".wav":"audio/wav",".json":"application/json"};
http.createServer((req,res)=>{
 let p=decodeURIComponent((req.url||"/").split("?")[0]);if(p==="/")p="/index.html";
 const file=path.resolve(root,"."+p);
 if(!file.startsWith(root)){res.writeHead(403);return res.end("Forbidden");}
 fs.readFile(file,(err,data)=>{if(err){res.writeHead(404);return res.end("Not found");}
 res.writeHead(200,{"Content-Type":types[path.extname(file)]||"application/octet-stream","Access-Control-Allow-Origin":"*"});res.end(data);});
}).listen(port,()=>console.log(`Preview: http://localhost:${port}`));
