"use strict";
/* 6.4 least-squares line：拖動資料點，即時算 normal equations（只在有 #lsqDemo 的頁面執行） */
if (document.getElementById("lsqDemo")) {
(function(){const root=document.getElementById("lsqDemo");const cv=root.querySelector("canvas");const out=root.querySelector(".read");
  let pts=[[0,1],[1,3],[2,4],[3,4]];
  const P=Plane(cv,5,P=>{const n=pts.length;let sx=0,sy=0,sxx=0,sxy=0;pts.forEach(([x,y])=>{sx+=x;sy+=y;sxx+=x*x;sxy+=x*y});
    const det=n*sxx-sx*sx;let html=`CᵀC = ${mxHTML([[fmt(n),fmt(sx)],[fmt(sx),fmt(sxx)]])}　Cᵀy = (${fmt(sy)}, ${fmt(sxy)})<br>`;
    if(Math.abs(det)<1e-9){html+=`所有 x<sub>i</sub> 相同：CᵀC singular，least-squares line 不唯一。`}
    else{const a1=(n*sxy-sx*sy)/det,a0=(sy-a1*sx)/n;const R=P.range;
      P.seg(-R,a0-a1*R,R,a0+a1*R,COL.cobalt,2.5);let E=0,se=0,sxe=0;
      pts.forEach(([x,y])=>{const f=a0+a1*x;const e=y-f;E+=e*e;se+=e;sxe+=x*e;P.seg(x,f,x,y,COL.rose,1.8,[4,3])});
      html+=`y = ${fmt(a0)} ${a1<0?"−":"+"} ${Math.abs(Math.abs(a1)-1)<1e-9?"":fmt(Math.abs(a1))}x<br>E = ${fmt(E)}<br>Σeᵢ = ${fmt(se)}，Σxᵢeᵢ = ${fmt(sxe)}（都是 0：e ⊥ Col C）`}
    pts.forEach(([x,y])=>P.dot(x,y,COL.green,5));P.drawHandles();out.innerHTML=html});
  pts.forEach((_,i)=>P.handle(()=>pts[i],(x,y)=>{pts[i]=[x,y]},COL.green));
  root.querySelectorAll("[data-p]").forEach(b=>b.addEventListener("click",()=>{pts.forEach((_,i)=>{const q=b.dataset.p.split(";")[i].split(",").map(Number);pts[i]=q});P.render()}))})();
}
