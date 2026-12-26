"use strict";
/* 精確分數運算與矩陣運算（RREF、null space、inverse、多項式）。計算器頁使用。 */
/* ---------- fractions ---------- */
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a||1}
class Fr{constructor(n,d=1){if(d===0)throw new Error("除以 0");if(d<0){n=-n;d=-d}const g=gcd(n,d);this.n=n/g;this.d=d/g}
  static of(x){if(x instanceof Fr)return x;return new Fr(x,1)}
  static parse(s){s=s.trim();if(!s)throw new Error("空白");if(s.includes("/")){const[a,b]=s.split("/");return Fr.parse(a).div(Fr.parse(b))}
    if(!/^[-+]?\d*\.?\d+$/.test(s))throw new Error("看不懂「"+s+"」");if(s.includes(".")){const k=s.split(".")[1].length;return new Fr(Math.round(parseFloat(s)*10**k),10**k)}return new Fr(parseInt(s,10),1)}
  add(b){b=Fr.of(b);return new Fr(this.n*b.d+b.n*this.d,this.d*b.d)} sub(b){b=Fr.of(b);return new Fr(this.n*b.d-b.n*this.d,this.d*b.d)}
  mul(b){b=Fr.of(b);return new Fr(this.n*b.n,this.d*b.d)} div(b){b=Fr.of(b);if(b.n===0)throw new Error("除以 0");return new Fr(this.n*b.d,this.d*b.n)}
  neg(){return new Fr(-this.n,this.d)} isZ(){return this.n===0} eq(b){b=Fr.of(b);return this.n===b.n&&this.d===b.d} val(){return this.n/this.d}
  toString(){return this.d===1?String(this.n).replace("-","−"):(this.n<0?"−":"")+Math.abs(this.n)+"/"+this.d}}
const F=x=>Fr.of(x);

/* ---------- exact linear algebra ---------- */
function parseRows(txt){const rows=txt.trim().split(/\n+/).map(l=>l.trim()).filter(Boolean).map(l=>l.split(/[\s,]+/).filter(Boolean).map(Fr.parse));if(!rows.length)throw new Error("請輸入數字");const c=rows[0].length;if(rows.some(r=>r.length!==c))throw new Error("每一行的數字個數要一樣");return rows}
function rref(M){const A=M.map(r=>r.map(F));const m=A.length,n=A[0].length;const piv=[];let r=0;for(let c=0;c<n&&r<m;c++){let p=-1;for(let i=r;i<m;i++)if(!A[i][c].isZ()){p=i;break}if(p<0)continue;[A[r],A[p]]=[A[p],A[r]];const pv=A[r][c];A[r]=A[r].map(x=>x.div(pv));for(let i=0;i<m;i++)if(i!==r&&!A[i][c].isZ()){const f=A[i][c];A[i]=A[i].map((x,j)=>x.sub(f.mul(A[r][j])))}piv.push(c);r++}return{R:A,piv}}
function nullspace(M){const{R,piv}=rref(M);const n=M[0].length;const free=[...Array(n).keys()].filter(j=>!piv.includes(j));return free.map(f=>{const v=Array(n).fill(0).map(()=>F(0));v[f]=F(1);piv.forEach((pc,i)=>{v[pc]=R[i][f].neg()});return scaleInt(v)})}
function lcm(a,b){return a/gcd(a,b)*b}
function scaleInt(v){const L=v.reduce((a,x)=>lcm(a,x.d),1);let w=v.map(x=>x.mul(L));const G=w.reduce((a,x)=>gcd(a,x.n),0)||1;w=w.map(x=>x.div(G));const first=w.find(x=>!x.isZ());if(first&&first.n<0&&w.filter(x=>x.n<0).length>w.filter(x=>x.n>0).length)w=w.map(x=>x.neg());return w}
function matMul(A,B){return A.map(r=>B[0].map((_,j)=>r.reduce((s,x,k)=>s.add(x.mul(B[k][j])),F(0))))}
function T(A){return A[0].map((_,j)=>A.map(r=>r[j]))}
function inv(A){const n=A.length;const aug=A.map((r,i)=>[...r.map(F),...Array(n).fill(0).map((_,j)=>F(i===j?1:0))]);const{R,piv}=rref(aug);if(piv.slice(0,n).length<n||piv[n-1]!==n-1)throw new Error("不可逆");return R.map(r=>r.slice(n))}
const dot=(a,b)=>a.reduce((s,x,i)=>s.add(x.mul(b[i])),F(0));
function fracMx(M){const L=M.flat().reduce((a,x)=>lcm(a,x.d),1);if(L===1)return mxHTML(M.map(r=>r.map(String)));return `(1/${L}) `+mxHTML(M.map(r=>r.map(x=>String(x.mul(L)))))}
const vecStr=v=>"("+v.map(String).join(", ")+")";
/* polynomials: arrays low->high of Fr */
const pTrim=p=>{while(p.length>1&&p[p.length-1].isZ())p.pop();return p};
const pAdd=(a,b)=>pTrim(Array(Math.max(a.length,b.length)).fill(0).map((_,i)=>(a[i]||F(0)).add(b[i]||F(0))));
const pMul=(a,b)=>{const r=Array(a.length+b.length-1).fill(0).map(()=>F(0));a.forEach((x,i)=>b.forEach((y,j)=>{r[i+j]=r[i+j].add(x.mul(y))}));return pTrim(r)};
const pNeg=a=>a.map(x=>x.neg());
function pDet(M){const n=M.length;if(n===1)return M[0][0];let s=[F(0)];for(let j=0;j<n;j++){const minor=M.slice(1).map(r=>r.filter((_,k)=>k!==j));let t=pMul(M[0][j],pDet(minor));if(j%2)t=pNeg(t);s=pAdd(s,t)}return s}
const pEval=(p,x)=>p.reduceRight((acc,c)=>acc.mul(x).add(c),F(0));
function pDivRoot(p,r){const n=p.length-1;const q=Array(n).fill(0).map(()=>F(0));let acc=F(0);for(let i=n;i>=1;i--){acc=acc.mul(r).add(p[i]);q[i-1]=acc}return q}
function divisors(n){n=Math.abs(n);const d=[];for(let i=1;i<=n&&i<=100000;i++)if(n%i===0)d.push(i);return d}
function pStr(p,v="t"){const terms=[];for(let i=p.length-1;i>=0;i--){const c=p[i];if(c.isZ())continue;const abs=c.n<0?c.neg():c;const sign=c.n<0?"−":"+";const coef=(abs.eq(1)&&i>0)?"":String(abs);terms.push([sign,coef+(i>0?v+(i>1?"<sup>"+i+"</sup>":""):"")])}if(!terms.length)return"0";return terms.map((t,k)=>k===0?(t[0]==="−"?"−":"")+t[1]:" "+t[0]+" "+t[1]).join("")}
