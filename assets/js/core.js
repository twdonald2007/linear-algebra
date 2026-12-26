"use strict";
/* 全站共用（每一頁都載入）：儲存、側邊導覽、上一頁／下一頁、矩陣顯示、逐步例題、是非題、勾選清單、進度、倒數、KaTeX。
   頁面清單在 data/site.js；每一頁的 <body data-root="../" data-page="m13"> 告訴這支程式自己在哪裡。 */
const ROOT = document.body.dataset.root || "";
const PAGE = document.body.dataset.page || "";
const PAGES = SITE.parts.flatMap(p => p.pages.map(x => ({ ...x, part: p.id })));

/* ---------- storage（沿用舊網站的 laq2: 前綴，進度不會遺失） ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem("laq2:" + k); return v === null ? d : JSON.parse(v) } catch (e) { return d } },
  set(k, v) { try { localStorage.setItem("laq2:" + k, JSON.stringify(v)) } catch (e) {} }
};

/* ---------- 側邊導覽（每個部分可收合；狀態存在 laq2:open，目前所在的部分一定展開） ---------- */
const partOpen = (id) => { const o = store.get("open", {}); return id in o ? o[id] : id !== "mid" };
function setPartOpen(id, on) { const o = store.get("open", {}); o[id] = on; store.set("open", o) }
(function () {
  const rail = document.getElementById("rail"); if (!rail) return;
  const cur = (PAGES.find(x => x.id === PAGE) || {}).part;
  let h = `<a class="brand" href="${ROOT}index.html">${SITE.title}<small>${SITE.subtitle}</small></a><ol id="toc">`;
  SITE.parts.forEach(p => {
    const open = p.id === cur || partOpen(p.id);
    h += `<li class="grp"><button type="button" class="grp-btn" data-part="${p.id}" aria-expanded="${open}"><span class="chev" aria-hidden="true">▾</span>${p.label}　${p.sub}</button></li>`;
    p.pages.forEach(x => {
      const on = x.id === PAGE ? ' class="on" aria-current="page"' : "";
      h += `<li data-part="${p.id}"${open ? "" : " hidden"}><a href="${ROOT}${x.href}"${on}><span class="sec">${x.sec}</span>${x.nav}${x.done ? `<span class="dot" data-k="${x.id}"></span>` : ""}</a></li>`;
    });
  });
  h += `</ol><div class="meter"><span id="meterText"></span><div class="bar"><i id="meterBar"></i></div></div>`;
  rail.innerHTML = h;
  rail.querySelectorAll(".grp-btn").forEach(btn => btn.addEventListener("click", () => {
    const id = btn.dataset.part, on = btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", on); rail.querySelectorAll(`li[data-part="${id}"]`).forEach(li => li.hidden = !on); setPartOpen(id, on);
  }));
})();

/* ---------- 上一頁／下一頁 ---------- */
(function () {
  const el = document.getElementById("pager"); if (!el) return;
  const i = PAGES.findIndex(x => x.id === PAGE); if (i < 0) return;
  const link = (x, cls, lab) => x ? `<a class="${cls}" href="${ROOT}${x.href}"><small>${lab}</small>${x.sec}　${x.nav}</a>` : "<span></span>";
  el.innerHTML = link(PAGES[i - 1], "prev", "← 上一頁") + link(PAGES[i + 1], "next", "下一頁 →");
})();

/* ---------- 矩陣顯示：<span class="mx" data-m="1,2;3,4"> ---------- */
function mxHTML(rows) { const c = rows[0].length; return `<span class="mx" style="grid-template-columns:repeat(${c},auto)">` + rows.map(r => r.map(x => `<span>${String(x)}</span>`).join("")).join("") + `</span>` }
function renderMx(root) { root.querySelectorAll(".mx[data-m]").forEach(el => { const rows = el.dataset.m.split(";").map(r => r.split(",").map(s => s.trim().replace(/^-/, "−"))); el.style.gridTemplateColumns = `repeat(${rows[0].length},auto)`; el.innerHTML = rows.map(r => r.map(x => `<span>${x}</span>`).join("")).join(""); el.removeAttribute("data-m") }) }
renderMx(document);

/* ---------- 逐步例題：<ol class="steps"><li><div class="ask">…</div><div class="ans">…</div></li> ---------- */
document.querySelectorAll(".steps>li").forEach(li => {
  const b = document.createElement("button"); b.className = "reveal"; b.type = "button";
  b.textContent = li.closest("[data-reveal]") ? li.closest("[data-reveal]").dataset.reveal : "看這一步";
  b.addEventListener("click", () => li.classList.add("open")); li.querySelector(".ask").after(b);
});

/* ---------- 是非題：<ol class="quiz" data-quiz="m11"><li data-a="T"> ---------- */
document.querySelectorAll(".quiz").forEach(q => {
  const key = q.dataset.quiz; const saved = store.get("quiz:" + key, {}); const items = [...q.children];
  const upd = () => {
    const s = store.get("quiz:" + key, {}); const n = Object.keys(s).length; const r = Object.values(s).filter(Boolean).length;
    const out = document.querySelector(`[data-score="${key}"]`);
    if (out) out.textContent = n ? `答對 ${r} / ${items.length}` + (n === items.length ? (r / items.length >= .8 ? "，可以去寫作業了。" : "，未滿 80%，建議把錯的那幾題的理由再看一次。") : `（還有 ${items.length - n} 題）`) : "";
  };
  function answer(li, i, v) {
    const ok = v === li.dataset.a; li.classList.remove("right", "wrong"); li.classList.add(ok ? "right" : "wrong");
    li.querySelectorAll(".btns button").forEach(b => b.classList.toggle("pick", b.dataset.v === v));
    li.querySelector(".fb b").textContent = ok ? "答對。" : "答錯，答案是 " + li.dataset.a + "。";
    const s = store.get("quiz:" + key, {}); s[i] = ok; store.set("quiz:" + key, s); upd();
  }
  items.forEach((li, i) => {
    const fb = li.querySelector(".fb"); const box = document.createElement("div"); box.className = "btns";
    ["T", "F"].forEach(v => { const b = document.createElement("button"); b.type = "button"; b.textContent = v === "T" ? "T 對" : "F 錯"; b.dataset.v = v; b.addEventListener("click", () => answer(li, i, v)); box.appendChild(b) });
    li.querySelector(".q").after(box); fb.innerHTML = "<b></b> " + fb.innerHTML;
    if (i in saved) answer(li, i, saved[i] === true ? li.dataset.a : (li.dataset.a === "T" ? "F" : "T"));
  });
  upd();
});

/* ---------- 功課表標出「歷屆期末出過」（資料：data/finalpast.js） ---------- */
if (window.FINAL_PAST) document.querySelectorAll("table.hw[data-hw]").forEach(t => {
  const m = t.dataset.hw.match(/^[sf](\d)(\d|r)$/); if (!m) return;
  const sec = m[2] === "r" ? m[1] + "R" : m[1] + "." + m[2];
  t.querySelectorAll("tbody tr").forEach(tr => {
    const c0 = tr.cells[0]; let txt = "";
    for (const n of c0.childNodes) { if (n.nodeName === "BR") break; if (n.nodeType === 3) txt += n.textContent; }
    const keys = [];
    txt.split("、").forEach(tok => {
      tok = tok.trim(); let s = sec;
      const r = tok.match(/^(\d)\.R\s*(.*)$/); if (r) { s = r[1] + "R"; tok = r[2]; }
      tok = tok.replace(/^TF\s*/, "").replace(/（.*?）/g, "");
      const g = tok.match(/^(\d+)\s*[–-]\s*(\d+)$/), one = tok.match(/^(\d+)$/);
      const k = s.replace(/^(\d)R$/, "$1R"), pre = /R$/.test(k) ? (k[0] === "7" ? "7R-" : k[0] + ".R-") : k + "-";
      if (g) for (let i = +g[1]; i <= +g[2]; i++) keys.push(pre + i); else if (one) keys.push(pre + one[1]);
    });
    const hits = keys.filter(k => FINAL_PAST[k]); if (!hits.length) return;
    const orig = hits.some(k => FINAL_PAST[k].some(x => x[0] === "原題"));
    const b = document.createElement("span"); b.className = "fp " + (orig ? "o" : "s"); b.textContent = orig ? "期末原題" : "期末同型";
    const br = c0.querySelector("br"); br ? c0.insertBefore(b, br) : c0.appendChild(b);
    const box = document.createElement("div"); box.className = "fpx";
    box.innerHTML = hits.map(k => FINAL_PAST[k].map(x => `<span>${k.replace(/^7R-/, "複習 ")}</span>${x[0]}：${x[1]}`).join("<br>")).join("<br>");
    (tr.cells[1] || c0).appendChild(box);
  });
});

/* ---------- 作業／考古題清單：每個 table.hw 自動加「完成」勾選欄 ---------- */
document.querySelectorAll("table.hw[data-hw]").forEach(t => {
  const key = "hw:" + t.dataset.hw; const s = store.get(key, {});
  t.querySelectorAll("tbody tr").forEach((tr, i) => {
    const td = document.createElement("td"); const cb = document.createElement("input"); cb.type = "checkbox";
    cb.setAttribute("aria-label", "完成 " + tr.cells[0].textContent); cb.checked = !!s[i]; tr.classList.toggle("done", cb.checked);
    cb.addEventListener("change", () => { const s2 = store.get(key, {}); s2[i] = cb.checked; store.set(key, s2); tr.classList.toggle("done", cb.checked) });
    td.appendChild(cb); tr.appendChild(td);
  });
});

/* ---------- 「我學完了」與進度條 ---------- */
const lessonKeys = PAGES.filter(x => x.done).map(x => x.id);
function progress() {
  const d = store.get("done", {}); let n = 0;
  lessonKeys.forEach(k => { const on = !!d[k]; if (on) n++; document.querySelectorAll(`[data-k="${k}"]`).forEach(el => el.classList.toggle("done", on)) });
  const t = document.getElementById("meterText"), b = document.getElementById("meterBar");
  if (t) t.textContent = `已完成 ${n} / ${lessonKeys.length}`; if (b) b.style.width = (n / lessonKeys.length * 100) + "%";
}
document.querySelectorAll("[data-done]").forEach(cb => {
  cb.checked = !!store.get("done", {})[cb.dataset.done];
  cb.addEventListener("change", () => { const d = store.get("done", {}); d[cb.dataset.done] = cb.checked; store.set("done", d); progress() });
});
progress();

/* ---------- 倒數（只有首頁有 #days） ---------- */
(function () {
  const el = document.getElementById("days"); if (!el) return;
  const d = Math.ceil((new Date(SITE.countdown.date) - new Date()) / 864e5);
  el.textContent = d > 0 ? d : (d === 0 ? "今天" : "0");
})();

/* ---------- KaTeX：定理框 .thm 裡的 $…$、$$…$$（由 <head> 的 auto-render onload 呼叫） ---------- */
function laMath() {
  document.querySelectorAll(".thm").forEach(el => renderMathInElement(el, { delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }], throwOnError: false }));
}
