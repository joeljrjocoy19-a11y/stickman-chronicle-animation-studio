// Minimal dependency-free WAV synthesizer. Reads the canonical score.js timeline.
import fs from "node:fs";
import path from "node:path";
import { score } from "./score.js";

const sampleRate = 44100;
const duration = score.meta.duration;
const samples = Math.ceil(sampleRate * duration);
const buffer = Buffer.alloc(samples * 2);

function toneAt(t, cue) {
  const local = t - cue.start;
  if (local < 0 || t > cue.end) return 0;
  const beat = 60 / (cue.bpm || 112);
  const step = Math.floor(local / (beat/2)) % 8;
  const notes = [1, 1.25, 1.5, 1.25, 1.12, 1.5, 1.25, 1.8];
  const freq = (cue.rootHz || 220) * notes[step];
  const env = Math.min(1, local*8, (cue.end-t)*3);
  return Math.sin(2*Math.PI*freq*t) * (cue.volume ?? 0.1) * Math.max(0,env);
}
function sfxAt(t, cue) {
  const p=(t-cue.start)/(cue.duration||0.3);
  if(p<0 || p>1) return 0;
  const env=(1-p)*(cue.volume??0.3);
  if(cue.type==="slide-whistle") return Math.sin(2*Math.PI*(900-650*p)*t)*env;
  if(cue.type==="boing") return Math.sin(2*Math.PI*(180+500*Math.exp(-p*8))*t)*env;
  return Math.sin(2*Math.PI*(500+100*Math.sin(p*20))*t)*env;
}
for(let i=0;i<samples;i++){
  const t=i/sampleRate;
  let v=0;
  for(const cue of score.music) v+=toneAt(t,cue);
  for(const cue of score.sfx) v+=sfxAt(t,cue);
  v=Math.max(-0.95,Math.min(0.95,v));
  buffer.writeInt16LE(Math.round(v*32767),i*2);
}
const outDir=path.resolve("out"); fs.mkdirSync(outDir,{recursive:true});
const header=Buffer.alloc(44);
header.write("RIFF",0); header.writeUInt32LE(36+buffer.length,4); header.write("WAVE",8);
header.write("fmt ",12); header.writeUInt32LE(16,16); header.writeUInt16LE(1,20);
header.writeUInt16LE(1,22); header.writeUInt32LE(sampleRate,24);
header.writeUInt32LE(sampleRate*2,28); header.writeUInt16LE(2,32); header.writeUInt16LE(16,34);
header.write("data",36); header.writeUInt32LE(buffer.length,40);
fs.writeFileSync(path.join(outDir,"music.wav"),Buffer.concat([header,buffer]));
fs.writeFileSync(path.join(outDir,"voice.json"),JSON.stringify({
  note:"Voice cue manifest only; this script does not generate spoken audio.",
  dialogue:score.dialogue.map(d=>({...d,audioFile:null}))
},null,2));
console.log("Generated out/music.wav and out/voice.json");
