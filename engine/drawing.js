export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
export const easeOut = p => 1 - Math.pow(1-clamp(p,0,1), 3);

export function drawStickman(ctx, x, y, color="#277da1", scale=1, rotation=0, wave=0, id="") {
  ctx.save();
  ctx.translate(x,y);
  ctx.rotate(rotation);
  ctx.scale(scale,scale);
  const headR = 48;
  ctx.lineWidth = 18; ctx.lineCap = "round"; ctx.lineJoin = "round";
  ctx.fillStyle = "rgba(0,0,0,.10)";
  ctx.beginPath(); ctx.ellipse(0,12,75,18,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle = "#fff"; ctx.strokeStyle = "#263238";
  ctx.beginPath(); ctx.arc(0,-155,headR,0,Math.PI*2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#263238";
  ctx.beginPath(); ctx.arc(-16,-163,5,0,Math.PI*2); ctx.arc(16,-163,5,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle = "#263238"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(0,-151,18,0.15,Math.PI-0.15); ctx.stroke();
  ctx.strokeStyle = color; ctx.lineWidth = 24;
  ctx.beginPath(); ctx.moveTo(0,-105); ctx.lineTo(0,20); ctx.stroke();
  ctx.strokeStyle = "#263238"; ctx.lineWidth = 16;
  ctx.beginPath(); ctx.moveTo(0,-85); ctx.lineTo(-58,-30); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0,-85); ctx.lineTo(58 + wave*24,-30-wave*20); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0,20); ctx.lineTo(-48,105); ctx.moveTo(0,20); ctx.lineTo(48,105); ctx.stroke();
  ctx.fillStyle = "#263238"; ctx.font = "bold 25px Arial"; ctx.textAlign = "center";
  ctx.fillText(id.toUpperCase(),0,155);
  ctx.restore();
}

export function drawSpeechBubble(ctx,x,y,text,accent="#263238") {
  const maxW = 720, pad=24, lineH=38;
  ctx.save(); ctx.font = "bold 30px Arial";
  const words = text.split(/\s+/); const lines=[]; let line="";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxW-pad*2 && line) { lines.push(line); line=w; }
    else line=test;
  }
  if(line) lines.push(line);
  const w=Math.min(maxW,Math.max(240,...lines.map(l=>ctx.measureText(l).width))+pad*2);
  const h=lines.length*lineH+pad*2;
  ctx.fillStyle="#fff"; ctx.strokeStyle=accent; ctx.lineWidth=6;
  ctx.beginPath(); ctx.roundRect(x-w/2,y-h/2,w,h,24); ctx.fill(); ctx.stroke();
  ctx.fillStyle="#263238"; ctx.textAlign="center";
  lines.forEach((l,i)=>ctx.fillText(l,x,y-h/2+pad+lineH*(i+0.8)));
  ctx.restore();
}
