"use strict";
/* 作業清單（Quiz 2 與期末）：點一列展開課本截圖與解答。資料在 data/hw.js 與 hw/solutions.js；要在 core.js 之後載入。 */
const hwExamples = window.HW.examples, hwProbs = window.HW.probs;
document.querySelectorAll("table.hw").forEach(t=>{const lists=hwExamples[t.dataset.hw]||[];
  [...t.querySelectorAll("tbody tr")].forEach((tr,i)=>{const keys=lists[i];if(!keys||!keys.length)return;
    tr.classList.add("has-ex");const btn=document.createElement("button");btn.type="button";btn.className="ex-btn";btn.textContent="題目";btn.setAttribute("aria-expanded","false");tr.cells[0].appendChild(btn);
    let ex=null;
    const build=()=>{ex=document.createElement("tr");ex.className="ex-row";const td=document.createElement("td");td.colSpan=tr.cells.length;const box=document.createElement("div");box.className="ex-imgs";let lastInst=null;
      keys.forEach(k=>{const p=hwProbs[k];if(!p)return;const[sec,n]=k.split("-");
        if(p.inst&&p.inst!==lastInst){const f=document.createElement("figure");f.className="inst";f.innerHTML=`<figcaption>題目說明</figcaption><img loading="lazy" alt="課本 ${sec} 習題說明" src="${ROOT}${p.inst}" onload="this.style.width=this.naturalWidth/2.4+'px'">`;box.appendChild(f);lastInst=p.inst}
        const f=document.createElement("figure");f.innerHTML=`<figcaption>${sec==="5.R"?"第 5 章複習":sec==="7R"?"第 7 章複習":sec} 第 ${n} 題</figcaption><img loading="lazy" alt="課本 ${sec} 第 ${n} 題" src="${ROOT}${p.img}" onload="this.style.width=this.naturalWidth/2.4+'px'">`;
        const sol=(window.hwSolutions||{})[k];
        if(sol){const sb=document.createElement("button");sb.type="button";sb.className="sol-btn";sb.textContent="看解答";sb.setAttribute("aria-expanded","false");
          const sd=document.createElement("div");sd.className="sol";let filled=false;
          sb.addEventListener("click",()=>{if(!filled){sd.innerHTML=sol;renderMx(sd);filled=true}const o=!sd.classList.contains("open");sd.classList.toggle("open",o);sb.setAttribute("aria-expanded",String(o));sb.textContent=o?"收起解答":"看解答"});
          f.appendChild(sb);f.appendChild(sd)}
        box.appendChild(f)});
      if(keys.length>1&&keys.some(k=>(window.hwSolutions||{})[k])){const all=document.createElement("button");all.type="button";all.className="sol-all";all.textContent="全部解答展開／收起";
        all.addEventListener("click",()=>{const bs=[...box.querySelectorAll(".sol-btn")];const anyClosed=bs.some(b=>b.getAttribute("aria-expanded")!=="true");bs.forEach(b=>{if((b.getAttribute("aria-expanded")==="true")!==anyClosed)b.click()})});box.prepend(all)}
      const src=document.createElement("div");src.className="src";src.textContent="截圖來源：Spence, Insel & Friedberg, Elementary Linear Algebra: A Matrix Approach, 2nd ed.";box.appendChild(src);
      td.appendChild(box);ex.appendChild(td)};
    const toggle=()=>{if(!ex)build();const open=!tr.classList.contains("open");tr.classList.toggle("open",open);btn.setAttribute("aria-expanded",String(open));if(open)tr.after(ex);else ex.remove()};
    tr.addEventListener("click",e=>{if(e.target.closest("input,a,label"))return;toggle()});
  })});

/* 功課區右上角：下載整節功課紙 PDF（一題一頁、上方截圖、下方橫線） */
document.querySelectorAll("table.hw[data-hw]").forEach(t=>{const p=(window.HW.pdf||{})[t.dataset.hw];if(!p)return;
  const bar=document.createElement("div");bar.className="hw-bar";
  const a=document.createElement("a");a.className="dl-btn";a.href=ROOT+p.file;a.setAttribute("download","");
  a.innerHTML=`<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M8 1.5v8.2M4.6 6.6 8 10l3.4-3.4M2.5 12.5v2h11v-2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>下載功課紙 PDF<span>${p.pages} 頁・一題一頁</span>`;
  a.title="每頁上方是題目截圖，下方是橫線計算紙，可直接列印或用平板手寫";
  bar.appendChild(a);
  let h=t.previousElementSibling,n=0;while(h&&n<3&&h.tagName!=="H3"){h=h.previousElementSibling;n++}
  if(h&&h.tagName==="H3"){h.classList.add("has-dl");h.appendChild(a)}else t.before(bar)});
