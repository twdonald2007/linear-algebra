"use strict";
/* 對答案計算器：Quiz 2 三個（特徵值、投影、正交補空間）＋期中兩個（RREF、determinant）。需要 linalg.js。 */
function runEig(txt){const A=parseRows(txt);const n=A.length;if(A[0].length!==n)throw new Error("要是方陣");if(n>4)throw new Error("最多 4×4");
  const M=A.map((r,i)=>r.map((x,j)=>i===j?[x,F(-1)]:[x]));let p=pDet(M);let h=`<p>CP = det(A − tI) = ${pStr(p)}</p>`;
  const roots=[];let q=p.slice();while(q.length>1&&q[0].isZ()){roots.push(F(0));q=q.slice(1)}
  let found=true;while(q.length>1&&found){found=false;const L=q.reduce((a,x)=>lcm(a,x.d),1);const zi=q.map(x=>x.mul(L));const a0=zi[0].n,an=zi[zi.length-1].n;outer:for(const pp of divisors(a0))for(const qq of divisors(an))for(const s of[1,-1]){const r=new Fr(s*pp,qq);if(pEval(q,r).isZ()){roots.push(r);q=pDivRoot(q,r);found=true;break outer}}}
  const mult=new Map();roots.forEach(r=>{const k=String(r);mult.set(k,{r,m:(mult.get(k)?.m||0)+1})});
  const lead=q[q.length-1];let fac=(n%2?"−":"")+[...mult.values()].map(({r,m})=>`(t ${r.n<0?"+":"−"} ${String(r.n<0?r.neg():r)})${m>1?"<sup>"+m+"</sup>":""}`).join("");
  let rest="";if(q.length>1){const qq=q.map(x=>x.div(lead));rest=`(${pStr(qq)})`;fac+=rest}
  h+=`<p>分解：${fac.replace(/\(t − 0\)/g,"t")}</p>`;
  if(q.length>1){if(q.length===3){const[c,b,a]=q;const disc=b.mul(b).sub(F(4).mul(a).mul(c));h+=`<p>剩下的二次式判別式 = ${disc}：${disc.n<0?"兩個複數根，沒有實數特徵值":"兩個無理實根"}。</p>`}else h+=`<p>其餘的根不是有理數。</p>`}
  const cols=[],diag=[];let ok=q.length===1;
  for(const{r,m}of mult.values()){const B=A.map((row,i)=>row.map((x,j)=>i===j?x.sub(r):x));const basis=nullspace(B);h+=`<p>λ = ${r}（重數 ${m}）：E<sub>λ</sub> 基底 { ${basis.map(vecStr).join(", ")} }，dim = ${basis.length}${basis.length<m?"　<b style=\"color:var(--rose)\">&lt; 重數</b>":" ✓"}</p>`;if(basis.length<m)ok=false;basis.forEach(b=>{cols.push(b);diag.push(r)})}
  if(ok){const Pm=T(cols);h+=`<p><b>可對角化。</b>P = ${mxHTML(Pm.map(r=>r.map(String)))}　D = ${mxHTML(diag.map((d,i)=>diag.map((_,j)=>i===j?String(d):"0")))}</p>`}
  else if(q.length>1&&q.length===3&&q[1].mul(q[1]).sub(F(4).mul(q[2]).mul(q[0])).n>=0)h+=`<p>有無理特徵值，這個工具只處理有理數；在實數下是否可對角化請手算。</p>`;
  else{const why=[];if(q.length>1)why.push("有非實數特徵值，重數加起來不到 n");if(cols.length<[...mult.values()].reduce((a,x)=>a+x.m,0))why.push("有特徵空間的維度小於重數");h+=`<p><b>不可對角化</b>（實數下）：${why.join("；")}。</p>`}
  return h}
function independentRows(V){const{piv}=rref(T(V));return piv.map(i=>V[i])}
function runProj(txt,vtxt){let V=parseRows(txt);const n=V[0].length;let h="";const B=independentRows(V);if(B.length<V.length)h+=`<p>這些向量線性相依，改用其中 ${B.length} 個獨立的當基底（提醒：這時 C(CᵀC)⁻¹Cᵀ 必須用基底）。</p>`;
  const vs=[];B.forEach(u=>{let w=u.slice();vs.forEach(v=>{const k=dot(u,v).div(dot(v,v));w=w.map((x,i)=>x.sub(k.mul(v[i])))});vs.push(w)});
  h+=`<p><b>Gram–Schmidt：</b></p>`+vs.map((v,i)=>{const nn=dot(v,v);const sc=scaleInt(v);const k=v.find(x=>!x.isZ()).div(sc.find(x=>!x.isZ()));const ns=dot(sc,sc);return `<p>v<sub>${i+1}</sub> = ${vecStr(v)}${k.eq(1)?"":`　(= ${k} × ${vecStr(sc)})`}，‖v<sub>${i+1}</sub>‖² = ${nn}　→ 單位向量 ${vecStr(sc)} / √${ns}</p>`}).join("");
  const C=T(B);const Pm=matMul(matMul(C,inv(matMul(T(C),C))),T(C));h+=`<p><b>P<sub>W</sub></b> = ${fracMx(Pm)}</p>`;
  if(vtxt.trim()){const v=parseRows(vtxt)[0];if(v.length!==n)throw new Error("v 的長度要是 "+n);const w=Pm.map(r=>dot(r,v));const z=v.map((x,i)=>x.sub(w[i]));h+=`<p>投影 P<sub>W</sub>v = ${vecStr(w)}<br>v − P<sub>W</sub>v = ${vecStr(z)}（在 W<sup>⊥</sup> 裡）</p>`}
  return h}
function runPerp(txt){const S=parseRows(txt);const N=nullspace(S);if(!N.length)return"<p>S<sup>⊥</sup> = {0}。</p>";return `<p>把 S 的向量當列排成 A，S<sup>⊥</sup> = Null A。</p><p>基底 { ${N.map(vecStr).join(", ")} }，dim S<sup>⊥</sup> = ${N.length}</p>`}
document.querySelectorAll("[data-run]").forEach(b=>b.addEventListener("click",()=>{const tool=b.closest(".tool");const out=tool.querySelector(".out");try{const k=b.dataset.run;out.innerHTML=k==="eig"?runEig(tool.querySelector("#eigIn").value):k==="proj"?runProj(tool.querySelector("#projIn").value,tool.querySelector("#projV").value):runPerp(tool.querySelector("#perpIn").value)}catch(e){out.innerHTML=`<p class="err">${e.message}。檢查輸入格式：每行用空白分開，分數寫成 1/2。</p>`}}));

/* ---------- 期中：RREF 與 determinant 計算器 ---------- */
function detFr(A){const n=A.length;const M=A.map(r=>r.map(F));let d=F(1);for(let c=0;c<n;c++){let p=-1;for(let i=c;i<n;i++)if(!M[i][c].isZ()){p=i;break}if(p<0)return F(0);if(p!==c){[M[c],M[p]]=[M[p],M[c]];d=d.neg()}d=d.mul(M[c][c]);for(let i=c+1;i<n;i++){const f=M[i][c].div(M[c][c]);M[i]=M[i].map((x,j)=>x.sub(f.mul(M[c][j])))}}return d}
function runRref(txt,aug){const M=parseRows(txt);const N=M[0].length;if(M.length>6||N>8)throw new Error("最多 6×8");if(aug&&N<2)throw new Error("增廣矩陣至少要兩個 column");const n=aug?N-1:N;
  const{R,piv}=rref(M);const A=M.map(r=>r.slice(0,n));const pivA=piv.filter(j=>j<n);const rank=pivA.length;
  let h=`<p>RREF = ${mxHTML(R.map(r=>r.map(String)))}</p>`;
  if(aug){if(piv.includes(n))return h+`<p><b style="color:var(--rose)">inconsistent</b>：最後一個 column 是 pivot column（出現 [0 ⋯ 0 | 1]）。rank A = ${rank}，rank [A b] = ${piv.length}。</p>`;
    const free=[...Array(n).keys()].filter(j=>!pivA.includes(j));const p=Array(n).fill(0).map(()=>F(0));pivA.forEach((pc,i)=>{p[pc]=R[i][n]});
    const dirs=free.map(f=>{const v=Array(n).fill(0).map(()=>F(0));v[f]=F(1);pivA.forEach((pc,i)=>{v[pc]=R[i][f].neg()});return v});
    h+=`<p>consistent，${free.length?"無限多解":"唯一解"}。general solution：x = ${vecStr(p)}${dirs.map((v,i)=>` + x<sub>${free[i]+1}</sub>${vecStr(v)}`).join("")}</p>`}
  h+=`<p>rank A = ${rank}，nullity A = ${n} − ${rank} = ${n-rank}</p>`;
  if(rank){const RA=rref(A).R;h+=`<p>Col A 的 basis（原 A 的 pivot columns ${pivA.map(j=>j+1).join("、")}）：{ ${pivA.map(j=>vecStr(A.map(r=>r[j]))).join(", ")} }</p><p>Row A 的 basis（RREF 的 nonzero rows）：{ ${RA.slice(0,rank).map(vecStr).join(", ")} }</p>`}
  const N0=nullspace(A);h+=`<p>Null A 的 basis：${N0.length?`{ ${N0.map(vecStr).join(", ")} }`:"Null A = {0}"}</p>`;return h}
function runDet(txt){const A=parseRows(txt);const n=A.length;if(A[0].length!==n)throw new Error("要是方陣");if(n>6)throw new Error("最多 6×6");const d=detFr(A);
  let h=`<p>det A = ${d}</p>`;if(d.isZ())return h+`<p>det A = 0：A 是 singular（不 invertible），Ax = 0 有 nontrivial solution。</p>`;
  return h+`<p>det A ≠ 0：A invertible，det A<sup>−1</sup> = ${F(1).div(d)}。</p><p>A<sup>−1</sup> = ${fracMx(inv(A))}</p>`}
document.querySelectorAll("[data-run2]").forEach(b=>b.addEventListener("click",()=>{const tool=b.closest(".tool");const out=tool.querySelector(".out");try{const k=b.dataset.run2;out.innerHTML=k==="rref"?runRref(tool.querySelector("#rrefIn").value,tool.querySelector("#rrefAug").checked):runDet(tool.querySelector("#detIn").value)}catch(e){out.innerHTML=`<p class="err">${e.message}。檢查輸入格式：每行用空白分開，分數寫成 1/2。</p>`}}));

/* ---------- 期末：least-squares（normal equations） ---------- */
function lsqFit(pts,deg){const C=pts.map(([x])=>Array.from({length:deg+1},(_,k)=>{let p=F(1);for(let i=0;i<k;i++)p=p.mul(x);return p}));const y=pts.map(([,v])=>[v]);
  const CtC=matMul(T(C),C);let inv_;try{inv_=inv(CtC)}catch(e){throw new Error("CᵀC 不可逆：x 值相異的點不夠多")}
  const Cty=matMul(T(C),y);const a=matMul(inv_,Cty).map(r=>r[0]);const fit=matMul(C,a.map(v=>[v])).map(r=>r[0]);const e=pts.map(([,v],i)=>v.sub(fit[i]));const E=e.reduce((s,v)=>s.add(v.mul(v)),F(0));
  const terms=a.map((c,k)=>k===0?String(c):`${c.n<0?"− ":"+ "}${(c.n<0?c.neg():c).eq(1)?"":String(c.n<0?c.neg():c)}${k===1?"x":"x<sup>2</sup>"}`).join(" ");
  return `<p>C<sup>T</sup>C = ${mxHTML(CtC.map(r=>r.map(String)))}　C<sup>T</sup>y = ${vecStr(Cty.map(r=>r[0]))}</p><p><b>${deg===1?"least-squares line":"least-squares quadratic"}：y = ${terms}</b></p><p>residual e = ${vecStr(e)}，E = ${E}</p>`}
document.querySelectorAll("[data-run3]").forEach(b=>b.addEventListener("click",()=>{const tool=b.closest(".tool");const out=tool.querySelector(".out");try{const pts=parseRows(tool.querySelector("#lsqIn").value);if(pts.some(r=>r.length!==2))throw new Error("每行只寫 x y 兩個數");out.innerHTML=lsqFit(pts.map(r=>[r[0],r[1]]),+tool.querySelector("#lsqDeg").value)}catch(e){out.innerHTML=`<p class="err">${e.message}。</p>`}}));
