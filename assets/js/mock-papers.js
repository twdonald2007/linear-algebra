"use strict";
/* 模擬卷卡片與 A4 翻頁檢視器。quiz2/mock-papers.html（Quiz 2）與 final/mock-papers.html（期末，body data-mockset="final"）載入。 */

{
const SETS={q2:[
 {id:1,name:"Mock Exam I",pdf:["Quiz2_Mock_Exam_I.pdf","Quiz2_Mock_Exam_I_Solutions.pdf"],n:[4,2],
  parts:[["Part 1. Multiple Choice (4)",16],["Part 2. Fill in the Blanks (4)",16],["Part 3. True or False with counterexample (4)",8],["3×3 diagonalization (repeated eigenvalue); prove A²−A=2I",20],["Gram–Schmidt process, P_W, distance to W",20],["Basis for W⊥",10],["Proof: P=C(CᵀC)⁻¹Cᵀ gives P²=P, Pᵀ=P",10]]},
 {id:2,name:"Mock Exam II",pdf:["Quiz2_Mock_Exam_II.pdf","Quiz2_Mock_Exam_II_Solutions.pdf"],n:[4,2],
  parts:[["Part 1. True or False with justification (6)",18],["Part 2. Multiple Choice (3)",12],["From the characteristic polynomial: det, trace, diagonalizable?",15],["2×2 diagonalization and a formula for Aⁿ",15],["Orthogonal decomposition v = w + z",15],["P_W by Thm 6.8; check with P_W + P_W⊥ = I",15],["Proofs: A and Aᵀ share the CP; W⊥ property",10]]}
],final:[
 {id:1,name:"Final Mock Exam I",pre:"f",min:120,pdf:["Final_Mock_Exam_I.pdf","Final_Mock_Exam_I_Solutions.pdf"],n:[7,2],
  parts:[["Part 1. Multiple Choice (4)",16],["Part 2. Fill in the Blanks (4)",16],["Part 3. True or False with reason (6)",12],["3×3 diagonalization and a formula for Aⁿ",14],["T(f)=f+(x+1)f′ on P₂: matrix, eigenbasis, isomorphism",12],["Least-squares line, normal equations, error E",12],["Orthogonal diagonalization B = QDQᵀ",10],["Proof: symmetric A, eigenvectors for distinct eigenvalues are orthogonal",8]]},
 {id:2,name:"Final Mock Exam II",pre:"f",min:120,pdf:["Final_Mock_Exam_II.pdf","Final_Mock_Exam_II_Solutions.pdf"],n:[7,2],
  parts:[["Part 1. Multiple Choice (4)",16],["Part 2. Fill in the Blanks (4)",16],["Part 3. True or False with reason (6)",12],["2×2 diagonalization and a formula for Aⁿ",12],["Gram–Schmidt process, P_W, v = w + z, distance",14],["T(p)=p(x+1) on P₂: not diagonalizable, T⁻¹",12],["Orthogonal matrix: A⁻¹, det, orthonormal eigenbasis",10],["Proofs about orthogonal matrices",8]]},
 {id:3,name:"Final Mock Exam III",pre:"f",min:120,pdf:["Final_Mock_Exam_III.pdf","Final_Mock_Exam_III_Solutions.pdf"],n:[7,2],
  parts:[["Part 1. Multiple Choice (4)",16],["Part 2. Fill in the Blanks (4)",16],["Part 3. True or False with reason (6)",12],["3×3 diagonalization; show A²−3A+2I=O",12],["Least-squares quadratic and error vector",14],["T(A)=A+Aᵀ on M₂ₓ₂: eigenspaces, rank, range",10],["Gram–Schmidt process in P₂ with ∫₀¹ fg; best approximation",12],["Proofs: similar ⇒ same characteristic polynomial; A = cI",8]]}
]};
const MK=SETS[document.body.dataset.mockset||"q2"];
const img=(s,k,i)=>`${ROOT}mock/${s.pre||""}${k?"sol":"exam"}${s.id}-${i}.jpg`;
const $=id=>document.getElementById(id);
$("mkGrid").innerHTML=MK.map(s=>`<article class="mk">
 <button type="button" class="mk-cover" data-a4="${s.id}" data-k="0" aria-label="翻閱 ${s.name} 考卷"><img class="b" src="${img(s,0,2)}" alt="" loading="lazy"><img class="f" src="${img(s,0,1)}" alt="${s.name} 第 1 頁" loading="lazy"></button>
 <div class="mk-body"><div><h3>${s.name}</h3><p class="meta">${s.min||50} minutes · 100 points · 考卷 ${s.n[0]} 頁＋詳解 ${s.n[1]} 頁</p></div>
 <table><tbody>${s.parts.map(p=>`<tr><td>${p[0]}</td><td class="n">${p[1]} pts</td></tr>`).join("")}</tbody></table>
 <div class="mk-btns"><button type="button" class="mk-btn pri" data-a4="${s.id}" data-k="0">看 A4 考卷</button><button type="button" class="mk-btn" data-a4="${s.id}" data-k="1">看詳解</button><a class="mk-btn" href="${ROOT}mock/${s.pdf[0]}" target="_blank" rel="noopener">開啟 PDF</a></div><div class="mk-btns"><a class="mk-btn" href="${ROOT}mock/${s.pdf[0]}" download>下載考卷 PDF</a><a class="mk-btn" href="${ROOT}mock/${s.pdf[1]}" download>下載詳解 PDF</a></div></div></article>`).join("");
let cur=null,k=0,last=null;
function draw(){const s=MK.find(x=>x.id===cur),n=s.n[k];
 $("a4t").textContent=`${s.name}${k?" — Solutions":""}`;$("a4e").setAttribute("aria-pressed",k===0);$("a4s").setAttribute("aria-pressed",k===1);
 $("a4pdf").href=ROOT+"mock/"+s.pdf[k];
 $("a4pages").innerHTML=Array.from({length:n},(_,i)=>`<div class="pg"><img src="${img(s,k,i+1)}" alt="第 ${i+1} 頁"><span>Page ${i+1} of ${n}</span></div>`).join("");$("a4pages").scrollTop=0}
function openA4(id,kk,from){cur=+id;k=+kk;last=from;$("a4v").classList.add("open");document.body.style.overflow="hidden";draw();$("a4x").focus()}
function closeA4(){$("a4v").classList.remove("open");document.body.style.overflow="";cur=null;if(last)last.focus()}
document.addEventListener("click",e=>{const b=e.target.closest("[data-a4]");if(b)openA4(b.dataset.a4,b.dataset.k,b)});
$("a4e").onclick=()=>{k=0;draw()};$("a4s").onclick=()=>{k=1;draw()};
$("a4z").onclick=()=>$("a4pages").classList.toggle("zoom");$("a4x").onclick=closeA4;
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&cur)closeA4()});
}
