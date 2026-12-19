"use strict";
const $ = selector => document.querySelector(selector);
const menu = $("#menu"), nav = $("#nav");
function toggle(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}
menu.onclick = () => toggle(!nav.classList.contains("open"));
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) toggle(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    toggle(false);
    menu.focus();
  }
});
const modal = $("dialog");
$(".screen").onclick = $("#zoom").onclick = () => modal.showModal();
$("dialog button").onclick = () => modal.close();
modal.onclick = e => { if (e.target === modal) modal.close(); };

const groups = [...document.querySelectorAll("#list details")];
$("#query").oninput = event => {
  const term = event.target.value.trim().toLowerCase();
  let matches = 0;
  for (const group of groups) {
    group.hidden = !group.textContent.toLowerCase().includes(term);
    group.open = Boolean(term) && !group.hidden;
    if (!group.hidden) matches++;
  }
  $("#result").textContent = !term ? "" : matches ? matches + (matches === 1 ? " section found" : " sections found") : "No results. Try MP3, proxy or backup.";
};

const tips = {
  MP3: $("#tip").textContent,
  M4A: "Choose Extract audio → M4A → Save as for AAC audio in an MP4 container.",
  WAV: "Choose Extract audio → WAV → Save as for uncompressed audio to edit on your PC.",
  FLAC: "Choose Extract audio → FLAC → Save as for lossless compression. The quality depends on your source.",
  MP4: "Choose Convert → MP4 → Save as to export a video for common players. Choose Compress to reduce its size.",
  MKV: "Choose Convert → MKV → Save as to save your video in a Matroska container."
};
const formats = [...document.querySelectorAll(".formats button")];
for (const button of formats) button.onclick = () => {
  formats.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
  $("#format").textContent = button.textContent;
  $("#tip").textContent = tips[button.textContent];
};

const canvas = $("canvas"), ctx = canvas.getContext("2d");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let w, h, active = true, frame, previous = 0;
function draw(t) {
  ctx.clearRect(0,0,w,h);
  const mobile = w < 881;
  const band = mobile ? .94 : .88;
  const fade = ctx.createLinearGradient(0,0,w,0);
  fade.addColorStop(0,"#007aff");
  fade.addColorStop(.38,"#0642d3");
  fade.addColorStop(.72,"#0099ff");
  fade.addColorStop(1,"#26deff");
  for (let j=0; j<26; j++) {
    ctx.beginPath();
    for(let x=0; x<=w+9; x+=9) {
      const v=x/w, f=j/26;
      const y = h*band + (mobile ? .46 : 1)*(Math.sin(7*v + t + f*1.9)*37 +
        Math.sin(v*12 - t*.64 + f*.75)*26 + (f-.5)*93 - Math.pow(v,5)*141);
      ctx.lineTo(x,y);
    }
    ctx.globalAlpha = j===9 ? .9 : .16 + .2*Math.sin(j/26*Math.PI);
    ctx.lineWidth = j===9 ? 2.4 : 1;
    ctx.strokeStyle = fade;
    if(j===9){ctx.shadowBlur=15;ctx.shadowColor="#00adff"}
    ctx.stroke();
    ctx.shadowBlur=0;
  }
}
function loop(now) {
  if(now-previous>=40){draw(now*.00042);previous=now}
  frame=requestAnimationFrame(loop);
}
function sync() {
  cancelAnimationFrame(frame);
  draw(0);
  if(active && !document.hidden && !reduced.matches) frame=requestAnimationFrame(loop);
}
new ResizeObserver(()=>{
  const scale=Math.min(devicePixelRatio,1.5);
  w=canvas.clientWidth; h=canvas.clientHeight;
  canvas.width=w*scale; canvas.height=h*scale;
  ctx.setTransform(scale,0,0,scale,0,0);
  sync();
}).observe(canvas);
new IntersectionObserver(([entry])=>{
  active=entry.isIntersecting;
  if(w) sync();
}).observe(canvas);
document.addEventListener("visibilitychange",sync);
reduced.addEventListener("change",sync);
