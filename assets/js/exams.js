"use strict";
/* 期中考古題表格：把 data/exams.js 的題目依 lesson 分配，畫進 <div data-exams="m13">。
   另外處理歷屆考卷頁的 <div data-exam-files>、<div data-exam-out>、<div data-exam-flaw>。
   必須在 core.js 之前載入（core.js 會替表格加勾選欄）。 */
(function () {
  const E = window.EXAMS; if (!E) return;
  const ROOT = document.body.dataset.root || "";
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const sol = y => `${ROOT}files/LA_${y}_Mid_sol.pdf`;
  const page1 = p => (String(p).match(/\d+/) || ["1"])[0];
  const row = e => `<tr><td>${e.year} ${esc(e.q)}${e.flaw ? '<span class="hot">有疑義</span>' : ""}<br><span class="meta">${esc(e.w)}</span></td>` +
    `<td>${esc(e.desc)} <a class="pdfl" href="${sol(e.year)}#page=${page1(e.pages)}" target="_blank" rel="noopener">解答 p.${esc(e.pages)} ↗</a></td></tr>`;

  document.querySelectorAll("[data-exams]").forEach(el => {
    const k = el.dataset.exams; const rows = E.items.filter(e => e.lesson === k);
    el.innerHTML = rows.length
      ? `<p class="meta">共 ${rows.length} 題，新的年份在前。按「解答」直接打開官方解答 PDF 的那一頁；做完勾起來。</p><table class="hw" data-hw="${k}"><thead><tr><th>考題</th><th>考什麼、怎麼下手</th><th>完成</th></tr></thead><tbody>${rows.map(row).join("")}</tbody></table>`
      : `<p class="meta">歷屆沒有以這一節為主的題目，但它是其他題的基礎。</p>`;
  });
  document.querySelectorAll("[data-exam-files]").forEach(el => {
    el.innerHTML = `<table class="hw plain"><thead><tr><th>年份</th><th>原題</th><th>解答</th><th>規模</th></tr></thead><tbody>` +
      E.files.map(f => `<tr><td>${f.year}</td><td>${f.orig ? `<a href="${ROOT}${f.orig}" target="_blank" rel="noopener">原題 ↗</a>` : '<span class="meta">題目在解答檔內</span>'}</td><td><a href="${sol(f.year)}" target="_blank" rel="noopener">解答 ↗</a></td><td>${f.majors} 道大題</td></tr>`).join("") + `</tbody></table>`;
  });
  document.querySelectorAll("[data-exam-out]").forEach(el => {
    el.innerHTML = `<ul class="res">` + E.outside.map(e => `<li><b>${e.year} ${esc(e.q)}</b>　${esc(e.desc)}<br><span class="meta">${esc(e.mapping)}</span></li>`).join("") + `</ul>`;
  });
  document.querySelectorAll("[data-exam-flaw]").forEach(el => {
    el.innerHTML = `<ul class="res">` + E.items.filter(e => e.flaw).map(e => `<li><b>${e.year} ${esc(e.q)}／${esc(e.w)}</b>　${esc(e.desc)}</li>`).join("") + `</ul>`;
  });
})();
