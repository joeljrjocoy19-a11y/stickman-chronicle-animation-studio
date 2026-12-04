#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const here=path.dirname(fileURLToPath(import.meta.url));
const root=path.resolve(here,"..");
const args=process.argv.slice(2);
const target=args[0];
if(!target){console.error("Usage: node scripts/new-project.js <target-dir> [--from <starter>] [--format 9:16]");process.exit(1);}
const option=(name, fallback)=>{const i=args.indexOf(name);return i>=0?args[i+1]:fallback;};
const starter=option("--from","stickman-comedy");
const format=option("--format","9:16");
if(starter!=="stickman-comedy") throw new Error(`Unknown starter "${starter}". Available: stickman-comedy`);
if(!["9:16","16:9","1:1"].includes(format)) throw new Error("Format must be 9:16, 16:9, or 1:1");
const dest=path.resolve(target);
if(fs.existsSync(dest)&&fs.readdirSync(dest).length) throw new Error("Target directory exists and is not empty.");
fs.mkdirSync(dest,{recursive:true});
const copy=(from,to)=>{for(const item of fs.readdirSync(from,{withFileTypes:true})){if(["node_modules",".git"].includes(item.name))continue;const src=path.join(from,item.name),dst=path.join(to,item.name);if(item.isDirectory()){fs.mkdirSync(dst,{recursive:true});copy(src,dst);}else fs.copyFileSync(src,dst);}};
for(const name of ["score.js","song.js","film.js","index.html","engine","scripts","package.json","README.md"]){
 const src=path.join(root,name),dst=path.join(dest,name);
 if(fs.existsSync(src)){if(fs.statSync(src).isDirectory()){fs.mkdirSync(dst,{recursive:true});copy(src,dst);}else fs.copyFileSync(src,dst);}
}
const scorePath=path.join(dest,"score.js");
let s=fs.readFileSync(scorePath,"utf8");
const dims={"9:16":[1080,1920],"16:9":[1920,1080],"1:1":[1080,1080]}[format];
s=s.replace('format: "9:16",',`format: "${format}",`).replace("width: 1080,",`width: ${dims[0]},`).replace("height: 1920,",`height: ${dims[1]},`);
fs.writeFileSync(scorePath,s);
console.log(`Created ${dest}\nStarter: ${starter}\nFormat: ${format}\nNext: cd "${dest}" && npm install && npm run audio && npm run serve`);
