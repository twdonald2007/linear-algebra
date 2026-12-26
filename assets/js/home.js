"use strict";
/* 首頁：依 data/site.js 畫出每個部分的章節卡片，並標示「已學完」。只有 index.html 載入。 */
(function () {
  const box = document.getElementById("parts"); if (!box) return;
  const done = store.get("done", {});
  box.innerHTML = SITE.parts.map(p => `<details class="part" data-part="${p.id}"${partOpen(p.id) ? " open" : ""}><summary><div class="eyebrow">${p.eyebrow}</div><h2><span class="chev" aria-hidden="true">▾</span>${p.heading}</h2></summary>${p.note ? `<p class="meta">${p.note}</p>` : ""}
    <div class="cards">${p.pages.map(x => `<a class="card${x.done && done[x.id] ? " done" : ""}" href="${ROOT}${x.href}"><span class="sec">${x.sec}</span><b>${x.title}</b><span class="st">${x.done ? (done[x.id] ? "已學完" : "尚未完成") : x.kind}</span></a>`).join("")}</div></details>`).join("");
  box.querySelectorAll("details.part").forEach(d => d.addEventListener("toggle", () => setPartOpen(d.dataset.part, d.open)));
})();
