"use strict";
/* 2.7 linear transformation 與 det 面積（只在有 #transDemo 的頁面執行） */
if (document.getElementById("transDemo")) {
/* ---------- 期中：linear transformation explorer ---------- */
(function(){const root=document.getElementById("transDemo");if(!root)return;const cv=root.querySelector("canvas");const out=root.querySelector(".read");let a=[2,1],c=[1,2];
  const P=Plane(cv,5,P=>{const ctx=P.ctx;const M=(x,y)=>[a[0]*x+c[0]*y,a[1]*x+c[1]*y];
    ctx.lineWidth=1;ctx.strokeStyle="rgba(23,33,43,.2)";for(let i=-8;i<=8;i++){for(const dir of[0,1]){const p=P.toPx(...M(dir?i:-8,dir?-8:i)),q=P.toPx(...M(dir?i:8,dir?8:i));ctx.beginPath();ctx.moveTo(...p);ctx.lineTo(...q);ctx.stroke()}}
    const sq=[[0,0],[1,0],[1,1],[0,1]].map(p=>P.toPx(...M(...p)));ctx.fillStyle="rgba(36,87,197,.18)";ctx.strokeStyle=COL.cobalt;ctx.lineWidth=2;ctx.beginPath();sq.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();ctx.fill();ctx.stroke();
    P.arrow(0,0,a[0],a[1],COL.amber,3);P.arrow(0,0,c[0],c[1],COL.amber,3);P.label(a[0],a[1],"T(e₁)",COL.amber);P.label(c[0],c[1],"T(e₂)",COL.amber);P.drawHandles();
    const d=a[0]*c[1]-c[0]*a[1];const z=x=>Math.abs(x)<1e-9;const rank=(z(a[0])&&z(a[1])&&z(c[0])&&z(c[1]))?0:(z(d)?1:2);
    out.innerHTML=`standard matrix A = ${mxHTML([[fmt(a[0]),fmt(c[0])],[fmt(a[1]),fmt(c[1])]])}<br>det A = ${fmt(d)}，面積 = ${fmt(Math.abs(d))}${d<-1e-9?"（方向翻轉）":""}<br>rank A = ${rank}<br>`+(rank===2?`<span class="big-flag">one-to-one 且 onto：invertible</span>`:`det A = 0：不是 one-to-one，也不是 onto`)});
  P.handle(()=>a,(x,y)=>{a=[x,y]},COL.amber);P.handle(()=>c,(x,y)=>{c=[x,y]},COL.amber);
  root.querySelectorAll("[data-p]").forEach(btn=>btn.addEventListener("click",()=>{const v=btn.dataset.p.split(",").map(Number);a=[v[0],v[2]];c=[v[1],v[3]];P.render()}))})();
}
