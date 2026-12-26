"use strict";
/* 5.1 特徵向量探索圖（只在有 #eigDemo 的頁面執行） */
if (document.getElementById("eigDemo")) {
/* ---------- eigen explorer ---------- */
(function(){const root=document.getElementById("eigDemo");const cv=root.querySelector("canvas");const ins=[...root.querySelectorAll(".mat-in input")];const out=root.querySelector(".read");let v=[1.5,0.5];
  const A=()=>ins.map(i=>{const x=parseFloat(i.value);return isFinite(x)?x:0});
  const P=Plane(cv,4,P=>{const[a,b,c,d]=A();const e=eig2(a,b,c,d);if(e.real)e.vecs.forEach(w=>w&&P.line(w[0],w[1],COL.eig,2,[6,5]));const Av=[a*v[0]+b*v[1],c*v[0]+d*v[1]];P.arrow(0,0,Av[0],Av[1],COL.amber,3);P.arrow(0,0,v[0],v[1],COL.cobalt,3);P.label(v[0],v[1],"v",COL.cobalt);P.label(Av[0],Av[1],"Av",COL.amber);P.drawHandles();
    const cr=v[0]*Av[1]-v[1]*Av[0],nv=Math.hypot(...v),na=Math.hypot(...Av);const par=nv>.1&&(na<1e-6||Math.abs(cr)/(nv*Math.max(na,1e-9))<.02);
    let html=`v = (${fmt(v[0])}, ${fmt(v[1])})<br>Av = (${fmt(Av[0])}, ${fmt(Av[1])})<br>`;
    if(par){const lam=na<1e-6?0:Math.sign(v[0]*Av[0]+v[1]*Av[1])*na/nv;html+=`<span class="big-flag">v 是特徵向量，λ ≈ ${fmt(lam)}</span>`}else html+="方向不同：v 不是特徵向量";
    html+=`<br><br>CP = t² − (${fmt(e.tr)})t + (${fmt(e.det)})<br>`+(e.real?`特徵值：${fmt(e.ls[0])}、${fmt(e.ls[1])}`:"沒有實數特徵值");out.innerHTML=html});
  P.handle(()=>v,(x,y)=>{v=[x,y]},COL.cobalt);
  ins.forEach(i=>i.addEventListener("input",()=>P.render()));
  root.querySelectorAll("[data-p]").forEach(b=>b.addEventListener("click",()=>{b.dataset.p.split(",").forEach((x,i)=>ins[i].value=x);P.render()}))})();
}
