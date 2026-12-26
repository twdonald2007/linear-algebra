/* final/past-hw.html：把 data/finalpast.js 列成表，可篩選原題／同型。 */
(function () {
  const PAGE = { "5.1": "quiz2/5-1.html", "5.2": "quiz2/5-2.html", "5.3": "quiz2/5-3.html", "5.R": "quiz2/5-3.html",
    "6.1": "quiz2/6-1.html", "6.2": "quiz2/6-2.html", "6.3": "quiz2/6-3.html", "6.4": "final/6-4.html", "6.5": "final/6-5.html",
    "6.6": "final/6-6.html", "7.1": "final/7-1.html", "7.2": "final/7-2.html", "7.3": "final/7-3.html", "7.4": "final/7-4.html",
    "7.5": "final/7-5.html", "7R": "final/index.html" };
  const order = k => { const m = k.match(/^(\d)\.?(R|\d)-(\d+)$/); return (+m[1]) * 1e5 + (m[2] === "R" ? 9 : +m[2]) * 1e3 + (+m[3]) };
  const rows = [];
  Object.keys(FINAL_PAST).sort((a, b) => order(a) - order(b)).forEach(k => FINAL_PAST[k].forEach(x => rows.push([k, x[0], x[1]])));
  const tb = document.querySelector("#fpTable tbody");
  function draw(f) {
    const list = rows.filter(r => f === "all" || r[1] === f);
    tb.innerHTML = list.map(r => {
      const sec = r[0].split("-")[0], label = r[0].replace(/^7R-/, "第 7 章複習 ");
      return `<tr><td><a href="${ROOT}${PAGE[sec]}#hw">${label}</a></td><td><span class="fp ${r[1] === "原題" ? "o" : "s"}">${r[1]}</span></td><td>${r[2]}</td></tr>`;
    }).join("");
    document.getElementById("fpCount").textContent = `顯示 ${list.length} 題；全部 ${rows.length} 題，其中原題 ${rows.filter(r => r[1] === "原題").length}、同型 ${rows.filter(r => r[1] === "同型").length}`;
  }
  document.querySelectorAll("#fpFilter button").forEach(b => b.addEventListener("click", () => {
    document.querySelectorAll("#fpFilter button").forEach(x => x.setAttribute("aria-pressed", x === b)); draw(b.dataset.f);
  }));
  draw("all");
})();
