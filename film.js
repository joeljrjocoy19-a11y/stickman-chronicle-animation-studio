import { drawStickman, drawSpeechBubble, easeOut, clamp } from "./engine/drawing.js";

const active = (e, t) => t >= e.start && t <= (e.start + (e.duration ?? 0));
const mix = (a,b,p) => a + (b-a)*p;

function characterPosition(base, actions, t) {
  let x = base.x, y = base.y, rotation = 0, bounce = 0, armWave = 0;
  for (const a of actions.filter(v => v.character === base.id)) {
    const p = clamp((t-a.start)/(a.duration || 1), 0, 1);
    if (a.type === "enter" && t >= a.start) x = mix(a.fromX, a.toX, easeOut(p));
    if (a.type === "wave" && active(a,t)) armWave = Math.sin(p * Math.PI * 5) * 0.9;
    if (a.type === "slip" && active(a,t)) { rotation = mix(0, 1.25, p); y += Math.sin(p*Math.PI)*0.12; }
    if (a.type === "jump" && active(a,t)) y -= Math.sin(p*Math.PI)*0.13;
    if (a.type === "laugh" && active(a,t)) bounce = Math.abs(Math.sin(p*Math.PI*6))*0.025;
  }
  return { x, y: y-bounce, rotation, armWave };
}

export function drawFrame(ctx, t, score) {
  const { meta, scenes, characters, actions, dialogue } = score;
  const scene = scenes.find(s => t >= s.start && t < s.end) || scenes[scenes.length-1];
  ctx.clearRect(0,0,meta.width,meta.height);
  ctx.fillStyle = scene.background || meta.background;
  ctx.fillRect(0,0,meta.width,meta.height);

  ctx.fillStyle = "#ded8cb";
  ctx.fillRect(0, meta.height*0.79, meta.width, meta.height*0.21);
  ctx.fillStyle = "#c9c1b2";
  ctx.fillRect(0, meta.height*0.79, meta.width, 8);

  ctx.fillStyle = "#263238";
  ctx.textAlign = "center";
  ctx.font = "bold 48px Arial";
  ctx.fillText(scene.title, meta.width/2, 110);

  if (t >= 10 && t < 25) {
    const bx = meta.width*0.50, by = meta.height*0.765;
    ctx.save(); ctx.translate(bx,by); ctx.rotate(-0.18);
    ctx.strokeStyle = "#e9b949"; ctx.lineWidth = 28; ctx.lineCap = "round";
    ctx.beginPath(); ctx.arc(0,0,58,Math.PI*0.12,Math.PI*0.92); ctx.stroke();
    ctx.restore();
  }

  for (const [id, c] of Object.entries(characters)) {
    const pos = characterPosition({ ...c, id }, actions, t);
    const x = pos.x*meta.width, y = pos.y*meta.height;
    drawStickman(ctx, x, y, c.color, c.scale || 1, pos.rotation, pos.armWave, id);
  }

  const line = [...dialogue].reverse().find(d => t >= d.start && t <= d.start+d.duration);
  if (line) {
    const speaker = characters[line.speaker];
    drawSpeechBubble(ctx, meta.width/2, meta.height*0.25, line.text, speaker?.color || "#333");
  }

  ctx.fillStyle = "#59636a"; ctx.font = "24px monospace"; ctx.textAlign = "right";
  ctx.fillText(`${t.toFixed(2)}s`, meta.width-28, meta.height-28);
}
