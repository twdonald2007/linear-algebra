"use strict";
/* 6.2 Gram–Schmidt（只在有 #gsDemo 的頁面執行） */
if (document.getElementById("gsDemo")) {
/* ---------- Gram-Schmidt 2D ---------- */
(function(){const root=document.getElementById("gsDemo");const cv=root.querySelector("canvas");const out=root.querySelector(".read");let u1=[3,1],u2=[1,3];
  const P=Plane(cv,5,P=>{const k=(u2[0]*u1[0]+u2[1]*u1[1])/(u1[0]**2+u1[1]**2);const pr=[k*u1[0],k*u1[1]],v2=[u2[0]-pr[0],u2[1]-pr[1]];
    P.line(u1[0],u1[1],"rgba(36,87,197,.2)",1.5);P.arrow(0,0,pr[0],pr[1],"rgba(199,125,10,.6)",2,[5,4]);P.seg(pr[0],pr[1],u2[0],u2[1],COL.muted,1,[3,3]);P.arrow(0,0,v2[0],v2[1],COL.green,3.5);P.arrow(0,0,u1[0],u1[1],COL.cobalt,3);P.arrow(0,0,u2[0],u2[1],COL.amber,3);
    P.label(u1[0],u1[1],"u₁",COL.cobalt);P.label(u2[0],u2[1],"u₂",COL.amber);P.label(v2[0],v2[1],"v₂",COL.green);P.drawHandles();
    out.innerHTML=`v₁ = u₁ = (${fmt(u1[0])}, ${fmt(u1[1])})<br>u₂·v₁ / ‖v₁‖² = ${fmt(k)}<br>v₂ = u₂ − ${fmt(k)}·v₁ = (${fmt(v2[0])}, ${fmt(v2[1])})<br>v₁·v₂ = ${fmt(u1[0]*v2[0]+u1[1]*v2[1])}`});
  P.handle(()=>u1,(x,y)=>{if(Math.hypot(x,y)>.4)u1=[x,y]},COL.cobalt);P.handle(()=>u2,(x,y)=>{u2=[x,y]},COL.amber)})();
}
