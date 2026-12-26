"use strict";
/* 1.6 span 探索圖（只在有 #spanDemo 的頁面執行） */
if (document.getElementById("spanDemo")) {
/* ---------- 期中：span explorer ---------- */
(function(){const root=document.getElementById("spanDemo");if(!root)return;const cv=root.querySelector("canvas");const out=root.querySelector(".read");let u=[2,1],v=[1,2],b=[3,-1];
  const P=Plane(cv,5,P=>{const ctx=P.ctx;const d=u[0]*v[1]-u[1]*v[0];const nu=Math.hypot(...u),nv=Math.hypot(...v);
    let html=`det [u v] = ${fmt(d)}<br>`;
    if(Math.abs(d)>1e-9){ctx.fillStyle="rgba(36,87,197,.07)";ctx.fillRect(0,0,P.W,P.W);
      const c1=(b[0]*v[1]-b[1]*v[0])/d,c2=(u[0]*b[1]-u[1]*b[0])/d;const p1=[c1*u[0],c1*u[1]];
      P.seg(0,0,p1[0],p1[1],"rgba(36,87,197,.7)",1.5,[4,4]);P.seg(p1[0],p1[1],b[0],b[1],"rgba(199,125,10,.8)",1.5,[4,4]);
      html+=`b = (${fmt(b[0])}, ${fmt(b[1])}) = ${fmt(c1)}·u ${c2<0?"−":"+"} ${fmt(Math.abs(c2))}·v<br><span class="big-flag">u、v linearly independent，Span{u, v} = ℛ²</span>`}
    else if(nu<1e-9&&nv<1e-9){html+="Span{u, v} = {0}"}
    else{const w=nu>1e-9?u:v;P.line(w[0],w[1],"rgba(36,87,197,.3)",7);const on=Math.abs(w[0]*b[1]-w[1]*b[0])<1e-9;
      html+=`u、v linearly dependent，Span 只是一條線<br>`+(on?`<span class="big-flag">b 在線上：有解，而且係數有無限多組</span>`:`b 不在 Span 裡：[u v | b] inconsistent`)}
    P.arrow(0,0,u[0],u[1],COL.cobalt,3);P.arrow(0,0,v[0],v[1],COL.amber,3);P.dot(b[0],b[1],COL.green,5);
    P.label(u[0],u[1],"u",COL.cobalt);P.label(v[0],v[1],"v",COL.amber);P.label(b[0],b[1],"b",COL.green);P.drawHandles();out.innerHTML=html});
  P.handle(()=>u,(x,y)=>{u=[x,y]},COL.cobalt);P.handle(()=>v,(x,y)=>{v=[x,y]},COL.amber);P.handle(()=>b,(x,y)=>{b=[x,y]},COL.green);
  root.querySelectorAll("[data-p]").forEach(btn=>btn.addEventListener("click",()=>{const a=btn.dataset.p.split(",").map(Number);u=[a[0],a[1]];v=[a[2],a[3]];P.render()}))})();
}
