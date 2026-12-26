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
  // 太寬、要左右滑動的內容：包一層捲動框，加兩側漸層、「左右滑動」提示，第一次看到時輕輕示範滑一下
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets=[...document.querySelectorAll("figure.viz > svg, figure.trfig > svg, main table:not(.hw), main table.plain")];
  const wraps=[];
  targets.forEach(el=>{if(el.closest(".hs"))return;
    const wrap=document.createElement("div");wrap.className="hs-wrap";const hs=document.createElement("div");hs.className="hs";hs.tabIndex=0;
    hs.setAttribute("aria-label","可左右滑動的內容");el.before(wrap);wrap.appendChild(hs);hs.appendChild(el);
    const tip=document.createElement("div");tip.className="hs-tip";tip.setAttribute("aria-hidden","true");
    tip.innerHTML=`<span class="hs-hand">👆</span>左右滑動看完整${el.tagName==="TABLE"?"表格":"圖"}<span class="hs-arr">⇆</span>`;wrap.appendChild(tip);
    const upd=()=>{const max=hs.scrollWidth-hs.clientWidth;const can=max>4;wrap.classList.toggle("can",can);
      wrap.classList.toggle("l",can&&hs.scrollLeft>4);wrap.classList.toggle("r",can&&hs.scrollLeft<max-4)};
    hs.addEventListener("scroll",()=>{upd();if(!wrap.dataset.demo&&hs.scrollLeft>10)wrap.classList.add("seen")},{passive:true});
    const arrL=document.createElement("span"),arrR=document.createElement("span");arrL.className="hs-edge left";arrR.className="hs-edge right";arrL.textContent="‹";arrR.textContent="›";arrL.setAttribute("aria-hidden","true");arrR.setAttribute("aria-hidden","true");wrap.append(arrL,arrR);
    wraps.push({wrap,hs,upd})});
  const updAll=()=>wraps.forEach(w=>w.upd());addEventListener("resize",updAll);addEventListener("load",updAll);updAll();
  if("IntersectionObserver" in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const w=wraps.find(x=>x.wrap===e.target);io.unobserve(e.target);
      if(!w||!w.wrap.classList.contains("can")||w.wrap.classList.contains("seen"))return;
      setTimeout(()=>w.wrap.classList.add("seen"),4000);/* 看過 4 秒後提示自動淡出，不擋住圖 */
      if(reduce)return;w.wrap.dataset.demo="1";setTimeout(()=>{w.hs.scrollTo({left:56,behavior:"smooth"});setTimeout(()=>{w.hs.scrollTo({left:0,behavior:"smooth"});setTimeout(()=>{delete w.wrap.dataset.demo},700)},650)},350)}),{threshold:.6});
    wraps.forEach(w=>io.observe(w.wrap))}
})();

/* ===== 手機／平板的互動細節 ===== */
(function(){
  const mq=matchMedia("(max-width:1024px)"), small=()=>mq.matches;
  const bar=document.querySelector(".mbar"); if(!bar) return;
  const buzz=ms=>{try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}};
  // 1. 閱讀進度條（頂部列下緣）
  const prog=document.createElement("div");prog.className="mprog";prog.innerHTML="<i></i>";bar.appendChild(prog);
  // 2. 往下捲時收起頂部列、往上捲時出現；3. 回到頂端按鈕
  const top=document.createElement("button");top.type="button";top.className="totop";top.setAttribute("aria-label","回到頁首");
  top.innerHTML='<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 15V5M5 10l5-5 5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  document.body.appendChild(top);top.addEventListener("click",()=>{buzz(8);scrollTo({top:0,behavior:"smooth"})});
  let lastY=scrollY,ticking=false;
  const onScroll=()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
    prog.firstChild.style.width=(h>0?Math.min(100,y/h*100):0)+"%";
    if(small()&&!document.body.classList.contains("nav-open")&&!document.body.classList.contains("sheet-open")){
      if(y>lastY+6&&y>140)bar.classList.add("hide");else if(y<lastY-6||y<80)bar.classList.remove("hide")}
    top.classList.toggle("show",y>innerHeight*1.2);lastY=y;ticking=false};
  addEventListener("scroll",()=>{if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();
  // 4. 本頁目錄（底部抽屜，列出本頁的小標題）
  const lesson=document.querySelector("section.lesson");
  const hs=lesson?[...lesson.querySelectorAll("h3, .ex-title")].filter(h=>h.textContent.trim()):[];
  if(hs.length>=3){
    hs.forEach((h,i)=>{if(!h.id)h.id="sec-"+i});
    const btn=document.createElement("button");btn.type="button";btn.className="toc-btn";btn.setAttribute("aria-label","本頁目錄");
    btn.innerHTML='<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 5h12M4 10h12M4 15h8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><span>本頁</span>';
    bar.appendChild(btn);
    const sheet=document.createElement("div");sheet.className="sheet";sheet.setAttribute("role","dialog");sheet.setAttribute("aria-label","本頁目錄");
    sheet.innerHTML='<div class="grab"></div><div class="sheet-h">本頁目錄</div><ol>'+hs.map(h=>`<li><a href="#${h.id}" class="${h.classList.contains("ex-title")?"sub":""}">${h.textContent.replace(/下載功課紙 PDF.*$/,"").trim().slice(0,40)}</a></li>`).join("")+'</ol>';
    const sc=document.createElement("div");sc.className="sheet-scrim";document.body.append(sc,sheet);
    const open=o=>{document.body.classList.toggle("sheet-open",o);btn.setAttribute("aria-expanded",String(o));if(o){buzz(6);bar.classList.remove("hide");
      const cur=hs.filter(h=>h.getBoundingClientRect().top<120).pop();sheet.querySelectorAll("a").forEach(a=>a.classList.toggle("on",!!cur&&a.getAttribute("href")==="#"+cur.id))}};
    btn.addEventListener("click",()=>open(!document.body.classList.contains("sheet-open")));sc.addEventListener("click",()=>open(false));
    sheet.addEventListener("click",e=>{const a=e.target.closest("a");if(!a)return;e.preventDefault();open(false);
      const t=document.querySelector(a.getAttribute("href"));if(t){t.scrollIntoView({behavior:"smooth",block:"start"});t.classList.add("flash");setTimeout(()=>t.classList.remove("flash"),1400)}});
    let sy=null;sheet.addEventListener("touchstart",e=>{sy=e.touches[0].clientY},{passive:true});
    sheet.addEventListener("touchend",e=>{if(sy!==null&&e.changedTouches[0].clientY-sy>70)open(false);sy=null},{passive:true});
    document.addEventListener("keydown",e=>{if(e.key==="Escape")open(false)});
  }
  // 5. 小提示（toast）
  const toast=document.createElement("div");toast.className="toast";toast.setAttribute("role","status");toast.setAttribute("aria-live","polite");document.body.appendChild(toast);
  let tt;const say=m=>{toast.textContent=m;toast.classList.add("show");clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove("show"),1900)};
  document.querySelectorAll("[data-done]").forEach(cb=>cb.addEventListener("change",()=>{buzz(cb.checked?[10,40,10]:8);
    setTimeout(()=>{const m=document.getElementById("meterText");say((cb.checked?"已標記完成 ✓":"已取消完成")+(m?"　"+m.textContent:""))},60)}));
  document.addEventListener("change",e=>{const c=e.target.closest("table.hw input[type=checkbox]");if(c&&!c.dataset.done){buzz(8);say(c.checked?"這題完成 ✓":"已取消")}});
  // 6. 是非題：作答時輕震、答錯震兩下
  document.addEventListener("click",e=>{const b=e.target.closest("ol.quiz button");if(!b)return;setTimeout(()=>{const li=b.closest("li");
    const bad=li&&(li.classList.contains("wrong")||li.querySelector(".no,.bad,.wrong"));buzz(bad?[30,60,30]:12)},30)});
  // 7. 題目截圖點一下放大，可以雙指縮放
  const lb=document.createElement("div");lb.className="lightbox";lb.innerHTML='<button type="button" class="lb-x" aria-label="關閉">×</button><div class="lb-in"><img alt=""></div><div class="lb-hint">雙指可以放大縮小・點空白處關閉</div>';
  document.body.appendChild(lb);const lbi=lb.querySelector("img");
  const close=()=>{lb.classList.remove("show");document.body.classList.remove("lb-open")};
  lb.addEventListener("click",e=>{if(e.target!==lbi)close()});
  document.addEventListener("click",e=>{const im=e.target.closest(".ex-imgs img, .mk img");if(!im||!small())return;e.preventDefault();e.stopPropagation();
    lbi.src=im.currentSrc||im.src;lbi.alt=im.alt;lb.classList.add("show");document.body.classList.add("lb-open");buzz(6)},true);
  document.addEventListener("keydown",e=>{if(e.key==="Escape")close()});
})();
