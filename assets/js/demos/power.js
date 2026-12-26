"use strict";
/* 5.3 反覆乘 A 的軌跡（只在有 #powDemo 的頁面執行） */
if (document.getElementById("powDemo")) {
/* ---------- power iteration ---------- */
(function(){const root=document.getElementById("powDemo");const cv=root.querySelector("canvas");const out=root.querySelector(".read");const A=[.85,.03,.15,.97];let v0=[4,1];let path=[];
  const P=Plane(cv,6,P=>{P.line(1,5,COL.eig,2,[6,5]);P.line(-1,1,"rgba(199,125,10,.35)",2,[6,5]);P.label(1.1,5.4,"λ = 1",COL.cobalt);P.label(-3.4,3.4,"λ = 0.82",COL.amber);
    const pts=[v0,...path];for(let i=1;i<pts.length;i++)P.seg(pts[i-1][0],pts[i-1][1],pts[i][0],pts[i][1],COL.muted,1);pts.forEach((p,i)=>P.dot(p[0],p[1],i===0?COL.cobalt:COL.green,i===0?0:3.5));
    const a=(v0[0]+v0[1])/6,b=(v0[1]-5*v0[0])/6;P.dot(a,5*a,COL.ink,5);P.label(a,5*a,"極限",COL.ink,10,14);P.drawHandles();
    const last=pts[pts.length-1];out.innerHTML=`v = (${fmt(v0[0])}, ${fmt(v0[1])}) = ${fmt(a)}·(1,5) ${b<0?"−":"+"} ${fmt(Math.abs(b))}·(−1,1)<br>已乘 ${path.length} 次：A<sup>k</sup>v = (${fmt(last[0])}, ${fmt(last[1])})<br>極限 = ${fmt(a)}·(1,5) = (${fmt(a)}, ${fmt(5*a)})`});
  P.handle(()=>v0,(x,y)=>{v0=[x,y];path=[]},COL.cobalt);
  const step=()=>{const p=path.length?path[path.length-1]:v0;path.push([A[0]*p[0]+A[1]*p[1],A[2]*p[0]+A[3]*p[1]])};
  root.querySelector('[data-act="step"]').addEventListener("click",()=>{step();P.render()});root.querySelector('[data-act="ten"]').addEventListener("click",()=>{for(let i=0;i<10;i++)step();P.render()});root.querySelector('[data-act="reset"]').addEventListener("click",()=>{path=[];P.render()})})();
}
