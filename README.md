# 線性代數自學站：檔案架構

打開 `index.html` 就能使用（直接雙擊，不需要伺服器）。整個資料夾要一起搬移。

## 資料夾

```
index.html              首頁：倒數、使用方法、全部章節卡片
tools.html              對答案計算器（期中 2 個＋Quiz 2 三個）
resources.html          延伸閱讀
midterm/                期中範圍（Ch 1–3、4.1–4.3）
  1-1.html … 4-3.html   一節一頁（共 15 頁，1.1 與 1.2 合併在 1-1）
  mock-2024.html        2024 期中考模擬
  exams.html            歷屆期中考卷、範圍外題目、有疑義的題目
final/                  期末新增範圍（6.4–6.6、Ch 7）
  index.html            期末範圍總覽：逐節對照、不考的 * 部分、考前檢核、第 7 章複習題
  6-4.html … 7-5.html   一節一頁（共 8 頁）
  past-hw.html          歷屆期末出過的功課（資料 data/finalpast.js，js assets/js/pasthw.js）
  mock-papers.html      期末模擬卷 I・II・III（A4 檢視器＋下載，body data-mockset="final"）
notes.html              老師講義總表（連到 notes/ 的 PDF）
notes/                  老師講義 PDF（Lecture01–11、ALecture 課前版、補充講義）
quiz2/                  Quiz 2 範圍（Ch 5、6.1–6.3）
  5-1.html … 6-3.html   一節一頁（共 6 頁）
  mock-2024.html        2024 Quiz 2 模擬
  mock-papers.html      模擬卷 I・II（A4 檢視器）
assets/css/site.css     全站樣式
assets/js/core.js       全站共用：側邊導覽、上一頁／下一頁、矩陣顯示、逐步例題、是非題、勾選、進度、倒數、KaTeX
assets/js/home.js       首頁章節卡片
assets/js/exams.js      期中考古題表格（讀 data/exams.js）
assets/js/hw.js         Quiz 2 作業截圖與解答展開（讀 data/hw.js、hw/solutions.js）
assets/js/plane.js      2D 座標平面小工具（所有示範圖共用）
assets/js/demos/*.js    各頁的互動示範圖，一個檔案一張圖
assets/js/linalg.js     精確分數與矩陣運算（計算器用）
assets/js/tools.js      計算器按鈕與輸出
assets/js/mock-papers.js 模擬卷 A4 檢視器（SETS.q2＝Quiz 2、SETS.final＝期末）
data/site.js            網站目錄：每一頁的 id、節號、導覽名稱、標題、路徑
data/exams.js           歷屆期中考題索引（每題屬於哪一節）
data/hw.js              Quiz 2 作業題號對應的課本截圖
hw/                     Quiz 2 作業截圖與 solutions.js（解答文字）
mock/                   模擬卷圖片與 PDF：exam/sol*.jpg＝Quiz 2；fexam/fsol*.jpg、Final_Mock_Exam_*.pdf＝期末
files/                  歷屆期中考 PDF、Spence-2e.pdf（課本，期末作業表的「課本 ↗」連到這裡）
```

## 要改什麼，就開哪個檔

| 想改的東西 | 開這個檔 |
|---|---|
| 某一節的講解、例題、是非題 | `midterm/x-y.html` 或 `quiz2/x-y.html` |
| 某一節的考古題清單 | `data/exams.js`（改該題的 `lesson` 或描述） |
| Quiz 2 作業截圖對應 | `data/hw.js` |
| 側邊導覽的名稱、順序、新增或刪除頁面 | `data/site.js` |
| 顏色、字型、版面 | `assets/css/site.css` |
| 某張互動示範圖 | `assets/js/demos/<名稱>.js` |
| 計算器 | `assets/js/tools.js`（運算在 `linalg.js`） |
| 考試倒數日期 | `data/site.js` 的 `countdown` |
| 講義清單、講義對應章節 | `notes.html` |
| least-squares 示範圖 | `assets/js/demos/lsq.js` |

## 每一頁的結構

```html
<body data-root="../" data-page="m13">     ← root：回到網站根目錄的路徑；page：data/site.js 裡的 id
<div class="shell">
<nav class="rail" id="rail"></nav>          ← core.js 依 data/site.js 自動產生
<main>
<section class="lesson" id="m13"> … </section>
<nav class="pager" id="pager"></nav>        ← core.js 自動產生上一頁／下一頁
</main></div>
<script src="../data/site.js"></script> … <script src="../assets/js/core.js"></script>
```

一節的內容依序是：`.goals` 學完要會 → `.demo` 先看圖（部分章節）→ `.thm` 定義與定理（裡面用 KaTeX 的 `$…$`）→ `.warn` 陷阱 → `.recipe` 解題食譜 → `ol.steps` 逐步例題 → `ol.quiz` 是非題 → 作業或考古題表格 → `[data-done]` 我學完了。

常用標記：
- 矩陣：`<span class="mx" data-m="1,2;3,4"></span>`（逗號分 entry、分號分 row）
- 斜體數學字：`<span class="i">Ax</span>`
- 逐步例題：`<li><div class="ask">問題</div><div class="ans">答案</div></li>`
- 是非題：`<li data-a="T"><span class="q">敘述</span><span class="fb">理由</span></li>`
- 期中考古題表格：`<div data-exams="m13"></div>`（內容來自 data/exams.js）

## 新增一頁

1. 複製一個相近的頁面，改 `data-page`、`<title>`、`<section id>` 和內容。
2. 在 `data/site.js` 對應的 part 裡加一筆 `{id, sec, nav, title, href, done}`。`done: true` 表示有「我學完了」並計入進度。
3. 導覽、首頁卡片、上一頁／下一頁會自動更新。

## 注意

- 資料檔用 `.js`（`window.SITE = {…}`）而不是 `.json`：直接雙擊開啟（file://）時，瀏覽器會擋 `fetch` 讀 JSON，`<script>` 不會被擋。內容仍是 JSON 格式。
- script 順序：`data/*.js` → `exams.js`（如有）→ `core.js` → `hw.js`、`plane.js`、`demos/*.js`、`tools.js`。
- 進度存在瀏覽器的 localStorage，前綴 `laq2:`。勾選紀錄依表格列的順序存，新題目加在該節最後才不會打亂舊紀錄。
- 講義頁碼連結：頁面裡寫「Lecture08 p6–8」這種文字時，連結 `<a class="notel" href="../notes/Lecture08.pdf#page=6">` 是建置時加上的；新增講義引用請照同樣格式手動加連結。
- 期末考：12/28（一）10:00–12:00，Ch 5、6、7，標 * 的不考（Lecture11 p6）。
- 用語：數學專有名詞寫英文、不加中文翻譯；記號照 Spence 課本（ℛⁿ、Null A、Col A、rank A、det A）。期中部分已照這個規則，Quiz 2 部分仍是舊網站的中文用語。


## 功課表的「期末原題／期末同型」標籤

`data/finalpast.js` 是「功課題號 → 歷屆期末」對照（key 例：`6.3-57`、`5.R-32`、`7R-42`）。有載入它的頁面，core.js 會自動在 `table.hw[data-hw]` 的題號旁加標籤，並在提示欄列出出處。要改對照只改這個檔。

## 考前加的頁面（2026-12-25）

- `final/cram.html`：兩天計畫、必背公式、常用反例、15 個必背證明（details 展開）。
- `final/past-finals.html`：12 年歷屆期末，PDF 在 `files/final/`。
- `final/past-tf.html`：歷屆期末 T/F 53 題，用 core.js 的 `ol.quiz`。
- 6.4–7R 的功課截圖在 `hw/`（由課本 PDF 自動裁切），對照在 `data/hw.js`；解答在 `hw/solutions.js`（6.4 以後先寫了期末原題與常考計算 33 題）。

## 功課紙 PDF

`hw/pdf/LA-homework-<節>.pdf`：一題一頁，上方題目截圖、下方橫線。由截圖重新產生的程式不在網站裡（每次改功課清單後要重產）。按鈕由 assets/js/hw.js 依 data/hw.js 的 `pdf` 欄位加在「現在去寫作業」標題右邊。

## 手機／平板設計規則（GitHub 版）

1. **需要左右滑動的內容一定要有提示**：圖解、表格、矩陣等在手機上放不下時，`mobile.js` 會自動包成可滑動區塊，顯示「👆 左右滑動看完整圖／表格」膠囊提示、左右邊緣漸層與 ‹ › 小箭頭，第一次捲到時會輕輕自動示範滑一下；使用者滑過之後提示自動淡出。放得下的內容不顯示提示。
2. 新增的寬內容不需要手動加提示，只要是 `figure.viz svg`、`figure.trfig svg` 或 `main` 裡非 `table.hw` 的表格，就會自動套用。
3. 手機／平板互動細節：往下捲收起頂部列、往上捲出現；頂部列下緣有閱讀進度條；右下角「回到頁首」；頂部「本頁」按鈕打開底部目錄（可往下滑關閉，跳到的段落會閃一下）；題目截圖點一下全螢幕放大（可雙指縮放）；打勾完成會有小提示與輕微震動；所有按鈕按下有回饋，點擊範圍至少 44px。
4. 只改 GitHub 版，本地版不套用手機樣式。
