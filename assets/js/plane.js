"use strict";
/* 2D 座標平面小工具（可拖曳把手、箭頭、格線）。所有互動示範圖共用，要在 demos/*.js 之前載入。 */
/* ---------- 2D plane helper ---------- */
const COL={ink:"#17212B",muted:"#5C6B77",grid:"#E3E8EA",axis:"#AEB9BF",cobalt:"#2457C5",amber:"#C77D0A",green:"#0F7B5A",rose:"#B5364B",eig:"rgba(36,87,197,.35)"};
function Plane(canvas,range,draw){const P={canvas,range,draw,handles:[],drag:null};const ctx=canvas.getContext("2d");P.ctx=ctx;
  function size(){const r=canvas.getBoundingClientRect();const dpr=window.devicePixelRatio||1;canvas.width=Math.round(r.width*dpr);canvas.height=Math.round(r.width*dpr);P.W=r.width;P.s=r.width/(2*P.range);ctx.setTransform(dpr,0,0,dpr,0,0);P.render()}
  P.toPx=(x,y)=>[P.W/2+x*P.s,P.W/2-y*P.s]; P.toXY=(px,py)=>[(px-P.W/2)/P.s,(P.W/2-py)/P.s];
  P.render=()=>{ctx.clearRect(0,0,P.W,P.W);P.gridLines();draw(P)};
  P.gridLines=()=>{ctx.lineWidth=1;const R=Math.ceil(P.range);for(let i=-R;i<=R;i++){ctx.strokeStyle=i===0?COL.axis:COL.grid;let[a,b]=P.toPx(i,-R),[c,d]=P.toPx(i,R);ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke();[a,b]=P.toPx(-R,i);[c,d]=P.toPx(R,i);ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke()}};
  P.arrow=(x0,y0,x1,y1,color,w=2.5,dash)=>{const[a,b]=P.toPx(x0,y0),[c,d]=P.toPx(x1,y1);ctx.save();ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=w;if(dash)ctx.setLineDash(dash);ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke();ctx.setLineDash([]);const ang=Math.atan2(d-b,c-a),L=Math.hypot(c-a,d-b);if(L>6){const h=Math.min(11,L*.4);ctx.beginPath();ctx.moveTo(c,d);ctx.lineTo(c-h*Math.cos(ang-.38),d-h*Math.sin(ang-.38));ctx.lineTo(c-h*Math.cos(ang+.38),d-h*Math.sin(ang+.38));ctx.closePath();ctx.fill()}ctx.restore()};
  P.line=(dx,dy,color,w=1.5,dash)=>{const n=Math.hypot(dx,dy);if(n<1e-9)return;const k=P.range*2/n;P.seg(-dx*k,-dy*k,dx*k,dy*k,color,w,dash)};
  P.seg=(x0,y0,x1,y1,color,w=1.5,dash)=>{const[a,b]=P.toPx(x0,y0),[c,d]=P.toPx(x1,y1);ctx.save();ctx.strokeStyle=color;ctx.lineWidth=w;if(dash)ctx.setLineDash(dash);ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke();ctx.restore()};
  P.dot=(x,y,color,r=5)=>{const[a,b]=P.toPx(x,y);ctx.fillStyle=color;ctx.beginPath();ctx.arc(a,b,r,0,7);ctx.fill()};
  P.label=(x,y,t,color,dx=8,dy=-8)=>{const[a,b]=P.toPx(x,y);ctx.fillStyle=color;ctx.font="italic 15px Cambria Math, Times New Roman, serif";ctx.fillText(t,a+dx,b+dy)};
  P.handle=(get,set,color)=>{P.handles.push({get,set,color})};
  P.drawHandles=()=>P.handles.forEach(h=>{const[x,y]=h.get();const[a,b]=P.toPx(x,y);ctx.fillStyle="#fff";ctx.strokeStyle=h.color;ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(a,b,7,0,7);ctx.fill();ctx.stroke()});
  function pos(e){const r=canvas.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
  canvas.addEventListener("pointerdown",e=>{const[px,py]=pos(e);let best=null,bd=22;P.handles.forEach(h=>{const[a,b]=P.toPx(...h.get());const d=Math.hypot(a-px,b-py);if(d<bd){bd=d;best=h}});if(best){P.drag=best;canvas.setPointerCapture(e.pointerId);canvas.style.cursor="grabbing";e.preventDefault()}});
  canvas.addEventListener("pointermove",e=>{if(!P.drag)return;const[px,py]=pos(e);let[x,y]=P.toXY(px,py);const R=P.range-.2;x=Math.max(-R,Math.min(R,x));y=Math.max(-R,Math.min(R,y));if(!e.shiftKey){x=Math.round(x*4)/4;y=Math.round(y*4)/4}P.drag.set(x,y);P.render()});
  const up=()=>{P.drag=null;canvas.style.cursor="grab"};canvas.addEventListener("pointerup",up);canvas.addEventListener("pointercancel",up);
  window.addEventListener("resize",size);if("ResizeObserver"in window)new ResizeObserver(()=>size()).observe(canvas);setTimeout(size,0);return P}
const fmt=x=>{const r=Math.round(x*100)/100;return (Object.is(r,-0)?0:r).toString().replace("-","−")};
function eig2(a,b,c,d){const tr=a+d,det=a*d-b*c,disc=tr*tr-4*det;if(disc<-1e-12)return{real:false,tr,det};const s=Math.sqrt(Math.max(0,disc));const ls=[(tr+s)/2,(tr-s)/2];if(Math.abs(b)<1e-9&&Math.abs(c)<1e-9)return{real:true,ls,vecs:[[1,0],[0,1]],tr,det,disc};const vecs=ls.map(l=>{if(Math.abs(b)>1e-9)return[b,l-a];if(Math.abs(c)>1e-9)return[l-d,c];return null});return{real:true,ls,vecs,tr,det,disc}}


function rightAngle(P,at,d1,d2){const n1=Math.hypot(...d1),n2=Math.hypot(...d2);if(n1<1e-6||n2<.2)return;const s=.3;const a=[d1[0]/n1*s,d1[1]/n1*s],b=[d2[0]/n2*s,d2[1]/n2*s];const p1=[at[0]-a[0],at[1]-a[1]];P.seg(p1[0],p1[1],p1[0]+b[0],p1[1]+b[1],COL.muted,1.2);P.seg(p1[0]+b[0],p1[1]+b[1],at[0]+b[0],at[1]+b[1],COL.muted,1.2)}
