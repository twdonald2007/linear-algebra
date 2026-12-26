"use strict";
/* 6.1 投影到直線（只在有 #projDemo 的頁面執行） */
if (document.getElementById("projDemo")) {
/* ---------- projection onto line ---------- */
(function(){const root=document.getElementById("projDemo");const cv=root.querySelector("canvas");const out=root.querySelector(".read");let v=[4,1],u=[2,1];
  const P=Plane(cv,5,P=>{P.line(u[0],u[1],COL.muted,1.5);const vu=v[0]*u[0]+v[1]*u[1],uu=u[0]**2+u[1]**2;const k=vu/uu,w=[k*u[0],k*u[1]];
    rightAngle(P,w,u,[v[0]-w[0],v[1]-w[1]]);P.arrow(0,0,w[0],w[1],COL.green,3.5);P.arrow(w[0],w[1],v[0],v[1],COL.rose,2,[5,4]);P.arrow(0,0,v[0],v[1],COL.cobalt,3);P.label(v[0],v[1],"v",COL.cobalt);P.label(w[0],w[1],"w",COL.green,8,18);P.label(u[0],u[1],"L",COL.muted);P.drawHandles();
    const dist=Math.hypot(v[0]-w[0],v[1]-w[1]);out.innerHTML=`u = (${fmt(u[0])}, ${fmt(u[1])})　v = (${fmt(v[0])}, ${fmt(v[1])})<br>v·u = ${fmt(vu)}，‖u‖² = ${fmt(uu)}<br>w = (${fmt(vu)}/${fmt(uu)})u = (${fmt(w[0])}, ${fmt(w[1])})<br>距離 ‖v − w‖ ≈ ${fmt(dist)}<br>(v − w)·u = ${fmt((v[0]-w[0])*u[0]+(v[1]-w[1])*u[1])}`});
  P.handle(()=>v,(x,y)=>{v=[x,y]},COL.cobalt);P.handle(()=>u,(x,y)=>{if(Math.hypot(x,y)>.4)u=[x,y]},COL.muted)})();
}
