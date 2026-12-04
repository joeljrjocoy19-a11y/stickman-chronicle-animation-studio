// Optional headless capture. Requires npm install (Playwright) and its Chromium browser.
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import { score } from "../score.js";
const port=4174;
const {spawn}=await import("node:child_process");
const server=spawn(process.execPath,["scripts/serve.js"],{env:{...process.env,PORT:String(port)},stdio:"ignore"});
await new Promise(r=>setTimeout(r,700));
const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage({viewport:{width:score.meta.width,height:score.meta.height}});
 await page.goto(`http://127.0.0.1:${port}`,{waitUntil:"networkidle"});
 const dir=path.resolve("out/frames");fs.mkdirSync(dir,{recursive:true});
 const count=Math.ceil(score.meta.duration*score.meta.fps);
 for(let i=0;i<count;i++){
  const t=i/score.meta.fps;
  await page.evaluate(async t=>{const {score}=await import("./score.js");const {drawFrame}=await import("./film.js");const c=document.querySelector("canvas");drawFrame(c.getContext("2d"),t,score);},t);
  await page.locator("canvas").screenshot({path:path.join(dir,`frame-${String(i).padStart(6,"0")}.png`)});
 }
 console.log(`Captured ${count} frames in ${dir}`);
} finally {await browser.close();server.kill();}
