"use strict";
/* 6.3 正交分解 v = w + z（只在有 #decDemo 的頁面執行） */
if (document.getElementById("decDemo")) {
/* ---------- decomposition ---------- */
(function(){const root=document.getElementById("decDemo");const cv=root.querySelector("canvas");const out=root.querySelector(".read");let v=[1,3],d=[3,1];
  const P=Plane(cv,5,P=>{const n=Math.hypot(...d);const e=[d[0]/n,d[1]/n];P.line(e[0],e[1],COL.green,1.5);P.line(-e[1],e[0],COL.rose,1.5,[4,4]);P.label(4*e[0],4*e[1],"W",COL.green,6,-6);P.label(-3.6*e[1],3.6*e[0],"W⊥",COL.rose,6,-6);
    const k=v[0]*e[0]+v[1]*e[1];const w=[k*e[0],k*e[1]],z=[v[0]-w[0],v[1]-w[1]];P.seg(w[0],w[1],v[0],v[1],COL.muted,1,[3,3]);P.seg(z[0],z[1],v[0],v[1],COL.muted,1,[3,3]);
    P.arrow(0,0,w[0],w[1],COL.green,3.5);P.arrow(0,0,z[0],z[1],COL.rose,3.5);P.arrow(0,0,v[0],v[1],COL.cobalt,3);P.label(v[0],v[1],"v",COL.cobalt);P.drawHandles();
    const Pw=[e[0]*e[0],e[0]*e[1],e[1]*e[0],e[1]*e[1]];const m=x=>fmt(x);
    out.innerHTML=`w = P<sub>W</sub>v = (${m(w[0])}, ${m(w[1])})<br>z = v − w = (${m(z[0])}, ${m(z[1])})<br>w·z = ${m(w[0]*z[0]+w[1]*z[1])}<br><br>P<sub>W</sub> = ${mxHTML([[m(Pw[0]),m(Pw[1])],[m(Pw[2]),m(Pw[3])]])}<br>P<sub>W⊥</sub> = ${mxHTML([[m(1-Pw[0]),m(-Pw[1])],[m(-Pw[2]),m(1-Pw[3])]])}<br>相加 = I`});
  P.handle(()=>v,(x,y)=>{v=[x,y]},COL.cobalt);P.handle(()=>[4*d[0]/Math.hypot(...d),4*d[1]/Math.hypot(...d)],(x,y)=>{if(Math.hypot(x,y)>.4)d=[x,y]},COL.green)})();
}
