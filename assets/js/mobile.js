/* 手機／iPad：頂部列 + 抽屜式目錄（只在 GitHub Pages 版）。要在 core.js 之後載入。 */
(function(){
  const rail=document.getElementById("rail"), shell=document.querySelector(".shell"); if(!rail||!shell) return;
  const page=document.body.dataset.page, all=(window.SITE&&window.SITE.parts||[]).flatMap(p=>p.pages||[]);
  const me=all.find(p=>p.id===page);
  const bar=document.createElement("header"); bar.className="mbar";
  bar.innerHTML=`<button class="menu" type="button" aria-label="打開目錄" aria-expanded="false"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
  <a class="ttl" href="${typeof ROOT!=="undefined"?ROOT:""}index.html" style="color:inherit;text-decoration:none"><b>${me?(me.sec?me.sec+"　":"")+me.nav:"線性代數自學站"}</b><small>線性代數自學站・期末 12/28</small></a>`;
  shell.before(bar);
  const scrim=document.createElement("div"); scrim.className="scrim"; document.body.appendChild(scrim);
  const btn=bar.querySelector(".menu");
  const set=o=>{document.body.classList.toggle("nav-open",o);btn.setAttribute("aria-expanded",String(o));btn.setAttribute("aria-label",o?"關閉目錄":"打開目錄");
    if(o){const on=rail.querySelector("a.on");if(on)on.scrollIntoView({block:"center"})}};
  btn.addEventListener("click",()=>set(!document.body.classList.contains("nav-open")));
  scrim.addEventListener("click",()=>set(false));
  document.addEventListener("keydown",e=>{if(e.key==="Escape")set(false)});
  rail.addEventListener("click",e=>{if(e.target.closest("a"))set(false)});
  // 手指從左邊緣往右滑打開、在抽屜上往左滑關閉
  let sx=null,sy=null;
  document.addEventListener("touchstart",e=>{const t=e.touches[0];sx=t.clientX;sy=t.clientY},{passive:true});
  document.addEventListener("touchend",e=>{if(sx===null)return;const t=e.changedTouches[0],dx=t.clientX-sx,dy=Math.abs(t.clientY-sy);
    if(dy<50){if(!document.body.classList.contains("nav-open")&&sx<24&&dx>60)set(true);else if(document.body.classList.contains("nav-open")&&dx<-60)set(false)}sx=null},{passive:true});
  // 圖解太寬時提示可滑動
  const hint=()=>document.querySelectorAll("figure.viz").forEach(f=>{const need=f.scrollWidth>f.clientWidth+4;let s=f.querySelector(".swipe");
    if(need&&!s){s=document.createElement("div");s.className="swipe";s.textContent="← 圖可以左右滑動 →";f.querySelector(".viz-t").after(s)}if(s)s.style.display=need?"block":"none"});
  addEventListener("load",hint); addEventListener("resize",hint);
})();
