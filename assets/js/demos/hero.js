"use strict";
/* 首頁動畫：矩陣把平面拉歪、特徵方向亮起（只在有 #heroCanvas 的頁面執行） */
if (document.getElementById("heroCanvas")) {
/* ---------- hero animation ---------- */
(function(){const cv=document.getElementById("heroCanvas");const P=Plane(cv,4,draw);let t=0;const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  function draw(P){const k=reduce?1:(1-Math.cos(Math.min(t,1)*Math.PI))/2;const A=[1+k,k,k,1+k];const ctx=P.ctx;ctx.lineWidth=1;ctx.strokeStyle="rgba(23,33,43,.22)";for(let i=-6;i<=6;i++){for(const dir of[0,1]){ctx.beginPath();for(let s=-6;s<=6;s+=.5){const x=dir?i:s,y=dir?s:i;const X=A[0]*x+A[1]*y,Y=A[2]*x+A[3]*y;const[a,b]=P.toPx(X,Y);s===-6?ctx.moveTo(a,b):ctx.lineTo(a,b)}ctx.stroke()}}
    const glow=Math.min(1,Math.max(0,(t-1)*2));if(glow>0||reduce){const al=reduce?1:glow;P.line(1,1,`rgba(36,87,197,${.7*al})`,3);P.line(1,-1,`rgba(36,87,197,${.7*al})`,3);P.label(2.3,2.3,"λ = 3",COL.cobalt);P.label(2.2,-2.6,"λ = 1",COL.cobalt)}
    P.arrow(0,0,A[0],A[2],COL.amber,2.5);P.arrow(0,0,A[1],A[3],COL.amber,2.5)}
  if(!reduce){const st=performance.now();(function loop(n){t=(n-st)/1800;P.render();if(t<1.6)requestAnimationFrame(loop)})(st)}})();
}
